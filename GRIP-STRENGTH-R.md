# 右手握力（GRIP-STRENGTH-R）

- **代碼**：`GRIP-STRENGTH-R`
- **英文名稱**：Right hand grip strength
- **單位**：kg（UCUM：`kg`）
- **資料型態**：Quantity

## 定義
記錄受測者右手依指定測量流程取得的握力數值。

## 建議紀錄資訊
- 量測時間、左右手、測量設備及型號。
- 量測姿勢、握把設定、測量次數及採用的彙整方式（例如最大值或平均值）。
- 若需要跨設備或跨機構比較，應先約定一致的測量流程。

## 判讀注意
本文件不設定男女、年齡或疾病別參考範圍。正式採用時，應由專業團隊指定適用族群、設備、測量程序及可信參考資料。

## FHIR 對應
`Observation.code` 使用本代碼；`Observation.valueQuantity` 使用 kg。
