window.ICU_DATA = {
  meta: {
    title: "加護常用設定",
    note: "ARDSnet／ARDS 2024、血流動力參數、SSC 2026、ELSO VV／ECPR、ECMO／藥物為加護常用參考；院內 protocol 為準。",
    ardsPdf:
      "https://icu.smhs.gwu.edu/sites/g/files/zaskib1161/files/2025-01/ardsnet_protocol_card.pdf",
    ardsDefRef: "Am J Respir Crit Care Med. 2024;209(1):37–47",
    ardsDefUrl: "https://academic.oup.com/ajrccm/article/209/1/37/8427597",
  },

  views: [
    { id: "vent", label: "呼吸器" },
    { id: "hemo", label: "血流動力" },
    { id: "ecmo", label: "ECMO" },
    { id: "sepsis", label: "Sepsis" },
    { id: "drugs", label: "藥物" },
  ],

  hemo: {
    title: "血流動力參數",
    source: "PiCCO／通用參數：北榮加護常用參考表；Swan-Ganz：簡報整理",
    note: "公式與參考區間供床邊快速查；SVR 實務常用 80×(MAP−CVP)/CO（dyn·s·cm⁻⁵）。院內監測設備與單位為準。",
    params: [
      {
        name: "Cardiac output（CO）",
        formula: "SV × HR",
        ref: "4–8 L/min",
      },
      {
        name: "Cardiac index（CI）",
        formula: "CO / BSA",
        ref: "2.5–4.2 L/min/m²",
      },
      {
        name: "Stroke volume（SV）",
        formula: "EDV − ESV",
        ref: "50–100 mL",
      },
      {
        name: "Stroke volume variation（SVV）",
        formula: "SVV (%) = (SVmax − SVmin) / SVmean",
        ref: "< 10–15%",
      },
      {
        name: "Systemic vascular resistance（SVR）",
        formula: "SVR = 80 × (MAP − CVP) / CO",
        ref: "900–1440 dyn·s·cm⁻⁵",
      },
      {
        name: "Systemic vascular resistance index（SVRI）",
        formula: "SVRI = SVR × BSA，或 80 × (MAP − CVP) / CI",
        ref: "1900–2400 dyn·s·m²/cm⁵",
      },
      {
        name: "Extravascular lung water index（EVLWI）",
        formula: "ITBV = (1.25 × GEDV) − 28.4 mL（相關衍生；EVLWI 依設備）",
        ref: "約 7 mL/kg；不宜超過 10 mL/kg",
      },
      {
        name: "Pulmonary vascular resistance（PVR）",
        formula: "PVR = 80 × (MPAP − PCWP) / CO（或 LAP 代替 PCWP）",
        ref: "37–250 dyn·s·cm⁻⁵",
      },
      {
        name: "Pulmonary vascular resistance index（PVRI）",
        formula: "PVR × BSA",
        ref: "約 0.25–1.6 mmHg·min/L（單位依報告系統）",
      },
      {
        name: "Venous oxygen saturation（SvO₂）",
        formula: "PAC 採血（混合靜脈）",
        ref: "60–80%；下降表示組織氧攝取比例升高",
      },
      {
        name: "Central venous oxygen saturation（ScvO₂）",
        formula: "中央靜脈血氧飽和度",
        ref: "70–80%；正常氧攝取約 25–30% → ScvO₂ 常 >65%",
        notes: [
          "<65%：組織氧合可能不足",
          ">80%：高 PaO₂；或考慮 cytotoxic dysoxia（氰化物、粒線體病、嚴重 sepsis）、微循環分流（嚴重 sepsis、肝衰竭、甲亢）、左到右分流",
        ],
      },
    ],
    swanGanz: {
      title: "Swan-Ganz（肺動脈導管）",
      note: "壓力波形與參考區間；PAWP／PCWP 於呼氣末測量。院內設備與判讀為準。",
      params: [
        {
          name: "RA Pressure（右房壓）",
          formula: "約等同 CVP；波形：A、V wave，x、y descent",
          ref: "0–8 mmHg",
          notes: [
            "Cannon A wave：房室分離（AV dissociation）",
            "Prominent V wave：三尖瓣逆流（TR）",
            "Rapid x and y descent：狹窄性心包炎（constrictive pericarditis）",
          ],
        },
        {
          name: "RV Pressure（右室壓）",
          formula: "收縮／舒張壓",
          ref: "15–25／0–8 mmHg",
          notes: ["RV–PA pressure gradient：肺動脈瓣狹窄（PS）或 RVOT 阻塞"],
        },
        {
          name: "PA Pressure（肺動脈壓）",
          formula: "收縮／舒張壓；收縮峰後有 dicrotic notch",
          ref: "15–25／5–13 mmHg",
          notes: ["PADP 通常比 PCWP 高 1–3 mmHg"],
        },
        {
          name: "PAWP／PCWP／Ppao（肺動脈楔壓）",
          formula: "反映 LA pressure、LVEDP、LV preload；波形：A、V wave，x、y descent",
          ref: "2–12 mmHg；通常比 mean PAP 低 2–7 mmHg",
          notes: [
            "於 end-expiration 測量",
            ">23 mmHg：液體易進入肺泡",
            "<18 mmHg：肺水腫較不可能",
          ],
        },
      ],
    },
  },

  sepsis: {
    title: "Surviving Sepsis Campaign 2026",
    source: "Crit Care Med. 2026;54:715–724（Executive Summary）",
    url: "https://journals.lww.com/ccmjournal/fulltext/10.1097/ccm.0000000000007089~executive-summary-surviving-sepsis-campaign-international",
    fullUrl:
      "https://www.sccm.org/clinical-resources/guidelines/guidelines/surviving-sepsis-campaign-international-guidelines-for-management-of-sepsis-and-septic-shock-2026",
    note: "成人 sepsis／septic shock；整理自 2026 Executive Summary 與 SCCM 重點陳述。院內 protocol 為準。",
    pearls: [
      { label: "緊急處置", value: "立即開始治療與復甦", hint: "Good practice" },
      { label: "輸液（初）", value: "≥30 mL/kg crystalloid／3 h", hint: "Conditional；BMI>30 用理想／校正體重" },
      { label: "MAP 目標", value: "65 mmHg（可 ±5）", hint: "≥65 歲可考慮 60–65" },
      { label: "首選升壓", value: "Norepinephrine", hint: "可周邊先給，勿等中央線" },
      { label: "抗生素", value: "休克／probable sepsis：1 h 內", hint: "Possible 無休克：3 h 內評估" },
      { label: "篩檢", value: "勿單用 qSOFA", hint: "NEWS／MEWS／SIRS 優於單用 qSOFA" },
    ],
    early: [
      "抽血培養：盡快、理想上在抗生素前（Strong）。",
      "建議測 lactate；升高則追蹤（Conditional）。",
      "需 ICU 者建議 6 h 內入住（Conditional）。",
      "低灌流／休克：先 crystalloid；低血壓持續可並行升壓（unstable shock 可 case-by-case）。",
      "復甦後階段若仍低灌流：動態指標（PLR／fluid bolus＋SV／SVV／PPV 等）優於純靜態評估。",
      "可併用 serial lactate、CRT 作為灌流輔助。",
    ],
    infection: [
      "Possible／probable／definite septic shock：立即抗生素，理想 1 h 內（Strong）。",
      "Probable／definite sepsis 無休克：同樣理想 1 h 內（Strong）。",
      "Possible sepsis 無休克：限時快速鑑別感染 vs 非感染；仍高度懷疑則於 3 h 內給藥（Conditional）。",
      "感染可能性低且無休克：可暫緩抗生素並密切觀察（Conditional）。",
      "院前：休克且預計 >60 min 才能到院評估 → 可考慮救護車上給抗生素（需先有篩檢流程）。",
      "需 source control 者：理想診斷後 6 h 內（Conditional）。",
      "一般不建議經驗性抗真菌；高風險（免疫抑制、長用抗生素、長住院、腹腔源）個案評估。",
      "無厭氧風險：經驗性可不含厭氧覆蓋；有風險（腹內／婦產深部、壞死性軟組織、頭頸、CNS 膿瘍等）則建議含厭氧。",
      "β-lactam 維持：loading 後建議延長輸注優於 bolus（Strong）。",
      "有微生物診斷與敏感時：建議 de-escalation（Strong）。",
    ],
    hemo: [
      "輸液首選 crystalloid（Strong）；初復甦建議 balanced 優於 0.9% saline（TBI 例外用 saline）。",
      "建議 crystalloid 單獨優於常規加 albumin；大量 crystalloid 後或肝硬化可個案用 albumin；TBI 避免 albumin。",
      "禁止 starch（Strong）；建議不用 gelatin。",
      "NE 優於 dopamine／epinephrine／selepressin 作首選（Strong）；相對 AVP／Ang-II 為 suggest NE 首選（Conditional）。",
      "NE 劑量上升中可加 vasopressin；NE+AVP 仍不足可加 epinephrine。",
      "合併心功能不全：NE 或 epinephrine 皆可；持續低灌流＋心功能差可加 dobutamine 或單用 epinephrine。",
      "血壓監測：invasive 或 noninvasive 皆可；高劑量／多種升壓、頻繁 ABG、非侵入數值不穩時建議動脈線。",
      "急性復甦期後：建議主動排水（利尿；不足則超濾等）（Conditional）。",
    ],
    adjunct: [
      "Septic shock：建議 IV corticosteroids（Conditional；證據確定性較 2021 調降）。",
      "建議不用 IV vitamin C。",
      "低抗藥盛行率單位、有呼吸器的 sepsis：可考慮 SDD（Conditional）。",
    ],
    changed2026: [
      "新：院前 sepsis 篩檢；≥65 歲 MAP 60–65；救護車抗生素（特定情境）；厭氧覆蓋依風險；SDD；復甦後期 active fluid removal。",
      "改：經驗性抗真菌改為原則上 suggest against（高風險 remark）；血壓監測改為 invasive／noninvasive 皆可；albumin 改為原則 crystalloid alone。",
      "強度上調：β-lactam 延長輸注、有診斷後 de-escalation → Strong；balanced crystalloid 證據確定性上調。",
      "強度／確定性調整：NE 相對 AVP／Ang-II 改 Conditional；類固醇證據確定性調降。",
    ],
  },

  vent: {
    goals: [
      { label: "氧合", value: "PaO₂ 55–80 或 SpO₂ 88–95%" },
      { label: "PEEP 下限", value: "≥ 5 cmH₂O" },
      { label: "Pplat", value: "≤ 30 cmH₂O" },
      { label: "pH", value: "7.30–7.45" },
      { label: "VT 目標", value: "6 mL/kg PBW（初 8→降到 6）" },
      { label: "I:E", value: "吸氣時間 < 呼氣時間" },
    ],
    ardsDef: {
      source: "New Global Definition of ARDS（Matthay et al., AJRCCM 2024）",
      url: "https://academic.oup.com/ajrccm/article/209/1/37/8427597",
      cite: "Am J Respir Crit Care Med. 2024;209(1):37–47",
      note: "在 Berlin 基礎上擴充：納入 HFNO、允許 SpO₂/FiO₂、影像可含超音波、資源受限情境放寬裝置要求。",
      core: [
        {
          name: "Risk factors／水腫來源",
          points: [
            "有急性誘因（肺炎、肺外感染、創傷、輸血、吸入、休克等）。",
            "肺水腫非完全／主要歸因於心因性肺水腫或液體過負荷；氣體交換異常非主要歸因於 atelectasis。",
            "若同時有誘因，即使合併心因／液體過負荷仍可診斷 ARDS。",
          ],
        },
        {
          name: "Timing",
          points: [
            "誘因估計發生後 1 週內，急性出現或惡化的低氧呼吸衰竭；或新出現／惡化的呼吸道症狀。",
          ],
        },
        {
          name: "Chest imaging",
          points: [
            "雙側浸潤：CXR／CT；或超音波雙側 B lines 及／或 consolidation。",
            "不能完全以積液、塌陷、結節／腫塊解釋。",
            "超音波操作者需受過訓練（辨識雙側肺通氣喪失與非心因水腫線索，如胸膜線異常）。",
          ],
        },
      ],
      categories: [
        {
          name: "Nonintubated ARDS",
          points: [
            "P/F ≤300 或 S/F ≤315（僅 SpO₂≤97%）",
            "HFNO 流量 ≥30 L/min，或 NIV／CPAP 終末呼氣壓 ≥5 cmH₂O",
          ],
        },
        {
          name: "Intubated — Mild",
          points: [
            "200 < P/F ≤300，或 235 < S/F ≤315（SpO₂≤97%）",
          ],
        },
        {
          name: "Intubated — Moderate",
          points: [
            "100 < P/F ≤200，或 148 < S/F ≤235（SpO₂≤97%）",
          ],
        },
        {
          name: "Intubated — Severe",
          points: [
            "P/F ≤100，或 S/F ≤148（SpO₂≤97%）",
          ],
        },
        {
          name: "Resource-limited settings",
          points: [
            "S/F ≤315（SpO₂≤97%）即可作為氧合標準",
            "不要求 PEEP、最低氧流量，亦不強制 HFNO／NIV／呼吸器可用",
            "適用於 ABG 及／或進階呼吸支持不常規可得的情境",
          ],
        },
      ],
      practical: [
        "S/F 在 SpO₂ >97% 無效；懷疑異常 Hb（如 metHb）時不建議用脈搏血氧診斷。",
        "測血氣／血氧：病人安靜休息，且改變姿勢、FiO₂ 或流量後至少 30 分鐘；確認波形與探頭位置。",
        "資源受限估計 FiO₂ ≈ 0.21 + 0.03 × O₂ 流量（L/min）；有設備設定時優先用實際 FiO₂。",
        "相對 Berlin：新增 nonintubated（HFNO≥30）；影像可加超音波；資源受限可不需 PEEP／特定裝置。",
      ],
    },
    ardsInterventions: {
      source: "Am J Respir Crit Care Med. 2024;209(1):24–36",
      items: [
        {
          name: "Corticosteroids",
          population: "PaO₂/FiO₂ < 300",
          precautions: [
            "避免用於活動性、未控制之感染（含真菌、結核、寄生蟲等）。",
            "已知類固醇不耐受或曾有嚴重不良反應者慎用。",
            "控制不佳之糖尿病／高血糖、嚴重高血壓、嚴重心衰竭、嚴重低鉀、持續胃腸出血、免疫低下、潛在感染風險者慎用。",
            "急性心肌炎／心肌病變時，類固醇可能有害。",
          ],
          practical: [
            "通常於 ARDS 早期開始（插管／診斷後 7 天內）。",
            "地塞米松 20 mg IV 每日 ×5 天 → 10 mg IV 每日 ×5 天；或甲倍 1 mg/kg/day（約 7–14 天，再逐漸減量）。",
            "需監測感染、高血糖、神經肌肉無力、胃腸出血等。",
          ],
        },
        {
          name: "VV-ECMO",
          population: "PaO₂/FiO₂ < 80，或 pH < 7.25 且 PaCO₂ ≥ 60",
          precautions: [
            "禁忌依 ELSO／院內標準（如無法抗凝的活動性出血、不可逆腦傷、晚期惡性腫瘤等）。",
          ],
          practical: [
            "考慮 ECMO 前，應先啟動較低侵入性治療：肺保護通氣、俯臥、神經肌肉阻斷等。",
            "轉送／置入時機依中心經驗與資源。",
          ],
        },
        {
          name: "NMBAs",
          population: "早期 ARDS（MV ≤48 h）且 PaO₂/FiO₂ ≤ 100",
          precautions: [
            "輸注 >48 h 可能增加神經肌肉無力，發生率不明。",
            "既往神經肌肉疾病者慎用。",
          ],
          practical: [
            "相較深度鎮靜可降死亡；相較淺鎮靜則無明確死亡效益。",
            "對呼吸器不同步、且調整呼吸器仍無效者可能較有用。",
            "可 bolus 或持續輸注；改善快可於 48 h 內或更早停用。",
            "試驗多用 cisatracurium；最佳藥劑未定。",
          ],
        },
        {
          name: "High PEEP",
          population: "PaO₂/FiO₂ ≤ 200",
          precautions: [
            "持續監測呼吸力學、血流動力與對 PEEP 的反應。",
            "嚴重血流動力不穩或氣壓傷高風險者更需小心。",
            "避免延長的 recruitment maneuvers。",
          ],
          practical: [
            "最佳策略未定，依臨床經驗個別化。",
            "可依氧合滴定，或滴定至最大順應性／可接受的最高安全 Pplat。",
            "若較高 PEEP 反而惡化氧合、死腔、順應性或血流動力 → 重新評估並調降。",
          ],
        },
      ],
    },
    inclusion: [
      "（ARDSnet 研究納入，非完整 2024 定義）急性發作",
      "PaO₂/FiO₂ ≤ 300（依海拔校正）",
      "雙側浸潤（斑塊／瀰漫／均質）符合肺水腫",
      "無左心房高壓臨床證據",
    ],
    setup: [
      "算 PBW：男 50 + 2.3×(身高吋−60)；女 45.5 + 2.3×(身高吋−60)。公分換吋：÷2.54。",
      "任選模式；初始 VT = 8 mL/kg PBW。",
      "每 ≤2 小時降 1 mL/kg，直到 VT = 6 mL/kg PBW。",
      "初設 RR 接近原本分鐘通氣量（上限 35）。",
      "依 Pplat 與 pH 目標微調 VT／RR。",
    ],
    pplat: [
      "至少每 4 小時、每次改 PEEP／VT 後測 Pplat（0.5 秒吸氣暫停）。",
      "Pplat >30：VT 每次降 1 mL/kg（最低 4）。",
      "Pplat <25 且 VT<6：每次升 1 mL/kg，直到 Pplat>25 或 VT=6。",
      "Pplat<30 但 stacking／不同步：可升至 7–8 mL/kg（仍維持 Pplat<30）。",
    ],
    ph: [
      "酸中毒 pH 7.15–7.30：加快 RR 直到 pH>7.30 或 PaCO₂<25（RR≤35）。",
      "pH <7.15：RR 提到 35；仍 <7.15 可逐步加 VT（可暫時超過 Pplat 30）；可給 NaHCO₃。",
      "鹼中毒 pH >7.45：盡量降 RR。",
    ],
    peepLow: {
      title: "Lower PEEP / higher FiO₂",
      rows: [
        { fio2: "0.3", peep: "5" },
        { fio2: "0.4", peep: "5" },
        { fio2: "0.4", peep: "8" },
        { fio2: "0.5", peep: "8" },
        { fio2: "0.5", peep: "10" },
        { fio2: "0.6", peep: "10" },
        { fio2: "0.7", peep: "10" },
        { fio2: "0.7", peep: "12" },
        { fio2: "0.7", peep: "14" },
        { fio2: "0.8", peep: "14" },
        { fio2: "0.9", peep: "14" },
        { fio2: "0.9", peep: "16" },
        { fio2: "0.9", peep: "18" },
        { fio2: "1.0", peep: "18–24" },
      ],
    },
    peepHigh: {
      title: "Higher PEEP / lower FiO₂",
      rows: [
        { fio2: "0.3", peep: "5" },
        { fio2: "0.3", peep: "8" },
        { fio2: "0.3", peep: "10" },
        { fio2: "0.3", peep: "12" },
        { fio2: "0.3", peep: "14" },
        { fio2: "0.4", peep: "14" },
        { fio2: "0.4", peep: "16" },
        { fio2: "0.5", peep: "16" },
        { fio2: "0.5", peep: "18" },
        { fio2: "0.5–0.8", peep: "20" },
        { fio2: "0.8", peep: "22" },
        { fio2: "0.9", peep: "22" },
        { fio2: "1.0", peep: "22" },
        { fio2: "1.0", peep: "24" },
      ],
    },
    weaning: [
      "每日評估 SBT：FiO₂≤0.40 且 PEEP≤8；且不高於前一日；有自發呼吸；SBP≥90 無升壓劑；無神經肌肉阻斷。",
      "SBT 最長 120 分：T-piece／氣切罩／CPAP≤5 + PS≤5；FiO₂<0.5、PEEP<5。",
      "耐受：SpO₂≥90 或 PaO₂≥60；自發 VT≥4 mL/kg；RR≤35；pH≥7.3；無明顯窘迫（HR>120% 基準、輔助肌、腹悖、盜汗、明顯喘 ≥2 項）。",
      "耐受 ≥30 分可考慮拔管；否則回原設定。",
      "Unassisted breathing：拔管後面罩／鼻導管／room air；或 T-tube／氣切罩；或 CPAP≤5 且無 PS／IMV。",
    ],
  },

  ecmo: {
    pearls: [
      {
        title: "適應（常見）",
        body: "嚴重呼吸衰竭（如重度 ARDS，常規保護通氣＋俯臥／NMBA 仍難維持氧合／通氣）；心因性休克／停跳可考慮 VA-ECMO。依 ELSO／院內條件。",
      },
      {
        title: "模式",
        body: "VV：主要支持氣體交換。VA：心肺支持。VAV／VVA 等為混合配置。",
      },
      {
        title: "呼吸器併用（VV 常見）",
        body: "ELSO lung rest：Pplat 建議 <25（可接受 ≤30）cmH₂O、PEEP ≥10、RR 常 4–15、FiO₂ 盡量低；氣體交換以 ECMO 為主，勿為低 SpO₂ 就猛調呼吸器。",
      },
    ],
    guidelines: [
      {
        id: "vv",
        title: "ELSO VV-ECMO 指引（成人）",
        source: "ASAIO J. 2021;67:601–610 · ELSO",
        url: "https://www.ovid.com/jnls/asaiojournal/fulltext/10.1097/mat.0000000000001432~management-of-adult-patients-supported-with-venovenous",
        note: "成人呼吸衰竭 VV-ECMO：選案、啟動、管路、管理與脫離共識。非正式 GRADE；院內 protocol 為準。",
        pearls: [
          { label: "低氧門檻", value: "P/F <80 mmHg", hint: "最佳治療＋俯臥（無禁忌）後仍難治" },
          { label: "高 CO₂ 門檻", value: "pH <7.25 且 PaCO₂ ≥60", hint: "RR 35、Pplat ≤30 仍難治" },
          { label: "絕對禁忌概念", value: "無望恢復且無脫機／移植計畫", hint: "其餘多為相對禁忌" },
          { label: "Lung rest", value: "Pplat <25 · PEEP ≥10", hint: "FiO₂ 盡量低；CO₂ 靠 sweep" },
          { label: "啟動 sweep／flow", value: "常自 ~2 LPM 起調", hint: "避免 PaCO₂ 驟降→神經傷害" },
          { label: "SaO₂ 預期", value: "常 80–90%", hint: "看組織灌流／DO₂，勿只盯飽和度" },
        ],
        sections: [
          {
            title: "適應／禁忌（摘）",
            points: [
              "適應：可逆之嚴重急性呼吸衰竭，常規治療（含俯臥）仍難治；可作肺移植橋接或移植後 graft dysfunction。",
              "常見情境：ARDS、氣喘危象、大支氣管胸膜瘻、吸入傷、胸外傷／肺挫傷、瀰漫性肺出血等。",
              "相對禁忌：CNS 出血／嚴重腦傷、全身出血、無法抗凝、免疫抑制、高齡（風險隨年齡升，無絕對切點）、機械通氣 >7 天且 Pplat >30＋FiO₂ >90%。",
              "無法自行上機的中心：應提早評估轉送；RESP（上機後存活）與 Murray score（不上機死亡率）可協助決策。",
            ],
          },
          {
            title: "氧合／流量／Recirculation",
            points: [
              "VV 氧輸送≈流量×（出口−入口血氧含量）；休息代謝約需 DO₂ ≥300 mL/m²/min；circuit 常需提供 ≥240 mL/m²/min O₂。",
              "例：80 kg、Hb 12 g/dL，約需 ECMO flow ~4 L/min 達目標；flow / CO 常需 ≥60% 才較易維持 SaO₂ ≥90%。",
              "Recirculation：引流端血變亮／靜脈飽和度異常升高；flow 升反而全身飽和度掉時要懷疑。",
              "低氧查：耗氧↑（敗血、發燒、躁動）、recirculation、流量不足；調 ECMO 優先於調高呼吸器。",
            ],
          },
          {
            title: "呼吸器與體液",
            points: [
              "CESAR／EOLIA 休息肺概念：Pplat ≤24–25、PEEP ≥10、FiO₂ 0.3–0.5、RR 常偏低。",
              "氧合／CO₂ 未達標時，優先調 ECMO（flow／FdO₂／sweep），而非調高呼吸器。",
              "初期常需補液以維持流量；穩定後採限制體液、爭取負平衡（有助預後相關觀察）。",
              "Suck-down／流量驟掉 >1–2 L：先降轉速，調姿勢／補液，再緩升；防溶血與氣穴。",
            ],
          },
          {
            title: "VV 脫離（摘）",
            points: [
              "準備脫離：插管者 FiO₂ ≤60%、PEEP ≤10、PaO₂ ≥70；VT ≤6 mL/kg、Pplat ≤28、RR ≤28；影像改善。",
              "可先降 flow 至 1–1.5 L 或降 FdO₂ 測氧合儲備；sweep <2 L 仍可接受 PaCO₂／呼吸功。",
              "步驟常：降 FdO₂ → 降 sweep → off-sweep 2–3 h → 確認 ABG 後拔管；維持 blood flow >1 L／cannula 防血栓。",
              "拔管前停 heparin ≥1 h；IJ 套管可 Trendelenburg；之後注意 DVT。",
            ],
          },
          {
            title: "實務提醒／陷阱",
            points: [
              "ECMO 前先做足 ARDS 證據治療（低 VT、俯臥）；俯臥是互補，不是被 ECMO 取代。",
              "低飽和度勿過度調高呼吸器；否則失去 lung rest 的主要好處。",
              "勿為等太久才上機／轉院；必要時提早聯繫。",
              "單純呼吸衰竭且心因會隨氣體交換改善者，勿輕易改 VA；低飽和度也勿只為氧合就 VV→VA（風險升、氧輸送未必更好）。",
            ],
          },
        ],
      },
      {
        id: "ecpr",
        title: "ELSO ECPR 指引（成人）",
        source: "ASAIO J. 2021;67:221–228 · ELSO Interim",
        url: "https://www.ovid.com/jnls/asaiojournal/fulltext/10.1097/mat.0000000000001344~extracorporeal-cardiopulmonary-resuscitation-in-adults",
        note: "難治心停之 VA-ECMO（ECPR）：選案、時效、置管與早期管理共識。ELSO 登錄出院存活約 29%；院內 protocol 為準。",
        pearls: [
          { label: "考慮時點", value: "CPR 10–15（至 20）min 無效", hint: "目標：心停→ECMO flow <60 min" },
          { label: "模式", value: "VA-ECMO", hint: "快速恢復器官灌流與氣體交換" },
          { label: "初始流量", value: "3–4 L/min（約 20 秒漸升）", hint: "≥3 L 可停壓胸" },
          { label: "MAP", value: "≥60 且 <80 mmHg", hint: "灌流 vs 減輕 LV distension" },
          { label: "SpO₂ 目標", value: "92–97%", hint: "避免過度氧合" },
          { label: "體溫", value: "33–36°C ×24 h", hint: "再用氧合器熱交換器控溫" },
        ],
        sections: [
          {
            title: "選案範例（院內應自訂）",
            points: [
              "年齡 <70；目擊心停；no-flow <5 min（含旁觀者 CPR）。",
              "初始心律 VF／pVT／PEA；low-flow（心停→ECMO）目標 <60 min。",
              "CPR 中 ETCO₂ >10 mmHg；間歇 ROSC／反覆 VF；CPR 中有 signs of life 為相對佳兆。",
              "無已知末期共病且符合病人目標；排除 >mild 主動脈瓣閉鎖不全。",
              "可先作 bridge-to-decision，但需有明確停止／轉長期支持的討論架構。",
            ],
          },
          {
            title: "置管與 ACLS 調整",
            points: [
              "股動靜脈 percutaneous（超音波即時）；優先「時間到支持」，單側雙管可接受。",
              "動脈常 15–17 Fr（大體型可 17–19）、靜脈 19–25 Fr multistage；多數電路 15 Fr 動脈即可 >4 L/min。",
              "導絲／套管位置需影像確認（超音波±TEE／透視）；壓胸盡量不中斷，機械壓胸裝置可減少疲勞與晃動。",
              "導絲進入後慎重除顫（電傷風險）；臨接上機前停 adrenaline bolus，避免 VA flow 建立時嚴重高血壓。",
              "遠端灌流套管（同側 SFA 順向）理想 4 h 內置入，但勿拖延 PCI／急診止血影像。",
            ],
          },
          {
            title: "上機後數小時重點",
            points: [
              "引流端尖端在 RA；右側上肢動脈壓／血氣（易反映腦氧合／Harlequin 相關混合點）。",
              "無明顯非心因時，建議緊急冠脈造影（不論年齡／心律）。",
              "常規盡早 CT（腦±肺動脈±腹骨盆）找病因、腦傷、壓胸相關出血；flow 不穩要查腹／胸出血、填塞、LV distension。",
              "PEEP ≥10 可減輕 LV afterload／肺水腫；有 ROSC 時調 sweep／通氣避免低碳酸血症。",
              "LV distension／肺鬱血可考慮 IABP、Impella、直接 LV vent 或 atrial septostomy。",
            ],
          },
          {
            title: "脫離與後續",
            points: [
              "處理病因後，常需數日（文獻常見 3–4 天）再評估脫離；過早拔管易崩、過久增加併發症。",
              "逐步降 flow 至 0.5–1.0 L，每階 Echo＋血流動力；試脫離後至拔管前可暫升回 ~2 L 減血栓。",
              "神經完好但心肌不恢復：早與 VAD／移植中心討論；否則考慮緩和拔管。",
              "ECPR 需預先訂選案、停止條件與模擬訓練；OHCA 僅極少數符合，勿犧牲大多數傳統 CPR 品質。",
            ],
          },
        ],
      },
    ],
    targets: [
      { label: "血流量（成人粗估）", value: "約 60–80 mL/kg/min 起調", hint: "依氧合／灌流調；VV 看 flow/CO" },
      { label: "Sweep gas", value: "常自 ~2 LPM 起調", hint: "↑sweep → ↓CO₂；避免驟降" },
      { label: "FdO₂（blender）", value: "常自 1.0 起", hint: "依 SaO₂／PaO₂" },
      { label: "ACT（參考）", value: "Q8H · 180–200 sec", hint: "非絕對；院內 protocol 為準" },
      { label: "aPTT（參考）", value: "Q4H · 40–45 sec", hint: "非絕對；出血優先於血栓風險權衡" },
      { label: "VA mean BP", value: "約 60–80 mmHg", hint: "ECPR 建議 ≥60 且 <80" },
    ],
    bedside: [
      {
        title: "要不要用 heparin",
        points: [
          "出血通常比血栓更危險；決策需權衡。",
          "轉速低較易血栓。",
          "監測參考（非絕對）：ACT Q8H 180–200 sec；aPTT Q4H 40–45 sec。",
        ],
      },
      {
        title: "管子一直抖",
        points: [
          "Volume：CVP 約 12–15，評估血管內容積。",
          "管子位置：IVC、RA。",
          "轉速是否過高？",
          "血壓是否過高（VA-ECMO mean BP 常目標約 60–80 mmHg）？",
        ],
      },
      {
        title: "Flow 掉",
        points: [
          "突然掉：管子折到、血栓、volume。",
          "慢慢掉：血栓（看 D-dimer）、血壓、volume。",
          "轉速有變？",
        ],
      },
      {
        title: "洞口滲血／腫起來",
        points: [
          "除非 severe coagulopathy，輸血大多沒用。",
          "加壓。",
          "Call CVS。",
        ],
      },
      {
        title: "腳變紫／花花的",
        points: [
          "考慮 distal perfusion catheter。",
          "分辨單腳（局部灌流／管路相關）或雙腳（可能休克／系統性低灌流）。",
        ],
      },
      {
        title: "呼吸器 O₂ 調不下來",
        points: [
          "管路漏氣？（看 A／V 端顏色）",
          "氧合器功能？",
          "Flow 足夠？",
          "管路位置太近？（recirculation／autocirculation）",
          "耗氧量太大？",
        ],
      },
      {
        title: "CO₂ washout",
        points: [
          "可調 ECMO sweep gas，或調呼吸器分鐘通氣量。",
          "兩者可搭配；先確認哪個路徑在主導 CO₂ 清除。",
        ],
      },
      {
        title: "Weaning ECMO",
        points: [
          "VV（ELSO）：降 FdO₂ → 降 sweep → off-sweep 試脫；或先降 flow 至 1–1.5 L 測氧合。",
          "VA／ECPR：逐步降轉速／flow，Echo＋血流動力逐步評估；試脫後拔管前可暫升流量防血栓。",
          "脫離前確認心肺可自負；有計畫的 trial off。",
        ],
      },
    ],
    scores: {
      formulas: [
        {
          name: "Inotropic Score（IS, Wernovsky）",
          formula:
            "IS = dopamine + dobutamine + 100×epinephrine（皆 µg/kg/min）",
        },
        {
          name: "Vasoactive-Inotropic Score（VIS, Gaies）",
          formula:
            "VIS = IS + 10×milrinone + 10,000×vasopressin（U/kg/min）+ 100×norepinephrine",
        },
        {
          name: "擴充（部分研究）",
          formula:
            "可再加 50×levosimendan（µg/kg/min）；phenylephrine 等權重各家不一，本頁以 Gaies VIS 為主。",
        },
      ],
      notes: [
        "VIS 量化藥理循環支持強度；相同分數可能來自心因、血管麻痺或混合休克，需搭配 Echo／乳酸／灌流一起看。",
        "ECMO 前 VIS 與預後相關；一例成人研究：pre-ECMO VIS ≥61.4 存活勝算較低，且高 VIS 時較常走向 V-VA（非單純 V-V）。切點非絕對，僅供參考。",
        "本頁輸入為滴速（µg/min 或 U/min），不含體重；計算時 ÷ kg 換成公式單位。Vasopressin：U/kg/min = (U/min)÷體重，再×10,000 進 VIS。",
      ],
    },
    criteria: [
      {
        title: "循環／心因（常與高 VIS 一併評估）",
        points: [
          "適當補液後仍低灌流：乳酸上升不降、ScvO₂／SvO₂ 偏低、尿少、皮膚灌流差。",
          "持續低血壓（如 SBP<90）且高劑量升壓／強心（高 VIS／NE 高等價劑量）。",
          "心輸出明顯不足（CI 低）、快速惡化的心室功能、難治心律不整合併低灌流。",
          "需 CPR／ECPR、或 bypass 後無法脫離（心外情境）。",
          "小兒／青年部分中心用 inotropic equivalent 切點（例 IE>50×1 h 或 >45×8 h）作討論門檻，非普世標準。",
        ],
      },
      {
        title: "呼吸衰竭（ELSO VV 門檻概念）",
        points: [
          "低氧：P/F <80 mmHg，最佳治療（含俯臥，無禁忌時）後仍難治（EOLIA 等切點之一）。",
          "高 CO₂：pH <7.25（且常伴 PaCO₂ ≥60），在 RR 35、Pplat ≤30 的最佳通氣下仍難治。",
          "Oxygenation Index（OI）= (MAP×FiO₂×100)／PaO₂；兒科文獻常見 OI 持續偏高作為討論訊號。",
          "正式適應／禁忌以 ELSO 與院內 protocol 為準；機械通氣過久（尤其高強度 >7 天）預後較差。",
        ],
      },
      {
        title: "其他常用判斷工具",
        points: [
          "RESP score：VV-ECMO 存活預測參考。",
          "Murray／Lung Injury Score：未上機死亡率粗估，協助轉院時機。",
          "SAVE score：VA-ECMO（心因）存活預測參考。",
          "SOFA／SAPS：整體重症嚴重度，非 ECMO 專用。",
          "最終仍依可逆性、禁忌（嚴重不可逆腦傷等）與資源綜合決定。",
        ],
      },
    ],
    checklist: [
      "置入前後：血管評估、ECHO、抗凝禁忌、輸血準備；記錄 pre-ECMO VIS；ECPR 同步高品質 CPR。",
      "運轉中：流量／轉速、膜肺壓差、血氣、溶血指標、肢體灌流（VA／遠端套管）；追蹤 VIS 變化。",
      "脫離：VV 降 FdO₂／sweep；VA 降 flow＋Echo；有計畫的 trial off。",
    ],
  },

  drugs: [
    {
      group: "升壓／強心",
      items: [
        {
          name: "Norepinephrine",
          dose: "0.01–0.5（可更高）µg/kg/min",
          note: "敗血性休克首選；周邊短時可用，盡快中央線",
        },
        {
          name: "Vasopressin",
          dose: "固定 0.03 U/min（常見）",
          note: "常與 NE 併用；不依體重滴定",
        },
        {
          name: "Epinephrine",
          dose: "0.01–0.5 µg/kg/min",
          note: "心因／難以恢復之休克；注意乳酸／心律",
        },
        {
          name: "Dopamine",
          dose: "2–20 µg/kg/min",
          note: "較少作首選；劑量相關受體效應",
        },
        {
          name: "Dobutamine",
          dose: "2–20 µg/kg/min",
          note: "心輸出不足、血管阻力不低時",
        },
        {
          name: "Phenylephrine",
          dose: "0.1–1.5 µg/kg/min 或 bolus",
          note: "純 α；術中／麻醉相關低血壓常用",
        },
      ],
    },
    {
      group: "鎮靜／止痛／麻痺",
      items: [
        {
          name: "Propofol",
          dose: "5–50 µg/kg/min（或 0.3–3 mg/kg/h）",
          note: "短效；注意低血壓、高 TG、PRIS",
        },
        {
          name: "Midazolam",
          dose: "0.02–0.1 mg/kg/h",
          note: "長時間易蓄積；譫妄風險",
        },
        {
          name: "Dexmedetomidine",
          dose: "0.2–1.4 µg/kg/h",
          note: "可合作鎮靜；心搏過緩／低血壓",
        },
        {
          name: "Fentanyl",
          dose: "0.5–2 µg/kg/h（或 25–200 µg/h）",
          note: "加護止痛主幹之一",
        },
        {
          name: "Morphine",
          dose: "1–5 mg/h 或 0.05–0.1 mg/kg/h",
          note: "腎功能差／血流動力不穩慎用",
        },
        {
          name: "Cisatracurium",
          dose: "bolus 0.1–0.2 mg/kg → 1–3 µg/kg/min",
          note: "ARDS／同步不良；需鎮靜＋TOF 監測",
        },
      ],
    },
    {
      group: "抗心律／其他常用",
      items: [
        {
          name: "Amiodarone",
          dose: "150 mg／10 min → 1 mg/min×6 h → 0.5 mg/min",
          note: "AF／VT 等；低血壓、肝／甲狀腺",
        },
        {
          name: "Nicardipine",
          dose: "2.5–15 mg/h",
          note: "血壓滴定；神經外科常用",
        },
        {
          name: "Clevidipine",
          dose: "1–21 mg/h",
          note: "超短效靜脈降壓",
        },
        {
          name: "Insulin（R）IV",
          dose: "0.05–0.1 U/kg/h 起調",
          note: "DKA／HHS／嚴控血糖依 protocol",
        },
        {
          name: "Heparin（治療性）",
          dose: "bolus 後 12–18 U/kg/h 起調",
          note: "依 aPTT／anti-Xa；ECMO 另訂",
        },
        {
          name: "N-acetylcysteine",
          dose: "依 acetaminophen／顯影劑 protocol",
          note: "勿與一般霧化劑量混淆",
        },
      ],
    },
    {
      group: "電解質快速參考",
      items: [
        {
          name: "KCl IV",
          dose: "常見 10 mEq／hr（周邊）；中央可較快依院規",
          note: "監測心律；腎功能／尿量",
        },
        {
          name: "MgSO₄",
          dose: "1–2 g IV（30–60 min）常見",
          note: "低鎂、 Twave／TdP 相關",
        },
        {
          name: "Ca gluconate",
          dose: "1–2 g IV",
          note: "低鈣、高鉀心臟保護（非降 K）",
        },
        {
          name: "NaHCO₃",
          dose: "依 ABG／病因；ARDS 酸中毒可考慮",
          note: "注意 CO₂／容量／鈉負荷",
        },
      ],
    },
  ],
};
