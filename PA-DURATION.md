# 運動時長（PA-DURATION）

- **代碼**：`PA-DURATION`
- **英文名稱**：Exercise duration
- **單位**：minutes（UCUM：`min`）
- **資料型態**：Quantity

## 定義
記錄一次運動或身體活動的持續時間。

## 建議紀錄資訊
- 活動開始及結束時間（若可取得）。
- 活動類型、強度及紀錄來源（本人回報、照護人員輸入或裝置）。
- 本 Micro-IG 範例僅以單一數值表示時長；若需保留活動區段、間歇或多段累計，應另行定義資料表示方式。

## 判讀注意
本文件不設定每日或每週運動建議量。相關建議應依適用年齡、健康狀態及權威指引另行引用。

## FHIR 對應
`Observation.code` 使用本代碼；`Observation.valueQuantity` 使用分鐘，UCUM code 為 `min`。
