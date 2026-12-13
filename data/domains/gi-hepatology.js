window.CLINICAL_GUIDELINES_DOMAINS = window.CLINICAL_GUIDELINES_DOMAINS || [];
window.CLINICAL_GUIDELINES_DOMAINS.push({
  id: "gi-hepatology",
  nameZh: "肝膽腸胃疾病（含外科圍手術期與 ERAS）",
  nameEn: "GI, Hepatology & Perioperative ERAS",
  themeKey: "gi",
  description: "整合 2025 ESPEN 外科圍手術期與 ERAS 最新更新、2024 ESPEN/ACG 胰臟炎、2023 ESPEN IBD 與肝硬化營養照護。",
  diseases: [
    {
      id: "perioperative-eras",
      domainId: "gi-hepatology",
      nameZh: "外科圍手術期與 ERAS 加速術後康復",
      nameEn: "Perioperative Surgery & ERAS Protocols",
      aliases: ["ERAS", "手術", "圍手術期", "術前碳水", "禁食", "NPO", "免疫營養", "Immunonutrition", "ESPEN 2025", "術後飲食", "TSPEN"],
      latestUpdateYear: 2025,
      latestUpdateBadge: "ESPEN 2025 外科指引最新改版",
      updateHighlights: [
        "【ESPEN 2025 最新更新（Clin Nutr 2025）】再次強化 ERAS 核心：非高誤吸風險之常規手術，固體食物只需術前禁食 6 小時、清流質與術前含碳水化合物飲品（CHO drink）可喝至麻醉前 2 小時，大幅降低術後胰島素阻抗與肌肉分解。",
        "【重度營養不良術前優化】接受重大腹部／上消化道或癌症手術且合併重度營養風險（如體重 6 個月掉 >10–15%、BMI <18.5、白蛋白 <3.0 g/dL 無發炎解釋、NRS-2002 >5）者，ESPEN 2025 強烈建議「寧可延後手術 7–14 天先行營養支持（ONS/EN/PN）」以顯著降低吻合口滲漏與感染。",
        "【術後早期進食常態化】大多數消化道手術（含大腸直腸吻合術後）無須等到排氣才進食！ESPEN 2025 建議術後數小時內（當日或 24h 內）即恢復由口清流質至軟質飲食或 ONS。"
      ],
      summary: "依循 2025 年 ESPEN 外科臨床營養最新修訂指引與 ERAS 照護路徑，現代消化外科營養打破傳統「術前午夜後禁食（NPO）、術後等排氣才吃」的舊規，強調代謝準備、預先復健（Prehabilitation）與術後 24 小時內早期腸道／經口進食。",
      energyTargets: [
        {
          phase: "術前優化與一般術後恢復期",
          target: "25–30 kcal/kg/day（術前重度消耗者可至 30–35 kcal/kg/day）",
          weightBasis: "實際體重（肥胖患者改採理想體重或調整體重）",
          notes: "術後前 24–48 小時以耐受度優先漸進增量；術前最後一晚給 800 mL (100g CHO)、術前 2 小時給 400 mL (50g CHO) 等滲透壓碳水飲品。",
          evidenceGrade: "ESPEN 2025 Grade A / 強共識"
        }
      ],
      proteinTargets: [
        {
          phase: "圍手術期標準蛋白質需求",
          target: "1.2–1.5 g/kg/day（重大創傷或嚴重術後併發症達 1.5 g/kg/day）",
          weightBasis: "理想體重或實際體重（依肥胖狀態校正）",
          notes: "ESPEN 2025 強調即使熱量尚未完全吃滿，也應優先確保蛋白質達 1.5 g/kg IBW 傾向以保住肌肉與促進傷口癒合。",
          evidenceGrade: "ESPEN 2025 Grade B"
        }
      ],
      routeAndTiming: [
        {
          title: "術前黃金門檻：禁食時間縮短 ＋ Prehabilitation",
          detail: "麻醉前 6 小時禁固體、麻醉前 2 小時可飲清流質與碳水飲（胃排空延遲如嚴重胃出口阻塞或使用 GLP-1 藥物者須個別調整）；重度營養不良者術前補充 7–14 天 ONS 或管灌。",
          evidenceGrade: "ESPEN 2025 Grade A"
        },
        {
          title: "術後數小時內早期進食（不須等排氣）",
          detail: "無嚴重腸阻塞或休克時，術後數小時內即開始少量啜飲或經口進食（GI 手術患者亦可依術式安全啟動）；若術後評估連續 5 天以上無法經口達標 >50% 需求，即應啟動管灌或補充靜脈營養（SPN）。",
          evidenceGrade: "ESPEN 2025 Grade A"
        },
        {
          title: "高風險患者管灌通路預留",
          detail: "預期術後長期無法由口吃足的大手術（如食道切除、全胃切除、胰十二指腸切除 Whipple），術中應主動放置鼻空腸管或空腸造瘻（NCJ）以利術後 24 小時內啟動 EN。",
          evidenceGrade: "ESPEN 2025 Grade B"
        }
      ],
      electrolytesAndFluids: [
        { item: "圍手術期目標導向輸液", target: "避免術中與術後過度靜脈輸液造成腸道水腫與腸麻痺（Ileus）", notes: "維持水腫零增加有助於提早恢復腸道蠕動並耐受早期口服。" },
        { item: "再餵食風險監測", target: "術前極度消瘦（食道癌／胃癌梗阻）者注意術後補液補磷與 Vit B1", notes: "前 3 天每日檢查血磷與鉀鎂。" }
      ],
      recommended: [
        {
          title: "消化道癌症大手術圍手術期免疫營養配方（ONS / EN）",
          detail: "針對接受重大上／下消化道癌症手術之營養不良患者，術前 5–7 天（及可續用至術後）給予含 Arginine、ω-3 脂肪酸與核苷酸之免疫調節配方，有助降低術後感染與住院天數。",
          evidenceGrade: "ESPEN 2025 Grade B",
          source: "ESPEN 2025"
        },
        {
          title: "高蛋白口服營養補充品（ONS）銜接出院後",
          detail: "即使病人看來吃得下普通稀飯，重大腸胃術後出院初期仍常熱量與蛋白不足，搭配 2 瓶/日高蛋白 ONS 可降低再入院率。",
          evidenceGrade: "ESPEN 2025 Grade A",
          source: "ESPEN 2025"
        }
      ],
      avoidOrMyths: [
        {
          title: "迷思：大腸或胃部手術後，一定要「等到放屁／排便」才可以喝水吃東西",
          detail: "強烈反對無故長期禁食（Routine prolonged NPO）等待排氣。",
          mythClarification: "ESPEN 2025 與 ERAS 實證已證明術後 24 小時內早期進食「不會」增加吻合口滲漏風險，反而能刺激腸蠕動、減少術後腸麻痺與感染。",
          evidenceGrade: "ESPEN 2025 Grade A（強烈建議早期進食）",
          source: "ESPEN 2025 / ERAS"
        },
        {
          title: "迷思：住院開刀病人一律「午夜 12 點後滴水不沾」",
          detail: "常規午夜禁食（超過 10–14 小時空腹）已被新版指引淘汰。",
          mythClarification: "長時間飢餓與口渴會加重術中低血壓、術後高血糖（胰島素阻抗）與病人焦慮；除特定胃排空障礙者外，術前 2 小時喝清流質／碳水飲品更安全舒適。",
          evidenceGrade: "ESPEN 2025 Grade A",
          source: "ESPEN 2025"
        }
      ],
      patientEducation: [
        { topic: "手術不是「生病先餓著」，術前吃對更能少住院", guidance: "術前兩週每天多補一份高蛋白點心（豆漿、蒸蛋或醫用高蛋白營養品），把體力存夠就像出國前先充飽電，傷口癒合更快。" },
        { topic: "術後「少量多餐、清淡軟質、不喝產氣濃湯」", guidance: "剛開始進食以 5–6 餐小份量進行，先吃蒸蛋、豆腐、魚肉泥等好消化的蛋白質，避開糯米、生冷、油炸與牛奶過量導致腹脹。" },
        { topic: "使用 GLP-1 瘦瘦針的病人術前務必告知團隊", guidance: "此類藥物會延緩胃排空，須依麻醉科與外科最新共識評估停藥週期與清流質延長時間，切勿隱瞞用藥。" }
      ],
      societyComparison: {
        societies: ["ESPEN Surgery Update (2025)", "ERAS Society 共識", "台灣 TSPEN / 外科加速康復實務"],
        rows: [
          {
            dimension: "術前禁食與碳水飲品",
            values: {
              "ESPEN Surgery Update (2025)": "禁固體 6 小時、清流質與 CHO 飲品可至術前 2 小時（Grade A）。",
              "ERAS Society 共識": "標準建議術前 2 小時口服含 50g CHO 飲品，減少胰島素阻抗。",
              "台灣 TSPEN / 外科加速康復實務": "多數醫學中心 ERAS 團隊已導入術前碳水飲（留意糖尿病或使用 GLP-1 延緩胃排空者需個別調整）。"
            },
            status: "consensus",
            takeaway: "三方高度一致：廢除過長的午夜禁食，改採 6h 固體 / 2h 清流質標準。"
          },
          {
            dimension: "術後早期口服／管灌",
            values: {
              "ESPEN Surgery Update (2025)": "術後數小時內即恢復口服或 EN；不因未排氣而延遲。",
              "ERAS Society 共識": "術後第 0–1 天即鼓勵口服液體／軟食並搭配咀嚼口香糖等促蠕動。",
              "台灣 TSPEN / 外科加速康復實務": "配合主治醫師術式安全評估，於術後 24 小時內儘早開始飲水與高蛋白補充。"
            },
            status: "consensus",
            takeaway: "早期進食加速腸胃恢復且不增加吻合口滲漏風險。"
          }
        ]
      },
      citations: [
        {
          society: "ESPEN",
          year: 2025,
          title: "ESPEN guideline on clinical nutrition in surgery – Update 2025",
          journalOrOrg: "Clinical Nutrition, 53, 222–261",
          doi: "10.1016/j.clnu.2025.08.029",
          url: "https://doi.org/10.1016/j.clnu.2025.08.029"
        },
        {
          society: "TSPEN 台灣靜脈暨腸道營養醫學會",
          year: 2024,
          title: "台灣外科與 ERAS 臨床營養共識教育資源",
          journalOrOrg: "TSPEN 台灣靜脈暨腸道營養醫學會",
          url: "https://www.tspen.org.tw/",
          isTaiwan: true
        }
      ]
    },
    {
      id: "liver-cirrhosis",
      domainId: "gi-hepatology",
      nameZh: "肝硬化、肝性腦病變與肌少症",
      nameEn: "Liver Cirrhosis, Hepatic Encephalopathy & Sarcopenia",
      aliases: ["Cirrhosis", "肝硬化", "肝腦病變", "HE", "BCAA", "支鏈胺基酸", "LES", "睡前點心", "腹水", "Sarcopenia", "ESPEN Liver"],
      latestUpdateYear: 2023,
      latestUpdateBadge: "ESPEN / AASLD 肝病實務指引",
      updateHighlights: [
        "【推翻傳統限制】肝性腦病變（Hepatic Encephalopathy, HE）急性與慢性期「一律禁止常規限制蛋白質」！蛋白質目標維持 1.2–1.5 g/kg/day，僅對少數頑固性蛋白質不耐症患者改採植物性蛋白＋乳製品或口服 BCAA 輔助。",
        "【去腹水體重計算基準】肝硬化有腹水／水腫時，不可直接用床邊體重乘以熱量蛋白（否則會嚴重高估），應採用「引流腹水後乾體重」或依腹水嚴重度扣除 5% / 10% / 15% 水分估算。",
        "【睡前點心（Late-Evening Snack, LES）】肝硬化患者肝醣儲存極少，一夜空腹相當於健康人挨餓 3 天，強烈建議每日睡前補充含 50g 複合碳水＋蛋白質的宵夜點心以阻斷夜間肌肉分解。"
      ],
      summary: "肝硬化患者普遍存在「加速飢餓代謝（Accelerated starvation）」與隱性肌少症。臨床核心在於「高熱量高蛋白不限蛋白、正確估算去腹水乾體重、少量多餐加睡前點心（LES）」以及適時搭配支鏈胺基酸（BCAA）與限鈉。",
      energyTargets: [
        {
          phase: "代償期或失代償期肝硬化（無過度肥胖）",
          target: "30–35 kcal/kg/day（肥胖 BMI >30 改採 25 kcal/kg 理想/調整體重）",
          weightBasis: "去腹水乾體重（Dry weight：輕/中/重度腹水各扣實際體重約 5% / 10% / 15%，雙下肢水腫再扣 1–5%）",
          notes: "切勿過度限熱量減肥（除非代償良好之代謝脂肪肝肝硬化且嚴保蛋白 1.2–1.5 g/kg）。",
          evidenceGrade: "ESPEN Grade B / AASLD 強共識"
        }
      ],
      proteinTargets: [
        {
          phase: "無營養不良之代償期 vs 營養不良／肌少症／肝腦病變",
          target: "1.2–1.5 g/kg/day（無營養不良最低 1.2；已有肌少症或失代償期需達 1.5 g/kg/day）",
          weightBasis: "去腹水乾體重或理想體重",
          notes: "即使發生 Grade I–III 肝性腦病變，仍維持 1.2–1.5 g/kg/day！若動物性紅肉誘發症狀，改以植物性大豆蛋白與乳製品替代並併用 Lactulose/Rifaximin。",
          evidenceGrade: "ESPEN Grade A（反對限蛋白）/ AASLD"
        }
      ],
      routeAndTiming: [
        {
          title: "少量多餐（每日 4–6 餐）＋ 睡前點心（LES）",
          detail: "縮短空腹超過 4–6 小時的區間；睡前 1 小時給與含約 50 g 碳水化合物（及 10–20 g 蛋白質，如全麥吐司＋豆漿／優格／肝病或高蛋白 ONS）可改善氮平衡與肌力。",
          evidenceGrade: "ESPEN Grade A / AASLD 1A"
        },
        {
          title: "食道靜脈曲張出血與鼻胃管迷思",
          detail: "非活動性出血之食道靜脈曲張並非細軟質鼻胃管（NG tube）之絕對禁忌，必要時仍可安全管灌。",
          evidenceGrade: "ESPEN Grade B"
        }
      ],
      electrolytesAndFluids: [
        { item: "鈉（Sodium，合併腹水／水腫）", target: "約 2,000 mg/day（食鹽 5 g，約 80–120 mmol/day）", notes: "不建議低於 <1,500 mg/day 的過度無鹽飲食，因為食物完全無味會讓食慾崩盤、加重營養不良！" },
        { item: "水分（Fluid）", target: "血鈉正常者「不常規限水」；僅於嚴重稀釋性低血鈉（Na <120–125 mmol/L）時限水 1,000–1,500 mL/day", notes: "單純腹水應靠利尿劑與適度限鈉，盲目限水無助消腹水。" },
        { item: "脂溶性維生素與微量元素", target: "膽汁淤積性肝病常缺 Vit D, A, K, E；酒精性肝病極易缺 Vit B1, 葉酸與鋅（Zinc）", notes: "缺鋅會惡化味覺異常與氨代謝（尿素循環障礙），可依檢驗補充。" }
      ],
      recommended: [
        {
          title: "植物性蛋白＋乳製品比例提高 ＋ 口服支鏈胺基酸（BCAA）",
          detail: "植物與奶類蛋白產氨少且含較多 BCAA 與膳食纖維（助排便降氨）；對於口服總蛋白難達標或反覆肝腦病變之失代償患者，長期口服 BCAA 顆粒/配方可改善無事件存活率與肌少症。",
          evidenceGrade: "ESPEN Grade B / AASLD",
          source: "ESPEN 2020 / AASLD"
        },
        {
          title: "維持每天順暢排便（配合 Lactulose 衛教）",
          detail: "高纖蔬果與適量飲水協助腸道排氨，減少細菌分解蛋白產氨進入血液。",
          evidenceGrade: "臨床實務標準",
          source: "AASLD / 台灣肝臟研究學會"
        }
      ],
      avoidOrMyths: [
        {
          title: "迷思：肝昏迷／肝性腦病變病人要「嚴格限制蛋白質」甚至吃素稀飯",
          detail: "強烈反對在肝性腦病變發作或恢復期長期執行低蛋白飲食（<0.8 g/kg）。",
          mythClarification: "肌肉是肝硬化患者除肝臟外最重要的「代謝血氨器官」！限制蛋白會讓肌肉快速萎縮，反而失去除氨緩衝能力使肝腦病變更容易復發。",
          evidenceGrade: "ESPEN Grade A（強烈反對限蛋白）",
          source: "ESPEN 2020 / AASLD"
        },
        {
          title: "迷思：有腹水就一定要「完全無鹽」＋「嚴格限水」",
          detail: "不建議過極端無鹽飲食（<2 g 食鹽/日）或血鈉正常時的常規限水。",
          mythClarification: "無鹽飲食極難下嚥會直接拖垮總熱量攝取；而水分在血鈉 ≥125 mmol/L 時不需硬性限制。",
          evidenceGrade: "ESPEN / AASLD 共識",
          source: "ESPEN 2020"
        }
      ],
      patientEducation: [
        { topic: "必吃的「睡前小宵夜（LES）」食譜示範", guidance: "教導睡前 30–60 分鐘固定吃一份簡單點心，例如：無糖/低糖豆漿 1 杯＋全麥吐司 1 片、或香蕉 1 根＋優格 1 盒、或半包～1 瓶營養品，保護夜間肌肉不被分解。" },
        { topic: "優先挑選「豆、奶、魚、蛋」取代肥厚紅肉", guidance: "黃豆製品、優酪乳、雞蛋與白肉魚較不容易誘發肝昏迷且好消化；烹調以天然蔥薑蒜檸檬提味取代重鹹醬油與沙茶醬。" },
        { topic: "生海鮮（生魚片／生蠔）絕對禁止", guidance: "肝硬化免疫力低下，食用生食極易感染海洋弧菌（Vibrio vulnificus）引發致命敗血症，所有魚貝肉類務必全熟。" }
      ],
      societyComparison: {
        societies: ["ESPEN Liver Disease (2020)", "AASLD Malnutrition & Sarcopenia (2021)", "台灣肝臟研究與營養實務"],
        rows: [
          {
            dimension: "肝硬化／HE 蛋白質目標",
            values: {
              "ESPEN Liver Disease (2020)": "1.2–1.5 g/kg/day（乾體重）；HE 禁止常規限蛋白（Grade A）。",
              "AASLD Malnutrition & Sarcopenia (2021)": "1.2–1.5 g/kg/day（理想/乾體重）；支持植物/乳製品蛋白與 LES。",
              "台灣肝臟研究與營養實務": "比照 1.2–1.5 g/kg/day；若合併嚴重 HE 可短暫調整蛋白來源並輔以口服 BCAA。"
            },
            status: "consensus",
            takeaway: "國際與台灣完全共識：絕對不限蛋白，改採 1.2–1.5 g/kg 與高植物/乳蛋白策略。"
          },
          {
            dimension: "睡前點心 (LES) 建議",
            values: {
              "ESPEN Liver Disease (2020)": "明確推薦含 ~50g 複合碳水之睡前點心以縮短夜間禁食。",
              "AASLD Malnutrition & Sarcopenia (2021)": "強烈推薦所有失代償肝硬化患者常規實施 LES。",
              "台灣肝臟研究與營養實務": "列為肝硬化衛教必教項目，配合台灣飲食習慣以燕麥飲、吐司或 ONS 執行。"
            },
            status: "consensus",
            takeaway: "LES 是最簡單且實證最強的護肌介入，每日皆應安排。"
          }
        ]
      },
      citations: [
        {
          society: "ESPEN",
          year: 2020,
          title: "ESPEN practical guideline on clinical nutrition in liver disease",
          journalOrOrg: "Clinical Nutrition, 39(12), 3533–3562",
          doi: "10.1016/j.clnu.2020.09.001",
          url: "https://doi.org/10.1016/j.clnu.2020.09.001"
        },
        {
          society: "AASLD",
          year: 2021,
          title: "Malnutrition, Frailty, and Sarcopenia in Patients With Cirrhosis: 2021 Practice Guidance by the AASLD",
          journalOrOrg: "Hepatology, 74(3), 1611–1644",
          url: "https://aasldpubs.onlinelibrary.wiley.com/"
        }
      ]
    },
    {
      id: "pancreatitis",
      domainId: "gi-hepatology",
      nameZh: "急性與慢性胰臟炎",
      nameEn: "Acute & Chronic Pancreatitis",
      aliases: ["Pancreatitis", "急性胰臟炎", "慢性胰臟炎", "AP", "CP", "PERT", "胰臟酵素", "MCT", "鼻胃管", "NG", "NJ", "ACG 2024", "ESPEN 2024"],
      latestUpdateYear: 2024,
      latestUpdateBadge: "ESPEN 2024 + ACG 2024 雙最新指引",
      updateHighlights: [
        "【ESPEN 2024 & ACG 2024 共同定調】輕度急性胰臟炎（Mild AP）只要腹痛緩解且不噁心嘔吐，應立即給予「早期低脂軟質固體飲食」（不須強迫先喝很多天清流質，且不須等澱粉酶 Amylase 降回正常才吃）！",
        "【重症 AP 管灌途徑】中重度急性胰臟炎若無法口服，應於 24–72 小時內啟動腸道營養（EN）；多數病患使用一般「鼻胃管（NG）」與標準聚合型配方即可安全耐受，僅有胃出口阻塞或胃餵食不耐才須換鼻空腸管（NJ）。",
        "【慢性胰臟炎（CP）新觀念】ESPEN 2024 明確指出不應再給予慢性胰臟炎病患常規「低脂飲食」（除非足量 PERT 後仍頑固脂肪瀉），應給予正常均衡脂肪搭配隨餐足量胰臟酵素（PERT）並常規篩檢骨質疏鬆。"
      ],
      summary: "2024 年 ESPEN 實務指引與美國 ACG 急性胰臟炎指引聯手推翻「讓胰臟休息就要長時間 NPO 禁食並全面打 TPN」的舊觀念：早期腸道/經口營養能保護腸黏膜屏障、大幅減少壞死性胰臟炎感染與敗血症死亡率。",
      energyTargets: [
        {
          phase: "急性胰臟炎（AP：依輕重程度調整）",
          target: "輕度依飲食耐受；中重度住院急性期約 25–30 kcal/kg/day（ICU 休克期遵循 ICU 漸進原則）",
          weightBasis: "實際體重或調整體重",
          notes: "嚴重高三酸甘油酯誘發之 AP 急性期若使用 PN，須監測 TG（通常 TG >400–1,000 mg/dL 時暫停靜脈脂肪乳劑）。",
          evidenceGrade: "ESPEN 2024"
        },
        {
          phase: "慢性胰臟炎（CP：預防吸收不良與消瘦）",
          target: "25–35 kcal/kg/day（體重過輕需補齊吸收不良熱量損耗）",
          weightBasis: "實際體重或目標體重",
          notes: "不需刻意低脂！正常脂肪比例（約總熱量 30%）配合 PERT 才能維持脂溶性維生素與體重。",
          evidenceGrade: "ESPEN 2024 Grade B"
        }
      ],
      proteinTargets: [
        {
          phase: "中重度急性胰臟炎（高分解期）",
          target: "1.2–1.5 g/kg/day",
          weightBasis: "實際體重或調整體重",
          notes: "壞死性胰臟炎蛋白質消耗極劇，應與熱量同步儘早以 EN 供應。",
          evidenceGrade: "ESPEN 2024"
        },
        {
          phase: "慢性胰臟炎（CP）",
          target: "1.0–1.5 g/kg/day",
          weightBasis: "實際體重或理想體重",
          notes: "穩定高蛋白助維持肌肉，合併胰因性糖尿病（Type 3c DM）時須兼顧低 GI 醣類分配與防低血糖。",
          evidenceGrade: "ESPEN 2024"
        }
      ],
      routeAndTiming: [
        {
          title: "輕度 AP：疼痛減輕即開始早期低脂軟質固體食",
          detail: "ACG 2024 與 ESPEN 2024 一致指出，無須等血中 Amylase/Lipase 正常或從清流質慢爬，直接試吃低脂軟質食物可安全縮短住院天數。",
          evidenceGrade: "ACG 2024 強建議 / ESPEN 2024"
        },
        {
          title: "中重度 AP：24–72 小時內早期 EN（NG 管為首選）",
          detail: "腸道營養顯著降低感染性胰臟壞死與死亡率（PN 僅保留給無法使用腸道、腸阻塞、腹腔室症候群或嚴重不耐者）。標準聚合型配方即可，無須常規昂貴元素配方（除非明顯脂肪瀉不耐受）。",
          evidenceGrade: "ESPEN 2024 Grade A / ACG 2024"
        }
      ],
      electrolytesAndFluids: [
        { item: "CP 外分泌不全之酵素補充（PERT）", target: "正餐 40,000–50,000 USP/PhEur 單位脂肪酶（點心減半 20,000–25,000）", notes: "必須隨餐分次吞服（吃第一口即吞一部分、用餐中再吞），避免嚼碎腸溶微粒。" },
        { item: "CP 脂溶性維生素與骨密度篩檢", target: "定期監測維生素 A, D, E, K、鋅與骨密度（DEXA）", notes: "補充 Vit D 與鈣質預防胰因性骨鬆。" }
      ],
      recommended: [
        {
          title: "慢性胰臟炎採「均衡脂肪 ＋ 隨餐足量 PERT」＋ 少量多餐",
          detail: "僅當調整至最大劑量 PERT 且排除小腸菌叢過度增生（SIBO）後仍持續脂肪瀉時，才考慮補充中鏈三酸甘油酯（MCT）協助吸收。",
          evidenceGrade: "ESPEN 2024",
          source: "ESPEN 2024"
        },
        {
          title: "慢性胰臟炎同時注意 Type 3c 胰因性糖尿病血糖波動",
          detail: "因同時喪失胰島素與升糖素（Glucagon），極易在控糖期間發生嚴重低血糖！需避免過激降糖，並嚴格戒酒。",
          evidenceGrade: "ESPEN 2024 臨床實務",
          source: "ESPEN 2024"
        }
      ],
      avoidOrMyths: [
        {
          title: "迷思：急性胰臟炎一定要禁食 NPO 到抽血 Amylase / Lipase 完全恢復正常",
          detail: "反對以「實驗室澱粉酶指數」作為能否進食的標準，也不應常規直接打全靜脈營養讓腸道空轉。",
          mythClarification: "2024 ACG 與 ESPEN 均強調看「臨床症狀（腹痛緩解、無噁心嘔吐）」而非抽血數字；長期禁食會導致腸黏膜萎縮與細菌移位，反而是壞死組織感染的最大元兇。",
          evidenceGrade: "ACG 2024 / ESPEN 2024 Grade A",
          source: "ACG & ESPEN 2024"
        },
        {
          title: "迷思：慢性胰臟炎終身都必須吃「極低脂飲食」與「過量高纖維」",
          detail: "不建議在慢性胰臟炎常規長期實施極低脂飲食或過高膳食纖維飲食。",
          mythClarification: "極低脂會導致熱量不足消瘦及 Vit A/D/E/K 缺乏；過多粗纖維則會吸附並抑制外源性胰臟酵素（PERT）的活性，加重脂肪瀉。",
          evidenceGrade: "ESPEN 2024 Grade B",
          source: "ESPEN 2024"
        }
      ],
      patientEducation: [
        { topic: "戒酒與戒菸是防止胰臟炎復發的最強處方", guidance: "哪怕只是偶爾小酌，酒精與菸草都是加速慢性胰臟炎惡化與胰臟癌風險的頭號推手，務必完全戒除。" },
        { topic: "慢性胰臟炎的「胰臟酵素（PERT）正確吞法」", guidance: "酵素膠囊要配合第一口食物一起吃，不可在飯前半小時空腹吞或飯後才吃；不要咬破裡面的微粒，且避免與極熱湯水同時吞服以免酵素失活。" },
        { topic: "急性胰臟炎出院初期選餐技巧", guidance: "前 2–4 週採溫和低油少量多餐（清蒸魚、嫩豆腐、去皮雞胸肉），避開豬腳、麻油雞、麻辣鍋、油炸物與高糖奶油甜點，待胃腸完全穩定後再逐步恢復正常健康油脂。" }
      ],
      societyComparison: {
        societies: ["ESPEN Pancreatitis (2024)", "ACG Acute Pancreatitis (2024)"],
        rows: [
          {
            dimension: "輕度 AP 進食啟動方式",
            values: {
              "ESPEN Pancreatitis (2024)": "一旦耐受即可於早期（不待酵素指數正常）啟動低脂軟質飲食。",
              "ACG Acute Pancreatitis (2024)": "強烈建議無噁心嘔吐與嚴重腹痛時即刻給予「早期低脂固體食物」，優於傳統清流質階梯。"
            },
            status: "consensus",
            takeaway: "2024 雙指引完全一致：別讓輕度 AP 病人餓著等驗血數字！"
          },
          {
            dimension: "中重度 AP 管灌途徑（NG vs NJ）",
            values: {
              "ESPEN Pancreatitis (2024)": "首選經鼻胃管（NG）給與標準聚合配方；僅在胃出口阻塞或 NG 不耐受時改放 NJ。",
              "ACG Acute Pancreatitis (2024)": "證實 NG 與 NJ 在安全性與感染率上等效，支持臨床簡便優先用 NG。"
            },
            status: "consensus",
            takeaway: "不再規定非放難度高的鼻空腸管不可，標準 NG 管灌即可安全救腸道。"
          }
        ]
      },
      citations: [
        {
          society: "ESPEN",
          year: 2024,
          title: "ESPEN practical guideline on clinical nutrition in acute and chronic pancreatitis",
          journalOrOrg: "Clinical Nutrition, 43(2), 395–412",
          doi: "10.1016/j.clnu.2023.12.019",
          url: "https://doi.org/10.1016/j.clnu.2023.12.019"
        },
        {
          society: "ACG (American College of Gastroenterology)",
          year: 2024,
          title: "American College of Gastroenterology Guidelines: Management of Acute Pancreatitis",
          journalOrOrg: "Am J Gastroenterol, 119(3), 419–437",
          doi: "10.14309/ajg.0000000000002645",
          url: "https://doi.org/10.14309/ajg.0000000000002645"
        }
      ]
    },
    {
      id: "ibd",
      domainId: "gi-hepatology",
      nameZh: "發炎性腸道疾病（IBD：活動期 vs 緩解期）",
      nameEn: "Inflammatory Bowel Disease (Crohn's Disease & Ulcerative Colitis)",
      aliases: ["IBD", "Crohn", "UC", "克隆氏症", "潰瘍性結腸炎", "EEN", "CDED", "ESPEN IBD", "FODMAP", "短腸症", "低渣"],
      latestUpdateYear: 2023,
      latestUpdateBadge: "ESPEN 2023 IBD 更新指引",
      updateHighlights: [
        "【ESPEN 2023 核心修正】在疾病緩解期（Remission），「不建議」盲目採取任何廣泛性排除飲食（如全面無麩質、無乳製品或長期低渣），鼓勵採地中海型多樣化抗發炎全食物並避開超加工食品與乳化劑。",
        "【活動期蛋白質需求拉高】活動期 IBD 處於高度腸道發炎與蛋白流失狀態，蛋白質應拉高至 1.2–1.5 g/kg/day；緩解期則恢復一般成人約 1.0 g/kg/day。",
        "【兒童 vs 成人 CD 誘導緩解】兒童與青少年克隆氏症（CD）強烈建議將全腸道營養（EEN）作為誘導緩解第一線治療以避開類固醇副作用；成人 CD 則多作支持或輔助療法（特定族群可搭 CDED 克隆氏症排除飲食）。"
      ],
      summary: "發炎性腸道疾病（克隆氏症 CD 與潰瘍性結腸炎 UC）的營養管理隨病程動態切換：活動期著重補正熱量蛋白與微量缺口（鐵、B12、Vit D、鋅）、視窄縮程度暫時調整質地；緩解期則強調「放寬多元健康飲食」以滋養腸道微生態，避免過度忌口造成營養不良。",
      energyTargets: [
        {
          phase: "活動期與緩解期 IBD",
          target: "30–35 kcal/kg/day（整體與健康成人相近或稍高；營養不良復健期達 35 kcal/kg/day）",
          weightBasis: "實際體重或目標理想體重（體重過輕時依目標體重補正）",
          notes: "雖然靜息能量消耗通常沒有大幅升高，但因腹痛畏食、腹瀉吸收不良與發燒發炎導致顯著負平衡。",
          evidenceGrade: "ESPEN 2023 Grade B"
        }
      ],
      proteinTargets: [
        {
          phase: "急性發作活動期（Active IBD）",
          target: "1.2–1.5 g/kg/day",
          weightBasis: "實際體重（或無脫水基準體重）",
          notes: "補償腸道黏膜滲出流失（Protein-losing enteropathy）、藥物類固醇異化分解與發炎消耗。",
          evidenceGrade: "ESPEN 2023 Grade B"
        },
        {
          phase: "緩解期（Remission IBD）",
          target: "1.0 g/kg/day（維持約 15–20% 總熱量）",
          weightBasis: "實際體重或理想體重",
          notes: "與一般健康成人相同，著重高生理價蛋白與抗發炎植物蛋白平衡。",
          evidenceGrade: "ESPEN 2023 Grade B"
        }
      ],
      routeAndTiming: [
        {
          title: "營養補充階梯：優先口服 ＋ ONS / EN",
          detail: "多數輕中度病患以口服＋ONS 即可；若口服無法滿足或有小兒/青少年 CD 誘導需求，優先選用 EN。靜脈營養（PN）僅用於腸道阻塞無法通過、高流量腸瘻管、短腸症候群或嚴重出血穿孔禁食期。",
          evidenceGrade: "ESPEN 2023 Grade A / B"
        },
        {
          title: "腸道狹窄（Stricturing CD）的質地特別處置",
          detail: "確診纖維性腸道狹窄的克隆氏症病患，應調整為「軟質、小塊、低粗纖維（Soluble-fiber friendly）」飲食或液體配方，預防未消化植物纖維造成急性腸阻塞。",
          evidenceGrade: "ESPEN 2023 GPP"
        }
      ],
      electrolytesAndFluids: [
        { item: "鐵質（缺鐵性貧血）", target: "活動期強烈建議靜脈補鐵（IV Iron）；輕度緩解期缺鐵才考慮口服鐵劑（≤100 mg 元素鐵/日）", notes: "活動期腸道發炎會使 Hepcidin 升高阻礙口服鐵吸收，且未吸收鐵劑會刺激腸黏膜與菌叢惡化。" },
        { item: "維生素 D 與鈣質", target: "常規篩檢 25(OH)D，特別是使用類固醇（>3 個月）時同步補充鈣與 Vit D", notes: "預防骨質減少與骨質疏鬆。" },
        { item: "維生素 B12 與鋅", target: "迴腸末端（Terminal ileum）發炎或切除 >20 cm 之 CD 必定期抽測 B12 並注射／高劑量補充；慢性大量腹瀉補鋅", notes: "迴腸末端是 B12 與膽鹽唯一吸收部位。" }
      ],
      recommended: [
        {
          title: "緩解期多元抗發炎飲食 ＋ 減少超加工食品（UPFs）",
          detail: "攝取充足蔬果（提供短鏈脂肪酸來源）、富含 ω-3 的魚類與特級初榨橄欖油，並減少含羧甲基纖維素（CMC）、聚山梨醇酯-80 等人工乳化劑之超加工零食。",
          evidenceGrade: "ESPEN 2023 / IOIBD 共識",
          source: "ESPEN 2023"
        },
        {
          title: "緩解期伴隨功能性腸躁症狀（IBS-like）可短程嘗試 Low-FODMAP",
          detail: "確定黏膜發炎已控制（Fecal calprotectin 正常）但仍腹脹腹瀉者，可在營養師指導下短期測試 Low-FODMAP 找出個人耐受食物後再漸進放寬。",
          evidenceGrade: "ESPEN 2023 Grade 0",
          source: "ESPEN 2023"
        }
      ],
      avoidOrMyths: [
        {
          title: "迷思：IBD 病患一輩子都只能吃白吐司、白稀飯「終生低渣飲食」",
          detail: "反對在沒有腸道狹窄的緩解期患者身上長期執行嚴格低渣或無蔬果飲食。",
          mythClarification: "ESPEN 2023 明確指出無實證顯示「特定排除飲食」能維持緩解；長期不吃纖維反而餓死腸道益生菌（減少丁酸 Butyrate 生成），更不利黏膜修復與增加微量營養素缺乏。",
          evidenceGrade: "ESPEN 2023 Grade A（反對無根據排除飲食）",
          source: "ESPEN 2023"
        },
        {
          title: "迷思：成人克隆氏症大發作吃益生菌就能替代藥物治療",
          detail: "不建議常規使用益生菌來誘導或維持克隆氏症（CD）緩解（UC 在特定情境僅有限制性輔助角色）。",
          mythClarification: "目前臨床實證顯示益生菌對 CD 治療無效，不能替代生物製劑、免疫調節劑或醫療營養療法（如 EEN）。",
          evidenceGrade: "ESPEN 2023 Grade A",
          source: "ESPEN 2023"
        }
      ],
      patientEducation: [
        { topic: "發作期 vs. 穩定期的「兩套飲食邏輯」", guidance: "發作期腹瀉絞痛時暫時採溫和軟質、少油少辣、補充電解質與高蛋白 ONS；一旦症狀穩定發炎退去，就要像剝洋蔥一樣把新鮮蔬菜、軟水果與魚豆蛋慢慢吃回來。" },
        { topic: "別為了減緩腹瀉自己不敢喝水或越吃越少", guidance: "寫「個人飲食與症狀日記」找出真正會引發不適的少數觸發食物（例如辣油、冰飲或特定乳糖），保留其他多數營養食物才不會越吃越瘦。" },
        { topic: "有迴腸切除或長段狹窄病史者留意纖維「切細去梗」", guidance: "若有腸狹窄病史，避開竹筍、芹菜老梗、金針菇、柿子與整顆玉米堅果，改成瓜果類或細碎燉煮蔬菜泥以防卡住腸道。" }
      ],
      societyComparison: {
        societies: ["ESPEN IBD Guideline (2023)", "台灣發炎性腸道疾病學會 (TSIBD) 實務"],
        rows: [
          {
            dimension: "緩解期排除飲食立場",
            values: {
              "ESPEN IBD Guideline (2023)": "Grade A 反對常規使用特定排除飲食（無單一神奇 IBD 飲食），鼓勵均衡多樣食物、少超加工品。",
              "台灣發炎性腸道疾病學會 (TSIBD) 實務": "衛教強調活動期低渣漸進放寬，緩解期逐步恢復多元飲食並篩檢鐵、Vit D 與肌少風險。"
            },
            status: "consensus",
            takeaway: "兩者共識皆是「活動期保護腸道、緩解期放寬營養多樣性」。"
          },
          {
            dimension: "缺鐵性貧血補鐵途徑",
            values: {
              "ESPEN IBD Guideline (2023)": "活動期首選靜脈補鐵（IV Iron），因腸道吸收阻斷且口服鐵刺激黏膜。",
              "台灣發炎性腸道疾病學會 (TSIBD) 實務": "中重度貧血或活動期發炎顯著時優先採靜脈鐵劑輸注。"
            },
            status: "consensus",
            takeaway: "活動期發炎指標（CRP）高時，口服鐵劑吸收極差且易造成腹痛黑便，應主動建議醫師評估 IV Iron。"
          }
        ]
      },
      citations: [
        {
          society: "ESPEN",
          year: 2023,
          title: "ESPEN guideline on Clinical Nutrition in inflammatory bowel disease",
          journalOrOrg: "Clinical Nutrition, 42(3), 352–379",
          doi: "10.1016/j.clnu.2022.12.004",
          url: "https://doi.org/10.1016/j.clnu.2022.12.004"
        },
        {
          society: "台灣發炎性腸道疾病學會 (TSIBD)",
          year: 2024,
          title: "台灣發炎性腸道疾病衛教與營養照護資源",
          journalOrOrg: "台灣發炎性腸道疾病學會 (TSIBD)",
          url: "https://www.tsibd.org.tw/",
          isTaiwan: true
        }
      ]
    }
  ]
});
