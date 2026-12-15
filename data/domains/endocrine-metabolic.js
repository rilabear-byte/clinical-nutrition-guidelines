window.CLINICAL_GUIDELINES_DOMAINS = window.CLINICAL_GUIDELINES_DOMAINS || [];
window.CLINICAL_GUIDELINES_DOMAINS.push({
  id: "endocrine-metabolic",
  nameZh: "內分泌與代謝",
  nameEn: "Endocrine & Metabolic",
  themeKey: "metabolic",
  description: "整合 2027 ADA 糖尿病照護標準（2026 年 12 月發布）、2026 台灣 DAROC 第 1 型糖尿病指引與 2025 GLP-1 減重防肌少營養聯合共識。",
  diseases: [
    {
      id: "diabetes-mnt",
      domainId: "endocrine-metabolic",
      nameZh: "糖尿病醫療營養治療（T1D / T2D MNT）",
      nameEn: "Medical Nutrition Therapy in Diabetes (T1D & T2D)",
      aliases: ["DM", "T1D", "T2D", "糖尿病", "MNT", "ADA 2027", "DAROC 2026", "MASLD", "MASH", "CGM", "GMI", "TITR", "apoB", "PREVENT", "超加工食品", "低醣", "地中海飲食", "醣類計算", "HbA1c"],
      latestUpdateYear: 2027,
      latestUpdateBadge: "2027 ADA Standards / 2026 台灣 DAROC",
      updateHighlights: [
        "【飲食型態與超加工食品】明確建議以原型食物為主，減少加工與超加工食品、紅肉、含糖飲料與精緻穀物，並正式倡議營養師 MNT 納入保險給付。",
        "【高齡蛋白質與新分類】高齡糖尿病成人（≥ 65 歲，無未透析 CKD）蛋白質建議區間擴大為 0.8–1.2 g/kg/day；糖尿病分類正式新增「營養不良相關糖尿病」。",
        "【CGM、GMI 與 TITR】確診初期即可考慮使用 CGM；正式認可 GMI 作為 HbA1c 不可靠時的替代指標（搭配 TIR 與平均血糖），並首度納入嚴格範圍時間 TITR（70–140 mg/dL，輔助評估，早期資料顯示 >50% 較具可行性）。",
        "【住院低血糖警戒】住院血糖目標維持 140–180 mg/dL，但當血糖 < 100 mg/dL 即須提早檢視調整降糖方案，並留意醫院供餐碳水過高問題。",
        "【血壓與血脂參考更新】雙藥降壓啟動門檻下修至 ≥ 140/90 mmHg，高心血管或腎病風險鼓勵收縮壓 < 120 mmHg；血脂導入 PREVENT 風險評估，明確納入 non-HDL-C 與 apoB 目標，次級預防 LDL < 55 mg/dL 並移除 ≥50% 降幅限制。",
        "【台灣 DAROC 2026】發布《2026 第 1 型糖尿病臨床照護指引》，細化營養、體重與 CGM 配合運動進食之本土指導。"
      ],
      summary: "現代糖尿病營養治療已擺脫僵化的固定三大營養素百分比，轉向「以原型食物減少超加工食品的實證飲食型態、以初始減重 5–7% 起步至 10–15% 改寫病程、並結合 CGM（GMI / TITR）與 GLP-1 / SGLT2i 保護肌肉與心腎肝器官」的個別化 MNT。",
      energyTargets: [
        {
          phase: "體重正常或目標維持（T1D / T2D）",
          target: "25–30 kcal/kg/day（依活動量調整；高齡衰弱 30 kcal/kg）",
          weightBasis: "目前實際體重（若為目標維持）或理想體重",
          notes: "營養師個別化 MNT 可穩定降低 HbA1c 約 0.3%–2.0%（ADA 2027）。",
          evidenceGrade: "ADA 2027 Grade A"
        },
        {
          phase: "合併過重／肥胖之 T2D（目標減重改寫病程）",
          target: "每日熱量赤字 500–750 kcal（通常約 1,200–1,800 kcal/day 或 20–25 kcal/kg 調整體重）",
          weightBasis: "實際體重扣減熱量缺口（搭配 BMI＋腰圍與 CKM 風險評估）",
          notes: "ADA 2027 明訂初始減重目標為基準體重 5–7%，可改善血糖血脂；≥10% 有機會誘導 T2D 緩解與改善 MASLD/OSA；≥15% 達結構性器官獲益。",
          evidenceGrade: "ADA 2027 Grade A"
        }
      ],
      proteinTargets: [
        {
          phase: "無腎臟病變之一般糖尿病成人",
          target: "1.0–1.5 g/kg/day（約佔總熱量 15–20% 以上，視減重與年齡調整）",
          weightBasis: "理想體重或實際體重",
          notes: "高齡糖尿病成人（≥ 65 歲，無未透析 CKD）依 ADA 2027 建議區間已明確擴大為 0.8–1.2 g/kg/day（恢復瘦體組織與功能時可個別化更高）；接受 GLP-1 快速減重者建議達 1.2–1.5 g/kg IBW 並搭配阻力訓練防肌少。",
          evidenceGrade: "ADA 2027 / ESPEN 共識"
        },
        {
          phase: "合併未透析慢性腎臟病（DKD G3–G5）",
          target: "0.8 g/kg/day（不建議更嚴格低蛋白 <0.8 g/kg/day）",
          weightBasis: "理想體重 IBW",
          notes: "ADA 2027 與 KDIGO 2024 均建議未透析糖腎成人蛋白維持 0.8 g/kg/day，避免過度限制導致肌肉流失，亦應避免高蛋白 >1.3 g/kg/day。",
          evidenceGrade: "ADA 2027 Grade A / KDIGO 2024"
        }
      ],
      routeAndTiming: [
        {
          title: "飲食順序與進食節律（血糖平穩技巧）",
          detail: "推廣「蔬菜（膳食纖維）→ 蛋白質／健康油脂 → 未精製全穀雜糧」進食順序，可顯著減緩餐後血糖高峰；T1D 及使用隨餐胰島素者必須掌握碳水化合物計算（Carb Counting）。",
          evidenceGrade: "ADA 2027 / DAROC 2026"
        },
        {
          title: "併用 GLP-1 / SGLT2i 之營養監測（ADA 2027 重點）",
          detail: "使用強效腸泌素藥物導致食慾驟降時，營養師須主動追蹤總蛋白與微量營養素缺口；使用 SGLT2i 採極低碳水（生酮）者須高度警覺正常血糖型酮酸中毒（euDKA）風險。",
          evidenceGrade: "ADA 2027 重點"
        },
        {
          title: "CGM（GMI / TITR）與住院血糖警戒（ADA 2027 新重點）",
          detail: "HbA1c 不可得或不可靠時，正式認可 GMI（併用 TIR 70–180 mg/dL 目標 >70% 與平均血糖）作為替代指標；TITR（70–140 mg/dL）納入輔助評估（暫無確立獨立目標，早期資料顯示 >50% 較具可行性）。住院血糖目標 140–180 mg/dL，但 <100 mg/dL 即須檢視調整治療並留意醫院供餐碳水過量問題。",
          evidenceGrade: "ADA 2027"
        }
      ],
      electrolytesAndFluids: [
        { item: "鈉（Sodium）", target: "< 2,300 mg/day（合併高血壓者 < 2,000 mg/day）", notes: "與 ADA 2027 及台灣學會指引一致。" },
        { item: "膳食纖維", target: "至少 14 g / 1,000 kcal（每日約 25–35 g）", notes: "優先從原型全穀、豆類、蔬菜與低 GI 水果獲取。" },
        { item: "維生素 B12 監測", target: "長期服用 Metformin 者應定期抽血追蹤 Vit B12", notes: "若出現貧血或周邊神經病變症狀時尤須檢查並補充（ADA 2027）。" },
        { item: "血壓與血脂核心目標（ADA 2027）", target: "BP <130/80（高 CV/CKD 風險鼓勵 SBP <120）；初級預防 LDL <100 / non-HDL <130 / apoB <90 mg/dL", notes: "血壓 ≥140/90 mmHg 即建議啟動雙藥降壓；高風險初級預防目標 LDL <70 / non-HDL <100；次級預防 LDL <55 mg/dL（移除 ≥50% 降幅門檻）。" }
      ],
      recommended: [
        {
          title: "原型食物實證飲食型態：減少超加工食品、紅肉與含糖飲",
          detail: "ADA 2027 肯定地中海、得舒（DASH）、植物性與較低碳水飲食皆能改善 HbA1c；並明確建議減少紅肉、含糖飲料、甜食、精緻穀物及加工／超加工食品，飲酒者應遵守每日建議上限。",
          evidenceGrade: "ADA 2027 Grade A",
          source: "ADA 2027"
        },
        {
          title: "T2D 合併脂肪肝（MASLD/MASH）篩檢與複合介入",
          detail: "以 FIB-4 初篩肝纖維化（<1.3 低風險；1.3–2.67 銜接 LSM ≥8.0 kPa 或 ELF ≥9.8；>2.67 轉介肝膽科），搭配減重 ≥7–10%、戒除果糖含糖飲、地中海飲食與具實證藥物（如 GLP-1 RA 或 resmetirom）。",
          evidenceGrade: "ADA 2027",
          source: "ADA 2027"
        }
      ],
      avoidOrMyths: [
        {
          title: "迷思：糖尿病人必須用固定的「55% 碳水化合物、15% 蛋白」比例開菜單",
          detail: "不建議套用一成不變的巨量營養素百分比。",
          mythClarification: "ADA 2027 重申沒有適合所有人的單一碳水/脂肪/蛋白理想比例，應依患者飲食文化、血糖目標與胰島素治療模式個別化設計。",
          evidenceGrade: "ADA 2027 Grade B",
          source: "ADA 2027"
        },
        {
          title: "迷思：服用 SGLT2 抑制劑（排糖藥）同時進行極端生酮飲食最有效",
          detail: "使用 SGLT2 抑制劑（或第 1 型糖尿病患者）強烈不建議自行採行極低碳水／生酮飲食（<50 g/day）。",
          mythClarification: "ADA 2027 與 DAROC 均警示此組合大幅增加「正常血糖酮酸中毒（Euglycemic DKA）」致命風險，極低醣介入前必須由團隊嚴密評估調整用藥。",
          evidenceGrade: "臨床安全警語",
          source: "ADA 2027 / DAROC 2026"
        }
      ],
      patientEducation: [
        { topic: "認識食物中的「隱藏糖」、超加工食品與進食順序", guidance: "教導辨識手搖飲、勾芡醬汁、精製糕點與超加工食品（ADA 2027 重點），並養成「先菜、再肉蛋豆魚、最後飯麵」的順序習慣，不必挨餓也能明顯壓低餐後兩小時血糖。" },
        { topic: "第 1 型糖友配合 CGM 與運動調整碳水", guidance: "依 2026 台灣 DAROC 指引，鼓勵善用連續血糖監測（CGM）趨勢箭頭，在有氧運動前依血糖數值提前補充 15–30 g 碳水以防延遲性低血糖。" },
        { topic: "避免靠吃「無糖餅乾」或過量堅果取代正餐", guidance: "無糖烘焙品往往仍含大量麵粉與飽和油脂，依然會讓血糖與體重上升；堅果每日以 1 湯匙（約一份油脂）為宜。" }
      ],
      societyComparison: {
        societies: ["ADA Standards of Care (2027)", "台灣 DAROC (2026 T1D / T2D)", "EASD 歐洲糖尿病學會"],
        rows: [
          {
            dimension: "碳水化合物、飲食型態與 MNT 給付",
            values: {
              "ADA Standards of Care (2027)": "無單一固定比例；明確建議減少紅肉、含糖飲與加工／超加工食品；倡議營養師 MNT 保險給付。",
              "台灣 DAROC (2026 T1D / T2D)": "配合台灣飲食文化推廣未精製全穀（Low GI）與醣類份量代換；2026 T1D 指引詳列 CGM 與碳水計算。",
              "EASD 歐洲糖尿病學會": "強調高纖低 GI、植物性全食物，較保留態度看待長期極端生酮飲食。"
            },
            status: "consensus",
            takeaway: "三方均支持個別化飲食型態與高品質高纖碳水，並一致反對含糖飲料與超加工食品。"
          },
          {
            dimension: "高齡族群與合併 DKD 之蛋白質建議",
            values: {
              "ADA Standards of Care (2027)": "高齡糖尿病成人（無未透析 CKD）建議區間擴大為 0.8–1.2 g/kg/day；未透析 DKD 維持 0.8 g/kg/day。",
              "台灣 DAROC (2026 T1D / T2D)": "初期腎病變建議 0.8 g/kg/day，同時結合護腎降糖藥（SGLT2i / GLP-1）整體照護。",
              "EASD 歐洲糖尿病學會": "同意未透析 DKD 維持 0.8 g/kg/day 原則，並著重減鹽與心血管代謝風險管理。"
            },
            status: "consensus",
            takeaway: "未透析糖腎維持 0.8 g/kg 為主軸；ADA 2027 同時將一般高齡糖尿病成人建議區間明確擴大至 0.8–1.2 g/kg 防肌少。"
          }
        ]
      },
      citations: [
        {
          society: "ADA",
          year: 2027,
          title: "Standards of Care in Diabetes—2027 (Section 5: Facilitating Positive Health Behaviors and Well-being & Summary of Revisions)",
          journalOrOrg: "Diabetes Care, 50(Suppl. 1)",
          doi: "10.2337/dc27-S005",
          url: "https://doi.org/10.2337/dc27-S005"
        },
        {
          society: "ADA",
          year: 2027,
          title: "6. Glycemic Goals, Hypoglycemia, and Hyperglycemic Crises: Standards of Care in Diabetes—2027 (GMI / TITR)",
          journalOrOrg: "Diabetes Care, 50(Suppl. 1)",
          doi: "10.2337/dc27-S006",
          url: "https://doi.org/10.2337/dc27-S006"
        },
        {
          society: "ADA",
          year: 2027,
          title: "Summary of Revisions: Standards of Care in Diabetes—2027",
          journalOrOrg: "Diabetes Care, 50(Suppl. 1)",
          doi: "10.2337/dc27-SREV",
          url: "https://doi.org/10.2337/dc27-SREV"
        },
        {
          society: "中華民國糖尿病學會 (DAROC)",
          year: 2026,
          title: "2026 第1型糖尿病臨床照護指引（非藥物照護：營養與體重篇）",
          journalOrOrg: "中華民國糖尿病學會 (DAROC)",
          url: "https://www.endo-dm.org.tw/",
          isTaiwan: true
        }
      ]
    },
    {
      id: "obesity-glp1-bariatric",
      domainId: "endocrine-metabolic",
      nameZh: "肥胖與減重治療（GLP-1 防肌少 & 減重手術）",
      nameEn: "Obesity Management: GLP-1 Therapy & Metabolic Bariatric Surgery",
      aliases: ["Obesity", "肥胖", "減重", "GLP-1", "GIP", "Semaglutide", "Tirzepatide", "肌少症", "減重手術", "Bariatric", "瘦瘦針", "微量營養素", "ADA 2027", "腰圍", "CKM"],
      latestUpdateYear: 2027,
      latestUpdateBadge: "ADA 2027 / 2025 GLP-1 營養聯合共識",
      updateHighlights: [
        "【2025 多學會聯合共識】ACLM / ASN / OMA / TOS 四大學會於 2025 年共同發布《GLP-1 肥胖治療營養優先指南》，提出 8 大核心原則以解決腸胃道副作用、營養素缺乏與快速減重伴隨的肌肉／骨質流失。",
        "【防肌少蛋白處方強化】使用強效 GLP-1（Semaglutide）或雙效 GIP/GLP-1（Tirzepatide）時，總熱量大幅下降（常掉到 1,000–1,400 kcal），更須把蛋白質提升至 1.2–1.5 g/kg 理想/調整體重並強制配搭阻力訓練。",
        "【ADA 2027 肥胖治療更新】聚焦糖尿病治療期之體重管理，明訂初始減重目標為 5%–7%，強調腰圍測量與心血管－腎臟－代謝（CKM）整合評估，重申 MNT 與運動為藥物並行的必要共同處方。"
      ],
      summary: "進入強效腸泌素藥物（GLP-1 / GIP）與代謝減重手術時代，臨床營養師的角色不再只是「算赤字讓人變瘦」，而是確保患者在低熱量攝取下「減脂不減肌、不掉骨密度、不缺維生素」，並順利度過胃腸道適應期。",
      energyTargets: [
        {
          phase: "傳統生活型態減重 / 使用 GLP-1 減重期",
          target: "每日熱量赤字 500–750 kcal（女性多落於 1,200–1,500 kcal；男性 1,500–1,800 kcal，避免長期低於 800–1,000 kcal 無監控極低熱量）",
          weightBasis: "實際體重扣減熱量缺口（或依 20–25 kcal/kg 調整體重）",
          notes: "使用 GLP-1 者常因極度沒胃口而吃太少，需反過來確保最低安全熱量與營養密度，防止基礎代謝驟降與掉髮疲倦。",
          evidenceGrade: "2025 GLP-1 Joint Advisory / ADA 2027"
        },
        {
          phase: "減重代謝手術後（袖狀胃 SG / 胃繞道 RYGB）",
          target: "術後第 1 個月約 600–800 kcal/day；3–6 個月漸增至 1,000–1,200 kcal；長期維持依目標體重",
          weightBasis: "理想體重 IBW 或調整體重",
          notes: "須嚴格遵循「清流質 → 全流質 → 半流質泥狀 → 軟質 → 固體」漸進飲食階段。",
          evidenceGrade: "ASMBS / ESPEN 減重手術指引"
        }
      ],
      proteinTargets: [
        {
          phase: "GLP-1 / GIP 藥物減重期（防肌少關鍵！）",
          target: "1.2–1.6 g/kg/day（至少 >60–80 g/day，每餐優先攝取 20–30 g 高生理價蛋白）",
          weightBasis: "理想體重 IBW 或調整體重（避免直接乘以超高實際體重導致腎負擔與過量）",
          notes: "2025 GLP-1 聯合共識指出：快速減重中有 20–40% 可能來自去脂體重（Lean mass），必須優先吃蛋白質＋每週 2–3 次阻力訓練。",
          evidenceGrade: "2025 GLP-1 Joint Advisory"
        },
        {
          phase: "減重代謝手術後",
          target: "最低 60–80 g/day（或 1.1–1.5 g/kg 理想體重）",
          weightBasis: "理想體重 IBW",
          notes: "術後初期食量極小，幾乎必須搭配乳清蛋白／高蛋白粉（Protein powder）或濃縮高蛋白 ONS 才能達標。",
          evidenceGrade: "ASMBS / ESPEN 強建議"
        }
      ],
      routeAndTiming: [
        {
          title: "減輕 GLP-1 腸胃副作用（噁心、胃食道逆流、便秘）進食策略",
          detail: "採「少量多餐、每口細嚼慢嚥、先吃蛋白質再吃菜與澱粉」、避開油炸高脂及高糖食物（會加重胃排空延遲），餐後勿立即躺臥，且維持充足水分與膳食纖維以防便秘。",
          evidenceGrade: "2025 GLP-1 Joint Advisory"
        },
        {
          title: "減重手術後「乾濕分離」進食規範",
          detail: "固體食物與液體分開（餐前 15 分鐘或餐後 30–45 分鐘再喝水），避免快速傾食症候群（Dumping syndrome）與胃部撐大嘔吐。",
          evidenceGrade: "ASMBS / 台灣肥胖醫學會共識"
        }
      ],
      electrolytesAndFluids: [
        { item: "水分攝取（GLP-1 與術後）", target: "每日至少 1,500–2,000 mL（小口多次飲用）", notes: "GLP-1 常同時抑制飢餓感與「口渴感」，極易引發脫水與便祕甚至急性腎前性損傷。" },
        { item: "減重手術後終生微量營養素補充", target: "綜合維生素礦物質（含鐵、葉酸、Zn、Cu）+ Vit B12 + Vit D (3,000 IU) + 檸檬酸鈣 (1,200–1,500 mg)", notes: "術前即應補齊缺鐵與 Vit D；術後若持續嘔吐超過 1 週務必急補 Thiamine (Vit B1) 預防魏尼克腦病變（Wernicke encephalopathy）。" }
      ],
      recommended: [
        {
          title: "「營養密度優先（Nutrient-dense）」原則 ＋ 阻力運動",
          detail: "當進食量減半時，每一口都要挑選高蛋白、高纖、富含鐵鈣與維生素的原型食物（魚、蛋、豆漿、希臘優格、深綠蔬菜），並搭配每週 150 分鐘有氧＋2–3 次肌力訓練。",
          evidenceGrade: "2025 GLP-1 Joint Advisory",
          source: "ACLM/ASN/OMA/TOS 2025"
        },
        {
          title: "減重手術前定期追蹤並矯正 baseline 營養素缺乏",
          detail: "肥胖者術前常已存在維生素 D、鐵蛋白與維生素 B12 低下，術前矯正可顯著減少術後貧血與骨鬆。",
          evidenceGrade: "ASMBS / ESPEN",
          source: "ASMBS / 台灣肥胖醫學會"
        }
      ],
      avoidOrMyths: [
        {
          title: "迷思：打了減重針就完全不用看營養師，只要吃得越少瘦越快越好",
          detail: "嚴禁在使用 GLP-1 期間採行極低熱量飢餓節食或忽略蛋白質與水分。",
          mythClarification: "吃太少且不吃蛋白會造成「肌肉與骨質流失（Sarcopenic obesity 惡化）」、膽結石風險大增、停藥後反彈體重全數變成脂肪（體脂率反而比減重前更高）。",
          evidenceGrade: "2025 GLP-1 Joint Advisory 關鍵警語",
          source: "Mozaffarian et al. 2025"
        },
        {
          title: "迷思：減重手術一年後體重穩定了，維生素就可以全部停掉不用吃",
          detail: "禁止在胃繞道或袖狀胃術後擅自停用微量營養素補充品與年度抽血追蹤。",
          mythClarification: "營養吸收面積減少與胃酸／內在因子下降是永久性改變，B12、鐵、維生素 D 與鈣缺乏常在術後 2–5 年才導致嚴重貧血或病理性骨折。",
          evidenceGrade: "ASMBS Grade A",
          source: "ASMBS / ESPEN"
        }
      ],
      patientEducation: [
        { topic: "GLP-1 用藥期間的「餐盤黃金順序」", guidance: "因為很快就飽，第一口一定要先吃肉/魚/蛋/豆腐（確保蛋白質達標），再吃蔬菜，最後才吃全穀澱粉；吃不下高熱量炸物與甜點剛好能趁機建立健康飲食習慣。" },
        { topic: "把水壺帶在身邊，定時小口喝水", guidance: "很多使用減重針的人連水都忘了喝，容易頭暈與嚴重便祕，建議設定每小時喝 150–200 mL 白開水，並多吃水溶性纖維蔬菜（木耳、秋葵、菇類）。" },
        { topic: "手術後噁心嘔吐超過兩天要立刻回診", guidance: "術後持續嘔吐會快速耗盡維生素 B1 造成不可逆神經傷害，絕對不能硬撐。" }
      ],
      societyComparison: {
        societies: ["ACLM/ASN/OMA/TOS GLP-1 共識 (2025)", "ADA Obesity in Diabetes (2027)", "台灣肥胖醫學會成人肥胖實證指引"],
        rows: [
          {
            dimension: "GLP-1 期間之蛋白質與肌肉保護",
            values: {
              "ACLM/ASN/OMA/TOS GLP-1 共識 (2025)": "明列 8 大營養優先事項：建議足量高品質蛋白（約 1.2–1.6 g/kg IBW 或至少 60–80 g/day）+ 阻力訓練防肌少與骨鬆。",
              "ADA Obesity in Diabetes (2027)": "聚焦治療期 MNT 與藥物共同處方，結合 5–7% 初始減重目標、腰圍／CKM 評估，主動監測營養不足與蛋白攝取。",
              "台灣肥胖醫學會成人肥胖實證指引": "依亞洲 BMI ≥27（肥胖）與腰圍標準治療，強調減重期維持肌肉量與長期行為維持。"
            },
            status: "consensus",
            takeaway: "2025–2027 全球共識全面升級：減重藥必須搭配高蛋白、防微量缺乏與阻力訓練。"
          },
          {
            dimension: "停藥／術後長期管理觀念",
            values: {
              "ACLM/ASN/OMA/TOS GLP-1 共識 (2025)": "重視飲食行為重建與高營養密度習慣，以降低減藥或停藥後的反彈。",
              "ADA Obesity in Diabetes (2027)": "視肥胖為慢性復發疾病，通常需長期藥物維持配合持續生活型態與 CKM 追蹤支持。",
              "台灣肥胖醫學會成人肥胖實證指引": "鼓勵跨專業團隊（醫師、營養師、運動治療）持續追蹤至少 1 年以上。"
            },
            status: "consensus",
            takeaway: "一致認定肥胖屬慢性病，長期營養師追蹤才能守住去脂體重與健康體態。"
          }
        ]
      },
      citations: [
        {
          society: "ACLM / ASN / OMA / TOS",
          year: 2025,
          title: "Nutritional priorities to support GLP-1 therapy for obesity: A joint Advisory",
          journalOrOrg: "Obesity / Am J Clin Nutr (2025)",
          doi: "10.1002/oby.24336",
          url: "https://doi.org/10.1002/oby.24336"
        },
        {
          society: "ADA",
          year: 2027,
          title: "Standards of Care in Diabetes—2027: Obesity and Weight Management for the Treatment of Diabetes",
          journalOrOrg: "Diabetes Care, 50(Suppl. 1)",
          doi: "10.2337/dc27-S008",
          url: "https://doi.org/10.2337/dc27-S008"
        },
        {
          society: "台灣肥胖醫學會 (TMASO)",
          year: 2024,
          title: "台灣成人肥胖防治實證指引與臨床照護資源",
          journalOrOrg: "台灣肥胖醫學會 / 衛福部國健署",
          url: "https://www.obesity.org.tw/",
          isTaiwan: true
        }
      ]
    }
  ]
});
