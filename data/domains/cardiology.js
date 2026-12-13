window.CLINICAL_GUIDELINES_DOMAINS = window.CLINICAL_GUIDELINES_DOMAINS || [];
window.CLINICAL_GUIDELINES_DOMAINS.push({
  id: "cardiology",
  nameZh: "心血管與心臟衰竭",
  nameEn: "Cardiology & Heart Failure",
  themeKey: "cardiology",
  description: "納入 2026 ESC 心臟衰竭指引、2025 AHA/ACC 高血壓最新指引、2024 TSOC 台灣心衰指引與限鈉／限水實證變革。",
  diseases: [
    {
      id: "heart-failure",
      domainId: "cardiology",
      nameZh: "心臟衰竭（HF：惡病質、限鈉與限水變革）",
      nameEn: "Heart Failure (Cachexia, Sodium & Fluid Revision)",
      aliases: ["HF", "HFrEF", "HFpEF", "心臟衰竭", "心衰", "限鈉", "限水", "SODIUM-HF", "惡病質", "Cachexia", "ESC 2026", "TSOC 2024"],
      latestUpdateYear: 2026,
      latestUpdateBadge: "2026 ESC HF 更新 / 2024 台灣 TSOC",
      updateHighlights: [
        "【2026 ESC 心臟衰竭指引重點】將防治軸線大幅前移至「早期高風險預防（Stage A & B）」，強調積極控管肥胖、高血壓、糖尿病等心腎代謝（CKM）共病，並結合 SGLT2i 等藥物與均衡飲食型態延緩心室重塑。",
        "【限鈉實證變革（延續 SODIUM-HF 試驗後共識）】徹底修正「一刀切極端低鈉 <1,500 mg/day」的舊觀念！現行國際共識建議「適度減鹽（避免過量攝取，一般控制在 2,000–3,000 mg/day 內）」，因極端無鹽未見降低死亡率反而易使心衰病患食慾不振、營養不良與惡病質。",
        "【限水與台灣 TSOC 2024】不再對所有穩定慢性心衰常規一體限水，僅針對嚴重充血或明顯低血鈉者個別化限水（如 1.5–2.0 L/day）；台灣心臟學會（TSOC 2024 HFpEF 指引）亦強調減重與營養均衡對射出分率保留型心衰（HFpEF）之運動耐受力改善。"
      ],
      summary: "當代心臟衰竭（HF）營養照護的最大典範轉移，在於從過去「過度焦慮的極端限鈉限水」轉向「適度限鹽、個別化限水、全力防範心因性惡病質（Cardiac Cachexia）與管理肥胖/HFpEF 代謝共病」。",
      energyTargets: [
        {
          phase: "穩定型 HF / 避免心因性惡病質（精瘦或營養不良）",
          target: "25–30 kcal/kg/day（出現心因性惡病質/體重非自願下降 ≥5–6% 時可達 30–35 kcal/kg/day）",
          weightBasis: "乾體重（無水腫/無肺積水狀態之基準體重）",
          notes: "小心計算！水腫退掉後體重下降是正常現象，但 6 個月非刻意減重（乾體重下降 >5%）即為心因性惡病質警訊。",
          evidenceGrade: "2026 ESC / HFSA / ESPEN 實務共識"
        },
        {
          phase: "肥胖合併 HFpEF（如 BMI ≥30–35）",
          target: "適度熱量赤字（500 kcal/day 缺口，配合足夠蛋白保護肌肉）",
          weightBasis: "目前實際體重扣減缺口",
          notes: "2026 ESC 強調針對肥胖型 HFpEF，減重搭配心肺復健與代謝治療能顯著提升生活品質與活動力（但須與惡病質消瘦族群嚴格區分！）。",
          evidenceGrade: "2026 ESC HF / STEP-HFpEF 實證延伸"
        }
      ],
      proteinTargets: [
        {
          phase: "一般心衰與高齡防肌少／心因性惡病質",
          target: "1.1–1.4 g/kg/day（高分解或惡病質期目標 1.2–1.5 g/kg/day）",
          weightBasis: "乾體重（Dry weight）",
          notes: "研究顯示慢性心衰患者攝取 ≥1.1 g/kg 蛋白質與較佳存活率相關；合併未透析 CKD G4–G5 時須與腎臟科共同權衡（通常優先防惡病質或取 0.8–1.0 g/kg）。",
          evidenceGrade: "HFSA / 臨床實證共識"
        }
      ],
      routeAndTiming: [
        {
          title: "少量多餐與能量濃縮（針對早飽、喘氣易累患者）",
          detail: "心衰病患常因胃腸淤血水腫或呼吸喘而無法一次吃完整份正餐，應採每日 5–6 次少量多餐、避免餐後腹脹頂住橫膈膜，並搭配高能量密度 ONS（如 1.5–2.0 kcal/mL 濃縮配方）減少液體體積負擔。",
          evidenceGrade: "臨床營養實務標準"
        }
      ],
      electrolytesAndFluids: [
        { item: "鈉（Sodium）最新實證範圍", target: "適度限鈉 2,000–3,000 mg/day（相當於食鹽 5–7.5 g，避免 >5 g 過鹹即可；穩定輕症不強迫 <1,500 mg）", notes: "SODIUM-HF 試驗證明嚴格 <1,500 mg 未降低死亡/住院且損及適口性與熱量攝取；急性失代償肺水腫期間才短期較嚴格控制 <2,000 mg。" },
        { item: "水分（Fluid）", target: "輕中度穩定代償期「不需常規嚴格限水」；嚴重 NYHA III–IV 充血水腫或低血鈉 (<130–135 mmol/L) 才限水 1,500–2,000 mL/day（或前日尿量 + 500–700 mL）", notes: "提醒必須將「湯、稀飯、果凍、冰塊、靜脈點滴與濃縮營養品液體」計入總水分。" },
        { item: "鉀與鎂（利尿劑監測）", target: "密切依抽血調整：使用 Loop diuretics 易低血鉀低血鎂（增心律不整風險）；併用 MRA/ACEi/ARNI/SGLT2i 則留意高血鉀", notes: "未高血鉀時不需限鉀，多吃深綠蔬果與香蕉反有助補鎂補鉀。" }
      ],
      recommended: [
        {
          title: "地中海／得舒（DASH）原則為基礎的原型均衡飲食",
          detail: "2026 ESC 在 Stage A/B 早期預防與慢性期皆推薦低飽和脂肪、高蔬果全穀、富含魚類 ω-3（EPA/DHA）之飲食型態，有助降低系統性發炎。",
          evidenceGrade: "2026 ESC HF / AHA/ACC",
          source: "ESC 2026 / AHA"
        },
        {
          title: "篩檢與矯正「缺鐵性貧血（Iron Deficiency）」",
          detail: "約半數心衰病患合併缺鐵（即使尚未貧血！），會顯著惡化疲倦與運動耐受力，臨床常需團隊評估靜脈補鐵與膳食含鐵蛋白質搭配維生素 C 吸收。",
          evidenceGrade: "2026 ESC / TSOC 2024 強建議",
          source: "ESC / TSOC"
        }
      ],
      avoidOrMyths: [
        {
          title: "迷思：心臟衰竭一定要「無鹽飲食（<1,500 mg 鈉）」且「每個人都要限水 1,000 mL」",
          detail: "不建議對所有門診穩定心衰患者強制執行極端無鹽（<1,500 mg/day）或一律嚴格限水。",
          mythClarification: "2022–2026 實證（包含 SODIUM-HF 與 FRESH-UP 等研究）顯示極度限鹽無額外臨床存活獲益，反而因為食物難吃造成熱量與蛋白質攝取不足、加速肌肉萎縮；過度限水在穩定門診病患亦會導致極度口渴與腎前性氮血症。",
          evidenceGrade: "AHA/ACC 2022 調整 / 2026 ESC 實證延續",
          source: "SODIUM-HF / ESC / AHA"
        },
        {
          title: "迷思：只盯著體重機數字看，以為體重沒掉就是營養很好",
          detail: "切勿被「肺積水與下肢水腫」帶來的虛胖體重掩蓋了肌肉流失！",
          mythClarification: "心衰患者可能體重維持甚至微升（其實是水腫變嚴重），但手臂、大腿肌肉與食慾已大幅衰退，必須透過問診食量、握力、小腿圍或 BIA 評估乾體重營養狀況。",
          evidenceGrade: "臨床重要警示",
          source: "ESC / HFSA"
        }
      ],
      patientEducation: [
        { topic: "每日早晨「排空膀胱後量體重」比死算每口水更有效", guidance: "教導每天早上起床如廁後、早餐前穿輕便衣物量一次體重並記錄；若 2–3 天內體重突然增加超過 1.5–2 公斤（或伴隨腳踝腫脹、躺平喘氣），代表水分滯留，應提早回診或依醫囑調整利尿劑。" },
        { topic: "減鈉先砍「加工品與湯汁」，飯菜不用水煮無味", guidance: "80% 的過量鈉來自火鍋湯底、牛肉麵湯、肉鬆香腸、醃漬醬菜與罐頭；正常在家炒菜用少許鹽與天然蔥蒜薑醋胡椒提味，吃得下營養才是上策。" },
        { topic: "完全戒酒與避開高風險草藥／偏方", guidance: "酒精具直接心肌毒性（尤以酒精性心肌病變最忌），且部分中草藥含高鉀或甘草（類醛固酮作用致水腫），食用前應諮詢醫療團隊。" }
      ],
      societyComparison: {
        societies: ["ESC Heart Failure (2026 更新)", "AHA/ACC/HFSA (2022)", "台灣心臟學會 TSOC (2024)"],
        rows: [
          {
            dimension: "飲食限鈉建議趨勢",
            values: {
              "ESC Heart Failure (2026 更新)": "建議避免過度鹽分攝取（一般不超過 ~5g 鹽 / ~2,000 mg 鈉），反對極端無鹽損害營養，並強化 Stage A/B 早期預防生活型態。",
              "AHA/ACC/HFSA (2022)": "僅給與「避免過量鈉攝取」2a 級建議，已正式撤銷過去嚴格 <1,500 mg/day 通用標準（指出證據不足）。",
              "台灣心臟學會 TSOC (2024)": "建議適度限鹽（約 <5–6 g 食鹽/日），同時兼顧預防年長患者進食不足與肌少。"
            },
            status: "consensus",
            takeaway: "歐美與台灣共識同步退場「1,500 mg 魔咒」，改為 2,000–2,300 mg（不吃過鹹、保住營養）為主流。"
          },
          {
            dimension: "限水標準與肥胖 HFpEF 處理",
            values: {
              "ESC Heart Failure (2026 更新)": "僅重度症狀／嚴重充血／低血鈉考慮限水 1.5–2 L；強調管理 HFpEF 肥胖與代謝共病。",
              "AHA/ACC/HFSA (2022)": "僅對 Stage D 難治性充血或低血鈉給予限水之弱建議（2b），並指出多數穩定者益處不明確。",
              "台灣心臟學會 TSOC (2024)": "水腫期依前日尿量加 500–700 mL 個別限水；2024 HFpEF 指引強調減重與生活介入改善功能級數。"
            },
            status: "consensus",
            takeaway: "限水全面個別化，不再讓所有穩定門診病人忍受極端乾渴。"
          }
        ]
      },
      citations: [
        {
          society: "ESC (European Society of Cardiology)",
          year: 2026,
          title: "2026 ESC Guidelines for the Management of Heart Failure",
          journalOrOrg: "European Society of Cardiology (ESC Guidelines)",
          url: "https://www.escardio.org/Guidelines"
        },
        {
          society: "AHA / ACC / HFSA",
          year: 2022,
          title: "2022 AHA/ACC/HFSA Guideline for the Management of Heart Failure",
          journalOrOrg: "Circulation, 145(18), e895–e1032",
          doi: "10.1161/CIR.0000000000001063",
          url: "https://doi.org/10.1161/CIR.0000000000001063"
        },
        {
          society: "中華民國心臟學會 (TSOC)",
          year: 2024,
          title: "2024 Guidelines of the Taiwan Society of Cardiology for the Diagnosis and Treatment of Heart Failure with Preserved Ejection Fraction",
          journalOrOrg: "Acta Cardiologica Sinica, 40(2), 148–171",
          doi: "10.6515/ACS.202403_40(2).20240206A",
          url: "https://doi.org/10.6515/ACS.202403_40(2).20240206A",
          isTaiwan: true
        }
      ]
    },
    {
      id: "ascvd-hypertension-lipids",
      domainId: "cardiology",
      nameZh: "心血管代謝預防、高血壓與血脂異常（ASCVD）",
      nameEn: "ASCVD Prevention, Hypertension & Dyslipidemia",
      aliases: ["ASCVD", "高血壓", "Hypertension", "血脂", "LDL", "TG", "三酸甘油酯", "DASH", "地中海飲食", "得舒飲食", "AHA 2025", "植物固醇", "鉀代鹽"],
      latestUpdateYear: 2025,
      latestUpdateBadge: "2025 AHA/ACC 高血壓最新指引",
      updateHighlights: [
        "【2025 AHA/ACC 高血壓最新指引（Jones et al., Circulation/JACC 2025）】再次將營養與生活型態介入定為全階段血壓管理的「不可替代基石」，低風險 Stage 1 高血壓可優先進行 3–6 個月結構化營養師飲食與運動治療。",
        "【多元實證飲食型態並行】2025 指引不再獨尊單一菜單，正式並重 DASH、地中海飲食（Mediterranean）與魚素／植物為主（Pescatarian/Plant-forward）型態；並對無 CKD 或高血鉀風險者鼓勵攝取「含鉀鹽替代品（Potassium-enriched salt）」以雙向降壓。",
        "【台灣血脂與高血壓共識】強調降低飽和脂肪酸至 <5–7%（高膽固醇者）、嚴禁反式脂肪、減少精製糖／高果糖玉米糖漿以控管三酸甘油酯（TG），烹調推薦單元不飽和植物油（苦茶油、橄欖油、芥花油）。"
      ],
      summary: "2025 年 AHA/ACC 高血壓指引與心血管預防共識跳脫「只盯著膽固醇顆數或單純減鹽」的窄化思維，全面轉向強調整體飲食型態（DASH／地中海）、增鉀減鈉、限飽和脂肪與精製糖、以及營養師介入於早期心腎代謝風險逆轉中的核心地位。",
      energyTargets: [
        {
          phase: "體重正常之預防／維持 vs 過重合併高血壓與高血脂",
          target: "維持理想體重（25 kcal/kg）；過重／肥胖者每日減 500 kcal（目標減重 ≥5% 可顯著降血壓約 5 mmHg 與改善血脂）",
          weightBasis: "實際體重扣減熱量赤字（依亞洲 BMI 標準及腰圍評估）",
          notes: "每減重 1 公斤約可降低收縮壓 1 mmHg（AHA 2025）。",
          evidenceGrade: "2025 AHA/ACC High Blood Pressure Grade A"
        }
      ],
      proteinTargets: [
        {
          phase: "心血管與代謝預防成人",
          target: "1.0–1.2 g/kg/day（佔總熱量約 15–20%）",
          weightBasis: "理想體重或實際體重",
          notes: "蛋白質來源選擇決定心血管風險：優先選擇黃豆與豆類、魚類（每週至少 2 次富含 ω-3 脂肪魚類）及去皮家禽，顯著減少紅肉與加工肉品。",
          evidenceGrade: "2025 AHA/ACC / AHA Dietary Guidance"
        }
      ],
      routeAndTiming: [
        {
          title: "多學科營養師（RDN）轉介介入（AHA 2025）",
          detail: "2025 高血壓指引明確支持於初級照護端由營養師執行結構化 DASH／減鈉／體重管理衛教；對高三酸甘油酯（TG >500 mg/dL）者應立即檢視並完全戒除酒精與精製含糖飲。",
          evidenceGrade: "2025 AHA/ACC Class 1"
        }
      ],
      electrolytesAndFluids: [
        { item: "鈉（Sodium）", target: "理想目標 <1,500 mg/day（對照一般成人最高不超過 <2,300 mg/day；每減 1,000 mg 鈉可顯著降壓）", notes: "針對高血壓病人，減鈉降壓效果明確（不同於慢性心衰不主張無差別極低鈉，高血壓與中風預防減鈉效益極強！）。" },
        { item: "鉀（Potassium）", target: "高血壓無腎損風險者建議增加膳食鉀至 3,500–5,000 mg/day（蔬菜、水果、豆類與高鉀植物性食物）", notes: "2025 AHA/ACC 支持高血壓成人無腎臟病／未服保鉀藥者可考慮「含鉀低鈉鹽（如 25–30% KCl 取代 NaCl）」降低中風與心血管死亡風險。" },
        { item: "飽和脂肪酸與反式脂肪", target: "高 LDL-C / ASCVD 者飽和脂肪 <5–7% 總熱量（一般預防 <10%）；反式脂肪趨近於 0%", notes: "以單元及多元不飽和脂肪酸（橄欖油、苦茶油、芥花油、堅果、深海魚）取代動物油、椰子油及棕櫚油。" },
        { item: "水溶性膳食纖維與植物固醇", target: "總纖維 25–35 g/day（含 5–10 g 以上水溶性纖維：燕麥 β-葡聚糖、洋車前子、豆類、秋葵木耳）；植物固醇每日 2 g 可降 LDL-C 約 8–10%", notes: "水溶性纖維在腸道結合膽酸促進膽固醇排出。" }
      ],
      recommended: [
        {
          title: "DASH 得舒飲食 ＋ 地中海飲食本土化執行",
          detail: "每日足量 4–5 份蔬菜＋3–4 份水果（糖尿病者控制水果 2 份）、全穀雜糧取代白飯麵、無鹽堅果種子、低脂乳品及每週 ≥2 次深海魚。",
          evidenceGrade: "2025 AHA/ACC Class 1",
          source: "AHA/ACC 2025"
        },
        {
          title: "酒精減量或完全戒除",
          detail: "2025 AHA/ACC 建議最理想為戒酒；若飲酒則女性 ≤1 標準杯/日、男性 ≤2 標準杯/日（高三酸甘油酯者需完全禁酒）。",
          evidenceGrade: "2025 AHA/ACC Class 1",
          source: "AHA/ACC 2025"
        }
      ],
      avoidOrMyths: [
        {
          title: "迷思：降膽固醇只要「完全不吃蛋黃跟海鮮」，油炸餅乾植物油沒關係",
          detail: "飲食中「飽和脂肪、反式脂肪與精製糖」對血脂的影響遠大於食物本身的膽固醇！",
          mythClarification: "真正推升壞膽固醇（LDL-C）的是豬油、牛油、肥肉、奶油、椰子油／棕櫚油（常見於奶精與酥皮糕餅）及反式脂肪；而蛋黃、蝦貝類等飽和脂較低之原型食物適量攝取對健康人影響有限（但糖尿病或嚴重高膽固醇血症仍宜節制蛋黃頻率）；高三酸甘油酯更與「含糖飲料、精緻澱粉、過量水果與酒精」密切相關。",
          evidenceGrade: "AHA Dietary Guidance / 台灣血脂指引",
          source: "AHA / 台灣血脂及動脈硬化學會"
        },
        {
          title: "迷思：所有高血壓患者都可以安心買超市的「含鉀低鈉鹽」來炒菜",
          detail: "合併慢性腎臟病（CKD G3–G5）、少尿或正服用保鉀利尿劑／ACEi／ARB 者不可自行使用鉀鹽替代品！",
          mythClarification: "2025 AHA/ACC 明確設有安全例外條款：雖然鉀鹽對一般高血壓極佳，但腎排鉀功能受損者使用會誘發致命性高血鉀。",
          evidenceGrade: "2025 AHA/ACC 安全警語",
          source: "AHA/ACC 2025"
        }
      ],
      patientEducation: [
        { topic: "看清「植物油也有壞油」——避開棕櫚油與椰子油陷阱", guidance: "很多素食餅乾、泡麵、奶精與植脂末標榜「純植物油」，其實用的是飽和脂肪酸高達 50–90% 的棕櫚油或椰子油！炒菜請選橄欖油、苦茶油、芥花油或玄米油。" },
        { topic: "控三酸甘油酯（TG）看「糖跟酒」而不是只戒肥肉", guidance: "若抽血 TG 很高但 LDL 正常，關鍵元兇通常是手搖含糖飲、果汁、麵包甜點、白飯過量與喝酒，戒除含糖飲料兩週內 TG 常能顯著下降。" },
        { topic: "外食得舒（DASH）三步驟", guidance: "① 便當白飯換五穀／糙米（或減半） ② 夾兩格不同顏色深綠與菇類蔬菜 ③ 主菜選滷豆腐／烤魚／去皮白斬雞（過水去滷汁），避開炸排骨與淋肉燥。" }
      ],
      societyComparison: {
        societies: ["AHA/ACC High Blood Pressure (2025)", "ESC CVD Prevention / Dyslipidemia", "台灣血脂及動脈硬化學會 / 高血壓指引"],
        rows: [
          {
            dimension: "高血壓飲食型態與鈉鉀管理",
            values: {
              "AHA/ACC High Blood Pressure (2025)": "Class 1 推薦 DASH / 地中海飲食；減鈉 (<1,500–2,300 mg)；無腎病風險者可推廣鉀鹽替代品與增鉀飲食。",
              "ESC CVD Prevention / Dyslipidemia": "建議食鹽 <5 g/day（鈉 <2,000 mg）、多植物性飲食、地中海飲食預防 ASCVD。",
              "台灣血脂及動脈硬化學會 / 高血壓指引": "推廣台灣版得舒飲食、S-ABCDE 原則（限鹽 <6 g/d、限酒、減重、戒菸、運動）與國產苦茶油/植物油應用。"
            },
            status: "consensus",
            takeaway: "2025 AHA/ACC 最新明確肯定「鉀替代鹽」角色（須先確認無 CKD），其餘整體飲食方向高度一致。"
          },
          {
            dimension: "飽和脂肪酸與血脂控制上限",
            values: {
              "AHA/ACC High Blood Pressure (2025)": "配合 AHA 建議飽和脂肪 <6%–10%（高風險 <6%）。",
              "ESC CVD Prevention / Dyslipidemia": "建議飽和脂肪 <10% 總熱量，高 LDL 者更嚴格並排除反式脂肪。",
              "台灣血脂及動脈硬化學會 / 高血壓指引": "高膽固醇血症／ASCVD 病患建議飽和脂肪 <5–7%，並強化水溶性纖維與減精緻糖控 TG。"
            },
            status: "consensus",
            takeaway: "均聚焦減少飽和脂與反式脂，而非單純計算食物膽固醇 mg 數。"
          }
        ]
      },
      citations: [
        {
          society: "AHA / ACC / Multisociety",
          year: 2025,
          title: "2025 AHA/ACC/AANP/AAPA/ABC/ACCP/ACPM/AGS/AMA/ASPC/NMA/PCNA/SGIM Guideline for the Prevention, Detection, Evaluation, and Management of High Blood Pressure in Adults",
          journalOrOrg: "Circulation / JACC (2025)",
          doi: "10.1161/CIR.0000000000001356",
          url: "https://doi.org/10.1161/CIR.0000000000001356"
        },
        {
          society: "台灣血脂及動脈硬化學會 (TSLA)",
          year: 2024,
          title: "台灣高血脂與心血管預防臨床指引及衛教資源",
          journalOrOrg: "台灣血脂及動脈硬化學會",
          url: "https://www.tsla.org.tw/",
          isTaiwan: true
        }
      ]
    }
  ]
});
