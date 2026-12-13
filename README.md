# 臨床營養最新指引速查平台（Clinical Nutrition Guidelines Hub）

為臨床營養師打造的零建置、可離線開啟（支援直接雙擊 `index.html`）之響應式臨床營養指引速查網頁。

## 功能特色

1. **六大臨床領域 × 15 項核心疾病（更新至 2026 年 12 月）**
   - **重症醫學**：ICU 危重病患、敗血症與敗血性休克
   - **腎臟疾病**：CKD 未透析、慢性透析（HD/PD）、AKI/AKD 與 CRRT（含 **2026 KDIGO AKI/AKD** 與 **2024 ESPEN**）
   - **內分泌與代謝**：糖尿病醫療營養治療（**2026 ADA** / **2026 台灣 DAROC**）、肥胖與減重治療（**2025 GLP-1 聯合共識**）
   - **肝膽腸胃疾病**：**外科圍手術期與 ERAS（2025 ESPEN 外科更新）**、肝硬化與肝性腦病變、急慢性胰臟炎（**2024 ESPEN + ACG**）、IBD（2023 ESPEN）
   - **心血管與心臟衰竭**：心臟衰竭（**2026 ESC HF** / **2024 台灣 TSOC** / 限鈉實證變革）、心血管代謝預防與高血壓血脂（**2025 AHA/ACC 高血壓指引**）
   - **移植醫學**：實體器官移植（**2025 ESPEN 外科** / KDIGO）、造血幹細胞移植 HSCT（食品安全飲食取代低微生物飲食共識）
2. **雙視圖即時切換**
   - **結構化速查儀表板**：一目了然熱量（`kcal/kg`）、蛋白質（`g/kg`）、**體重計算基準**、證據等級、建議補充 vs. 不建議／迷思破解、病患衛教重點與可點擊之 DOI / 學會出處。
   - **跨學會並排對照表**：並列比較 ESPEN、ASPEN/專科學會與台灣本土指引，標註「共識一致」、「細節微調」或「立場差異」。
3. **每月最新指引動態（Monthly Guideline Watch）**
   - 置頂獨立專區定期彙整國際學會與台灣本土學會之新發布或改版重點，提供來源地區篩選（全部／國際／台灣本土）、一鍵跳轉至對應疾病速查卡，以及 15 個權威學會官網追蹤入口（資料存放於 `data/monthly-updates.js`）。
4. **中英縮寫秒搜尋 ＋ 桌機版左右獨立捲動**
   - 支援 `AKI`、`CRRT`、`ERAS`、`GLP-1`、`BCAA`、`LES`、`GVHD`、`Glutamine`、`低微生物`、`限鈉` 等關鍵字與「僅顯示 2025–2026 最新更新」切換。
   - 桌機寬螢幕（≥1024px）採用頂部固定、左側主題欄與右側內文區各自獨立捲動設計，切換疾病時不影響側欄位置。

## 使用與部署方式

- **本機／醫院電腦直接開啟**：雙擊 `index.html` 即可於 Chrome、Edge、Safari 離線使用（資料以純 JS 模組載入，無跨域 CORS 問題）。
- **部署至 GitHub Pages**：將整個資料夾上傳至 GitHub Repository 並啟用 GitHub Pages（Root branch）即可分享給團隊使用。

## 日後擴充或更新指引

所有資料皆獨立存放於 `data/` 目錄下：
- `data/monthly-updates.js`（每月最新指引動態紀錄與追蹤學會清單）
- `data/domains/critical-care.js`
- `data/domains/nephrology.js`
- `data/domains/endocrine-metabolic.js`
- `data/domains/gi-hepatology.js`
- `data/domains/cardiology.js`
- `data/domains/transplantation.js`

日後有新指引發布時，只需修改對應科別檔案並於 `data/monthly-updates.js` 新增當月更新紀錄即可。
