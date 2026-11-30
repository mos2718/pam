# Right Hand Grip Strength (GRIP-STRENGTH-R)

- **Code:** `GRIP-STRENGTH-R`
- **Display:** Right hand grip strength
- **Unit:** kg (UCUM: `kg`)
- **FHIR value:** `Quantity`

## Definition
Records the right-hand grip-strength result obtained using a specified measurement procedure.

## Suggested context
Record measurement time, device/model, participant posture, handle setting, number of trials, and the aggregation method (for example, maximum or mean). Cross-site comparisons require a harmonized procedure.

## Interpretation
This document does not define sex-, age-, or condition-specific reference ranges. A qualified professional group should specify the target population, device, protocol, and evidence source before clinical or performance interpretation.

## FHIR mapping
Use this code in `Observation.code` and kg in `Observation.valueQuantity`.
