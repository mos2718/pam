# Tools (optional)

此目錄放置參考工具或簡易應用程式，例如：

- `generate-observation.html`：讀取 `spec/template.json` 與 `data/diff.csv`，輸入病人、時間及數值後產生 Observation。
- `query-observation.html`：依 Patient、code、時間範圍調閱 FHIR Server，呈現表格或圖表。
- `validation.js`：可共用或連結至 `validation/` 的規則工具。

原則：

1. 工具不是 Micro-IG 規格本身，應有自己的版本及維護者。
2. 工具需明確標示支援的 Micro-IG 版本。
3. 不應把伺服器 URL、病人 ID、Token 或密碼寫死在公開 Repository。
4. 上傳程式應處理 FHIR Server 回應、錯誤及重複送出；調閱程式應處理分頁、缺漏資料及不同版本。
