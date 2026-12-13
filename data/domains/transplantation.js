window.CLINICAL_GUIDELINES_DOMAINS = window.CLINICAL_GUIDELINES_DOMAINS || [];
window.CLINICAL_GUIDELINES_DOMAINS.push({
  id: "transplantation",
  nameZh: "移植醫學",
  nameEn: "Transplantation Medicine",
  themeKey: "transplant",
  description: "涵蓋實體器官移植（腎、肝、心、肺術前至長期抗排斥期代謝管理）及造血幹細胞移植（HSCT 食品安全飲食取代低微生物飲食共識、黏膜炎與 GVHD）。",
  diseases: [
    {
      id: "solid-organ-transplant",
      domainId: "transplantation",
      nameZh: "實體器官移植（腎／肝／心肺移植）",
      nameEn: "Solid Organ Transplantation (Kidney, Liver, Heart & Lung)",
      aliases: ["SOT", "移植", "腎移植", "肝移植", "心臟移植", "肺移植", "抗排斥藥", "Tacrolimus", "Cyclosporine", "葡萄柚", "PTDM", "移植後糖尿病"],
      latestUpdateYear: 2025,
      latestUpdateBadge: "ESPEN Surgery 2025 / KDIGO / ILTS",
      updateHighlights: [
        "【ESPEN Surgery 2025 移植章節延續】將實體器官移植納入「重大高風險外科手術」規範：術前等待名單期間（Waitlist）即應矯正肌少與營養不良；術後 24 小時內儘早啟動經口或 EN（即使肝移植亦可安全早期管灌）。",
        "【雙階段代謝反轉管理】實體器官移植必須明確區分「術後急性期（前 4–6 週，高蛋白高熱量修復傷口與對抗高劑量類固醇分解）」與「長期抗排斥期（預防 PTDM 移植後糖尿病、高血壓、高血脂、肥胖與骨質疏鬆）」。",
        "【藥物－食物交互作用嚴格把關】免疫抑制劑（CNIs：Tacrolimus / Cyclosporine；mTORi）血中濃度受食物影響極大，嚴格禁用葡萄柚／柚子／紅石榴／聖約翰草，並保持服藥與餐食時間固定一致。"
      ],
      summary: "實體器官移植營養師需掌握「術前存本 → 術後急性高蛋白修復 → 長期轉向抗代謝症候群與護骨護腎」的三部曲，同時全程嚴密監控抗排斥藥造成的低血鎂、高血鉀、高血糖（PTDM）與食源性感染風險。",
      energyTargets: [
        {
          phase: "術後急性期（第 1–4 週，含高劑量類固醇衝擊期）",
          target: "30–35 kcal/kg/day（或依 ICU 重症穩定期 25–30 kcal/kg/day 漸進）",
          weightBasis: "乾體重／無腹水基準體重（肥胖採調整體重）",
          notes: "肝移植術後高代謝期或合併感染消耗時需求偏高；需嚴密控制類固醇誘發之高血糖（140–180 mg/dL）。",
          evidenceGrade: "ESPEN Surgery 2025 / KDOQI / ILTS"
        },
        {
          phase: "長期穩定期（術後 >3–6 個月抗排斥維持期）",
          target: "25–30 kcal/kg/day（或依維持理想體重熱量調整，防移植後肥胖）",
          weightBasis: "理想體重 IBW",
          notes: "移植成功後病患常食慾大開且解除過去長期飲食限制，極易在第一年內體重暴增誘發 PTDM 與心血管風險。",
          evidenceGrade: "KDIGO Kidney Transplant / ILTS"
        }
      ],
      proteinTargets: [
        {
          phase: "術後急性期（第 1–4 週）",
          target: "1.3–1.5 g/kg/day（部分高分解肝／肺移植或開腹併發症可達 1.5–2.0 g/kg/day）",
          weightBasis: "乾體重／基準體重",
          notes: "高劑量 Corticosteroids 會劇烈加速肌肉蛋白分解並阻礙傷口癒合；即便腎移植早期延遲發揮功能（DGF），也不應盲目過度低蛋白，除非長期未恢復並經腎科評估。",
          evidenceGrade: "ESPEN Surgery 2025 / KDOQI"
        },
        {
          phase: "長期穩定期（移植器官功能穩定）",
          target: "0.8–1.0 g/kg/day（腎移植若 eGFR 下降 CKD G3–G5 依 KDIGO 維持 0.8 g/kg，防肌少可 0.8–1.0 g/kg）",
          weightBasis: "理想體重 IBW",
          notes: "在保持足夠肌肉量與避免過高動物蛋白造成移植腎超濾負荷之間取得平衡。",
          evidenceGrade: "KDOQI / KDIGO 共識"
        }
      ],
      routeAndTiming: [
        {
          title: "術後 24 小時內早期腸道／經口進食（ESPEN 2025）",
          detail: "只要血流動力學穩定，肝、腎、心、肺移植術後應於 24 小時內啟動早期飲水／進食或 EN（包含肝移植常放置鼻空腸管早期管灌以減少感染）。",
          evidenceGrade: "ESPEN Surgery 2025 Grade B"
        }
      ],
      electrolytesAndFluids: [
        { item: "移植後初期低血鎂（Hypomagnesemia）與低血磷", target: "極常見於 CNI（Tacrolimus/Cyclosporine）與腎小管重建期，需積極口服或靜脈補充鎂與磷", notes: "低血鎂會增加移植後糖尿病（PTDM）與神經毒性風險。" },
        { item: "移植後早期高血鉀（Hyperkalemia）", target: "CNI 類藥物常導致腎小管排鉀障礙引發高血鉀，急性期暫時需限鉀（避免生菜汁、濃湯、香蕉楊桃）", notes: "待腎功能及藥物濃度穩定後再依抽血放寬。" },
        { item: "骨質疏鬆防護（Ca & Vit D）", target: "類固醇＋CNI 造成術後第一年骨密度快速流失，常規補充鈣 1,000–1,200 mg + Vit D (800–2,000 IU)", notes: "依 25(OH)D 濃度調整。" }
      ],
      recommended: [
        {
          title: "終生嚴格執行「食品安全守則（Food Safety）」",
          detail: "免疫抑制劑使用者應比照高感染風險族群：食物徹底加熱熟透、生熟食砧板刀具嚴格分開、冰箱冷藏不超過 2–3 天、乳製品僅選經巴斯德殺菌產品。",
          evidenceGrade: "AST / KDIGO / ESPEN 強共識",
          source: "ESPEN / AST"
        },
        {
          title: "長期轉向「地中海／得舒護心防糖尿病飲食」",
          detail: "預防移植後高血脂、高血壓、PTDM 與移植腎病變（CAN），多選全穀、高纖蔬果（清洗削皮或熟食）、魚類與單元不飽和植物油。",
          evidenceGrade: "KDIGO / AHA 共識",
          source: "KDIGO / ILTS"
        }
      ],
      avoidOrMyths: [
        {
          title: "迷思：器官移植成功就能「完全大解放」，生魚片、生菜沙拉或補品都可以吃",
          detail: "終生禁用生食海鮮、未全熟蛋肉、未殺菌乳酪、路邊現榨生鮮蔬果汁與「楊桃」（腎移植大忌）。",
          mythClarification: "服用抗排斥藥期間免疫力持續受抑制，極易因單核細胞增生李斯特菌（Listeria）、沙門氏菌、隱孢子蟲或肝炎病毒造成敗血症或移植器官排斥危機。",
          evidenceGrade: "標準感染防護規範",
          source: "KDIGO / AST / ESPEN"
        },
        {
          title: "禁忌交互作用：葡萄柚、柚子（中秋文旦）、酸橙、紅石榴與免疫增強草藥",
          detail: "服用 Tacrolimus、Cyclosporine、Sirolimus / Everolimus 期間絕對禁止食用葡萄柚、柚子（文旦）、塞維利亞酸橙（Bitter orange）及楊桃。",
          mythClarification: "此類水果中的呋喃香豆素（Furanocoumarins）會不可逆抑制腸道 CYP3A4 與 P-gp，使抗排斥藥血中濃度瞬間飆高引發急性腎毒性或神經毒性；另禁吃宣稱「提升免疫力」的中草藥／靈芝／人參，以免誘發急性排斥！",
          evidenceGrade: "藥物食品安全一級警語",
          source: "臨床藥學與移植指引"
        }
      ],
      patientEducation: [
        { topic: "中秋節「柚子／文旦」與葡萄柚汁一定要忍住", guidance: "在台灣特別容易被忽略的是中秋節的「文旦／白柚／西施柚」！它們和葡萄柚屬於同科柑橘，只要吃幾瓣就會讓抗排斥藥濃度飆升傷腎，建議改吃蘋果、去皮水梨或芭樂。" },
        { topic: "術後第一年「別報復性大吃」", guidance: "術前可能限水限肉很久，移植成功後雖然飲食大幅放寬，但類固醇會讓食慾大增、血糖上升，務必遵守少油少甜與每日量體重，保護新器官長長久久。" },
        { topic: "隔夜菜不建議吃、外食選現煮滾燙熟食", guidance: "外食避開涼拌小菜、自助餐冷盤、生蛋拌飯（溫泉蛋、提拉米蘇）、霜淇淋機冰品與未封裝散裝手搖冰塊。" }
      ],
      societyComparison: {
        societies: ["ESPEN Surgery (2025) / 肝病移植", "KDIGO / KDOQI 腎臟移植", "台灣移植臨床實務"],
        rows: [
          {
            dimension: "移植術後急性期蛋白質",
            values: {
              "ESPEN Surgery (2025) / 肝病移植": "一般大手術與肝移植術後急性期 1.2–1.5 g/kg/day（高分解可至 1.5–2.0 g/kg），24h 內儘早啟動 EN。",
              "KDIGO / KDOQI 腎臟移植": "腎移植術後前 4 週建議 1.2–1.5 g/kg/day；長期穩定若功能正常約 0.8–1.0 g/kg/day。",
              "台灣移植臨床實務": "急性期一律高蛋白支持傷口與對抗類固醇；出院後轉入 PTDM 與三高預防衛教。"
            },
            status: "consensus",
            takeaway: "三方完全一致：急性期先高蛋白修復，長期再轉向代謝症候群預防。"
          },
          {
            dimension: "CYP3A4 食物與生食禁忌",
            values: {
              "ESPEN Surgery (2025) / 肝病移植": "強調避免交互作用食物與嚴格食品衛生。",
              "KDIGO / KDOQI 腎臟移植": "明列嚴禁葡萄柚等 CYP3A4 抑制水果與生食。",
              "台灣移植臨床實務": "特別強調台灣本土常見之「文旦、柚子、楊桃、冬蟲夏草、靈芝人參」衛教禁用清單。"
            },
            status: "consensus",
            takeaway: "台灣臨床衛教必須額外點名文旦柚子與傳統進補草藥。"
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
          society: "KDOQI / KDIGO",
          year: 2020,
          title: "KDOQI Clinical Practice Guideline for Nutrition in CKD: 2020 Update (Kidney Transplant Section)",
          journalOrOrg: "Am J Kidney Dis, 76(3 Suppl 1), S1–S107",
          doi: "10.1053/j.ajkd.2020.05.006",
          url: "https://doi.org/10.1053/j.ajkd.2020.05.006"
        }
      ]
    },
    {
      id: "hsct",
      domainId: "transplantation",
      nameZh: "造血幹細胞／骨髓移植（HSCT）",
      nameEn: "Hematopoietic Stem Cell Transplantation (HSCT)",
      aliases: ["HSCT", "骨髓移植", "造血幹細胞移植", "低微生物飲食", "Neutropenic diet", "食品安全飲食", "Food safety", "GVHD", "移植物抗宿主病", "黏膜炎", "Mucositis", "EBMT", "ASTCT"],
      latestUpdateYear: 2023,
      latestUpdateBadge: "ESPEN / EBMT / ASTCT 飲食去迷思共識",
      updateHighlights: [
        "【推翻經典舊教條：停止常規嚴格「低微生物／嗜中性球低下飲食（Neutropenic Diet）」】ESPEN 癌症與 HSCT 指引及近年 EBMT / 多中心隨機對照試驗一致證實：傳統禁止所有新鮮蔬果的無菌低微生物飲食「無法降低感染率或死亡率」，反而嚴重摧毀食慾與導致熱量不足、腸道菌叢多樣性喪失及增加腸道 GVHD 風險！",
        "【新標準：安全食物處理原則（Safe Food Handling / Food Safety Diet）】改為允許充分洗淨、削皮或健康完好表皮的新鮮蔬果，重點控管「生肉／生魚／生蛋／未殺菌乳製品／發霉食物與交叉污染」。",
        "【腸道優先於常規 TPN】除非發生重度 3–4 級口腔／腸道黏膜炎（Mucositis）、無法控制之嘔吐腹瀉或嚴重腸道急性 GVHD，否則即使植球期（Engraftment）仍優先以 EN（含管灌）取代直接上全靜脈營養（PN），以減少導管敗血症與促進腸絨毛恢復。"
      ],
      summary: "造血幹細胞移植（HSCT，特別是異體移植）歷經高劑量化療／全身放射預處理（Conditioning），面臨口腔黏膜炎、味覺改變、嗜中性球低下與移植物抗宿主病（GVHD）多重考驗。最新國際共識已正式以「科學食品安全飲食」取代過度嚴苛的傳統無菌餐，並優先維護腸道通路。",
      energyTargets: [
        {
          phase: "預處理期至植球恢復期（HSCT 住院急性期）",
          target: "25–30 kcal/kg/day（發燒、嚴重感染或活躍 GVHD 時可達 30–35 kcal/kg/day）",
          weightBasis: "實際體重（肥胖患者改採調整體重）",
          notes: "因劇烈噁心、黏膜疼痛及食慾廢絕，常極難由口吃足；需每日追蹤實際熱量達成率。",
          evidenceGrade: "ESPEN Cancer/HSCT Grade B / EBMT"
        }
      ],
      proteinTargets: [
        {
          phase: "異體／自體 HSCT 急性期與併發 GVHD 期",
          target: "1.2–1.5 g/kg/day（嚴重蛋白質流失性腸道 GVHD 或高劑量類固醇治療時需達 1.5–2.0 g/kg/day）",
          weightBasis: "實際體重或調整體重",
          notes: "腸道急性 GVHD（Grade III–IV）會導致大量腸黏膜蛋白滲出與低白蛋白血症，對蛋白質需求極高。",
          evidenceGrade: "ESPEN / EBMT 臨床共識"
        }
      ],
      routeAndTiming: [
        {
          title: "腸道營養（EN）優先於常規預防性 PN",
          detail: "ESPEN 明確不建議在沒有嚴重胃腸功能衰竭的情況下「預防性常規上 TPN」！若口腔黏膜炎痛到無法吞嚥但下段腸道功能尚可，經鼻胃管（在血小板安全補充掩護下早期置放）給與 EN 的感染率與腸道菌群保護均優於 PN。",
          evidenceGrade: "ESPEN Grade B"
        },
        {
          title: "腸道急性 GVHD 五階段漸進飲食原則",
          detail: "嚴重水瀉期（>1,000–1,500 mL/day）短期腸道休息併用 PN；待腹瀉減輕後依序階梯進展：① 少量等張不含乳糖／低脂清流質 → ② 低渣低脂不含乳糖軟食 → ③ 逐步加回一般高蛋白軟食（需密切觀察腹瀉是否反彈）。",
          evidenceGrade: "EBMT / 移植營養臨床標準"
        }
      ],
      electrolytesAndFluids: [
        { item: "鎂、鉀、磷與鋅（腹瀉與 CNI 流失）", target: "腸道 GVHD 狂瀉與使用 Tacrolimus/Cyclosporine 時會大幅流失鎂、鉀與鋅，須頻繁監測補充", notes: "缺鋅會延遲腸黏膜上皮與口腔黏膜修復並使味覺喪失更嚴重。" },
        { item: "長期類固醇之骨質與血糖監控", target: "定期追蹤 25(OH)D、鈣質並監測類固醇誘發高血糖", notes: "慢性格林／慢性 GVHD 者尤須注意口腔乾燥（Xerostomia）與食道狹窄造成的長期營養不良。" }
      ],
      recommended: [
        {
          title: "採行「食品安全飲食（Safe Food Handling）」取代無菌煮爛餐",
          detail: "在確保廚房衛生、生熟分開、現做現吃（不超過室溫 2 小時）前提下，可安全食用徹底流水刷洗乾淨之可去皮新鮮水果（香蕉、橘子、蘋果削皮、葡萄洗淨）與商業密封包裝高蛋白食品，大幅提升進食量與生活品質。",
          evidenceGrade: "ESPEN Grade 0 (無證據支持無菌飲食) / EBMT 2023 共識",
          source: "ESPEN / EBMT / ASTCT"
        },
        {
          title: "口腔黏膜炎（Mucositis）友善質地與溫涼飲食",
          detail: "改採室溫或微涼（避免滾燙刺激潰瘍）、質地滑順濕潤（蒸蛋、布丁、奶昔、高蛋白營養品冰飲、豆腐腦、馬鈴薯泥）並避開酸辣鹹與乾硬餅乾。",
          evidenceGrade: "臨床實務強推薦",
          source: "ESPEN / MASCC"
        }
      ],
      avoidOrMyths: [
        {
          title: "迷思：骨髓移植病人在白血球歸零期間，絕對不能吃任何新鮮水果，只能吃全部高溫煮爛的「低微生物餐」",
          detail: "ESPEN 明確指出「證據不足以支持常規使用低微生物／嗜中性球低下飲食（Neutropenic Diet）」。",
          mythClarification: "2023 年多項大型隨機試驗（如 NEUTRODIET 研究）證實：嚴格禁止新鮮蔬果的傳統低微生物餐「完全無法減少發燒或感染」，反而讓病人吃不下而營養不良，並破壞腸道益生菌相（低多樣性已知會升高致命性急性 GVHD 風險）！現在國際主流已全面轉向「Food Safety 食品安全飲食」。",
          evidenceGrade: "ESPEN 實證修正 / NEUTRODIET RCT",
          source: "ESPEN / EBMT 2023"
        },
        {
          title: "迷思：HSCT 住院期間一旦食慾不好，不如一開始就直接全打 TPN 最省事",
          detail: "反對將全靜脈營養（PN）作為所有 HSCT 病人的常規預防性首選。",
          mythClarification: "無明顯腸阻塞、重度黏膜炎或嚴重 GVHD 時常規上 TPN，不僅沒有存活好處，還會增加中央靜脈導管感染、高血糖與肝膽淤積風險。",
          evidenceGrade: "ESPEN Grade B",
          source: "ESPEN 2021"
        },
        {
          title: "明確禁食的高風險致病食材（Food Safety 紅線）",
          detail: "必須嚴格禁止：生海鮮與生肉、半熟蛋（溫泉蛋/提拉米蘇）、未殺菌生乳及藍紋／軟質發霉起司、散裝未密封熟食／自助沙拉吧、未洗淨發芽生豆芽（Alfalfa sprouts）與含活菌益生菌（血球未恢復前禁自行吞益生菌膠囊）。",
          mythClarification: "放寬的是「可洗淨去皮的新鮮完整蔬果與安全密封熟食」，而非放寬真正的生菌風險食物！",
          evidenceGrade: "CDC / ASTCT / EBMT 安全紅線",
          source: "EBMT / ASTCT"
        }
      ],
      patientEducation: [
        { topic: "把最新「食品安全五大原則」帶回家", guidance: "① 處理食物前後徹底洗手 ② 生熟食砧板刀具完全分開 ③ 肉蛋魚類徹底煮熟（中心溫度 >74°C） ④ 新鮮完整水果以流動清水洗淨並去皮即食 ⑤ 熟食勿在室溫放置超過 2 小時、不吃隔夜剩菜。" },
        { topic: "口腔破皮（黏膜炎）吃不下怎麼辦？", guidance: "改喝冰涼滑順的高蛋白營養品、蒸蛋、豆花或鮮奶香蕉泥；避免番茄醬、柑橘汁、辛辣炸物與硬吐司邊刮傷黏膜，進食前後以生理食鹽水或小蘇打水漱口。" },
        { topic: "血球未恢復前勿自行吃市售益生菌與生機飲食", guidance: "雖然要保護腸道菌群，但在極重度白血球低下期自行購買高濃度活菌益生菌或生菜精力湯仍有菌血症風險，應先以安全熟食纖維滋養自身腸道好菌。" }
      ],
      societyComparison: {
        societies: ["ESPEN Cancer / HSCT (2021)", "EBMT / ASTCT 近年實證共識 (2023+)"],
        rows: [
          {
            dimension: "低微生物飲食 vs 食品安全飲食",
            values: {
              "ESPEN Cancer / HSCT (2021)": "指出目前無足夠臨床證據證明低微生物飲食優於標準安全食物處理，不建議常規強制執行。",
              "EBMT / ASTCT 近年實證共識 (2023+)": "結合 NEUTRODIET 等隨機試驗結果，正式鼓勵以「Safe Food Handling 食品安全飲食」全面取代嚴苛無菌低微生物餐。"
            },
            status: "consensus",
            takeaway: "「全面禁絕水果的低微生物餐」已成為歷史；在確保洗淨去皮與熟食衛生下，新鮮水果有助於維持進食意願與腸道菌叢。"
          },
          {
            dimension: "腸道營養 (EN) vs 靜脈營養 (PN)",
            values: {
              "ESPEN Cancer / HSCT (2021)": "優先建議經口與 EN；PN 僅用於嚴重黏膜炎、難治性嘔吐、腸阻塞或嚴重腸道 GVHD。",
              "EBMT / ASTCT 近年實證共識 (2023+)": "支持以早期 EN 保護腸黏膜與微生物群多樣性，降低急性 GVHD 發生與死亡率。"
            },
            status: "consensus",
            takeaway: "能用腸道就不要輕易全打 TPN，保護腸道菌叢等同於減少移植物抗宿主病！"
          }
        ]
      },
      citations: [
        {
          society: "ESPEN",
          year: 2021,
          title: "ESPEN practical guideline: Clinical Nutrition in cancer (including HSCT section)",
          journalOrOrg: "Clinical Nutrition, 40(5), 2898–2913",
          doi: "10.1016/j.clnu.2021.02.005",
          url: "https://doi.org/10.1016/j.clnu.2021.02.005"
        },
        {
          society: "EBMT / ASTCT",
          year: 2023,
          title: "Nutritional Support and Safe Food Handling in Hematopoietic Stem Cell Transplantation (EBMT / ASTCT Consensus & NEUTRODIET evidence)",
          journalOrOrg: "EBMT Handbook / Bone Marrow Transplantation",
          url: "https://www.ebmt.org/"
        }
      ]
    }
  ]
});
