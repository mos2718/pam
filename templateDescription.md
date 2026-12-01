# JSON template description
此模板中每個欄位皆為必要欄位，利於程式處理
- 此 JSON 模板當中，有些數值固定，如: 
-- status  固定為  "final"，category 當中內容也都固定
- 有些欄位標記為輸入，如:  
-- subject.reference: "Patient/{{input.patient_id}}"
-- effectiveDateTime: "{{input.measure_time}}",
-- valueQuantity.value: "{{input.value}}"
- 有些欄位因量測種類而有所差異，如 : 
-- code.coding[0].code: "{{diff.code}}",
-- code.coding[0].display:"{{diff.code_display}}" 
-- valueQuantity.unit: "{{diff.value_unit}}",
-- valueQuantity.code:"{{diff.value_code}}"  
