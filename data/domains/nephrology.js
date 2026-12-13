window.CLINICAL_GUIDELINES_DOMAINS = window.CLINICAL_GUIDELINES_DOMAINS || [];
window.CLINICAL_GUIDELINES_DOMAINS.push({
  id: "nephrology",
  nameZh: "腎臟疾病",
  nameEn: "Nephrology & Renal Nutrition",
  themeKey: "nephrology",
  description: "涵蓋 2026 KDIGO AKI/AKD 最新連續體指引、ESPEN 2024 住院腎病指引、KDIGO 2024 CKD 與台灣腎臟醫學會實證對照。",
  diseases: [
    {
      id: "ckd-non-dialysis",
      domainId: "nephrology",
      nameZh: "慢性腎臟病未透析（CKD Stage 3–5）",
      nameEn: "Non-Dialysis Chronic Kidney Disease (Stages 3–5)",
      aliases: ["CKD", "慢性腎臟病", "未透析", "LPD", "低蛋白飲食", "酮酸", "Ketoanalogue", "KDIGO 2024", "KDOQI", "TSN", "植物性蛋白", "限磷", "限鉀"],
      latestUpdateYear: 2024,
      latestUpdateBadge: "KDIGO 2024 / 台灣 TSN 2024–2025",
      updateHighlights: [
        "KDIGO 2024 正式從「單純限制單一營養素」轉向強調「以植物性食物為主的整體飲食型態（Plant-dominant / Mediterranean）」，在減少動物性加工肉品的同時避免過度嚴格限食導致蛋白質能量耗損（PEW）。",
        "KDIGO 2024 明確維持代謝穩定之 CKD G3–G5 未透析成人蛋白質目標為 0.8 g/kg/day（避免 >1.3 g/kg/day 高蛋白），而針對「高度配合且具意願延緩透析」之特定族群，KDOQI 2020 與台灣 TSN 仍支持嚴密監測下採 0.55–0.6 g/kg/day 或搭酮酸。",
        "高齡或衰弱（Frailty / Sarcopenia）之 CKD 患者，KDIGO 2024 明確指出不應強制低蛋白，優先維持足夠蛋白（≥0.8–1.0 g/kg）與熱量以防肌少症。"
      ],
      summary: "未透析 CKD 營養治療需在「減輕腎絲球高壓與含氮廢物堆積」及「預防蛋白質能量耗損（PEW）與肌少症」之間取得精準平衡；2024 年最新國際與台灣指引更重視植物性蛋白比例、食品添加物無機磷控制與衰弱族群放寬原則。",
      energyTargets: [
        {
          phase: "代謝穩定之 CKD Stage 3–5 成人",
          target: "25–35 kcal/kg/day（依年齡、活動度與營養狀態調整）",
          weightBasis: "理想體重 IBW 或無水腫之標準體重",
          notes: "熱量不足會導致內源性肌肉分解並升高 BUN！年長久坐者約 25–30 kcal/kg，瘦弱或活動量大者可達 30–35 kcal/kg。",
          evidenceGrade: "KDOQI 2020 (1C) / 台灣 TSN 2024"
        }
      ],
      proteinTargets: [
        {
          phase: "KDIGO 2024 一般穩定 CKD G3–G5",
          target: "0.8 g/kg/day（避免 >1.3 g/kg/day）",
          weightBasis: "理想體重 IBW",
          notes: "KDIGO 2024 考量執行度與 PEW 風險，訂 0.8 g/kg 為標準建議；但對高進展風險且願意配合營養師追蹤者，可在監測下採極低蛋白＋酮酸（0.3–0.4 g/kg + KA）。",
          evidenceGrade: "KDIGO 2024 (2C)"
        },
        {
          phase: "KDOQI 2020 / TSN 低蛋白飲食（非糖尿病 CKD 3–5）",
          target: "0.55–0.60 g/kg/day（或極低蛋白 0.28–0.43 g/kg + 酮酸）",
          weightBasis: "理想體重 IBW",
          notes: "糖尿病合併 CKD 者 KDOQI 建議較保守為 0.6–0.8 g/kg/day；若採 0.6 g/kg 必須確保熱量充足且定期追蹤白蛋白與體組成。",
          evidenceGrade: "KDOQI 2020 (1A) / TSN"
        },
        {
          phase: "高齡衰弱、肌少症或住院急性併發症",
          target: "1.0–1.2 g/kg/day（放寬低蛋白限制）",
          weightBasis: "理想體重或乾體重",
          notes: "KDIGO 2024 與 ESPEN 2024 皆強調：急性住院期間或已有明顯 PEW/衰弱時，優先救營養而非限蛋白。",
          evidenceGrade: "KDIGO 2024 Practice Point / ESPEN 2024"
        }
      ],
      routeAndTiming: [
        {
          title: "高頻率營養門診介入（MNT）",
          detail: "由受訓腎臟專科營養師提供個別化飲食計畫，是安全執行低蛋白飲食（不致熱量不足或營養不良）的必要條件；低蛋白配方（低氮點心）可有效補齊熱量缺口。",
          evidenceGrade: "KDIGO 2024 (1C) / KDOQI (1A)"
        }
      ],
      electrolytesAndFluids: [
        { item: "鈉（Sodium）", target: "< 2,000 mg/day（相當於食鹽 < 5 g/day）", notes: "有助於降血壓、減少蛋白尿並提升 RAASi/SGLT2i 藥效（KDIGO 2024 2C）。" },
        { item: "磷（Phosphorus）", target: "維持血磷正常範圍，不預設固定 mg 上限；優先削減「無機磷添加物」", notes: "無機磷吸收率達 90–100%，植物性植酸磷吸收率僅 20–50%，動物性約 40–60%。" },
        { item: "鉀（Potassium）", target: "僅於出現高血鉀或 CKD G4–G5 風險高者個別化限鉀（2,000–3,000 mg/day）", notes: "不應對血鉀正常之早期 CKD 盲目禁用蔬果，以免損失膳食纖維與鹼性負荷保護（KDIGO 2024）。" }
      ],
      recommended: [
        {
          title: "提高植物性蛋白與未過度加工全食物比例",
          detail: "以黃豆製品（豆腐、豆干、豆漿）搭配優質蛋白，植物性來源產酸負荷低且磷生物利用率較低，有助改善代謝性酸中毒。",
          evidenceGrade: "KDIGO 2024 Practice Point",
          source: "KDIGO 2024"
        },
        {
          title: "低蛋白澱粉與單元不飽和植物油補足熱量",
          detail: "善用冬粉、米粉、太白粉、蓮藕粉、西谷米等低氮澱粉及橄欖油／苦茶油，避免低蛋白飲食導致體重下降。",
          evidenceGrade: "台灣 TSN 臨床實務標準",
          source: "台灣腎臟醫學會"
        }
      ],
      avoidOrMyths: [
        {
          title: "迷思：所有 CKD 病患無論血鉀高低都要全面禁止深綠色蔬菜與水果",
          detail: "血鉀正常之 CKD 病患不應一刀切禁止所有蔬果。",
          mythClarification: "最新 KDIGO 2024 指出蔬果的鹼性負荷（減輕酸中毒）與膳食纖維（減少腸道尿毒素生成與便祕）對護腎有益；真正的限鉀重點是「避開加工低鈉鹽（氯化鉀）、濃縮菜湯肉湯、果乾與飲料」。",
          evidenceGrade: "KDIGO 2024 / KDOQI 2020",
          source: "KDIGO 2024"
        },
        {
          title: "迷思：高齡 80 歲肌少症的 CKD 阿公阿嬤仍要嚴格 0.6 g/kg 低蛋白",
          detail: "衰弱、肌少症或預期壽命受限之高齡 CKD 病患不應過度限制蛋白質。",
          mythClarification: "KDIGO 2024 明確設立例外條款：肌少症帶來的跌倒與死亡風險遠高於溫和蛋白攝取，應以足夠熱量與較寬鬆蛋白目標為先。",
          evidenceGrade: "KDIGO 2024 Practice Point",
          source: "KDIGO 2024"
        }
      ],
      patientEducation: [
        { topic: "看懂食品成分表避開「無機磷地雷」", guidance: "教導病患檢查包裝食品的「磷酸鹽、焦磷酸鈉、偏磷酸鈉」等添加物，少吃火鍋料、火腿香腸、起司醬與碳酸飲料，效果比禁吃豆腐或全穀更顯著。" },
        { topic: "低蛋白不等於少吃飯，熱量吃夠才不會傷肌肉", guidance: "叮嚀「蛋白減量、好澱粉與好油補上」，若只減少肉類卻沒補足冬粉、米苔目或植物油熱量，身體反而會分解自身肌肉讓 BUN 上升。" },
        { topic: "高鉀控制先戒「湯」與「代鹽」", guidance: "蔬菜切小段汆燙倒掉菜湯即可大幅減鉀；切勿使用含氯化鉀的「低鈉鹽 / 美味鹽」。" }
      ],
      societyComparison: {
        societies: ["KDIGO (2024 CKD 指引)", "KDOQI (2020 腎臟營養)", "台灣 TSN (2024–2025 臨床指引)"],
        rows: [
          {
            dimension: "未透析 CKD G3–G5 蛋白質",
            values: {
              "KDIGO (2024 CKD 指引)": "一般代謝穩定者 0.8 g/kg/day；避免 >1.3 g/kg/day；具意願與嚴密監測下可考量 VLPD (0.3–0.4) + 酮酸。",
              "KDOQI (2020 腎臟營養)": "非糖尿病 CKD 建議 0.55–0.60 g/kg/day（或 VLPD + 酮酸 1A 級建議）；糖尿病 CKD 採 0.6–0.8 g/kg/day。",
              "台灣 TSN (2024–2025 臨床指引)": "整合採納 0.6–0.8 g/kg/day，重視低蛋白衛教與健保事前審查配合酮酸胺基酸之臨床運用。"
            },
            status: "divergence",
            takeaway: "KDIGO 2024 將標準線定在 0.8 g/kg 以降低營養不良風險，KDOQI 2020 仍主推 0.55–0.60 g/kg 強效延緩腎衰竭；實務上需視病患營養狀態與配合度個別化選用。"
          },
          {
            dimension: "飲食型態與植物性蛋白",
            values: {
              "KDIGO (2024 CKD 指引)": "強烈推廣多吃植物性食物、減少超加工肉品與紅肉。",
              "KDOQI (2020 腎臟營養)": "指出尚無足夠證據單純認定植物性蛋白優於動物性蛋白（採開放中性）。",
              "台灣 TSN (2024–2025 臨床指引)": "鼓勵適度納入黃豆製品替代部分紅肉，兼顧高生理價蛋白與低磷負荷。"
            },
            status: "nuance",
            takeaway: "2024 之後趨勢明顯傾向鼓勵植物性與原型食物，修正過去「大豆類完全不能吃」的舊觀念。"
          }
        ]
      },
      citations: [
        {
          society: "KDIGO",
          year: 2024,
          title: "KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease",
          journalOrOrg: "Kidney International, 105(4S), S117–S314",
          doi: "10.1016/j.kint.2023.10.018",
          url: "https://doi.org/10.1016/j.kint.2023.10.018"
        },
        {
          society: "KDOQI (NKF / AND)",
          year: 2020,
          title: "KDOQI Clinical Practice Guideline for Nutrition in CKD: 2020 Update",
          journalOrOrg: "Am J Kidney Dis, 76(3 Suppl 1), S1–S107",
          doi: "10.1053/j.ajkd.2020.05.006",
          url: "https://doi.org/10.1053/j.ajkd.2020.05.006"
        },
        {
          society: "台灣腎臟醫學會 (TSN)",
          year: 2024,
          title: "臺灣慢性腎臟病臨床診療指引與腎臟營養衛教資源",
          journalOrOrg: "台灣腎臟醫學會 (TSN)",
          url: "https://www.tsn.org.tw/",
          isTaiwan: true
        }
      ]
    },
    {
      id: "chronic-dialysis",
      domainId: "nephrology",
      nameZh: "慢性透析（血液透析 HD ／ 腹膜透析 PD）",
      nameEn: "Maintenance Hemodialysis (HD) & Peritoneal Dialysis (PD)",
      aliases: ["HD", "PD", "血液透析", "腹膜透析", "洗腎", "PEW", "IDPN", "透析液葡萄糖", "乾體重"],
      latestUpdateYear: 2024,
      latestUpdateBadge: "ESPEN 2024 腎病指引 / KDOQI 2020",
      updateHighlights: [
        "ESPEN 2024 住院腎病實務指引重申：透析病患一旦進入醫院，營養風險篩檢與身體組成評估（如 BIA）為首要任務，反對因住院誤套用未透析低蛋白飲食。",
        "腹膜透析（PD）患者計算總熱量時，必須扣除透析液中約 60% 吸收之葡萄糖熱量（通常占 300–500 kcal/day），避免內臟肥胖與高三酸甘油酯。",
        "ESPEN 2024 明確界定洗腎中靜脈營養（IDPN）定位：僅用於口服營養補充（ONS）與管灌皆失敗或無法耐受的營養不良透析病患。"
      ],
      summary: "一旦進入規律血液透析（HD）或腹膜透析（PD），營養策略立即由「限蛋白」反轉為「高蛋白補足透析流失」，目標在於防治蛋白質能量耗損（PEW）、維持乾體重與管理透析間體重增加及磷鉀平衡。",
      energyTargets: [
        {
          phase: "血液透析（HD）穩定成人",
          target: "25–35 kcal/kg/day（年長者 25–30，年輕/營養不良 30–35）",
          weightBasis: "乾體重（Dry weight）或理想體重",
          notes: "透析日食慾常不佳，需留意整週平均熱量達標。",
          evidenceGrade: "KDOQI 2020 (1C) / ESPEN 2024"
        },
        {
          phase: "腹膜透析（PD）穩定成人",
          target: "飲食目標 + 透析液吸收熱量合計 25–35 kcal/kg/day",
          weightBasis: "乾體重（Dry weight）",
          notes: "須扣除透析液吸收熱量（例如 1.5% / 2.5% / 4.25% 葡萄糖液依留置時間約吸收 50–60%，常見約 300–600 kcal/day），實際「口吃熱量」常調整為 20–25 kcal/kg/day。",
          evidenceGrade: "KDOQI 2020 / TSN 共識"
        }
      ],
      proteinTargets: [
        {
          phase: "規律血液透析（HD）",
          target: "1.0–1.2 g/kg/day（住院合併高分解可至 1.2–1.5 g/kg/day）",
          weightBasis: "乾體重（Dry weight）",
          notes: "每次 HD 約流失 6–12 g 胺基酸，高通量透析器流失更多；透析當日鼓勵充足蛋白餐。",
          evidenceGrade: "KDOQI 2020 (1C) / ESPEN 2024"
        },
        {
          phase: "規律腹膜透析（PD）",
          target: "1.0–1.2 g/kg/day（腹膜炎或蛋白大量流失期應達 1.2–1.5 g/kg/day）",
          weightBasis: "乾體重（Dry weight）",
          notes: "PD 每日經腹膜流失約 5–15 g 蛋白質（發生腹膜炎時流失倍增），需特別補足高生物價蛋白。",
          evidenceGrade: "KDOQI 2020 (1C) / ESPEN 2024"
        }
      ],
      routeAndTiming: [
        {
          title: "ONS 優先於 IDPN 的階梯介入（ESPEN 2024）",
          detail: "營養不良且可安全由口進食之透析病患，應優先給與腎臟專用高熱量高蛋白 ONS（可於透析中飲用，並密切注意低血壓風險）；僅於 ONS 與 EN 皆失敗時才使用 IDPN。",
          evidenceGrade: "ESPEN 2024 強建議"
        }
      ],
      electrolytesAndFluids: [
        { item: "磷（Phosphorus）", target: "800–1,000 mg/day（重點控管磷/蛋白比 <12 mg/g 與無機磷）", notes: "不可為了降磷而減少優質蛋白質攝取，應搭配隨餐正確咀嚼／吞服磷結合劑。" },
        { item: "鉀（Potassium）", target: "HD 患者通常 2,000–3,000 mg/day；PD 患者常不易高血鉀甚至偶見低血鉀", notes: "PD 患者若血鉀正常或偏低，反而應多攝取含鉀新鮮蔬果，勿盲目照搬 HD 限鉀單張。" },
        { item: "水分與鈉", target: "鈉 <2,000–2,300 mg/day；HD 水分＝前日尿量 + 500–750 mL（兩次透析間體重增加 IDWG < 乾體重 3–5%）", notes: "PD 依超濾量（UF）與水腫狀態彈性調整，通常較 HD 寬鬆。" }
      ],
      recommended: [
        {
          title: "補充水溶性維生素（特別是 B 群、葉酸與適量 Vit C）",
          detail: "透析過程會洗出大量水溶性維生素；建議透析後補充腎臟專用 B 群與安全劑量維生素 C（一般 ≤75–90 mg/day，避免過量 Vit C 代謝成草酸堆積）。",
          evidenceGrade: "KDOQI 2020 / ESPEN 2024",
          source: "KDOQI / ESPEN"
        },
        {
          title: "高磷蛋白比篩選：選蛋白不選磷",
          detail: "優先選擇蛋白（蛋白粉/雞蛋白，幾乎不含磷）、去皮白肉與魚類，避開蛋黃過量、內臟、加工肉與奶精。",
          evidenceGrade: "臨床營養實務共識",
          source: "TSN / KDOQI"
        }
      ],
      avoidOrMyths: [
        {
          title: "迷思：洗腎病患因為血磷高，所以要「少吃肉、少吃蛋」",
          detail: "嚴禁以減少總蛋白質攝取的方式來降血磷。",
          mythClarification: "KDOQI 與 ESPEN 均警示：低白蛋白與 PEW 是透析病患死亡的強預測因子！正確作法是吃足 1.0–1.2 g/kg 高生物價蛋白，同時剔除無機磷添加劑並正確配餐服用磷結合劑。",
          evidenceGrade: "KDOQI 2020 / ESPEN 2024",
          source: "KDOQI / ESPEN 2024"
        },
        {
          title: "迷思：血液透析與腹膜透析的限鉀、限水標準完全一樣",
          detail: "不應讓腹膜透析（PD）患者比照血液透析（HD）嚴格限鉀。",
          mythClarification: "PD 為連續性清除，約 10–30% PD 患者反而出現低血鉀，過度限鉀可能加重便秘（進而阻礙腹膜透析引流管順暢）與心律不整風險。",
          evidenceGrade: "臨床照護重要區分",
          source: "KDOQI 2020 / TSN"
        }
      ],
      patientEducation: [
        { topic: "HD 病患的「乾體重與水腫控制口訣」", guidance: "控制口渴的關鍵是「先減鹽再限水」——吃得太鹹一定會口渴破功；可用含冰塊、檸檬片漱口取代大口喝水。" },
        { topic: "PD 病患留意高糖透析液帶來的隱藏熱量", guidance: "若使用高濃度葡萄糖透析液且體重上升、三酸甘油酯偏高，應減少飲食中的精製糖與油脂，保留額度給優質蛋白質與蔬菜（防便祕）。" },
        { topic: "磷結合劑「隨餐第一口吃」", guidance: "鈣片或含鋁/非鈣磷結合劑必須在進食當下（第一口或隨餐分次）嚼碎或服用，餐後一小時才吃完全無效。" }
      ],
      societyComparison: {
        societies: ["ESPEN Hospitalized Kidney (2024)", "KDOQI (2020)", "台灣 TSN 臨床實務"],
        rows: [
          {
            dimension: "HD / PD 維持期蛋白質",
            values: {
              "ESPEN Hospitalized Kidney (2024)": "住院慢性透析成人維持 1.2 g/kg/day 起（未合併急性重症分解時）；急性重症合併透析依病情上調。",
              "KDOQI (2020)": "代謝穩定之 HD 與 PD 成人皆建議 1.0–1.2 g/kg/day。",
              "台灣 TSN 臨床實務": "HD 約 1.1–1.2 g/kg/day，PD 約 1.2–1.3 g/kg/day（視腹膜蛋白流失與發炎調整）。"
            },
            status: "consensus",
            takeaway: "共識一致落於 1.0–1.2 g/kg/day 以上，確保足夠對抗透析流失。"
          },
          {
            dimension: "IDPN 靜脈營養使用定位",
            values: {
              "ESPEN Hospitalized Kidney (2024)": "列為二線救援方案：僅當 ONS 與 EN 失敗或不耐受時使用。",
              "KDOQI (2020)": "對蛋白熱量耗損且口服／腸道無法滿足者可考慮嘗試 IDPN（2C）。",
              "台灣 TSN 臨床實務": "因健保給付條件與臨床成本，優先使用高熱量腎臟 ONS，嚴重口服失敗才評估 IDPN。"
            },
            status: "consensus",
            takeaway: "口服 ONS 與 EN 永遠是第一優先，IDPN 僅作為補足手段。"
          }
        ]
      },
      citations: [
        {
          society: "ESPEN",
          year: 2024,
          title: "ESPEN practical guideline on clinical nutrition in hospitalized patients with acute or chronic kidney disease",
          journalOrOrg: "Clinical Nutrition, 43(10), 2238–2254",
          doi: "10.1016/j.clnu.2024.08.002",
          url: "https://doi.org/10.1016/j.clnu.2024.08.002"
        },
        {
          society: "KDOQI",
          year: 2020,
          title: "KDOQI Clinical Practice Guideline for Nutrition in CKD: 2020 Update",
          journalOrOrg: "Am J Kidney Dis, 76(3 Suppl 1), S1–S107",
          doi: "10.1053/j.ajkd.2020.05.006",
          url: "https://doi.org/10.1053/j.ajkd.2020.05.006"
        },
        {
          society: "台灣腎臟醫學會 (TSN)",
          year: 2024,
          title: "台灣透析與慢性腎臟病營養照護參考資料",
          journalOrOrg: "台灣腎臟醫學會 (TSN)",
          url: "https://www.tsn.org.tw/",
          isTaiwan: true
        }
      ]
    },
    {
      id: "aki-akd-crrt",
      domainId: "nephrology",
      nameZh: "急性腎損傷、AKD 與連續性透析（AKI / AKD & CRRT）",
      nameEn: "Acute Kidney Injury, Acute Kidney Disease & CRRT",
      aliases: ["AKI", "AKD", "CRRT", "KRT", "RRT", "急性腎損傷", "急性腎臟病", "連續性腎臟替代治療", "KDIGO 2026", "ESPEN 2024"],
      latestUpdateYear: 2026,
      latestUpdateBadge: "2026 KDIGO AKI/AKD 更新 + ESPEN 2024",
      updateHighlights: [
        "【2026 KDIGO 重大改版】首度將 2012 版 AKI 指引擴展為「AKI → AKD（急性腎臟病，7 天至 3 個月內）→ CKD」全連續體照護，並納入 Cystatin C 與腎損傷生物標記（C/U/B 三軸分期）及 2–3 個月追蹤規定。",
        "【2026 KDIGO 營養核心立場】明文建議「不應為了延遲啟動腎臟替代治療（RRT）而刻意限制蛋白質攝取」；腸道功能可用時一律優先採腸道營養（EN）。",
        "【ESPEN 2024 + KDIGO 2026 劑量校準】CRRT 患者因連續性胺基酸、水溶性維生素及枸櫞酸/乳酸/葡萄糖熱量交換（bioenergetic gain），須給足 1.5–2.0 g/kg 蛋白，同時密切扣除 CRRT 透析液帶來之隱藏熱量（可達數百大卡）。"
      ],
      summary: "2026 年 KDIGO AKI/AKD 新指引與 2024 年 ESPEN 住院腎病指引共同確立「急性腎損傷不等於低蛋白」的核心原則：蛋白質處方取決於患者的分解代謝程度與是否接受 KRT/CRRT，而非單看肌酸酐數值。",
      energyTargets: [
        {
          phase: "AKI / AKD 非高分解或一般病房",
          target: "20–30 kcal/kg/day（急性早期漸進，穩定期達 25–30 kcal/kg/day）",
          weightBasis: "入院前乾體重／無水腫理想調整體重（避免用嚴重積水體重計算）",
          notes: "KDIGO 2026 強調單純 AKI 本身不會大幅改變基礎熱量需求，主要依基礎重症或代謝壓力（優先採 IC 測定）。",
          evidenceGrade: "KDIGO 2026 Practice Point / ESPEN 2024"
        },
        {
          phase: "接受 CRRT 之重症 AKI 病患",
          target: "20–25 kcal/kg/day（須扣除透析液／置換液之非營養熱量！）",
          weightBasis: "入院前乾體重／基準體重",
          notes: "CRRT 若使用含葡萄糖置換液與局部枸櫞酸抗凝（RCA，2026 KDIGO 推薦首選），每日可產生約 200–500+ kcal 隱藏熱量，處方總熱量時必須扣除以免過度餵食。",
          evidenceGrade: "ESPEN 2024 / KDIGO 2026"
        }
      ],
      proteinTargets: [
        {
          phase: "非高分解、未接受 RRT 之住院 AKI",
          target: "0.8–1.0 g/kg/day（KDIGO 建議非高分解急症可至 1.0–1.2 / 1.2–1.5 g/kg 視分解狀態）",
          weightBasis: "基準無水腫體重",
          notes: "ESPEN 2024 依分解狀態分層：無高分解 0.8–1.0；合併住院內科壓力或輕度高分解 1.0–1.3 g/kg/day。絕對禁止以「延後洗腎」為由長期餓蛋白。",
          evidenceGrade: "ESPEN 2024 / KDIGO 2026"
        },
        {
          phase: "高分解住院 AKI / ICU（未接受 KRT）",
          target: "1.2–1.5 g/kg/day（小心勿盲目 >1.5–2.0 g/kg）",
          weightBasis: "基準無水腫體重",
          notes: "參考 EFFORT 試驗警示，在未洗腎的重症 AKI 給與極高蛋白（>2.0 g/kg）可能使預後惡化，故採 1.2–1.5 g/kg 漸進目標。",
          evidenceGrade: "KDIGO 2026 / ESPEN 2024"
        },
        {
          phase: "接受連續性透析（CRRT / SLED）",
          target: "1.5–2.0 g/kg/day（ESPEN 2024 訂 1.5–1.7；KDIGO 2026 訂 1.5–2.0 g/kg/day）",
          weightBasis: "基準無水腫體重",
          notes: "CRRT 每日額外流失約 10–15 g 以上胺基酸，必須提高蛋白質補充以維持正氮平衡。",
          evidenceGrade: "KDIGO 2026 Practice Point / ESPEN 2024"
        },
        {
          phase: "AKD 恢復期（出院後 7 天至 3 個月追蹤期）",
          target: "依腎功能恢復程度動態調整（0.8–1.2 g/kg/day）",
          weightBasis: "乾體重／標準體重",
          notes: "KDIGO 2026 新增 2–3 個月 AKD 門診追蹤期：若腎功能已恢復且有肌少症需補足蛋白重建；若演變為 CKD 則銜接 CKD 營養衛教。",
          evidenceGrade: "KDIGO 2026 新架構"
        }
      ],
      routeAndTiming: [
        {
          title: "腸道營養（EN）為第一線途徑",
          detail: "只要腸道功能正常，無論大人或兒童 AKI/AKD 一律優先使用腸道營養；若口服無法達成 ≥70% 目標，應於 48 小時內（依病況穩定度）啟動 EN 或補充 PN。",
          evidenceGrade: "KDIGO 2026 / ESPEN 2024"
        },
        {
          title: "管灌配方選擇原則",
          detail: "未透析且明顯高鉀高磷者可視情況使用腎臟低電解質濃縮配方；一旦啟動 CRRT 且電解質穩定或偏低，應及早切換回標準高蛋白配方（免因低磷低鉀配方造成危險性低血磷／低血鉀）。",
          evidenceGrade: "ESPEN 2024 實務建議"
        }
      ],
      electrolytesAndFluids: [
        { item: "CRRT 期間的磷、鎂、鉀", target: "極易發生「低血磷、低血鉀、低血鎂」", notes: "CRRT 連續清除小分子效率極高，常需主動經靜脈或管灌補充磷酸鹽與鉀、鎂（與多數人以為的「腎病都要限磷限鉀」完全相反）。" },
        { item: "CRRT 水溶性維生素與微量元素", target: "補充水溶性維生素（B1, B6, C, 葉酸）及硒、鋅、銅", notes: "連續濾出會導致硫胺素（B1）及微量元素快速耗竭，影響乳酸代謝與心臟功能。" },
        { item: "局部枸櫞酸抗凝（RCA）監測", target: "監測離子鈣、總鈣與鹼中毒；計入枸櫞酸約 3 kcal/g（約 100–250 kcal/day）", notes: "KDIGO 2026 推薦 CRRT 優先採 RCA，營養師計算熱量處方時需扣除此部分熱量負荷。" }
      ],
      recommended: [
        {
          title: "高風險心臟手術等特定情境之前瞻性預防觀點（KDIGO 2026）",
          detail: "KDIGO 2026 新探討在無晚期 CKD 的高風險心臟手術病患中，預防性靜脈胺基酸輸注等腎保護策略的實證角色，並重申體液與血流動力學最佳化。",
          evidenceGrade: "KDIGO 2026 新章節討論",
          source: "KDIGO 2026"
        },
        {
          title: "CRRT 專用營養監測：每日查核磷、鉀、鎂與乳酸",
          detail: "於啟動 CRRT 24 小時內即檢查配方是否含足夠磷與鉀，預防因低血磷導致呼吸器脫離困難（Weaning failure）。",
          evidenceGrade: "ESPEN 2024 強烈建議",
          source: "ESPEN 2024"
        }
      ],
      avoidOrMyths: [
        {
          title: "迷思：一看到 Creatinine 飆高變 AKI，就立刻開「低蛋白飲食 0.6 g/kg」",
          detail: "強烈反對為了延後洗腎或單看肌酸酐數值而在 AKI 急性期限制蛋白質。",
          mythClarification: "KDIGO 2026 與 ESPEN 2024 均明確禁止此作法：急性期身體處於高度分解發炎狀態，低蛋白只會加速肌肉溶解並使氮平衡更惡化、死亡率升高。",
          evidenceGrade: "KDIGO 2026 明確禁令 / ESPEN 2024",
          source: "KDIGO 2026 & ESPEN 2024"
        },
        {
          title: "迷思：正在洗 CRRT 的病人依然要給「低鉀低磷低蛋白腎病配方」",
          detail: "CRRT 病患常規繼續使用低磷低鉀配方反而非常危險。",
          mythClarification: "CRRT 24 小時連續透析會把血磷與血鉀洗到過低，導致呼吸肌無力、心律不整與免疫低下；此時應依抽血數值改回標準高蛋白高磷配方並積極補磷。",
          evidenceGrade: "ESPEN 2024 關鍵警語",
          source: "ESPEN 2024"
        }
      ],
      patientEducation: [
        { topic: "向家屬解釋「為什麼急性腎衰竭反而要吃夠蛋白質」", guidance: "急性腎損傷跟慢性腎臟病不同，身體正經歷重症發炎與修復，若刻意不給蛋白質反而會消耗病患自身的肌肉，使腎臟與全身更難恢復。" },
        { topic: "AKD 出院後 2–3 個月的飲食轉銜衛教", guidance: "依 2026 KDIGO 指引，AKI 出院後進入 3 個月的「急性腎臟病恢復觀察期」：若水腫消退、腎功能回穩，需逐漸補充均衡蛋白質恢復體力；若仍有殘存腎損，再依醫師與營養師指示調整磷鈉與蛋白。" }
      ],
      societyComparison: {
        societies: ["KDIGO AKI/AKD (2026 更新)", "ESPEN Hospitalized Kidney (2024)", "台灣臨床實務 (TSN / TSPEN)"],
        rows: [
          {
            dimension: "疾病時間軸框架",
            values: {
              "KDIGO AKI/AKD (2026 更新)": "建立 AKI (<7d) → AKD (7d–3m) → CKD 連續體，納入 Cystatin C 與損傷生物標記並規範 2–3 個月追蹤。",
              "ESPEN Hospitalized Kidney (2024)": "涵蓋住院期間所有 AKI、AKD 及 CKD 合併住院之營養評估與處方。",
              "台灣臨床實務 (TSN / TSPEN)": "導入重症 AKI 與門診 post-AKI 追蹤概念，銜接早期 CKD 衛教方案。"
            },
            status: "consensus",
            takeaway: "2026 年全面將「急性後 3 個月（AKD）」納為標準照護窗口，營養師在出院轉銜扮演關鍵角色。"
          },
          {
            dimension: "CRRT 蛋白質與能量計算",
            values: {
              "KDIGO AKI/AKD (2026 更新)": "CRRT 建議 1.5–2.0 g/kg/day；非高分解 AKI 1.2–1.5 g/kg/day，禁止用限蛋白拖延 RRT。",
              "ESPEN Hospitalized Kidney (2024)": "CRRT 建議 1.5–1.7 g/kg/day；非高分解住院 AKI 0.8–1.0（漸增至 1.3），且強調扣除 CRRT 透析液與枸櫞酸熱量。",
              "台灣臨床實務 (TSN / TSPEN)": "CRRT 臨床常設 1.5–2.0 g/kg/day，並依 RCA 枸櫞酸抗凝扣除約 150–300 kcal/day。"
            },
            status: "nuance",
            takeaway: "CRRT 皆須高蛋白 1.5–2.0 g/kg，且別忘了扣除抗凝劑枸櫞酸與葡萄糖液的隱藏熱量。"
          }
        ]
      },
      citations: [
        {
          society: "KDIGO",
          year: 2026,
          title: "KDIGO 2026 Clinical Practice Guideline for Acute Kidney Injury (AKI) and Acute Kidney Disease (AKD)",
          journalOrOrg: "Kidney Disease: Improving Global Outcomes (KDIGO)",
          url: "https://kdigo.org/guidelines/acute-kidney-injury/"
        },
        {
          society: "ESPEN",
          year: 2024,
          title: "ESPEN practical guideline on clinical nutrition in hospitalized patients with acute or chronic kidney disease",
          journalOrOrg: "Clinical Nutrition, 43(10), 2238–2254",
          doi: "10.1016/j.clnu.2024.08.002",
          url: "https://doi.org/10.1016/j.clnu.2024.08.002"
        },
        {
          society: "台灣腎臟醫學會 (TSN)",
          year: 2024,
          title: "台灣急性腎損傷與腎臟病臨床照護資源",
          journalOrOrg: "台灣腎臟醫學會 (TSN)",
          url: "https://www.tsn.org.tw/",
          isTaiwan: true
        }
      ]
    }
  ]
});
