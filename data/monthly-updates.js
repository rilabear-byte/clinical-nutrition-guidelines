window.CLINICAL_MONTHLY_UPDATES = {
  lastChecked: "2026-12-15",
  watchSources: [
    {
      name: "ESPEN Guidelines",
      region: "international",
      focus: "ICU、外科/ERAS、腎病、肝病、胰臟炎、IBD、腫瘤/HSCT",
      url: "https://www.espen.org/guidelines-home/espen-guidelines"
    },
    {
      name: "ASPEN Clinical Guidelines",
      region: "international",
      focus: "成人重症營養、靜脈暨腸道營養規範",
      url: "https://www.nutritioncare.org/"
    },
    {
      name: "KDIGO Guidelines",
      region: "international",
      focus: "AKI/AKD (2026)、CKD (2024)、糖尿病與腎移植",
      url: "https://kdigo.org/guidelines/"
    },
    {
      name: "ADA Standards of Care",
      region: "international",
      focus: "每年 12 月改版之糖尿病與肥胖 MNT 標準 (2027)",
      url: "https://diabetesjournals.org/care"
    },
    {
      name: "ESC Heart Failure & CVD",
      region: "international",
      focus: "心臟衰竭 (2026) 與心血管預防指引",
      url: "https://www.escardio.org/Guidelines"
    },
    {
      name: "AHA / ACC Guidelines",
      region: "international",
      focus: "高血壓 (2025)、心衰與膳食心血管預防",
      url: "https://www.heart.org/"
    },
    {
      name: "ACG Clinical Guidelines",
      region: "international",
      focus: "急性胰臟炎 (2024) 與腸胃肝膽臨床指引",
      url: "https://gi.org/guidelines/"
    },
    {
      name: "EBMT / ASTCT",
      region: "international",
      focus: "造血幹細胞移植 HSCT 食品安全與 GVHD 照護",
      url: "https://www.ebmt.org/"
    },
    {
      name: "TSPEN 台灣靜脈暨腸道營養醫學會",
      region: "taiwan",
      focus: "台灣重症、外科 ERAS 與腸道靜脈營養共識",
      url: "https://www.tspen.org.tw/"
    },
    {
      name: "TSN 台灣腎臟醫學會",
      region: "taiwan",
      focus: "臺灣慢性腎臟病臨床診療指引與透析營養",
      url: "https://www.tsn.org.tw/"
    },
    {
      name: "DAROC 中華民國糖尿病學會",
      region: "taiwan",
      focus: "2026 第1型糖尿病與第2型糖尿病臨床照護指引",
      url: "https://www.endo-dm.org.tw/"
    },
    {
      name: "TSOC 中華民國心臟學會",
      region: "taiwan",
      focus: "2024 心臟衰竭 (HFpEF/HFrEF) 與高血壓指引",
      url: "https://www.tsoc.org.tw/"
    },
    {
      name: "台灣肥胖醫學會 (TMASO)",
      region: "taiwan",
      focus: "台灣成人肥胖防治實證指引與減重照護",
      url: "https://www.obesity.org.tw/"
    },
    {
      name: "台灣發炎性腸道疾病學會 (TSIBD)",
      region: "taiwan",
      focus: "克隆氏症與潰瘍性結腸炎台灣共識與營養衛教",
      url: "https://www.tsibd.org.tw/"
    },
    {
      name: "台灣血脂及動脈硬化學會 (TSLA)",
      region: "taiwan",
      focus: "台灣高血脂與心血管代謝預防指引",
      url: "https://www.tsla.org.tw/"
    }
  ],
  months: [
    {
      month: "2026-12",
      label: "2026 年 12 月（最新基準盤點）",
      summary: "彙整截至 2026 年 12 月國際學會與台灣本土學會最近期（2024–2027）已生效或更新之重大臨床營養指引動態（含 2026/12/14 最新發布之 ADA 2027）。",
      items: [
        {
          id: "ada-soc-2027",
          region: "international",
          society: "ADA 美國糖尿病學會",
          publishedPeriod: "2027 版（2026/12/14 發布）",
          title: "Standards of Care in Diabetes—2027",
          domainName: "內分泌與代謝",
          linkedDiseaseId: "diabetes-mnt",
          impactLevel: "major",
          keyChange: "明確建議減少加工與超加工食品、紅肉及含糖飲，並倡議營養師 MNT 納入保險給付；高齡成人（無未透析 CKD）蛋白建議擴大為 0.8–1.2 g/kg/day；認可 GMI 作為 HbA1c 替代指標並首納 TITR（70–140 mg/dL，輔助指標）；住院血糖 <100 mg/dL 即須調整降糖；下修雙藥降壓門檻至 ≥140/90 mmHg 並導入 PREVENT 與 apoB / non-HDL-C 目標。",
          nutritionAction: "衛教以原型食物取代超加工食品，高齡糖友蛋白給足 0.8–1.2 g/kg/day（未透析 DKD 維持 0.8 g/kg），減重目標 5–7% 起步搭配腰圍／肌肉量追蹤，並結合 CGM（GMI / TITR）優化臨床調整。",
          url: "https://doi.org/10.2337/dc27-SREV"
        },
        {
          id: "esc-hf-2026",
          region: "international",
          society: "ESC 歐洲心臟學會",
          publishedPeriod: "2026 更新",
          title: "2026 ESC Guidelines for the Management of Heart Failure",
          domainName: "心血管與心臟衰竭",
          linkedDiseaseId: "heart-failure",
          impactLevel: "major",
          keyChange: "大幅強化 Stage A / B 早期風險預防與代謝共病（肥胖、糖尿病、高血壓）介入，並延續揚棄一刀切極端低鈉（<1,500 mg）而重在防範惡病質與適度減鹽。",
          nutritionAction: "門診衛教強調「避免過鹹（約 2,000–3,000 mg 鈉）」與攝取足量蛋白（1.1–1.4 g/kg 乾體重），同時針對肥胖型 HFpEF 安排結構化減重。",
          url: "https://www.escardio.org/Guidelines"
        },
        {
          id: "kdigo-aki-akd-2026",
          region: "international",
          society: "KDIGO",
          publishedPeriod: "2026 更新",
          title: "KDIGO 2026 Clinical Practice Guideline for AKI and AKD",
          domainName: "腎臟疾病",
          linkedDiseaseId: "aki-akd-crrt",
          impactLevel: "major",
          keyChange: "首度將 2012 AKI 指引擴編為「AKI (<7天) → AKD (7天–3個月) → CKD」連續體，納入 Cystatin C 與腎損傷生物標記；明文禁止以「延遲洗腎」為由限制蛋白質。",
          nutritionAction: "住院非高分解 AKI 不限制蛋白；接受 CRRT 維持 1.5–2.0 g/kg/day 蛋白，並於出院後 2–3 個月 AKD 追蹤期協助銜接飲食處方。",
          url: "https://kdigo.org/guidelines/acute-kidney-injury/"
        },
        {
          id: "daroc-t1d-2026",
          region: "taiwan",
          society: "中華民國糖尿病學會 (DAROC)",
          publishedPeriod: "2026 年 7 月",
          title: "2026 第 1 型糖尿病臨床照護指引（非藥物與營養篇）",
          domainName: "內分泌與代謝",
          linkedDiseaseId: "diabetes-mnt",
          impactLevel: "major",
          keyChange: "專章細化第 1 型糖尿病成人之營養、體重管理、CGM 趨勢配合運動進食策略，並對齊國際共病照護標準。",
          nutritionAction: "衛教第 1 型糖友配合 CGM 趨勢調整運動前後 15–30 g 碳水補給，精進碳水計算與生病日照護。",
          url: "https://www.endo-dm.org.tw/"
        },
        {
          id: "espen-surgery-2025",
          region: "international",
          society: "ESPEN 歐洲臨床營養學會",
          publishedPeriod: "2025 更新",
          title: "ESPEN guideline on clinical nutrition in surgery – Update 2025",
          domainName: "肝膽腸胃疾病（含外科圍手術期與 ERAS）",
          linkedDiseaseId: "perioperative-eras",
          impactLevel: "major",
          keyChange: "更新外科與 ERAS 實證：重度營養不良者術前延後 7–14 天先行營養優化、術前 6h 固體 / 2h 清流質碳水飲、消化道術後不待排氣於數小時內恢復進食。",
          nutritionAction: "落實術前風險篩檢（NRS-2002 / GLIM），將蛋白質目標推向 1.2–1.5 g/kg/day 並確保出院後高蛋白 ONS 銜接。",
          url: "https://doi.org/10.1016/j.clnu.2025.08.029"
        },
        {
          id: "aha-bp-2025",
          region: "international",
          society: "AHA / ACC 多學會",
          publishedPeriod: "2025 更新",
          title: "2025 AHA/ACC/Multisociety High Blood Pressure Guideline",
          domainName: "心血管與心臟衰竭",
          linkedDiseaseId: "ascvd-hypertension-lipids",
          impactLevel: "major",
          keyChange: "強化營養師於初級照護之結構化介入定位，並行 DASH／地中海／魚素飲食型態，並首次積極支持無 CKD 風險者使用「含鉀低鈉替代鹽」。",
          nutritionAction: "評估高血壓患者腎功能與保鉀藥物後，衛教減鈉增鉀（蔬果、豆類或合適者選用鉀鹽）與體重管理。",
          url: "https://doi.org/10.1161/CIR.0000000000001356"
        },
        {
          id: "glp1-advisory-2025",
          region: "international",
          society: "ACLM / ASN / OMA / TOS",
          publishedPeriod: "2025 年 5 月",
          title: "Nutritional priorities to support GLP-1 therapy for obesity: A joint Advisory",
          domainName: "內分泌與代謝",
          linkedDiseaseId: "obesity-glp1-bariatric",
          impactLevel: "consensus",
          keyChange: "四大學會聯合提出 GLP-1 治療 8 大營養優先事項，聚焦防治快速減重期 20–40% 的去脂肌肉與骨密度流失，及緩解噁心便秘副作用。",
          nutritionAction: "處方 1.2–1.6 g/kg 理想體重之高生理價蛋白、營養密度優先進食順序、補水 ≥1.5–2 L 並強制搭配每週阻力訓練。",
          url: "https://doi.org/10.1002/oby.24336"
        },
        {
          id: "tsn-ckd-2024",
          region: "taiwan",
          society: "台灣腎臟醫學會 (TSN)",
          publishedPeriod: "2024–2025 推動更新",
          title: "臺灣慢性腎臟病臨床診療指引（對齊 KDIGO 2024 共識）",
          domainName: "腎臟疾病",
          linkedDiseaseId: "ckd-non-dialysis",
          impactLevel: "update",
          keyChange: "整合 KDIGO 2024 植物性全食物優先與無機磷控管觀念，同時維持台灣未透析 CKD 3–5 期低蛋白飲食（0.6–0.8 g/kg/day，必要時搭酮酸）之實務指導。",
          nutritionAction: "衛教病患看懂成分表避開磷酸鹽添加劑、熱量達 30–35 kcal/kg 防肌肉耗損，高齡衰弱者放寬低蛋白限制。",
          url: "https://www.tsn.org.tw/"
        },
        {
          id: "tsoc-hfpef-2024",
          region: "taiwan",
          society: "中華民國心臟學會 (TSOC)",
          publishedPeriod: "2024 年 3 月",
          title: "2024 Guidelines of the TSOC for Heart Failure with Preserved Ejection Fraction",
          domainName: "心血管與心臟衰竭",
          linkedDiseaseId: "heart-failure",
          impactLevel: "update",
          keyChange: "針對台灣常見之射出分率保留型心衰（HFpEF），強調肥胖控制、生活型態調整與心腎代謝共病整合照護，與適度限鹽原則。",
          nutritionAction: "區分「肥胖型 HFpEF 減重需求」與「瘦弱心衰惡病質補熱量需求」，避免誤用同一張限水限鹽衛教單。",
          url: "https://doi.org/10.6515/ACS.202403_40(2).20240206A"
        },
        {
          id: "espen-kidney-pancreatitis-2024",
          region: "international",
          society: "ESPEN / ACG",
          publishedPeriod: "2024 版",
          title: "ESPEN 住院腎病指引 (2024) & ESPEN / ACG 胰臟炎指引 (2024)",
          domainName: "肝膽腸胃疾病（含外科圍手術期與 ERAS）",
          linkedDiseaseId: "pancreatitis",
          impactLevel: "update",
          keyChange: "輕度急性胰臟炎腹痛緩解即吃「早期低脂軟質固體食」、重度優先 NG 管灌；慢性胰臟炎不再常規極低脂而改用均衡脂肪搭 PERT。住院腎病指引強化 BIA 與 CRRT 電解質/枸櫞酸熱量扣除。",
          nutritionAction: "停用「等抽血 Amylase 正常才進食」舊規；慢性胰臟炎確保隨餐第一口吞服足量 PERT 並篩檢骨質疏鬆。",
          url: "https://doi.org/10.1016/j.clnu.2023.12.019"
        }
      ]
    }
  ]
};
