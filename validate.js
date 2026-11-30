#!/usr/bin/env node
/**
 * Minimal package-specific validator.
 * Usage:
 *   node validation/validate.js examples/exercise-duration.json
 *
 * This is NOT a full HL7 FHIR validator. Use an official FHIR R4 validator
 * as an additional validation layer for production implementations.
 */
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const diffPath = path.join(root, "data", "diff.csv");

function parseCsvLine(line) {
  // This sample CSV intentionally uses simple unquoted fields.
  return line.split(",").map(x => x.trim());
}
function loadDiff() {
  const lines = fs.readFileSync(diffPath, "utf8").trim().split(/\r?\n/);
  const headers = parseCsvLine(lines.shift());
  return lines.map(line => {
    const values = parseCsvLine(line);
    return Object.fromEntries(headers.map((h, i) => [h, values[i]]));
  });
}
function get(obj, pathParts) {
  return pathParts.reduce((v, k) => v == null ? undefined : v[k], obj);
}
function validate(obs, definitions) {
  const errors = [];
  const warnings = [];
  if (obs.resourceType !== "Observation") errors.push("resourceType must be Observation");
  if (obs.status !== "final") errors.push("status must be final");
  if (!obs.subject?.reference || !/^Patient\/[^/]+$/.test(obs.subject.reference))
    errors.push("subject.reference must be Patient/{id}");
  if (!obs.effectiveDateTime || Number.isNaN(Date.parse(obs.effectiveDateTime)))
    errors.push("effectiveDateTime must be a valid date-time");

  const coding = obs.code?.coding?.[0];
  if (!coding?.code) errors.push("code.coding[0].code is required");
  const def = definitions.find(x => x.code === coding?.code);
  if (!def) errors.push(`code '${coding?.code ?? ""}' is not defined in data/diff.csv`);

  const q = obs.valueQuantity;
  if (!q || typeof q.value !== "number" || !Number.isFinite(q.value))
    errors.push("valueQuantity.value must be a finite number");
  if (q?.system !== "http://unitsofmeasure.org")
    errors.push("valueQuantity.system must be http://unitsofmeasure.org");
  if (def && q?.code !== def.value_code)
    errors.push(`valueQuantity.code must be '${def.value_code}' for ${def.code}`);

  if (coding?.system === "http://misac.org.code" ||
      String(coding?.system || "").includes("example.org")) {
    warnings.push("Replace the example CodeSystem canonical URI before production.");
  }
  return { errors, warnings };
}

const input = process.argv[2];
if (!input) {
  console.error("Usage: node validation/validate.js <observation.json>");
  process.exit(2);
}
const file = path.resolve(process.cwd(), input);
try {
  const obs = JSON.parse(fs.readFileSync(file, "utf8"));
  const result = validate(obs, loadDiff());
  console.log(JSON.stringify({ file, ...result }, null, 2));
  process.exit(result.errors.length ? 1 : 0);
} catch (e) {
  console.error(`Validation could not run: ${e.message}`);
  process.exit(2);
}
