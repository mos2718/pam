# Physical Activity Measures Micro-IG

## 1. Scope

本 Micro-IG 定義以 FHIR R4 `Observation` 表達身體活動與運動量測的最小資料約定。第一版範例包含左手握力、右手握力及運動時長。

本規格著重單筆量測資料的交換，不規範完整運動處方、訓練計畫、裝置通訊協定或運動傷害診斷。

## 2. Resource

- Resource：`Observation`
- FHIR version：R4 (4.0.1)
- `status`：本模板固定使用 `final`，適用於已完成且可供使用的量測結果。
- `category`：使用 FHIR observation-category `activity`，並加入 physical activity 專案分類。
- `subject`：參照 `Patient/{patient_id}`。
- `effectiveDateTime`：量測發生時間。
- `code`：量測項目代碼，來自 `data/diff.csv`。
- `valueQuantity`：量測數值及 UCUM 單位。

## 3. Template parameters

| Parameter | Source | Meaning |
|---|---|---|
| `input.patient_id` | Input | Patient logical id |
| `input.measure_time` | Input | Measurement time, ISO 8601 |
| `input.value` | Input | Numeric result |
| `diff.code` | `data/diff.csv` | Measurement code |
| `diff.code_display` | `data/diff.csv` | Human-readable name |
| `diff.value_unit` | `data/diff.csv` | Display unit |
| `diff.value_code` | `data/diff.csv` | UCUM unit code |

## 4. Data definition

`data/diff.csv` 是量測項目清單。每個 `code` 必須唯一。`value_code` 必須使用適當 UCUM code。若同一量測項目有不同測量方法、姿勢、設備或族群條件，應先評估是否需要增加方法/情境欄位或另立代碼，不宜只以顯示文字區分。

## 5. Validation requirements

- 必須是 FHIR R4 Observation。
- `status` 必須為 `final`（依本模板約定）。
- 必須有 `subject.reference`，格式為 `Patient/{id}`。
- 必須有有效的 `effectiveDateTime`。
- `code.coding` 必須包含本 Micro-IG CodeSystem 的代碼。
- 代碼必須存在於同一版本的 `data/diff.csv`。
- 必須有數值型 `valueQuantity.value`。
- `valueQuantity.code` 必須與該代碼在 `diff.csv` 的 `value_code` 相同。
- 生產環境還應使用正式 FHIR R4 validator 及適用的 profile/terminology 驗證。

## 6. Terminology and canonical identifiers

本套件以 `https://example.org/fhir/CodeSystem/physical-activity-measure` 作為示意 canonical URI。正式發佈前必須換成發布者控制的穩定 canonical URI，並在 `manifest.json` 註明版本及管理者。原始 HackMD 中的 `http://misac.org.code` 亦應視為待正式化的示意 URI。

FHIR `valueQuantity.system` 使用 `http://unitsofmeasure.org`，`valueQuantity.code` 使用 UCUM。

## 7. Extensibility

新增量測項目時，優先新增 `data/diff.csv` row 及對應的中英文專業說明、範例及測試案例。若不需改變 JSON 結構，通常可採 MINOR 版本。

若修改 Template 的欄位結構、代碼系統語意或既有必填規則，應評估相容性並提高版本。

## 8. Out of scope

- 運動處方與訓練計畫。
- 裝置資料傳輸協定。
- 臨床診斷及個人化風險判讀。
- 族群參考值及治療門檻的制定。
