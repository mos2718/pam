# Physical Activity Measures — FHIR Micro-IG

> 範例 Repository：以 FHIR R4 `Observation` 記錄身體活動與運動量測。
> 本套件示範 Micro-IG 的檔案分工、版本管理、專業文件、範例及基本驗證。

## 1. 目的

本 Micro-IG 將一組特定場景的 FHIR 資料約定整理成可獨立發佈的套件。不同團隊可以使用不同語言開發資料輸入、上傳、調閱、分析及呈現程式，只要遵循相同版本的規格即可。

## 2. 目錄

```text
physical-activity-micro-ig/
├── README.md
├── manifest.json
├── CHANGELOG.md
├── LICENSE
├── spec/
│   ├── ig.md
│   ├── template.json
│   └── fields.csv
├── data/
│   └── diff.csv
├── docs/
│   ├── zh-TW/
│   │   ├── GRIP-STRENGTH-L.md
│   │   ├── GRIP-STRENGTH-R.md
│   │   └── PA-DURATION.md
│   └── en/
│       ├── GRIP-STRENGTH-L.md
│       ├── GRIP-STRENGTH-R.md
│       └── PA-DURATION.md
├── examples/
│   ├── grip-strength-left.json
│   ├── grip-strength-right.json
│   └── exercise-duration.json
├── validation/
│   ├── validation-rules.json
│   ├── test-cases.json
│   └── validate.js
└── tools/
    └── README.md
```

## 3. 快速使用

1. 讀取 `manifest.json`，確認 Micro-IG 版本及 FHIR 版本。
2. 讀取 `spec/template.json`，依模板產生 Observation。
3. 讀取 `data/diff.csv`，讓使用者選擇量測項目及取得顯示名稱、單位。
4. 依 `input` 欄位填入病人識別碼、量測時間及數值。
5. 依 `validation/` 規則檢查資料，再上傳至 FHIR Server。
6. 調閱端依相同版本的規格解讀及呈現資料。

## 4. 核心變數

- `{{input.patient_id}}`：FHIR Patient logical id。
- `{{input.measure_time}}`：量測時間，ISO 8601。
- `{{input.value}}`：量測數值。
- `{{diff.code}}`：量測項目代碼。
- `{{diff.code_display}}`：量測項目顯示名稱。
- `{{diff.value_unit}}`：供人閱讀的單位。
- `{{diff.value_code}}`：UCUM 單位代碼。

`template.json` 是模板，不是可直接 POST 的 FHIR JSON。程式必須先完成變數代換。

## 5. 重要實作注意事項

- `data/diff.csv` 的 `value_code` 應使用 UCUM。
- `value_unit` 是顯示文字，不應拿來做機器運算。
- 本套件使用 `https://example.org/fhir/CodeSystem/physical-activity-measure` 作為示意 CodeSystem URI；正式發佈前，請替換為由發布者控制、長期穩定且可解析的 canonical URI。
- `GRIP-STRENGTH-L`、`GRIP-STRENGTH-R`、`PA-DURATION` 是本套件的場景代碼示例，不代表已獲得 LOINC 或其他外部術語系統認可。
- 握力參考值、運動建議及判讀門檻須由適當專業人員依適用族群、設備、測量流程及證據另行確認；本範例不提供臨床診斷門檻。
- 範例中的 `Patient/example` 僅供測試，不代表真實病人。

## 6. 版本管理

採 Semantic Versioning：`MAJOR.MINOR.PATCH`。

- MAJOR：不相容的資料結構或必填規則變更。
- MINOR：向下相容地增加量測代碼或選用功能。
- PATCH：修正錯字、文件或不改變資料意義的錯誤。

應用程式正式環境請鎖定 Release/tag，不要直接依賴會持續變動的 `main` branch。

## 7. 參與維護

建議以 GitHub Pull Request 提交變更：

1. 提案者說明新增/修改的場景需求。
2. 專業人員審查量測定義及使用情境。
3. IT 人員檢查欄位、代碼、單位及 FHIR 結構。
4. 執行驗證與範例測試。
5. 維護者核准後更新版本及 CHANGELOG。

## 8. 原始設計參考

本範例依據 [FHIR physical activity measures Micro IG（HackMD）](https://hackmd.io/LYeLv_lVQu-7YxXZEzxTtg?view) 整理。
