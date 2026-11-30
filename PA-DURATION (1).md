# Exercise Duration (PA-DURATION)

- **Code:** `PA-DURATION`
- **Display:** Exercise duration
- **Unit:** minutes (UCUM: `min`)
- **FHIR value:** `Quantity`

## Definition
Records the duration of one exercise or physical-activity session.

## Suggested context
Where available, record start/end time, activity type, intensity, and source (self-report, caregiver entry, or device). This simple example stores one duration value; intervals or multiple bouts require an additional data-design decision.

## Interpretation
This document does not define daily or weekly exercise recommendations. Cite an appropriate guideline for the target population when adding recommendations.

## FHIR mapping
Use this code in `Observation.code` and minutes (`min`) in `Observation.valueQuantity`.
