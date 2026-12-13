window.CLINICAL_GUIDELINES_DOMAINS = window.CLINICAL_GUIDELINES_DOMAINS || [];
window.CLINICAL_GUIDELINES_DOMAINS.push({
  id: "critical-care",
  nameZh: "重症醫學",
  nameEn: "Critical Care & ICU",
  themeKey: "critical",
  description: "聚焦 ICU 急性期與恢復期代謝變化、敗血症休克早期漸進式營養與實證迷思辨析。",
  diseases: [
    {
      id: "icu-critically-ill",
      domainId: "critical-care",
      nameZh: "ICU 危重病患（急性期 vs 恢復期）",
      nameEn: "Adult Critically Ill Patients (ICU)",
      aliases: ["ICU", "重症", "加護病房", "危重病", "EN", "PN", "SPN", "Glutamine", "EFFORT", "NUTRIREA", "熱量債", "TSPEN"],
      latestUpdateYear: 2023,
      latestUpdateBadge: "ESPEN 2023 實務修訂版 / ASPEN 2022",
      updateHighlights: [
        "強調「急性期低熱量漸進給與（Start low, go slow）」：ICU 第 1–3 天避免全額餵食（<70% 能量消耗），Day 3–7 才逐步達標 80–100%，降低高血糖與再餵食症候群風險。",
        "高蛋白質迷思修正（參考 EFFORT Protein / NUTRIREA-3 等大型試驗）：不建議在急性早期一味衝高蛋白質（>2.0 g/kg），對合併 AKI 未透析者尤須謹慎，建議逐步達 1.3 g/kg/day。",
        "ESPEN 2023 建議優先以間接熱量測定法（Indirect Calorimetry, IC）測定能量消耗，無 IC 時則採體重估算（20–25 kcal/kg/day）。"
      ],
      summary: "重症病患急性早期處於內源性高分解與自噬反應期，當代國際指引已從「越早吃滿越好」轉向「前 48–72 小時低熱量滋養／漸進達標」，並於穩定期與康復期再提升熱量與蛋白質以促進肌力恢復。",
      energyTargets: [
        {
          phase: "急性早期（ICU Day 1–2 / 3）",
          target: "10–15 kcal/kg/day（或 <70% 實測 EE）",
          weightBasis: "實際體重 ABW（肥胖 BMI >30 改採調整體重或 IBW）",
          notes: "避免急性早期過度餵食（overfeeding），考量內源性葡萄糖生成，採低熱量漸進啟動。",
          evidenceGrade: "ESPEN Grade B / 強共識"
        },
        {
          phase: "急性晚期至穩定期（Day 3–7）",
          target: "20–25 kcal/kg/day（逐步達 80–100% EE）",
          weightBasis: "實際體重 ABW（BMI >30 依 ESPEN 用調整體重；ASPEN 用 11–14 kcal/kg ABW 或 22–25 kcal/kg IBW）",
          notes: "優先使用間接熱量測定（IC）校準；使用 Propofol 鎮靜時須扣除脂質熱量（1.1 kcal/mL）。",
          evidenceGrade: "ESPEN Grade 0 / ASPEN 2022"
        },
        {
          phase: "恢復期／離床復健期（Post-ICU）",
          target: "25–30 kcal/kg/day（部分可達 30–35 kcal/kg）",
          weightBasis: "實際體重或目標乾體重",
          notes: "急性發炎消退進入合成代謝期，搭配物理復健以修復肌肉流失。",
          evidenceGrade: "ESPEN 臨床實務共識"
        }
      ],
      proteinTargets: [
        {
          phase: "急性早期（Day 1–3）",
          target: "0.8–1.0 g/kg/day（漸進增量）",
          weightBasis: "實際體重（BMI >30 採理想體重 IBW 或去脂體重估算）",
          notes: "不強求第 1–2 天即達全額蛋白；ESPEN 2023 強調逐步進展以避免尿素負荷過高。",
          evidenceGrade: "ESPEN Grade 0"
        },
        {
          phase: "穩定期（Day 4 起）",
          target: "1.2–1.3 g/kg/day",
          weightBasis: "實際體重（BMI 30–50：ASPEN 建議 2.0 g/kg IBW；BMI >50：2.5 g/kg IBW）",
          notes: "ESPEN 建議漸進達 1.3 g/kg/day；ASPEN 2022 認為 1.2–2.0 g/kg 之間未見高劑量額外存活優勢。",
          evidenceGrade: "ESPEN Grade 0 / ASPEN 2022"
        },
        {
          phase: "康復期與肌肉重建期",
          target: "1.3–1.5 g/kg/day（嚴重創傷/燒傷可更高）",
          weightBasis: "實際體重或調整體重",
          notes: "轉出 ICU 後常因拔管後吞嚥障礙導致攝取不足，需主動銜接 ONS。",
          evidenceGrade: "ESPEN GPP / 臨床共識"
        }
      ],
      routeAndTiming: [
        {
          title: "早期腸道營養（Early EN）啟動時機",
          detail: "血流動力學穩定且腸道功能完整時，應於入住 ICU 後 24–48 小時內啟動早期 EN（優先於早期 PN 或延遲進食）。",
          evidenceGrade: "ESPEN Grade B"
        },
        {
          title: "補充性靜脈營養（SPN）介入時機",
          detail: "若 EN 無法滿足目標且處於低營養風險，不急於前 3 天加用 PN；通常於 Day 4–7 依個案耐受度評估啟動 SPN（營養不良高風險者可於 Day 3–4 評估）。",
          evidenceGrade: "ESPEN Grade 0 / ASPEN 2022"
        },
        {
          title: "胃殘餘量（GRV）與促蠕動劑",
          detail: "胃殘餘量 >500 mL/6 小時才視為需暫停或調整 EN 之警訊；出現胃排空延遲優先給與靜脈 Metoclopramide 或 Erythromycin，仍無法改善則改採幽門後餵食。",
          evidenceGrade: "ESPEN Grade B"
        }
      ],
      electrolytesAndFluids: [
        { item: "再餵食症候群監測（K / Mg / P）", target: "每日至少監測 1 次（高風險前 72h 每 6–12h），低血磷（<0.65 mmol/L 或下降 >0.16）即應減量熱量 48h", notes: "低營養風險者啟動餵食時補充 Thiamine 100–300 mg/day 至少 3 天。" },
        { item: "血糖控制目標", target: "140–180 mg/dL (7.8–10 mmol/L)", notes: "避免 <110 mg/dL 嚴格控糖導致致命性低血糖（ESPEN Grade A）。" }
      ],
      recommended: [
        {
          title: "高營養風險病患及早啟動營養評估（NRS-2002 / NUTRIC / GLIM）",
          detail: "入 ICU 48 小時內完成營養風險篩檢，辨識重度營養不良或肌少症患者，縮短術後與插管前空窗期。",
          evidenceGrade: "ESPEN GPP / TSPEN 共識",
          source: "ESPEN 2023 / TSPEN"
        },
        {
          title: "富含 EPA/DHA 之魚油脂肪乳劑（用於需 PN 者）",
          detail: "若必須使用靜脈營養，含魚油（ω-3）之混合脂質乳劑（如 SMOF）較純大豆油 LCT 更有助於調節發炎與減少感染風險。",
          evidenceGrade: "ESPEN Grade 0",
          source: "ESPEN 2023"
        },
        {
          title: "有明確缺乏證據時精準補充微量營養素",
          detail: "CRRT 患者補充足量水溶性維生素與微量元素；有維生素 D 低下（<12.5 ng/mL）或燒傷創傷缺鋅/硒者，依檢驗結果針對性補充。",
          evidenceGrade: "ESPEN Grade 0",
          source: "ESPEN 2023"
        }
      ],
      avoidOrMyths: [
        {
          title: "迷思：重症病人越早衝高蛋白質（>2.0 g/kg）越能保住肌肉",
          detail: "不建議在 ICU 急性早期常規給與超高劑量蛋白質（>1.5–2.0 g/kg/day）。",
          mythClarification: "EFFORT Protein 大型隨機試驗顯示高蛋白（≥2.2 g/kg）並未改善存活率，且在合併 AKI 與多重器官衰竭族群中反而可能增加死亡率與尿素負荷。",
          evidenceGrade: "ESPEN 2023 實證修正 / ASPEN 2022",
          source: "ESPEN 2023 & EFFORT Trial"
        },
        {
          title: "迷思：ICU 病患一律常規靜脈補充 Glutamine（麩醯胺酸）",
          detail: "不建議在一般 ICU 重症、休克、多重器官衰竭或肝腎功能不全病患常規使用高劑量 IV 或 EN Glutamine。",
          mythClarification: "REDOXS 與 Meta-analysis 證實早期高劑量 Glutamine 無法降低死亡率，在器官衰竭患者中甚至增加死亡風險（僅單純嚴重燒傷/創傷在特定條件下可短程考量）。",
          evidenceGrade: "ESPEN Grade A（強烈反對）",
          source: "ESPEN 2023"
        },
        {
          title: "迷思：常規給與高劑量抗氧化雞尾酒（高劑量 Vit C / Se）",
          detail: "在無確認缺乏的情況下，不建議常規靜脈注射高劑量抗氧化微量營養素或大劑量維生素 C。",
          mythClarification: "LOVIT 試驗顯示敗血症患者給與高劑量 IV Vitamin C 未改善預後且可能增加風險，故 2023 指引明確反對常規大劑量單一抗氧化療法。",
          evidenceGrade: "ESPEN Grade A（強烈反對）",
          source: "ESPEN 2023"
        }
      ],
      patientEducation: [
        { topic: "向家屬說明「為什麼前兩天沒有馬上灌滿」", guidance: "向家屬解釋急性期身體處於高壓發炎狀態、會自行釋放能量，前 2–3 天採取「少量漸進啟動」是為了保護腸道與避免血糖飆升，並非沒照顧營養。" },
        { topic: "拔管後與轉出加護病房的銜接飲食", guidance: "拔管後常有喉嚨痛、吞嚥肌力不足或食慾極差，建議優先選擇質地滑順的高蛋白濃湯、蒸蛋或醫用高蛋白口服營養補充品（ONS），少量多餐（每日 5–6 餐）。" },
        { topic: "配合復健才能真正長回肌肉", guidance: "單靠喝高蛋白無法在臥床下重建肌肉，出院前與返家後需搭配床邊阻力訓練或復健運動，營養才能有效轉化為肌力。" }
      ],
      societyComparison: {
        societies: ["ESPEN (2023 修訂版)", "ASPEN (2022 更新)", "台灣 TSPEN 實務共識"],
        rows: [
          {
            dimension: "急性期熱量目標",
            values: {
              "ESPEN (2023 修訂版)": "Day 1–3 低熱量 (<70% EE)；Day 3–7 漸進至 80–100% EE (約 20–25 kcal/kg)，優先採 IC 實測。",
              "ASPEN (2022 更新)": "前 7–10 天建議 12–25 kcal/kg/day；不建議急性早期強迫補足熱量債。",
              "台灣 TSPEN 實務共識": "採納漸進式目標：前 3 天約 15–20 kcal/kg 起步，穩定後達 25 kcal/kg；重視血糖與再餵食監測。"
            },
            status: "consensus",
            takeaway: "兩大國際學會與台灣共識高度一致：急性早期皆採低熱量漸進，反對初期過度餵食。"
          },
          {
            dimension: "蛋白質目標",
            values: {
              "ESPEN (2023 修訂版)": "急性期逐步增量至 1.3 g/kg/day（肥胖採調整或理想體重）。",
              "ASPEN (2022 更新)": "1.2–2.0 g/kg/day（指出 >1.5 g/kg 之高劑量未證實額外臨床獲益）。",
              "台灣 TSPEN 實務共識": "一般重症 1.2–1.5 g/kg/day，合併 CRRT 時可調升至 1.5–2.0 g/kg/day。"
            },
            status: "nuance",
            takeaway: "ASPEN 上限給到 2.0 g/kg，ESPEN 2023 則較保守集中在 1.3 g/kg，並明文提醒勿盲目衝高蛋白。"
          },
          {
            dimension: "補充性靜脈營養 (SPN) 時機",
            values: {
              "ESPEN (2023 修訂版)": "若 EN 不足，建議於 Day 4–7 依個案評估啟動 SPN（避免過早於前 3 天全額 PN）。",
              "ASPEN (2022 更新)": "在 EN 達標 60–70% 以下時，高營養風險者可考慮早期 SPN，低風險者可觀察至 Day 7。",
              "台灣 TSPEN 實務共識": "以全腸道為優先，若第 4–7 天 EN 仍 <60% 目標則加上 SPN。"
            },
            status: "nuance",
            takeaway: "低營養風險者皆不急於前 3 天啟動 PN；高營養不良風險者需提前至 Day 3–4 評估。"
          },
          {
            dimension: "Glutamine 靜脈補充",
            values: {
              "ESPEN (2023 修訂版)": "Grade A 強烈反對常規使用（除少數無器官衰竭的單純燒傷/創傷）。",
              "ASPEN (2022 更新)": "不建議常規於全靜脈營養或腸道營養中添加 Glutamine。",
              "台灣 TSPEN 實務共識": "遵循實證，休克、肝腎衰竭及多器官衰竭者禁用常規高劑量 Glutamine。"
            },
            status: "consensus",
            takeaway: "三方完全一致：不再常規使用 Glutamine，避免增加死亡風險。"
          }
        ]
      },
      citations: [
        {
          society: "ESPEN",
          year: 2023,
          title: "ESPEN practical and partially revised guideline: Clinical nutrition in the intensive care unit",
          journalOrOrg: "Clinical Nutrition, 42(9), 1671–1689",
          doi: "10.1016/j.clnu.2023.07.011",
          url: "https://doi.org/10.1016/j.clnu.2023.07.011"
        },
        {
          society: "ASPEN",
          year: 2022,
          title: "Guidelines for the provision of nutrition support therapy in the adult critically ill patient",
          journalOrOrg: "JPEN J Parenter Enteral Nutr, 46(1), 12–41",
          doi: "10.1002/jpen.2267",
          url: "https://doi.org/10.1002/jpen.2267"
        },
        {
          society: "TSPEN 台灣靜脈暨腸道營養醫學會",
          year: 2024,
          title: "台灣成人重症臨床營養照護專家共識與教育資源",
          journalOrOrg: "TSPEN 台灣靜脈暨腸道營養醫學會官方網站",
          url: "https://www.tspen.org.tw/",
          isTaiwan: true
        }
      ]
    },
    {
      id: "sepsis-shock",
      domainId: "critical-care",
      nameZh: "敗血症與敗血性休克",
      nameEn: "Sepsis & Septic Shock",
      aliases: ["Sepsis", "Septic Shock", "敗血症", "敗血性休克", "升壓藥", "Vasopressor", "SSC", "滋養性餵食", "Trophic feeding"],
      latestUpdateYear: 2023,
      latestUpdateBadge: "ESPEN 2023 / SSC 2021",
      updateHighlights: [
        "休克期使用升壓藥（Vasopressors）並非 EN 絕對禁忌，但須待升壓藥劑量穩定或下降、組織灌流改善後，才以「低劑量滋養性餵食（10–20 mL/h）」試探啟動。",
        "Surviving Sepsis Campaign (SSC 2021) 與 ESPEN 2023 一致反對敗血症早期給與全額營養或單獨早期靜脈高熱量補充。",
        "明確不建議於敗血症常規靜脈輸注高劑量 Vitamin C、Selenium 或 Glutamine。"
      ],
      summary: "敗血性休克早期伴隨微循環灌流不足與內臟血管收縮，營養介入的核心在於「先穩血流動力學、再低速滋養腸道、最後逐步達標」，嚴防非阻塞性腸缺血（NOMI）與過度餵食併發症。",
      energyTargets: [
        {
          phase: "休克穩定後急性早期（Day 1–3）",
          target: "滋養性餵食 10–20 kcal/h（約 10–15 kcal/kg/day，≤500 kcal/day 或 <50–70% EE）",
          weightBasis: "實際體重（肥胖改用調整體重）",
          notes: "升壓藥持續上升、乳酸升高或灌流惡化時應暫緩餵食；穩定後以滋養速度維持腸黏膜屏障。",
          evidenceGrade: "ESPEN Grade B / SSC 2021 弱建議"
        },
        {
          phase: "休克解除與穩定期（Day 4–7）",
          target: "逐步遞增至 20–25 kcal/kg/day（達 80–100% EE）",
          weightBasis: "實際體重（或依 IC 實測值）",
          notes: "每日監測腹脹、腸音、乳酸與血壓變化，確認腸道耐受後每 24 小時漸進調升速度。",
          evidenceGrade: "ESPEN Grade 0"
        }
      ],
      proteinTargets: [
        {
          phase: "急性早期（休克期）",
          target: "0.8–1.0 g/kg/day（隨熱量漸進，不強求首日達標）",
          weightBasis: "實際體重或理想體重",
          notes: "敗血症早期高分解產生的內源性胺基酸無法單靠高蛋白外源補充逆轉，反增氮血症負擔。",
          evidenceGrade: "ESPEN 2023 實務共識"
        },
        {
          phase: "穩定期至恢復期",
          target: "1.2–1.3 g/kg/day（合併 CRRT 可增至 1.5–1.7 g/kg/day）",
          weightBasis: "實際體重（去水腫/乾體重估算）",
          notes: "合併 AKI 未透析者勿盲目給 >1.5 g/kg/day，須同步追蹤 BUN 與血磷。",
          evidenceGrade: "ESPEN Grade 0"
        }
      ],
      routeAndTiming: [
        {
          title: "休克期啟動 EN 的安全門檻",
          detail: "Surviving Sepsis Campaign 2021 建議符合可進食條件者於 72 小時內啟動早期 EN；但 ESPEN 強調須等休克控制（升壓藥不再加量、血壓及乳酸趨穩）才可低速啟動。",
          evidenceGrade: "SSC 2021 / ESPEN Grade B"
        },
        {
          title: "腸道耐受不良警訊（疑似腸缺血 NOMI）",
          detail: "若啟動 EN 後出現無法解釋的腹脹、新發腹痛、乳酸再度上升、高胃殘餘量或腸麻痺，應立即暫停 EN 並排除非阻塞性腸缺血。",
          evidenceGrade: "ESPEN GPP"
        }
      ],
      electrolytesAndFluids: [
        { item: "液體與電解質管理", target: "精準計入藥物稀釋液與管灌水分，避免液體過載（Fluid overload）", notes: "可考慮採濃縮配方（1.5–2.0 kcal/mL）減少心肺與腎臟容量負荷，但須同步確認灌管不阻塞與自由水足夠。" },
        { item: "Thiamine (維生素 B1)", target: "若有酒精使用史、營養不良或乳酸高居不下，考量補充 100–200 mg/day IV", notes: "雖非通用存活神藥，但在疑似缺乏或再餵食高風險敗血症病患屬於低風險高保護措施。" }
      ],
      recommended: [
        {
          title: "優先使用標準聚合型（Polymeric）等張配方作早期滋養",
          detail: "絕大多數敗血症病患於腸道啟動期只需標準配方即可，無須常規昂貴特殊免疫配方。",
          evidenceGrade: "ESPEN / ASPEN 共識",
          source: "ESPEN 2023 / ASPEN 2022"
        },
        {
          title: "嚴密追蹤磷、鎂、鉀與血糖曲線",
          detail: "敗血症常見胰島素阻抗與電解質急劇轉移，維持血糖 140–180 mg/dL 並積極矯治低血磷。",
          evidenceGrade: "SSC 2021 強建議",
          source: "SSC 2021"
        }
      ],
      avoidOrMyths: [
        {
          title: "迷思：一用升壓藥（如 Norepinephrine）就絕對不能餵食",
          detail: "不應僅因「有使用低劑量且穩定之升壓藥」就無限期禁食。",
          mythClarification: "低劑量穩定劑量之升壓藥下給予低速滋養性 EN 可保護腸絨毛完整性與減少細菌移生；真正應暫停的是「休克未控、升壓藥持續加量或灌流惡化」。",
          evidenceGrade: "ESPEN Grade B / NUTRIREA-2 啟示",
          source: "ESPEN 2023"
        },
        {
          title: "迷思：敗血症常規靜脈輸注 Arginine 或高劑量 Vitamin C",
          detail: "反對在敗血性休克常規添加精胺酸（Arginine）或高劑量靜脈維生素 C。",
          mythClarification: "Arginine 為一氧化氮（NO）前驅物，理論上與臨床觀察顯示可能加重敗血性休克的血管擴張與低血壓風險；高劑量 Vitamin C 在 LOVIT 試驗中亦未顯示益處。",
          evidenceGrade: "ASPEN / ESPEN 反對建議",
          source: "ESPEN 2023 / LOVIT Trial"
        }
      ],
      patientEducation: [
        { topic: "休克期暫緩進食或極慢滴速的意義", guidance: "向家屬說明休克時血液優先供應心肺與腦部，腸道血流較少；此時先穩住血壓再用極小滴速「潤腸」，才是保護腸道不缺血壞死的安全做法。" },
        { topic: "敗血症康復期（Post-Sepsis Syndrome）的營養重建", guidance: "敗血症存活者常有長達數月的肌肉無力與吞嚥疲乏，出院前需衛教足量優質蛋白分配於三餐與點心，並補充綜合維生素與礦物質。" }
      ],
      societyComparison: {
        societies: ["Surviving Sepsis Campaign (2021)", "ESPEN ICU (2023)", "ASPEN Critical Care (2022)"],
        rows: [
          {
            dimension: "早期 EN 啟動條件",
            values: {
              "Surviving Sepsis Campaign (2021)": "建議在可耐受腸道營養的敗血症成人於 72 小時內啟動早期 EN（弱建議）。",
              "ESPEN ICU (2023)": "休克未控制前暫緩 EN；一旦升壓藥劑量穩定且灌流改善，於 48 小時內低速啟動。",
              "ASPEN Critical Care (2022)": "血流動力學穩定後於 24–48 小時內啟動滋養或低劑量 EN。"
            },
            status: "consensus",
            takeaway: "三方共識明確：休克未穩不強餵，穩定後 48–72 小時內以低速 EN 啟動。"
          },
          {
            dimension: "高劑量 IV Vitamin C / Selenium",
            values: {
              "Surviving Sepsis Campaign (2021)": "建議不要使用靜脈注射 Vitamin C（弱建議，證據品質低）。",
              "ESPEN ICU (2023)": "強烈反對在無缺乏證據下常規高劑量單一抗氧化劑 / Vitamin C。",
              "ASPEN Critical Care (2022)": "不建議常規補充高劑量 Selenium 或抗氧化雞尾酒。"
            },
            status: "consensus",
            takeaway: "2022–2023 後實證已全面定調：不常規使用高劑量 Vitamin C 雞尾酒療法。"
          }
        ]
      },
      citations: [
        {
          society: "SSC (ESICM / SCCM)",
          year: 2021,
          title: "Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2021",
          journalOrOrg: "Intensive Care Medicine, 47, 1181–1247",
          doi: "10.1007/s00134-021-06506-y",
          url: "https://doi.org/10.1007/s00134-021-06506-y"
        },
        {
          society: "ESPEN",
          year: 2023,
          title: "ESPEN practical and partially revised guideline: Clinical nutrition in the intensive care unit",
          journalOrOrg: "Clinical Nutrition, 42(9), 1671–1689",
          doi: "10.1016/j.clnu.2023.07.011",
          url: "https://doi.org/10.1016/j.clnu.2023.07.011"
        }
      ]
    }
  ]
});
