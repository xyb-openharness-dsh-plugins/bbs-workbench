/* 小纤毛宝 BbsPal · Bardet-Biedl 综合征（BBS · 罕见病 R3 #08）演示数据（prototypes/v0.1 & SQLite 唯一同源种子）
 * 诚实声明：0 患者/家属访谈 · 0 临床审核；以下双患儿家长代记档案均为严格对齐 NHC 2025 / ERN 2024 / FDA 说明书的虚构合成随访示例。
 */
;(function (global) {
  'use strict'

  var TODAY = '2026-11-28'

  var METRIC_GROUPS = [
    { key: 'retinal_vision_erg', title: '1. 视网膜色素变性与视功能轨' },
    { key: 'obesity_hyperphagia', title: '2. 早发重度肥胖与食欲过盛轨' },
    { key: 'mc4r_setmelanotide_track', title: '3. MC4R 靶向药与饥饿感追踪' },
    { key: 'renal_cilium_protection', title: '4. 肾脏纤毛结构与滤过/尿蛋白保护' },
    { key: 'bp_cardiovascular', title: '5. 儿童动态血压与心血管负荷' },
    { key: 'metabolic_insulin_lipid', title: '6. 糖脂代谢与胰岛素抵抗筛查' },
    { key: 'hepatic_steatosis_fibrosis', title: '7. 脂肪肝与纤毛相关肝纤维化' },
    { key: 'polydactyly_growth_endocrine', title: '8. 身高生长与多指/趾术后康复' },
    { key: 'hearing_neuro_rehab', title: '9. 听力筛查与低视力/特教康复参与' }
  ]

  var METRIC_DEFS = [
    /* 组 1：视网膜色素变性与视功能轨 */
    {
      key: 'BCVA_LOGMAR',
      title: '最佳矫正视力（ETDRS logMAR）',
      shortTitle: '视力logMAR',
      category: 'retinal_vision_erg',
      unit: 'logMAR',
      decimals: 2,
      chartMode: 'curve',
      changeMode: 'abs',
      color: '#2b5b84',
      ctcaeTerm: 'Visual acuity decreased',
      note: '0.00 相当于标准视力 1.0，数值越大提示中心视力下降越明显（≥0.50 低视力评估参考线）；同诊室 ETDRS 视力表测量。'
    },
    {
      key: 'VISUAL_FIELD_MD',
      title: '自动视野平均缺损（Humphrey MD）',
      shortTitle: '视野MD',
      category: 'retinal_vision_erg',
      unit: 'dB',
      decimals: 1,
      chartMode: 'curve',
      changeMode: 'abs',
      color: '#3b76a8',
      ctcaeTerm: 'Visual field defect',
      note: '正常接近 0 dB（>-2.0 dB），负值绝对值越大提示周边视野向心性缩窄范围越广（<-12 dB 显著缩窄）；低龄不配合时留空不补 0。'
    },
    {
      key: 'OCT_CMT',
      title: '黄斑中心凹视网膜厚度（OCT）',
      shortTitle: '黄斑OCT',
      category: 'retinal_vision_erg',
      unit: 'μm',
      decimals: 0,
      chartMode: 'curve',
      changeMode: 'abs',
      color: '#5a6fa8',
      ctcaeTerm: null,
      note: '设备相关（常 220–280 μm）；外层光感受器萎缩变薄或继发黄斑水肿增厚须眼科医生判读，换设备拆可比组。'
    },
    {
      key: 'NIGHT_VISION_FIELD_GRADE',
      title: '暗适应夜盲与视野受限照护分级（0–3 级）',
      shortTitle: '夜盲视野分级',
      category: 'retinal_vision_erg',
      unit: '级',
      decimals: 0,
      chartMode: 'dots',
      discrete: true,
      changeMode: 'abs',
      color: '#1e4263',
      ctcaeTerm: 'Night blindness',
      note: '离散散点（0–3 级）：0=暗光行走自如 · 1=暗室适应变慢 · 2=典型夜盲伴偶撞桌角 · 3=白昼明显管状视野需定向辅具支持。'
    },

    /* 组 2：早发重度肥胖与食欲过盛轨 */
    {
      key: 'BMI_ZSCORE',
      title: '儿童年龄性别标准化 BMI Z-score',
      shortTitle: 'BMI Z值',
      category: 'obesity_hyperphagia',
      unit: 'SD',
      decimals: 2,
      chartMode: 'curve',
      changeMode: 'abs',
      color: '#b45309',
      ctcaeTerm: 'Obesity',
      note: '按 WHO/中国儿童生长标准 SDS：-1.0~+1.0 SD 正常，≥+2.0 SD 肥胖，≥+3.0 SD 早发重度肥胖；与视力轨分开记录不合总分。'
    },
    {
      key: 'WEIGHT_KG',
      title: '清晨空腹体重（同秤测量）',
      shortTitle: '空腹体重',
      category: 'obesity_hyperphagia',
      unit: 'kg',
      decimals: 1,
      chartMode: 'curve',
      changeMode: 'pct',
      color: '#d97706',
      ctcaeTerm: null,
      note: '固定晨起排空后同一台家用电子秤测量；换秤拆可比组，不跨秤连线或算差值。'
    },
    {
      key: 'WAIST_HEIGHT_RATIO',
      title: '腰围身高比（中心性肥胖比值 WHtR）',
      shortTitle: '腰围身高比',
      category: 'obesity_hyperphagia',
      unit: '比值',
      decimals: 2,
      chartMode: 'curve',
      changeMode: 'abs',
      color: '#c2410c',
      ctcaeTerm: null,
      note: '脐平腰围除以站立身高；儿童青少年参考上限 <0.48–0.50，反映中心性内脏脂肪蓄积变化。'
    },
    {
      key: 'HYPERPHAGIA_CAREGIVER_GRADE',
      title: '照护者食欲过盛与觅食行为分级（0–3 级）',
      shortTitle: '食欲过盛分级',
      category: 'obesity_hyperphagia',
      unit: '级',
      decimals: 0,
      chartMode: 'dots',
      discrete: true,
      changeMode: 'abs',
      color: '#c53030',
      ctcaeTerm: null,
      note: '离散散点（0–3 级）：0=饱腹正常 · 1=餐后易喊饿可转移 · 2=持续索食需定餐管理 · 3=重度病理性觅食/夜间寻食。'
    },

    /* 组 3：MC4R 靶向药与饥饿感追踪 */
    {
      key: 'SETMELANOTIDE_ADHERENCE_PCT',
      title: '塞美拉肽（Setmelanotide）医嘱执行率',
      shortTitle: 'MC4R执行率',
      category: 'mc4r_setmelanotide_track',
      unit: '%',
      decimals: 0,
      chartMode: 'curve',
      changeMode: 'abs',
      color: '#0f766e',
      ctcaeTerm: null,
      note: '周期内完成每日晨起皮下注射天数占医嘱天数百分比；未启用该药患儿记 0% 并标明仅生活方式管理，绝不建议用药。'
    },
    {
      key: 'HUNGER_VAS_SCORE',
      title: '家长代记日间最高饥饿感评分（0–10）',
      shortTitle: '饥饿感VAS',
      category: 'mc4r_setmelanotide_track',
      unit: '分',
      decimals: 1,
      chartMode: 'curve',
      changeMode: 'abs',
      color: '#0d9488',
      ctcaeTerm: null,
      note: '0 分完全不饿 · 1–3 分餐前正常饥饿 · 4–6 分餐间频繁喊饿 · 7–10 分极度持续饥饿感。'
    },

    /* 组 4：肾脏纤毛结构与滤过/尿蛋白保护 */
    {
      key: 'EGFR_ML_MIN',
      title: '估算肾小球滤过率（eGFR）',
      shortTitle: '肾滤过eGFR',
      category: 'renal_cilium_protection',
      unit: 'mL/min/1.73m²',
      decimals: 0,
      chartMode: 'curve',
      changeMode: 'abs',
      color: '#2f855a',
      ctcaeTerm: 'Chronic kidney disease',
      note: '儿科改良 Schwartz 公式计算；≥90 正常参考，60–89 轻度下降（CKD G2 随访区间），换公式自动拆可比组。'
    },
    {
      key: 'SERUM_CREATININE',
      title: '血清肌酐（酶法）',
      shortTitle: '血清肌酐',
      category: 'renal_cilium_protection',
      unit: 'μmol/L',
      decimals: 0,
      chartMode: 'curve',
      changeMode: 'pct',
      color: '#38a169',
      ctcaeTerm: 'Creatinine increased',
      note: '6–12 岁儿童常规参考 25–62 μmol/L，随年龄身高递增；结合 eGFR 与晨尿 uACR 联合复盘。'
    },
    {
      key: 'URINE_ACR',
      title: '晨尿白蛋白/肌酐比值（uACR）',
      shortTitle: '晨尿uACR',
      category: 'renal_cilium_protection',
      unit: 'mg/g',
      decimals: 1,
      chartMode: 'curve',
      changeMode: 'pct',
      color: '#276749',
      ctcaeTerm: 'Proteinuria',
      note: '晨尿 <30 mg/g 为正常参考，30–300 mg/g 为微量白蛋白尿随访区间；早期捕捉纤毛肾小球/小管负荷变化。'
    },
    {
      key: 'RENAL_CILIUM_RISK_GRADE',
      title: '肾脏超声结构与尿浓缩随访分级（0–3 级）',
      shortTitle: '纤毛肾脏分级',
      category: 'renal_cilium_protection',
      unit: '级',
      decimals: 0,
      chartMode: 'dots',
      discrete: true,
      changeMode: 'abs',
      color: '#6b4c9a',
      ctcaeTerm: null,
      note: '离散散点（0–3 级）：0=结构尿检正常 · 1=轻度胎儿分叶尿检正常 · 2=微囊/回声增强或夜尿微量蛋白尿 · 3=多发囊性发育不良伴持续蛋白尿或 eGFR 下降。'
    },

    /* 组 5：儿童动态血压与心血管负荷 */
    {
      key: 'SBP_MMHG',
      title: '诊室收缩压（同一上臂儿童袖带）',
      shortTitle: '收缩压SBP',
      category: 'bp_cardiovascular',
      unit: 'mmHg',
      decimals: 0,
      chartMode: 'curve',
      changeMode: 'abs',
      color: '#2b6cb0',
      ctcaeTerm: 'Hypertension',
      note: '儿童血压按年龄/性别/身高百分位对照（8–11 岁常 <115–120 mmHg）；与肾脏轨并置回顾但不写因果。'
    },
    {
      key: 'DBP_MMHG',
      title: '诊室舒张压（同一上臂儿童袖带）',
      shortTitle: '舒张压DBP',
      category: 'bp_cardiovascular',
      unit: 'mmHg',
      decimals: 0,
      chartMode: 'curve',
      changeMode: 'abs',
      color: '#4c51bf',
      ctcaeTerm: 'Hypertension',
      note: '8–11 岁常规参考 <75–80 mmHg；每次固定同侧上臂适配袖带静坐 5 分钟测量。'
    },

    /* 组 6：糖脂代谢与胰岛素抵抗筛查 */
    {
      key: 'HBA1C_PCT',
      title: '糖化血红蛋白（HbA1c）',
      shortTitle: '糖化HbA1c',
      category: 'metabolic_insulin_lipid',
      unit: '%',
      decimals: 1,
      chartMode: 'curve',
      changeMode: 'abs',
      color: '#9c4221',
      ctcaeTerm: null,
      note: '正常参考 <5.7%（5.7%–6.4% 关注糖耐量受损）；反映近 2–3 个月平均血糖水平。'
    },
    {
      key: 'HOMA_IR',
      title: '稳态模型胰岛素抵抗指数（HOMA-IR）',
      shortTitle: '胰岛素抵抗',
      category: 'metabolic_insulin_lipid',
      unit: '指数',
      decimals: 1,
      chartMode: 'curve',
      changeMode: 'pct',
      color: '#b7791f',
      ctcaeTerm: null,
      note: '空腹血糖 × 空腹胰岛素 / 22.5；青春期前儿童常规参考 <2.5–3.0，随减重改善明显。'
    },
    {
      key: 'TRIGLYCERIDES',
      title: '空腹甘油三酯（TG）',
      shortTitle: '甘油三酯TG',
      category: 'metabolic_insulin_lipid',
      unit: 'mmol/L',
      decimals: 2,
      chartMode: 'curve',
      changeMode: 'pct',
      color: '#975a16',
      ctcaeTerm: 'Hypertriglyceridemia',
      note: '儿童空腹理想参考 <1.13–1.47 mmol/L；早发中心性肥胖期重点定期复核血脂谱。'
    },

    /* 组 7：脂肪肝与纤毛相关肝纤维化 */
    {
      key: 'ALT_UL',
      title: '丙氨酸氨基转移酶（ALT）',
      shortTitle: '谷丙酶ALT',
      category: 'hepatic_steatosis_fibrosis',
      unit: 'U/L',
      decimals: 0,
      chartMode: 'curve',
      changeMode: 'pct',
      color: '#805ad5',
      ctcaeTerm: 'Alanine aminotransferase increased',
      note: '儿童常规参考 <25–30 U/L（成人 7–40 U/L）；反映肥胖性脂肪肝炎症负荷变化。'
    },
    {
      key: 'LIVER_STIFFNESS_KPA',
      title: '肝脏瞬时弹性成像硬度值（LSM）',
      shortTitle: '肝脏硬度LSM',
      category: 'hepatic_steatosis_fibrosis',
      unit: 'kPa',
      decimals: 1,
      chartMode: 'curve',
      changeMode: 'abs',
      color: '#6b46c1',
      ctcaeTerm: null,
      note: '正常参考 <6.5–7.0 kPa；BBS 同时存在代谢脂肪肝与纤毛肝纤维化双背景，报告值交由肝病专科判读。'
    },

    /* 组 8：身高生长与多指/趾术后康复 */
    {
      key: 'HEIGHT_CM',
      title: '立位身高（同一身高尺）',
      shortTitle: '立位身高',
      category: 'polydactyly_growth_endocrine',
      unit: 'cm',
      decimals: 1,
      chartMode: 'curve',
      changeMode: 'abs',
      color: '#0b7285',
      ctcaeTerm: null,
      note: '固定脱鞋贴墙测量，用于同日联动计算 BMI Z-score 与儿童年生长速率。'
    },
    {
      key: 'HAND_FOOT_FUNC_SCORE',
      title: '多指/趾术后手足抓握与步态功能评分',
      shortTitle: '手足功能分',
      category: 'polydactyly_growth_endocrine',
      unit: '分',
      decimals: 0,
      chartMode: 'curve',
      changeMode: 'abs',
      color: '#1971c2',
      ctcaeTerm: null,
      note: '0–100 分：90–100 分握笔精细与步行无受限，75–89 分需足弓鞋垫/握笔器辅助，骨科随访核对。'
    },

    /* 组 9：听力筛查与低视力/特教康复参与 */
    {
      key: 'PTA_DB_HL',
      title: '纯音/行为测听平均听阈（0.5–4 kHz）',
      shortTitle: '平均听阈PTA',
      category: 'hearing_neuro_rehab',
      unit: 'dB HL',
      decimals: 0,
      chartMode: 'curve',
      changeMode: 'abs',
      color: '#2c7a7b',
      ctcaeTerm: 'Hearing impaired',
      note: '正常听阈 ≤20–25 dB HL；视力受累患儿的听觉通道对定向行走与校园学习尤为关键，中耳炎后及时复测。'
    },
    {
      key: 'LOW_VISION_REHAB_HOURS',
      title: '每周低视力定向行走与言语特教时长',
      shortTitle: '低视力康复',
      category: 'hearing_neuro_rehab',
      unit: '小时/周',
      decimals: 1,
      chartMode: 'curve',
      changeMode: 'abs',
      color: '#2f855a',
      ctcaeTerm: null,
      note: '家长代记每周低视力助视器阅读、定向行走（O&M）及校内特教/言语融合训练总时长。'
    }
  ]

  var SCREEN_ITEMS = [
    { id: 'poly', name: '多指/趾（手足）', hint: '出生时即可见；记录侧别、手术日期与术后康复状态' },
    { id: 'gonad', name: '性腺与青春期发育', hint: '记录内分泌评估日期与青春期随访安排' },
    { id: 'neuro', name: '认知学习与校园 IEP', hint: '记录发育评估、特教大字教材与课堂前排支持状态' },
    { id: 'hearing', name: '听力（纯音/行为测听）', hint: '记录测听日期与中耳炎随访状态' },
    { id: 'dental', name: '口腔牙列与高腭弓', hint: '记录口腔科检查与正畸随访状态' },
    { id: 'liver', name: '肝脏超声与弹性成像', hint: '记录脂肪肝及纤毛肝纤维化筛查状态' },
    { id: 'smell', name: '嗅觉评估', hint: '记录门诊问诊或嗅觉测试状态' },
    { id: 'urinary', name: '泌尿与夜间遗尿', hint: '记录多饮多尿、夜尿次数及泌尿外科转诊状态' },
    { id: 'cardiac', name: '心脏超声', hint: '记录基线及随访心脏彩超报告归档状态' },
    { id: 'kidneyShape', name: '肾脏结构超声', hint: '记录胎儿分叶、肾实质微囊或肾盏形态原话归档状态' }
  ]

  var SCREEN_STATES = [
    { id: 'none', label: '未安排' },
    { id: 'booked', label: '已预约' },
    { id: 'done', label: '已做·结果待核' },
    { id: 'reviewed', label: '已核对' }
  ]

  function buildSeries(dates, phases, org, map) {
    var out = []
    var defMap = {}
    for (var i = 0; i < METRIC_DEFS.length; i++) defMap[METRIC_DEFS[i].key] = METRIC_DEFS[i]
    Object.keys(map).forEach(function (k) {
      var spec = map[k]
      var def = defMap[k] || {}
      for (var j = 0; j < dates.length; j++) {
        out.push({
          metricKey: k,
          date: dates[j],
          carePhase: phases[j],
          value: spec.vals[j],
          unit: def.unit || '',
          refLow: spec.refLow != null ? spec.refLow : null,
          refHigh: spec.refHigh != null ? spec.refHigh : null,
          method: spec.method || '门诊/家长代记标准记录',
          org: org,
          note: (spec.notes && spec.notes[j]) || ''
        })
      }
    })
    return out
  }

  var DATES_A = ['2026-06-10', '2026-07-12', '2026-08-18', '2026-10-11', '2026-11-21']
  var PHASES_A = ['多学科基线', '注射滴定满4周', '暑期复查满10周', '满4个月复查', '最近一次联合门诊']

  var DATES_B = ['2026-06-15', '2026-07-18', '2026-08-22', '2026-10-16', '2026-11-23']
  var PHASES_B = ['儿肾+眼科基线', '护肾干预第5周', '暑期联合随访', '满4个月复查', '最近一次联合门诊']

  var TRIAL_SAMPLES = [
    {
      nctId: 'NCT03746522',
      recordId: 'CTGOV:NCT03746522',
      title: '塞美拉肽（Setmelanotide，MC4R 激动剂）用于 ≥6 岁 Bardet-Biedl 综合征（BBS）与 Alström 综合征重度肥胖及病理性食欲过盛（Hyperphagia）的 III 期随机双盲安慰剂对照研究',
      fullTitle: 'A Phase 3 Trial of Setmelanotide (RM-493), a Melanocortin-4 Receptor (MC4R) Agonist, in Bardet-Biedl Syndrome (BBS) and Alström Syndrome Patients With Moderate to Severe Obesity',
      conditions: ['Bardet-Biedl Syndrome (BBS)', 'Early-Onset Severe Obesity', 'Hyperphagia'],
      interventions: ['Setmelanotide Daily Subcutaneous Injection (up to 3.0 mg QD)', 'Placebo Lead-in'],
      studyType: 'INTERVENTIONAL',
      phase: 'PHASE3',
      overallStatus: 'COMPLETED（登记状态，未核实）',
      hasChinaSite: false,
      healthyVolunteers: false,
      isBbsSpecific: true,
      url: 'https://clinicaltrials.gov/study/NCT03746522',
      summary: '≥6 岁临床或分子确诊 BBS 合并重度肥胖（儿童 BMI ≥第 97 百分位，eGFR ≥30 mL/min/1.73m²），评估 52 周 BMI Z-score 下降幅度、体重降幅及饥饿感评分变化。'
    },
    {
      nctId: 'NCT04966741',
      recordId: 'CTGOV:NCT04966741',
      title: '塞美拉肽（Setmelanotide）用于 2 至 <6 岁低龄 Bardet-Biedl 综合征（BBS）早发重度肥胖幼儿慢性体重管理与安全性的 III 期多中心研究（VENTURE）',
      fullTitle: 'A Phase 3 Multicenter Open-Label Study of Setmelanotide in Pediatric Patients Aged 2 to <6 Years With Obesity Due to Bardet-Biedl Syndrome or POMC/PCSK1/LEPR Deficiency (VENTURE)',
      conditions: ['Bardet-Biedl Syndrome (BBS)', 'Pediatric Early-Onset Obesity (Age 2-5 Years)', 'BMI Z-Score'],
      interventions: ['Setmelanotide Weight-Based Pediatric Subcutaneous Dosing (0.5 mg to 2.0 mg QD) × 52 Weeks'],
      studyType: 'INTERVENTIONAL',
      phase: 'PHASE3',
      overallStatus: 'COMPLETED（登记状态，未核实）',
      hasChinaSite: false,
      healthyVolunteers: false,
      isBbsSpecific: true,
      url: 'https://clinicaltrials.gov/study/NCT04966741',
      summary: '2 至 <6 岁确诊 BBS 且 BMI ≥第 97 百分位幼儿，评估 52 周 BMI Z-score 下降幅度、家长代记食欲过盛改善与皮肤/胃肠道安全性。'
    },
    {
      nctId: 'NCT06391307',
      recordId: 'CTGOV:NCT06391307',
      title: 'AAV 载体视网膜下腔基因替代疗法（AXV-101）治疗双等位 BBS1 基因变异所致 Bardet-Biedl 综合征视网膜色素变性的首次人体 I/II 期临床研究',
      fullTitle: 'First-in-Human Phase 1/2 Open-Label Dose-Escalation Trial of Subretinal AAV-BBS1 Gene Therapy for Retinal Degeneration in Patients With Biallelic BBS1 Bardet-Biedl Syndrome',
      conditions: ['Bardet-Biedl Syndrome Type 1 (BBS1)', 'Retinitis Pigmentosa', 'Rod-Cone Dystrophy'],
      interventions: ['Subretinal Injection of AAV-BBS1 Vector (AXV-101)'],
      studyType: 'INTERVENTIONAL',
      phase: 'PHASE1_PHASE2',
      overallStatus: 'RECRUITING（登记状态，未核实）',
      hasChinaSite: false,
      healthyVolunteers: false,
      isBbsSpecific: true,
      url: 'https://clinicaltrials.gov/study/NCT06391307',
      summary: '分子确诊双等位 BBS1 致病变异（含 c.1169T>G p.Met390Arg），OCT 显示黄斑区保留一定残存外核层/光感受器结构，评估安全性、BCVA、视野与暗适应敏锐度。'
    },
    {
      nctId: 'NCT03302273',
      recordId: 'CTGOV:NCT03302273',
      title: '国际 Bardet-Biedl 综合征临床注册登记库（CRIBBS）：涵盖 BBS1–BBS22+ 基因型-表型关联、慢性肾脏病进展与视网膜营养不良自然史队列',
      fullTitle: 'Clinical Registry Investigating Bardet-Biedl Syndrome (CRIBBS): Longitudinal Natural History Study of Ciliopathy Genotypes and Multiorgan Outcomes',
      conditions: ['Bardet-Biedl Syndrome (BBS1-BBS22+)', 'Ciliopathy', 'Renal Anomalies and Polydactyly'],
      interventions: ['Annual Longitudinal Multidisciplinary Registry Assessment (Genetics, Ophthalmology, Nephrology, Endocrinology)'],
      studyType: 'OBSERVATIONAL',
      phase: 'REGISTRY',
      overallStatus: 'RECRUITING（登记状态，未核实）',
      hasChinaSite: false,
      healthyVolunteers: false,
      isBbsSpecific: true,
      url: 'https://clinicaltrials.gov/study/NCT03302273',
      summary: '全年龄段临床或基因确诊 BBS 患者及家长代记参与，系统追踪肾脏 eGFR 斜率、肥胖、视力、多指/趾手术史及神经发育转归。'
    },
    {
      nctId: 'NCT05579691',
      recordId: 'CTGOV:NCT05579691',
      title: '儿童遗传性纤毛病相关性肾病（含 Bardet-Biedl 综合征 BBS2/BBS6/BBS10/BBS12）肾囊性结构异常、晨尿 uACR 控制与 eGFR 斜率保护的中国多中心队列',
      fullTitle: 'Prospective Multicenter Cohort of Pediatric Ciliopathy-Associated Nephropathy (Including Bardet-Biedl Syndrome) on Proteinuria Control and eGFR Preservation',
      conditions: ['Bardet-Biedl Syndrome Renal Disease', 'Pediatric Ciliopathy Nephropathy', 'Chronic Kidney Disease'],
      interventions: ['Standardized Renoprotective Monitoring (Schwartz eGFR, uACR, Ambulatory BP, ACEI/ARB Registry)'],
      studyType: 'OBSERVATIONAL',
      phase: 'PROSPECTIVE',
      overallStatus: 'RECRUITING（登记状态，未核实）',
      hasChinaSite: true,
      healthyVolunteers: false,
      isBbsSpecific: true,
      url: 'https://clinicaltrials.gov/study/NCT05579691',
      summary: '中国多中心儿童肾脏罕见病协作网前瞻队列，0–18 岁确诊遗传性纤毛病（含 BBS）伴超声肾脏结构异常、微量白蛋白尿或 CKD G1–G4 期患儿，随访 24–60 个月肾功能保护结局。'
    },
    {
      nctId: 'NCT05842109',
      recordId: 'CTGOV:NCT05842109',
      title: '儿童青少年遗传性视网膜营养不良（含 Bardet-Biedl 综合征视杆-视锥营养不良）定制滤光电子助视辅具联合定向行走（O&M）视觉康复多中心研究',
      fullTitle: 'Multicenter Trial of Electronic Low-Vision Aids Combined With Orientation and Mobility (O&M) Rehabilitation in Pediatric Inherited Retinal Dystrophies Including BBS',
      conditions: ['Bardet-Biedl Syndrome Retinopathy', 'Pediatric Low Vision', 'Night Blindness and Tunnel Vision'],
      interventions: ['Customized Spectral Filter + Electronic Video Magnifier + Structured O&M Training'],
      studyType: 'INTERVENTIONAL',
      phase: 'REHABILITATION',
      overallStatus: 'RECRUITING（登记状态，未核实）',
      hasChinaSite: true,
      healthyVolunteers: false,
      isBbsSpecific: true,
      url: 'https://clinicaltrials.gov/study/NCT05842109',
      summary: '中国多中心眼科与低视力康复中心研究，纳入 6–18 岁遗传性视网膜病变（含 BBS）且 BCVA logMAR 0.30–1.30 或视野 MD <-8 dB 学龄儿童，评估阅读速度、暗环境避障与生活质量。'
    }
  ]

  var profiles = [
    {
      id: 'profile-a',
      name: '陈小宇（模拟档案 A · 母亲林女士代记）',
      ageYears: 8,
      tag: '8岁男童 · BBS1纯合 c.1169T>G · 典型RP夜盲+早发重度肥胖 · Setmelanotide控重+低视力辅具',
      headline: '8 岁男童（母亲林女士代记），BBS1 纯合常见变异 c.1169T>G (p.Met390Arg)。近 5 个月在儿科内分泌科医嘱下完成 Setmelanotide 1→2→3 mg qd 晨起皮下注射滴定（执行率 93%–100%），BMI Z-score 由 +3.42 稳步降至 +2.35 SD，食欲过盛由 3 级降至 1 级；眼科配琥珀滤光镜及台式电子助视器，左肾轻度胎儿分叶（eGFR 108、uACR 8.5 稳定），双足六趾术后步态评分 96 分。',
      anchorDate: '2026-06-10',
      anchorLabel: 'BBS1 基因多学科基线与控重随访起点',
      actionPlan: '【主诊多学科医生原话照录】1）儿童内分泌科：维持塞美拉肽 3 mg 每日清晨皮下注射并轮换腹部/大腿部位，继续家庭三餐两点定时低升糖膳食，半年内复查皮肤科色素痣、HbA1c 与 HOMA-IR；2）眼科低视力门诊：坚持户外佩戴短波琥珀滤光镜与教室首排无反光照明席位，每 6 个月复查 ETDRS logMAR、视野与 OCT；3）儿肾科：每 6 个月复查晨尿 uACR、血肌酐与儿童血压，发热期避免自行滥用非甾体抗炎药。',
      dashKeys: ['BMI_ZSCORE', 'HYPERPHAGIA_CAREGIVER_GRADE', 'NIGHT_VISION_FIELD_GRADE', 'RENAL_CILIUM_RISK_GRADE'],
      isDemo: true,
      bbsRecord: {
        specimenDate: '2026-06-10',
        geneVariantText: 'BBS1（NM_024649.5）外显子 12 纯合错义变异 c.1169T>G (p.Met390Arg)，ACMG 报告原文分类：致病性（Pathogenic）；父母外周血 Sanger 验证均为杂合携带者',
        bbsSubtypeText: 'BBSome 核心复合体基因（BBS1 型）常染色体隐性纤毛病 · 典型视网膜色素变性 + 早发重度肥胖 + 双足轴后多趾术后',
        subtypeLabel: 'BBS1 纯合（Setmelanotide 控重 + 琥珀滤光镜/助视器 + 左肾轻度分叶平稳）',
        bealesErnCriteriaText: '【病历原话对照 Beales 1999 / ERN 2024】主要特征命中 4 项：视杆-视锥营养不良（夜盲+视野 MD -10.8 dB+ffERG 波幅显著降低）、双足轴后多趾（18 月龄已切除）、早发重度肥胖（6 岁 BMI Z-score >+3.0 SD）、左肾轻度持续性胎儿分叶；分子整合路径同步检出双等位 BBS1 致病变异。',
        polydactylySurgicalText: '出生见双足腓侧轴后六趾畸形（无手部多指）；18 月龄于儿童骨科行双足多趾切除及跖骨关节囊成形术，现穿定制足弓鞋垫，跑跳步态平稳（手足功能评分 96 分）。',
        retinaBaselineText: '4 岁半起傍晚昏暗走廊不敢独行；2026-06 基线 ETDRS 右眼 BCVA 0.42 logMAR，Humphrey 24-2 视野 MD -10.8 dB，OCT CMT 234 μm，全视野 ERG 暗适应视杆 b 波重度衰减；已配琥珀滤光防眩光镜及台式电子助视器。',
        renalStructuralText: '2026-06 泌尿系彩超：左肾轮廓见轻度持续性胎儿分叶改变，双肾皮髓质分界尚清、未见明确囊肿及肾积水；晨尿比重 1.020，无夜间遗尿，eGFR 104→108 mL/min/1.73m² 持续平稳。',
        endocrineNeuroText: '男性青春期前 Tanner I 期；韦氏儿童智测总智商 92（处理速度偏慢，已向小学申请大字电子讲义、前排防眩光座位及延长考试阅读时间）。',
        geneticsOrg: '示范儿童医学中心 · 遗传代谢与多学科 BBS 专病门诊',
        reportRef: 'WES-BBS1-2026-0610 / EYE-2026-1121'
      },
      visionRetinaAssessments: [
        { assessedOn: '2026-06-10', timepointLabel: '多学科基线', vaLogmar: 0.42, vfMdDb: -10.8, octCmtUm: 234, ergBwaveUv: 28, nightVisionFieldGrade: 2, lowVisionAidNote: '尚未配电子助视器；傍晚走廊需牵手行走', reportNoteVerbatim: '双眼视网膜周边少许骨细胞样色素沉着，ffERG 暗适应视杆反应重度降低，BCVA 0.42 logMAR', labOrg: '示范儿童医学中心眼科' },
        { assessedOn: '2026-08-18', timepointLabel: '暑期复查满10周', vaLogmar: 0.44, vfMdDb: -11.2, octCmtUm: 231, ergBwaveUv: 26, nightVisionFieldGrade: 2, lowVisionAidNote: '已配 527nm 琥珀色短波滤光防眩光眼镜及台式电子助视器（18pt 大字）', reportNoteVerbatim: '中心视力与视野较 6 月基本稳定，畏光不适感较配镜前缓解', labOrg: '示范儿童医学中心眼科低视力门诊' },
        { assessedOn: '2026-11-21', timepointLabel: '最近一次联合门诊', vaLogmar: 0.46, vfMdDb: -11.8, octCmtUm: 229, ergBwaveUv: 25, nightVisionFieldGrade: 2, lowVisionFieldNote: '', lowVisionAidNote: '校内落实首排无反光照明席位与大字讲义，每周完成 4.0 小时低视力阅读与定向训练', reportNoteVerbatim: '黄斑中心凹结构基本保留（OCT 229 μm），视野 MD -11.8 dB 缓慢演变，建议继续 6 月间隔随访', labOrg: '示范儿童医学中心眼科' }
      ],
      treatments: [
        {
          courseKind: 'polydactyly_postop_orthotics',
          title: '双足轴后多趾切除术与足弓鞋垫康复',
          regimenText: '18 月龄行双足腓侧多趾切除及跖骨成形术；学龄期配定制足弓承托矫形鞋垫，每 6 个月骨科随访步态',
          startDate: '2026-06-10',
          endDate: null,
          doseAdjustCnt: 0,
          cycleCount: 5,
          cumulativeNote: '手足功能评分由 92 分稳步升至 96 分，体育课快走与游泳无足底疼痛',
          statusText: '长期维持中',
          org: '示范儿童医学中心小儿骨科'
        },
        {
          courseKind: 'hyperphagia_nutrition_struct',
          title: 'Hyperphagia 家庭定时低升糖膳食与运动',
          regimenText: '三餐两点固定时刻表 + 厨房高热量零食视线管理 + 每日 45 分钟低冲击游泳/室内单车，全家人非指责支持',
          startDate: '2026-06-10',
          endDate: null,
          doseAdjustCnt: 1,
          cycleCount: 5,
          cumulativeNote: '腰围身高比由 0.62 降至 0.52，ALT 由 48 降至 22 U/L',
          statusText: '进行中',
          org: '示范儿童医学中心临床营养科'
        },
        {
          courseKind: 'mc4r_setmelanotide_sc',
          title: 'Setmelanotide 1→2→3mg qd 晨起注射',
          regimenText: '内分泌科医嘱启动塞美拉肽（IMCIVREE）：首周 1 mg qd 导入，第 3 周滴定 2 mg qd，第 7 周起维持 3 mg qd 每日清晨皮下注射',
          startDate: '2026-06-10',
          endDate: null,
          doseAdjustCnt: 2,
          cycleCount: 5,
          cumulativeNote: '执行率 93%–100%；BMI Z-score +3.42→+2.35 SD，食欲过盛 3 级→1 级；轻度晒黑样色素加深，皮肤镜核对无异常痣',
          statusText: '进行中',
          org: '示范儿童医学中心儿童内分泌科'
        },
        {
          courseKind: 'low_vision_om_rehab',
          title: '琥珀滤光镜 + 台式助视器 + 定向行走',
          regimenText: '低视力门诊定制 527nm 琥珀防眩光眼镜、台式电子助视器，协同小学落实前排照明席位与每周 4 小时 O&M 训练',
          startDate: '2026-08-18',
          endDate: null,
          doseAdjustCnt: 0,
          cycleCount: 3,
          cumulativeNote: '作业阅读疲劳明显减少，傍晚走廊使用随身头灯安全避障',
          statusText: '进行中',
          org: '示范儿童医学中心眼科低视力康复中心'
        }
      ],
      labs: buildSeries(DATES_A, PHASES_A, '示范儿童医学中心 / 母亲林女士代记', {
        BCVA_LOGMAR: { vals: [0.42, 0.42, 0.44, 0.44, 0.46], refLow: 0, refHigh: 0.30, method: 'ETDRS 视力表（同诊室）', notes: ['基线右眼 BCVA', '稳定', '轻度波动', '稳定', '配合琥珀镜阅读清晰'] },
        VISUAL_FIELD_MD: { vals: [-10.8, -11.0, -11.2, -11.5, -11.8], refLow: -2.0, refHigh: 0, method: 'Humphrey 24-2 视野', notes: ['周边视野向心缩窄', '复核平稳', '暑期复查', '秋季复查', '缓慢演变'] },
        OCT_CMT: { vals: [234, 233, 231, 230, 229], refLow: 220, refHigh: 280, method: 'SD-OCT（同台设备）' },
        NIGHT_VISION_FIELD_GRADE: { vals: [2, 2, 2, 2, 2], refLow: 0, refHigh: 0, method: '家长代记夜盲视野分级', notes: ['2级 傍晚楼道不敢独行', '2级 夜间照明辅助', '2级 配琥珀滤光镜', '2级 课间避障改善', '2级 校内首排照明席位'] },
        BMI_ZSCORE: { vals: [3.42, 3.18, 2.89, 2.58, 2.35], refLow: -1.0, refHigh: 1.0, method: 'WHO 儿童生长标准 SDS', notes: ['重度早发肥胖基线', '滴定4周稳步回落', '跌破 +3.0 重度线', '持续改善', '累计下降 1.07 SD'] },
        WEIGHT_KG: { vals: [46.8, 45.5, 44.1, 42.4, 41.2], refLow: 22, refHigh: 32, method: '家用电子秤（晨起空腹同秤）' },
        WAIST_HEIGHT_RATIO: { vals: [0.62, 0.60, 0.57, 0.54, 0.52], refLow: 0.40, refHigh: 0.48, method: '脐平卷尺/立位身高' },
        HYPERPHAGIA_CAREGIVER_GRADE: { vals: [3, 2, 1, 1, 1], refLow: 0, refHigh: 0, method: '家长代记食欲过盛分级', notes: ['3级 夜间寻食、餐后哭闹索食', '2级 夜间寻食消失', '1级 可按时正餐', '1级 餐后可专心作业', '1级 饱腹感平稳维持'] },
        SETMELANOTIDE_ADHERENCE_PCT: { vals: [93, 97, 100, 97, 100], refLow: 90, refHigh: 100, method: '家长晨起注射台账', notes: ['首周 1mg 导入', '滴定至 2mg qd', '维持 3mg qd', '旅行漏记1日补核', '满月100%执行'] },
        HUNGER_VAS_SCORE: { vals: [8.5, 5.5, 4.0, 3.5, 3.0], refLow: 0, refHigh: 3.0, method: '家长代记日间最高饥饿感 VAS' },
        EGFR_ML_MIN: { vals: [104, 105, 106, 107, 108], refLow: 90, refHigh: 130, method: '儿科改良 Schwartz 公式' },
        SERUM_CREATININE: { vals: [39, 38, 38, 37, 37], refLow: 25, refHigh: 62, method: '生化酶法' },
        URINE_ACR: { vals: [12.4, 11.0, 9.8, 9.0, 8.5], refLow: 0, refHigh: 30, method: '晨尿随机白蛋白/肌酐比' },
        RENAL_CILIUM_RISK_GRADE: { vals: [1, 1, 1, 1, 1], refLow: 0, refHigh: 0, method: '肾脏超声与浓缩随访分级', notes: ['1级 左肾轻度胎儿分叶', '1级 尿检正常', '1级 尿检正常', '1级 尿检正常', '1级 浓缩与尿检正常'] },
        SBP_MMHG: { vals: [110, 108, 106, 105, 104], refLow: 85, refHigh: 115, method: '右上臂儿童袖带诊室血压' },
        DBP_MMHG: { vals: [70, 69, 68, 67, 66], refLow: 55, refHigh: 75, method: '右上臂儿童袖带诊室血压' },
        HBA1C_PCT: { vals: [5.8, 5.7, 5.6, 5.4, 5.3], refLow: 4.0, refHigh: 5.7, method: '高效液相法' },
        HOMA_IR: { vals: [4.6, 3.9, 3.1, 2.5, 2.2], refLow: 0.5, refHigh: 2.5, method: '空腹血糖×胰岛素/22.5' },
        TRIGLYCERIDES: { vals: [2.45, 2.12, 1.85, 1.58, 1.42], refLow: 0.4, refHigh: 1.47, method: '生化酶法' },
        ALT_UL: { vals: [48, 41, 33, 26, 22], refLow: 7, refHigh: 30, method: '生化肝功' },
        LIVER_STIFFNESS_KPA: { vals: [6.4, 6.2, 5.9, 5.6, 5.4], refLow: 2.5, refHigh: 6.5, method: '瞬时弹性成像 FibroScan' },
        HEIGHT_CM: { vals: [128.5, 129.0, 129.8, 130.6, 131.2], refLow: 120, refHigh: 140, method: '同一面墙立位身高尺' },
        HAND_FOOT_FUNC_SCORE: { vals: [92, 93, 94, 95, 96], refLow: 90, refHigh: 100, method: '骨科手足功能量表' },
        PTA_DB_HL: { vals: [18, 18, 16, 16, 15], refLow: 0, refHigh: 20, method: '纯音测听（隔声室）' },
        LOW_VISION_REHAB_HOURS: { vals: [1.5, 2.5, 3.5, 4.0, 4.0], refLow: 3.0, refHigh: 6.0, method: '家长低视力康复周日志' }
      }),
      obesityHyperphagiaLogs: [
        { loggedOn: '2026-06-10', bmiZScore: 3.42, weightKg: 46.8, hyperphagiaCaregiverGrade: 3, hyperphagiaHqScore: 28, setmelanotideDoseMg: 1.0, injectionSkinNote: '首周 1 mg 晨起腹部注射，前 3 天轻度恶心后自愈，局部无硬结', nutritionBehaviorNote: '基线晚饭后 1 小时即哭闹寻食、夜间曾翻找冰箱；全家启动定时三餐两点表', org: '示范儿童医学中心儿童内分泌科' },
        { loggedOn: '2026-08-18', bmiZScore: 2.89, weightKg: 44.1, hyperphagiaCaregiverGrade: 1, hyperphagiaHqScore: 13, setmelanotideDoseMg: 3.0, injectionSkinNote: '维持 3 mg qd 满月，皮肤呈轻度均匀日晒色加深（MC1R 交叉表现），皮肤科镜检色素痣均平稳', nutritionBehaviorNote: '夜间寻食完全消失，餐间可专心拼乐高或游泳 45 分钟', org: '母亲林女士代记' },
        { loggedOn: '2026-11-21', bmiZScore: 2.35, weightKg: 41.2, hyperphagiaCaregiverGrade: 1, hyperphagiaHqScore: 10, setmelanotideDoseMg: 3.0, injectionSkinNote: '腹部与双大腿前外侧四区轮换注射，执行率 100%，无呕吐或情绪低落', nutritionBehaviorNote: '体重降 5.6 kg 的同时身高长高 2.7 cm，BMI Z-score 累计回落 1.07 SD', org: '示范儿童医学中心儿童内分泌科' }
      ],
      renalBpLogs: [
        { loggedOn: '2026-06-10', egfrVal: 104, scrUmol: 39, uacrMgMmol: 12.4, sbpMmhg: 110, dbpMmhg: 70, renalCiliumRiskGrade: 1, renalUsNote: '左肾轻度持续性胎儿分叶，双肾无囊肿积水，尿比重 1.020，无多饮夜尿', bpProtectNote: '8 岁儿童诊室血压 110/70 mmHg 正常区间；与肾脏并排追踪不推导因果', org: '示范儿童医学中心儿肾科' },
        { loggedOn: '2026-11-21', egfrVal: 108, scrUmol: 37, uacrMgMmol: 8.5, sbpMmhg: 104, dbpMmhg: 66, renalCiliumRiskGrade: 1, renalUsNote: '晨尿 uACR 8.5 mg/g（<30 正常），血肌酐与 eGFR 保持优良基线', bpProtectNote: '血压 104/66 mmHg 平稳，牢记发热期避免布洛芬等 NSAIDs 滥用', org: '示范儿童医学中心儿肾科' }
      ],
      endocrineMetabolicLogs: [
        { assessedOn: '2026-06-10', careCycleText: '多学科基线内分泌评估', hba1cPct: 5.8, fastingInsulinUiu: 20.4, tgMmol: 2.45, tshMiu: 2.65, liverStiffKpa: 6.4, gonadPubertyNote: '男童 Tanner I 期，双侧睾丸容积 2 mL 符合 8 岁青春期前', metabolicPlanNote: 'HbA1c 5.8% 处于临界关注区，HOMA-IR 4.6 提示胰岛素抵抗，颈后轻度黑棘皮', org: '示范儿童医学中心内分泌科' },
        { assessedOn: '2026-11-21', careCycleText: '控重满 5 个月内分泌复评', hba1cPct: 5.3, fastingInsulinUiu: 10.2, tgMmol: 1.42, tshMiu: 2.20, liverStiffKpa: 5.4, gonadPubertyNote: '身高 5 个月增长 2.7 cm，生长速率正常', metabolicPlanNote: 'HbA1c 降至 5.3%、HOMA-IR 降至 2.2、甘油三酯与 ALT 均回到儿童正常范围', org: '示范儿童医学中心内分泌科' }
      ],
      polydactylyRehabLogs: [
        { loggedOn: '2026-11-21', ptaDbHl: 15, handFootFuncScore: 96, polydactylyHandFootNote: '双足六趾术后 6 年余，瘢痕柔软无外翻疼痛，定制足弓鞋垫每半年随足长更换', cognitiveIepNote: '小学三年级落实前排防眩光席位、18pt 大字电子讲义与每周 4.0h 低视力定向训练', screenMatrixNote: '10 项共病筛查已核对 8 项，口腔正畸与嗅觉评估已预约寒假复核' }
      ],
      screens: [
        ['poly', 'reviewed', '2026-11-21', '双足轴后多趾（18 月龄已切除），术后步态评分 96 分', '小儿骨科原件已核'],
        ['gonad', 'reviewed', '2026-11-21', '青春期前 Tanner I 期，生长速率正常', '儿童内分泌科'],
        ['neuro', 'reviewed', '2026-10-11', '总智商 92，校内大字讲义与首排照明席位已落实', '发育行为科 + 小学 IEP'],
        ['hearing', 'reviewed', '2026-11-21', '纯音测听 PTA 15 dB HL（正常范围）', '耳鼻喉科'],
        ['dental', 'booked', '2027-01-15', '轻度牙列拥挤，已预约寒假儿童口腔正畸复查', '待就诊'],
        ['liver', 'reviewed', '2026-11-21', 'ALT 22 U/L、肝硬度 LSM 5.4 kPa（较基线 6.4 回落）', '消化科弹性成像'],
        ['smell', 'done', '2026-08-18', '门诊自述对淡花香不敏感，未做正式嗅棒测试', '家长代记'],
        ['urinary', 'reviewed', '2026-11-21', '无夜间遗尿，晨尿比重正常', '儿肾科'],
        ['cardiac', 'reviewed', '2026-06-10', '心脏超声结构及左室壁厚度正常', '心内科超声'],
        ['kidneyShape', 'reviewed', '2026-06-10', '左肾轻度持续性胎儿分叶，双肾无囊肿及积水', '超声科原件已核']
      ],
      meds: [
        { name: '塞美拉肽皮下注射液（Setmelanotide / IMCIVREE）', schedule: '3.0 mg 每日清晨皮下注射 1 次（四区轮换，内分泌科医嘱原文）', since: '2026-06-10', note: '定期核对皮肤色素加深与既有色素痣，不自行调量或停药' },
        { name: '维生素 D3 滴剂', schedule: '400 IU 口服 qd（儿保常规营养补充医嘱原文）', since: '2026-06-10', note: '随早餐服用' }
      ],
      visitPrep: [
        { kind: 'question', content: '小宇使用塞美拉肽满 5 个月皮肤整体略偏深、肚子上原有的 2 颗小黑痣大小没变，下月皮肤科年度复查是否需要做全身皮肤镜建档对照？', sourceRef: 'MC4R 治疗年度皮肤科核对', selectedForExport: true, addedOn: '2026-11-24' },
        { kind: 'question', content: '视野 MD 这半年从 -10.8 到 -11.8 dB，现在二年级升三年级作业量增加，台式电子助视器之外是否需要配一台轻便手持款带去学校？', sourceRef: '眼科低视力辅具评估', selectedForExport: true, addedOn: '2026-11-24' },
        { kind: 'checklist', content: '复诊必带：BBS1 基因 WES 报告、近 5 次身高体重与注射执行率表、OCT/视野原件、左肾彩超与晨尿 uACR 报告', sourceRef: '多学科联合门诊资料袋', selectedForExport: true, addedOn: '2026-11-24' }
      ],
      feelings: [
        { kind: 'caregiver_fatigue', notedOn: '2026-06-14', topic: '之前被亲戚说孩子只是贪吃，确诊后终于不再自责', body: '小宇从 1 岁半胖到现在，家里长辈总怪我们没管住孩子嘴。拿到 BBS1 报告、知道是下丘脑纤毛饱腹信号坏了那一刻我反而哭出来了——不是孩子不懂事，我们只需要和医生一起科学帮他。', author: '患儿母亲林女士', private: true },
        { kind: 'school_anxiety', notedOn: '2026-11-22', topic: '看到他傍晚戴着头灯稳稳走下楼心里踏实多了', body: '今天天黑得早，小宇自己打开书包挂灯，也没再问我要零食，回家专心用助视器写完作业。虽然路还长，但一条一条记下来感觉心里有底了。', author: '患儿母亲林女士', private: true }
      ],
      reports: [
        { reportKey: 'RPT-A-01', title: '全外显子组测序（WES）+ 父母家系验证报告（BBS1）', kind: '基因检测', reportedOn: '2026-06-10', sourceState: '原件已登记', keyFinding: 'BBS1 c.1169T>G (p.Met390Arg) 纯合致病变异，父母均为杂合携带' },
        { reportKey: 'RPT-A-02', title: '眼科视网膜色素变性综合评估（BCVA / 视野 / OCT / ffERG）', kind: '眼科视网膜与ERG', reportedOn: '2026-11-21', sourceState: '原件已登记', keyFinding: 'BCVA 0.46 logMAR，视野 MD -11.8 dB，OCT 229 μm，配 527nm 琥珀镜与台式电子助视器' },
        { reportKey: 'RPT-A-03', title: '儿科内分泌与肾脏 5 月随访生化/尿检全套', kind: '内分泌与儿肾', reportedOn: '2026-11-21', sourceState: '原件已登记', keyFinding: 'BMI Z-score +2.35 SD，HbA1c 5.3%，HOMA-IR 2.2，eGFR 108，uACR 8.5 mg/g' }
      ],
      docs: [
        { name: '2026-06-10_BBS1全外显子与家系验证报告.pdf', docType: '基因原件', docDate: '2026-06-10', state: '已核对' },
        { name: '2026-08-18_低视力门诊琥珀滤光镜与助视器处方单.pdf', docType: '辅具原件', docDate: '2026-08-18', state: '已核对' },
        { name: '2026-11-21_内分泌控重与儿肾随访化验原件.pdf', docType: '检验原件', docDate: '2026-11-21', state: '已核对' }
      ],
      hospitals: [
        { name: '示范儿童医学中心', dept: '遗传代谢科 / 儿童内分泌科 / 眼科低视力门诊 / 儿肾科', contact: 'BBS 罕见病多学科联合门诊' }
      ],
      savedTrials: [
        { nctId: 'NCT06391307', recordId: 'CTGOV:NCT06391307', tierLabel: '字段都对得上', matchedCount: 3, checkedCount: 3, unknownCount: 1, statusNote: '登记状态，未核实' },
        { nctId: 'NCT05842109', recordId: 'CTGOV:NCT05842109', tierLabel: '字段都对得上', matchedCount: 3, checkedCount: 3, unknownCount: 1, statusNote: '登记状态，未核实' }
      ]
    },
    {
      id: 'profile-b',
      name: '周小涵（模拟档案 B · 父亲周先生代记）',
      ageYears: 11,
      tag: '11岁女童 · BBS10复合杂合 · 双肾微囊CKD G2蛋白尿+临界高血压双轨护肾 · 便携助视器与O&M训练',
      headline: '11 岁女童（父亲周先生代记），BBS10 分子伴侣基因复合杂合变异 c.271dupT / c.1189A>G。双肾超声见皮髓质分界模糊伴多发微囊（纤毛肾脏分级 2 级）合并微量白蛋白尿及临界高血压，经儿肾科 ACEI 与低盐双轨护肾 5 个月，晨尿 uACR 由 64.0 降至 24.5 mg/g（回落 <30）、血压由 122/78 降至 108/68 mmHg、eGFR 72→78 稳定；眼科熟练使用便携电子助视器并坚持每周 4.5h 定向行走与校内大字特教融合。',
      anchorDate: '2026-06-15',
      anchorLabel: 'BBS10 儿肾双轨护肾与低视力融合起点',
      actionPlan: '【主诊多学科医生原话照录】1）儿肾科：维持医嘱降压减蛋白尿方案与低盐优质蛋白饮食，每 3 个月复查晨尿 uACR、血肌酐/血钾及 Schwartz eGFR；发热或腹泻脱水时严格规避布洛芬等 NSAIDs 药物，如突发少尿浮肿或剧烈头痛立即急诊；2）眼科低视力中心：每 6 个月复查视力、视野与 OCT，保持每周 4.5 小时定向行走及便携电子助视器校内应用；3）内分泌与营养科：继续规律家庭配餐（未启用注射减重药），半年复评青春期发育与糖脂代谢。',
      dashKeys: ['EGFR_ML_MIN', 'URINE_ACR', 'RENAL_CILIUM_RISK_GRADE', 'NIGHT_VISION_FIELD_GRADE'],
      isDemo: true,
      bbsRecord: {
        specimenDate: '2026-06-15',
        geneVariantText: 'BBS10（NM_024685.4）复合杂合变异：父源移码变异 c.271dupT (p.Cys91Leufs*5) [Pathogenic] + 母源错义变异 c.1189A>G (p.Arg397Gly) [Likely Pathogenic]',
        bbsSubtypeText: '分子伴侣蛋白复合体基因（BBS10 型）常染色体隐性纤毛病 · 肾脏微囊病变 CKD G2 + 视杆-视锥营养不良 + 左手轴后多指术后',
        subtypeLabel: 'BBS10 复合杂合（儿肾微囊/uACR 双轨护肾达标 + 便携电子助视器与 O&M 融合）',
        bealesErnCriteriaText: '【病历原话对照 Beales 1999 / ERN 2024】主要特征命中 4 项：视网膜色素变性（BCVA 0.58 logMAR、视野 MD -14.2 dB）、双肾皮髓质分界模糊伴多发微囊及蛋白尿、左手轴后多指术后、早发肥胖（BMI Z-score +2.68 SD）；次要特征见夜间多尿、分泌性中耳炎病史及牙列拥挤。',
        polydactylySurgicalText: '出生见左手尺侧轴后多指（已于 14 月龄切除重建），书写与握笔稍易疲劳，使用硅胶护指握笔器与电子助视键盘后手足功能评分由 88 升至 94 分。',
        retinaBaselineText: '7 岁确诊视杆-视锥营养不良；2026-06 基线 BCVA 0.58 logMAR、视野 MD -14.2 dB、OCT CMT 218 μm，暗光下偶撞桌角；熟练使用便携电子助视器、屏幕朗读及校内大字试卷，每周 4.5h 定向行走训练。',
        renalStructuralText: '2026-06 双肾彩超：双肾体积偏小伴皮髓质分界模糊，双肾实质见多发 2–4 mm 纤毛相关微囊肿，轻度肾盏扩张；基线夜尿 2 次/晚、eGFR 72、uACR 64.0 mg/g、诊室血压 122/78 mmHg。',
        endocrineNeuroText: '女童 11 岁 Tanner II 期初启，盆腔超声未见明显生殖道畸形；分泌性中耳炎经耳鼻喉随访 PTA 已由 28 恢复至 20 dB HL 正常区间。',
        geneticsOrg: '示范儿童肾脏与遗传中心 · 罕见纤毛病 MDT',
        reportRef: 'WES-BBS10-2026-0615 / REN-2026-1123'
      },
      visionRetinaAssessments: [
        { assessedOn: '2026-06-15', timepointLabel: '儿肾+眼科基线', vaLogmar: 0.58, vfMdDb: -14.2, octCmtUm: 218, ergBwaveUv: 14, nightVisionFieldGrade: 2, lowVisionAidNote: '暗光行走困难、课间偶撞桌角，开始申请便携电子助视器', reportNoteVerbatim: '双眼周边典型骨细胞样色素，血管变细，BCVA 0.58 logMAR，视野 MD -14.2 dB', labOrg: '示范儿童中心眼科' },
        { assessedOn: '2026-08-22', timepointLabel: '暑期联合随访', vaLogmar: 0.60, vfMdDb: -14.8, octCmtUm: 216, ergBwaveUv: 13, nightVisionFieldGrade: 2, lowVisionAidNote: '配置便携电子助视器并完成暑期定向行走（O&M）强化训练（4.0h/周）', reportNoteVerbatim: '黄斑中心厚度稳定（216 μm），无黄斑囊样水肿', labOrg: '示范儿童中心眼科低视力门诊' },
        { assessedOn: '2026-11-23', timepointLabel: '最近一次联合门诊', vaLogmar: 0.62, vfMdDb: -15.4, octCmtUm: 214, ergBwaveUv: 12, nightVisionFieldGrade: 2, lowVisionAidNote: '便携电子助视器与平板大字讲义熟练切换，每周坚持 4.5h O&M 与特教支持', reportNoteVerbatim: '视功能演变温和，低视力阅读速度明显提升', labOrg: '示范儿童中心眼科' }
      ],
      treatments: [
        {
          courseKind: 'renal_acei_bp_dual_guard',
          title: '儿肾科 ACEI 护肾减蛋白尿 + 低盐双轨随访',
          regimenText: '小儿肾内科医嘱规范启动 ACEI 护肾减蛋白尿方案，配合每日低盐（<3g）定量饮水、早晚家庭血压表记录及严格禁用 NSAIDs 备忘',
          startDate: '2026-06-15',
          endDate: null,
          doseAdjustCnt: 1,
          cycleCount: 5,
          cumulativeNote: '晨尿 uACR 由 64.0 降至 24.5 mg/g（<30 正常区间），诊室血压 122/78→108/68 mmHg，eGFR 72→78 稳定',
          statusText: '进行中',
          org: '示范儿童中心小儿肾脏内科'
        },
        {
          courseKind: 'low_vision_om_rehab',
          title: '便携电子助视器 + O&M 定向行走与校内大字特教',
          regimenText: '配置便携电子助视器、学校大字版试卷与防眩光台灯，坚持每周 4.5 小时定向行走及触觉/听觉代偿训练',
          startDate: '2026-06-15',
          endDate: null,
          doseAdjustCnt: 0,
          cycleCount: 5,
          cumulativeNote: '校内独立课间通行安全无磕碰，学业跟进顺利',
          statusText: '进行中',
          org: '示范儿童中心眼科低视力康复中心'
        },
        {
          courseKind: 'hyperphagia_nutrition_struct',
          title: '家庭定量配餐与黄瓜番茄低升糖加餐计划',
          regimenText: '未启用注射减重药，采用学校与家庭一致的定量三餐 + 高纤低能量加餐，配合规律快走与骑行',
          startDate: '2026-06-15',
          endDate: null,
          doseAdjustCnt: 0,
          cycleCount: 5,
          cumulativeNote: 'BMI Z-score 由 +2.68 稳步降至 +2.38 SD，食欲过盛由 2 级降至 1 级，肝硬度 7.6→6.1 kPa',
          statusText: '进行中',
          org: '示范儿童中心临床营养科'
        },
        {
          courseKind: 'polydactyly_postop_orthotics',
          title: '左手多指术后握笔精细康复与口腔/耳科协同',
          regimenText: '配硅胶护指握笔器与辅助键盘减少手部疲劳；耳鼻喉科随访分泌性中耳炎恢复听力至 20 dB HL',
          startDate: '2026-07-18',
          endDate: null,
          doseAdjustCnt: 0,
          cycleCount: 4,
          cumulativeNote: '手足功能评分 88→94 分，纯音测听 PTA 28→20 dB HL 恢复正常',
          statusText: '长期维持中',
          org: '示范儿童中心康复科与耳鼻喉科'
        }
      ],
      labs: buildSeries(DATES_B, PHASES_B, '示范儿童中心 / 父亲周先生代记', {
        BCVA_LOGMAR: { vals: [0.58, 0.58, 0.60, 0.60, 0.62], refLow: 0, refHigh: 0.30, method: 'ETDRS 视力表（同诊室）' },
        VISUAL_FIELD_MD: { vals: [-14.2, -14.5, -14.8, -15.1, -15.4], refLow: -2.0, refHigh: 0, method: 'Humphrey 24-2 视野' },
        OCT_CMT: { vals: [218, 217, 216, 215, 214], refLow: 220, refHigh: 280, method: 'SD-OCT（同台设备）' },
        NIGHT_VISION_FIELD_GRADE: { vals: [2, 2, 2, 2, 2], refLow: 0, refHigh: 0, method: '家长代记夜盲视野分级', notes: ['2级 暗光行走困难+偶撞桌角', '2级 夜间照明增强', '2级 暑期 O&M 训练', '2级 校内避障熟练', '2级 便携电子助视器熟练使用'] },
        BMI_ZSCORE: { vals: [2.68, 2.61, 2.52, 2.44, 2.38], refLow: -1.0, refHigh: 1.0, method: 'WHO 儿童生长标准 SDS' },
        WEIGHT_KG: { vals: [58.6, 58.1, 57.6, 57.2, 56.8], refLow: 32, refHigh: 46, method: '家用电子秤（晨起空腹同秤）' },
        WAIST_HEIGHT_RATIO: { vals: [0.56, 0.55, 0.54, 0.53, 0.52], refLow: 0.40, refHigh: 0.48, method: '脐平卷尺/立位身高' },
        HYPERPHAGIA_CAREGIVER_GRADE: { vals: [2, 2, 2, 1, 1], refLow: 0, refHigh: 0, method: '家长代记食欲过盛分级', notes: ['2级 餐间索食明显', '2级 家庭定量配餐', '2级 暑期规律运动', '1级 规律加餐黄瓜番茄', '1级 平稳可控'] },
        SETMELANOTIDE_ADHERENCE_PCT: { vals: [0, 0, 0, 0, 0], refLow: 0, refHigh: 100, method: '未启用注射药（仅生活方式管理）', notes: ['未启用注射药，评估临床试验中', '生活方式管理', '生活方式管理', '生活方式管理', '复诊讨论选项'] },
        HUNGER_VAS_SCORE: { vals: [6.5, 6.0, 5.5, 5.0, 4.8], refLow: 0, refHigh: 3.0, method: '家长代记日间最高饥饿感 VAS' },
        EGFR_ML_MIN: { vals: [72, 74, 75, 77, 78], refLow: 90, refHigh: 130, method: '儿科改良 Schwartz 公式', notes: ['CKD G2 随访基线', '护肾平稳', '稳步回升', '稳定', '持续稳定在 78'] },
        SERUM_CREATININE: { vals: [68, 66, 65, 64, 63], refLow: 25, refHigh: 62, method: '生化酶法' },
        URINE_ACR: { vals: [64.0, 48.5, 36.2, 28.0, 24.5], refLow: 0, refHigh: 30, method: '晨尿随机白蛋白/肌酐比', notes: ['微量白蛋白尿基线', '护肾5周显著回落', '接近正常线', '首次回落 <30', '维持正常 <30 mg/g'] },
        RENAL_CILIUM_RISK_GRADE: { vals: [2, 2, 2, 2, 2], refLow: 0, refHigh: 0, method: '肾脏超声与浓缩随访分级', notes: ['2级 双肾微囊+夜尿2次+微量白蛋白尿', '2级 护肾随访', '2级 夜尿减至1次', '2级 蛋白尿回落', '2级 蛋白尿<30，结构随访持续'] },
        SBP_MMHG: { vals: [122, 117, 113, 110, 108], refLow: 88, refHigh: 118, method: '右上臂儿童袖带诊室血压', notes: ['临界高血压关注', '回落至正常高值', '平稳', '达标', '稳定 108 mmHg'] },
        DBP_MMHG: { vals: [78, 74, 71, 69, 68], refLow: 55, refHigh: 76, method: '右上臂儿童袖带诊室血压' },
        HBA1C_PCT: { vals: [5.9, 5.8, 5.7, 5.6, 5.6], refLow: 4.0, refHigh: 5.7, method: '高效液相法' },
        HOMA_IR: { vals: [3.8, 3.5, 3.2, 2.9, 2.8], refLow: 0.5, refHigh: 3.0, method: '空腹血糖×胰岛素/22.5' },
        TRIGLYCERIDES: { vals: [2.18, 1.96, 1.82, 1.68, 1.60], refLow: 0.4, refHigh: 1.47, method: '生化酶法' },
        ALT_UL: { vals: [36, 32, 29, 26, 25], refLow: 7, refHigh: 30, method: '生化肝功' },
        LIVER_STIFFNESS_KPA: { vals: [7.6, 7.2, 6.8, 6.4, 6.1], refLow: 2.5, refHigh: 6.5, method: '瞬时弹性成像 FibroScan', notes: ['轻度偏高关注', '缓慢下降', '接近正常上限', '回落至 <6.5', '恢复正常范围'] },
        HEIGHT_CM: { vals: [144.2, 144.8, 145.5, 146.3, 146.8], refLow: 138, refHigh: 155, method: '同一面墙立位身高尺' },
        HAND_FOOT_FUNC_SCORE: { vals: [88, 90, 91, 93, 94], refLow: 90, refHigh: 100, method: '骨科手足功能量表' },
        PTA_DB_HL: { vals: [28, 24, 22, 20, 20], refLow: 0, refHigh: 20, method: '纯音测听（隔声室）', notes: ['分泌性中耳炎随访期', '逐步改善', '接近正常', '恢复正常 ≤20', '正常听力稳定'] },
        LOW_VISION_REHAB_HOURS: { vals: [2.0, 3.0, 4.0, 4.5, 4.5], refLow: 3.0, refHigh: 6.0, method: '家长低视力康复周日志' }
      }),
      obesityHyperphagiaLogs: [
        { loggedOn: '2026-06-15', bmiZScore: 2.68, weightKg: 58.6, hyperphagiaCaregiverGrade: 2, hyperphagiaHqScore: 19, setmelanotideDoseMg: null, injectionSkinNote: '未启用注射药物（仅生活方式管理并关注临床试验进展）', nutritionBehaviorNote: '餐间索食明显，与学校班主任协同实行固定加餐黄瓜/番茄方案', org: '父亲周先生代记' },
        { loggedOn: '2026-11-23', bmiZScore: 2.38, weightKg: 56.8, hyperphagiaCaregiverGrade: 1, hyperphagiaHqScore: 12, setmelanotideDoseMg: null, injectionSkinNote: '未启用注射药物', nutritionBehaviorNote: '体重降 1.8 kg、身高增 2.6 cm，食欲过盛降至 1 级，肝硬度亦从 7.6 降至 6.1 kPa', org: '父亲周先生代记' }
      ],
      renalBpLogs: [
        { loggedOn: '2026-06-15', egfrVal: 72, scrUmol: 68, uacrMgMmol: 64.0, sbpMmhg: 122, dbpMmhg: 78, renalCiliumRiskGrade: 2, renalUsNote: '双肾微囊肿（2–4 mm）伴皮髓质分界模糊、夜尿 2 次/晚，晨尿 uACR 64.0 mg/g', bpProtectNote: '诊室血压 122/78 mmHg 偏高，儿肾科启动护肾减蛋白尿与低盐方案（两轨并置不写因果）', org: '示范儿童中心儿肾科' },
        { loggedOn: '2026-11-23', egfrVal: 78, scrUmol: 63, uacrMgMmol: 24.5, sbpMmhg: 108, dbpMmhg: 68, renalCiliumRiskGrade: 2, renalUsNote: '晨尿 uACR 回落至 24.5 mg/g（<30 正常），血钾 4.2 mmol/L 正常，eGFR 稳定 78', bpProtectNote: '早晚家庭血压及诊室血压 108/68 mmHg 平稳；发热腹泻时谨记规避 NSAIDs', org: '示范儿童中心儿肾科' }
      ],
      endocrineMetabolicLogs: [
        { assessedOn: '2026-11-23', careCycleText: '五个月联合内分泌与肝病复评', hba1cPct: 5.6, fastingInsulinUiu: 13.4, tgMmol: 1.60, tshMiu: 2.85, liverStiffKpa: 6.1, gonadPubertyNote: '11 岁 Tanner II 期启动平稳，盆腔彩超未见异常', metabolicPlanNote: 'HbA1c 5.6% 回到正常范围，肝硬度 7.6→6.1 kPa 明显改善', org: '示范儿童中心内分泌科' }
      ],
      polydactylyRehabLogs: [
        { loggedOn: '2026-11-23', ptaDbHl: 20, handFootFuncScore: 94, polydactylyHandFootNote: '左手轴后多指术后手部功能 94 分，配硅胶握笔器书写轻松', cognitiveIepNote: '小学五年级融合教育顺畅，便携电子助视器与每周 4.5h O&M 训练持续进行', screenMatrixNote: '10 项共病筛查已核对 9 项，仅口腔正畸复查预约中；中耳炎恢复后听力 PTA 回归 20 dB HL' }
      ],
      screens: [
        ['poly', 'reviewed', '2026-11-23', '左手轴后多指（14 月龄切除），握笔评分 94 分', '小儿骨科原件已核'],
        ['gonad', 'reviewed', '2026-11-23', 'Tanner II 期青春期初启，盆腔彩超正常', '儿童内分泌科'],
        ['neuro', 'reviewed', '2026-10-16', '融合特教大字试卷与电子助视器已全面落实', '发育行为科 + 学校 IEP'],
        ['hearing', 'reviewed', '2026-11-23', '分泌性中耳炎恢复，纯音测听 PTA 20 dB HL 正常', '耳鼻喉科'],
        ['dental', 'booked', '2027-01-20', '轻度牙列拥挤，已预约寒假口腔正畸评估', '待就诊'],
        ['liver', 'reviewed', '2026-11-23', '肝硬度 LSM 由 7.6 降至 6.1 kPa，ALT 25 U/L', '消化科弹性成像'],
        ['smell', 'reviewed', '2026-08-22', '自述嗅觉轻度减退，已记录家庭燃气报警器安全措施', '门诊记录'],
        ['urinary', 'reviewed', '2026-11-23', '夜尿由 2 次减至 1 次，无尿路感染', '儿肾科'],
        ['cardiac', 'reviewed', '2026-06-15', '心脏超声结构与左室功能正常', '心内科超声'],
        ['kidneyShape', 'reviewed', '2026-06-15', '双肾皮髓质分界模糊伴多发 2–4 mm 微囊肿', '超声科原件已核']
      ],
      meds: [
        { name: '儿肾科护肾减蛋白尿医嘱药物（ACEI 处方原文照录）', schedule: '每日 1 次晚间固定时间口服（按儿肾科门诊处方剂量执行）', since: '2026-06-15', note: '定期复查血肌酐、血钾与早晚家庭血压；发热脱水先联系儿肾科' }
      ],
      visitPrep: [
        { kind: 'question', content: '小涵晨尿 uACR 已经连续两次降到 30 mg/g 以下，血钾和 eGFR 78 都很稳，接下来复查肾功尿检的间隔可以拉长到 3 个月一次吗？', sourceRef: '儿肾科蛋白尿与血压双轨复评', selectedForExport: true, addedOn: '2026-11-25' },
        { kind: 'question', content: '小涵目前 BMI Z-score +2.38、食欲过盛 1 级且 eGFR 78，是否需要纳入儿科纤毛肾病多中心队列（NCT05579691）随访？', sourceRef: '临床研究与队列咨询', selectedForExport: true, addedOn: '2026-11-25' },
        { kind: 'checklist', content: '复诊必带：BBS10 基因报告、近 5 次晨尿 uACR 与 eGFR 曲线、早晚家庭血压本、双肾微囊彩超及便携助视器随访单', sourceRef: '儿肾+眼科联合复诊包', selectedForExport: true, addedOn: '2026-11-25' }
      ],
      feelings: [
        { kind: 'caregiver_fatigue', notedOn: '2026-06-20', topic: '看到双肾微囊和蛋白尿 64 那天整晚没睡着', body: '知道 BBS10 更容易累及肾脏，拿到 uACR 64 的化验单我整夜翻论文怕孩子很快恶化。医生安慰说早发现早护肾、把蛋白尿和血压稳住最重要，现在降到 24.5 心里终于轻松很多。', author: '患儿父亲周先生', private: true },
        { kind: 'family', notedOn: '2026-11-24', topic: '女儿自己拿着便携助视器给我读作文', body: '晚上小涵自己用便携助视器放大读完一整篇作文，还说定向行走课学会了用听声辨位过走廊。作为爸爸既心疼又骄傲。', author: '患儿父亲周先生', private: true }
      ],
      reports: [
        { reportKey: 'RPT-B-01', title: '全外显子组测序（WES）+ 家系共分离报告（BBS10）', kind: '基因检测', reportedOn: '2026-06-15', sourceState: '原件已登记', keyFinding: 'BBS10 复合杂合 c.271dupT / c.1189A>G，双亲验证符合常染色体隐性遗传' },
        { reportKey: 'RPT-B-02', title: '双肾结构彩超 + CKD G2 期尿蛋白与动态血压评估', kind: '肾脏超声与生化', reportedOn: '2026-11-23', sourceState: '原件已登记', keyFinding: '双肾微囊肿稳定；uACR 64.0→24.5 mg/g，eGFR 72→78，诊室血压 108/68 mmHg' },
        { reportKey: 'RPT-B-03', title: '眼科低视力与定向行走 5 月复评报告', kind: '眼科视网膜与ERG', reportedOn: '2026-11-23', sourceState: '原件已登记', keyFinding: 'BCVA 0.62 logMAR，视野 MD -15.4 dB，便携电子助视器与 4.5h/周 O&M 训练达标' }
      ],
      docs: [
        { name: '2026-06-15_BBS10复合杂合基因检测原件.pdf', docType: '基因原件', docDate: '2026-06-15', state: '已核对' },
        { name: '2026-11-23_儿肾科uACR回落与双肾彩超原件.pdf', docType: '检验与影像原件', docDate: '2026-11-23', state: '已核对' },
        { name: '2026-11-23_低视力助视器与学校IEP融合方案.pdf', docType: '康复原件', docDate: '2026-11-23', state: '已核对' }
      ],
      hospitals: [
        { name: '示范儿童肾脏与遗传中心', dept: '小儿肾脏内科 / 眼科低视力门诊 / 儿童内分泌科', contact: '纤毛病 MDT 随访中心' }
      ],
      savedTrials: [
        { nctId: 'NCT05579691', recordId: 'CTGOV:NCT05579691', tierLabel: '字段都对得上', matchedCount: 3, checkedCount: 3, unknownCount: 1, statusNote: '登记状态，未核实' },
        { nctId: 'NCT05842109', recordId: 'CTGOV:NCT05842109', tierLabel: '字段都对得上', matchedCount: 3, checkedCount: 3, unknownCount: 1, statusNote: '登记状态，未核实' }
      ]
    }
  ]

  global.DEMO_DATA = {
    TODAY: TODAY,
    METRIC_GROUPS: METRIC_GROUPS,
    METRIC_DEFS: METRIC_DEFS,
    SCREEN_ITEMS: SCREEN_ITEMS,
    SCREEN_STATES: SCREEN_STATES,
    TRIAL_SAMPLES: TRIAL_SAMPLES,
    profiles: profiles
  }
})(typeof window !== 'undefined' ? window : globalThis)
