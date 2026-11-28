/* Bardet-Biedl 综合征（BBS · 罕见病 R3 #08 · 小纤毛宝 BbsPal）规范化数据模型（schema.sql / 0001_initial）
 *
 * 家族四条契约：
 *   1. 看法恒不为结论（viewpoints 只是患儿家长/家属视角记录，无 is_conclusion 列）；
 *   2. 显式 null ≠ 0：未知日期、缺失测量值一律 NULL，不用空串或 0 冒充；
 *   3. 更正只新增版本，不覆盖（事实表带 ver 与 superseded_by，历史行保留）；
 *   4. 事实四层不合并（原始文件 / 导入候选 / 核对事实 / 指标观测分表存放）。
 *
 * BBS 纤毛病数据层红线（0 判读列）：
 *   A. 全库不设任何判读类、推算类或入选资格类列名；
 *   B. BBS1–BBS22 基因分型、Beales / ERN 2024 临床特征、视网膜与肾脏超声结论仅原话照录，工作台绝不推算；
 *   C. 9 大分组 24 项核心指标（含 HYPERPHAGIA_CAREGIVER_GRADE / NIGHT_VISION_FIELD_GRADE / RENAL_CILIUM_RISK_GRADE 离散散点）仅存客观测量值与自带参考区间；
 *   D. 临床试验匹配仅存核对项数（matched_count / checked_count / unknown_count），pct 读时计算；
 *   E. 私密记录三出口隔离：所有含隐私敏感风险的表均设 is_private（feelings_logs 缺省为 1），
 *      读模型看板摘要 / 复诊导出 / AI 上下文三出口共用同一 filterPublicRecords() 强制排除 is_private=1。
 */

PRAGMA foreign_keys = ON;

/* ---------- 一、档案与页面目录（4） ---------- */

CREATE TABLE IF NOT EXISTS subjects (
  profile_key   TEXT PRIMARY KEY,
  name          TEXT NOT NULL,
  age_years     INTEGER,
  meta          TEXT,            -- 侧栏第二行（如 7岁男 · BBS1纯合 · Setmelanotide控重+视力/肾脏随访）
  headline      TEXT,            -- 看板顶部家长代记客观事实摘要
  anchor_date   TEXT,            -- 基因确诊或建立多学科随访锚点（YYYY-MM-DD，无则 NULL）
  anchor_label  TEXT,            -- 如「BBS1 基因确诊与多学科随访建档起点」
  action_plan   TEXT,            -- 医生行动计划【原话照录】，界面不生成；无则 NULL
  dash_keys     TEXT,            -- JSON 数组：看板快捷卡键序
  created_on    TEXT,
  is_demo       INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS section_titles (
  profile_key TEXT NOT NULL REFERENCES subjects(profile_key),
  key         TEXT NOT NULL,
  title       TEXT NOT NULL,
  ord         INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (profile_key, key)
);

CREATE TABLE IF NOT EXISTS metric_defs (
  key           TEXT PRIMARY KEY,
  title         TEXT NOT NULL,
  category      TEXT NOT NULL,   -- 9大随访分组 key
  unit          TEXT NOT NULL,
  decimals      INTEGER NOT NULL DEFAULT 1,
  chart_mode    TEXT NOT NULL DEFAULT 'curve', -- curve（连续曲线） / dots（离散散点，不连折线）
  change_mode   TEXT NOT NULL DEFAULT 'pct',   -- pct / abs
  color         TEXT NOT NULL,
  ctcae_term    TEXT,            -- 关联 ERN / NHC 2025 监测条目，无则 NULL
  note          TEXT,
  ord           INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS metric_group_titles (
  profile_key TEXT NOT NULL REFERENCES subjects(profile_key),
  category    TEXT NOT NULL,
  title       TEXT NOT NULL,
  ord         INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (profile_key, category)
);

/* ---------- 二、核心化验与监测指标（1） ---------- */

CREATE TABLE IF NOT EXISTS lab_results (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  metric_key    TEXT NOT NULL REFERENCES metric_defs(key),
  measured_on   TEXT,            -- YYYY-MM-DD，未知则 NULL
  care_phase    TEXT,            -- 初诊基线 / 第3个月复查 / 第6个月复查 / 第9个月复查 / 第12个月年度随访
  value         REAL,            -- 数值型测量值
  value_text    TEXT,            -- 补充文本
  unit          TEXT,
  ref_low       REAL,            -- 报告自带参考下限
  ref_high      REAL,            -- 报告自带参考上限
  method        TEXT,            -- ETDRS 视力表 / Humphrey 视野 / OCT / ERG / 晨起空腹称重 / 生化 / 家长代记量表
  org           TEXT,            -- 检验/眼科/儿科机构或「家长代记」
  report_id     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  note          TEXT,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

/* ---------- 三、Bardet-Biedl 综合征（BBS）专属临床实体（7） ---------- */

/* 1. BBS1–BBS22 纤毛病基因分型与临床特征原话照录 */
CREATE TABLE IF NOT EXISTS bbs_genotype_profile (
  id                       INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key              TEXT NOT NULL REFERENCES subjects(profile_key),
  specimen_date            TEXT,            -- 基因检测/临床建档报告日期
  gene_variant_text        TEXT NOT NULL,   -- BBS1–BBS22 致病基因与变异位点原话照录
  bbs_subtype_text         TEXT NOT NULL,   -- 遗传模式与纤毛病临床表型组合原话（工作台绝不推算）
  beales_ern_criteria_text TEXT,            -- Beales 1999 / ERN 2024 主要与次要特征病历原话照录
  polydactyly_surgical_text TEXT,           -- 多指/趾解剖部位与骨科手术史原话照录
  retina_baseline_text     TEXT,            -- 眼科视网膜色素变性、夜盲、视野与 ERG 基线原话
  renal_structural_text    TEXT,            -- 肾脏超声结构（皮髓质分界/微囊肿/发育不良）原话
  endocrine_neuro_text     TEXT,            -- 性腺/内分泌、认知学习与多学科随访安排原话
  genetics_org             TEXT,
  report_ref               TEXT,
  is_private               INTEGER NOT NULL DEFAULT 0,
  ver                      INTEGER NOT NULL DEFAULT 1,
  superseded_by            INTEGER,
  created_on               TEXT
);

/* 2. 眼科视网膜色素变性、夜盲视野与低视力辅具随访记录 */
CREATE TABLE IF NOT EXISTS vision_retina_assessments (
  id                       INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key              TEXT NOT NULL REFERENCES subjects(profile_key),
  assessed_on              TEXT NOT NULL,
  timepoint_label          TEXT NOT NULL,   -- baseline / month_3 / month_6 / month_9 / month_12_followup
  va_logmar                REAL,            -- 最佳矫正视力（logMAR）
  vf_md_db                 REAL,            -- 视野平均缺损 MD（dB）
  oct_cmt_um               REAL,            -- 黄斑中心厚度 OCT（µm）
  erg_bwave_uv             REAL,            -- 暗适应 ERG b 波振幅（µV）
  night_vision_field_grade INTEGER,         -- 家长代记夜盲与管状视野分级（0–3 离散节点）
  low_vision_aid_note      TEXT,            -- 低视力辅具、电子助视器、大字字号与教室前排安排原话
  report_note_verbatim     TEXT,            -- 眼科门诊报告原话照录
  lab_org                  TEXT,
  note                     TEXT,
  is_private               INTEGER NOT NULL DEFAULT 0,
  ver                      INTEGER NOT NULL DEFAULT 1,
  superseded_by            INTEGER,
  created_on               TEXT
);

/* 3. 多学科干预与 MC4R 激动剂 / 低视力康复 / 护肾 / 多指术后治疗历程 */
CREATE TABLE IF NOT EXISTS treatment_courses (
  id               INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key      TEXT NOT NULL REFERENCES subjects(profile_key),
  course_kind      TEXT NOT NULL,     -- mc4r_setmelanotide / diet_hyperphagia_program / low_vision_rehab_aid / renal_bp_protection / polydactyly_orthopedic_surgery / other
  title            TEXT NOT NULL,     -- 简短标签（用于一图秀泳道）
  regimen_text     TEXT,              -- 完整方案原话
  start_date       TEXT NOT NULL,
  end_date         TEXT,              -- NULL 表示进行中
  dose_adjust_cnt  INTEGER,           -- 剂量滴定或方案调整次数
  cycle_count      INTEGER,           -- 随访月数/阶段数
  cumulative_note  TEXT,              -- 关键耐受、辅具配置或手术康复备注
  status_text      TEXT,              -- 已完成 / 进行中 / 计划中 / 长期维持中
  org              TEXT,
  note             TEXT,
  is_private       INTEGER NOT NULL DEFAULT 0,
  ver              INTEGER NOT NULL DEFAULT 1,
  superseded_by    INTEGER,
  created_on       TEXT
);

/* 4. 早发重度肥胖、食欲过盛（Hyperphagia）与 Setmelanotide 耐受日志（家长代记） */
CREATE TABLE IF NOT EXISTS obesity_hyperphagia_logs (
  id                          INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key                 TEXT NOT NULL REFERENCES subjects(profile_key),
  logged_on                   TEXT NOT NULL,
  bmi_z_score                 REAL,            -- 儿童年龄别 BMI Z-score（SD）
  weight_kg                   REAL,            -- 晨起空腹体重（kg）
  hyperphagia_caregiver_grade INTEGER,         -- 家长代记食欲过盛分级（0–3 离散节点）
  hyperphagia_hq_score        INTEGER,         -- HQ-CT 食欲过盛家长量表总分（0–36 分）
  setmelanotide_dose_mg       REAL,            -- MC4R 激动剂每日皮下剂量（mg，未用药为 NULL）
  injection_skin_note         TEXT,            -- 注射部位反应、皮肤色素加深或胃肠道耐受记录
  nutrition_behavior_note     TEXT,            -- 家庭定时分餐、锁厨/视觉提示与运动习惯家长笔记
  org                         TEXT,
  note                        TEXT,
  is_private                  INTEGER NOT NULL DEFAULT 0,
  ver                         INTEGER NOT NULL DEFAULT 1,
  superseded_by               INTEGER
);

/* 5. 纤毛肾脏结构、eGFR / 尿蛋白 UACR 与儿童血压双轨护肾日志 */
CREATE TABLE IF NOT EXISTS renal_bp_logs (
  id                      INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key             TEXT NOT NULL REFERENCES subjects(profile_key),
  logged_on               TEXT NOT NULL,
  egfr_val                REAL,            -- 估算肾小球滤过率（mL/min/1.73m²）
  scr_umol                REAL,            -- 血肌酐（µmol/L）
  uacr_mg_mmol            REAL,            -- 尿白蛋白/肌酐比值（mg/mmol）
  sbp_mmhg                REAL,            -- 诊室收缩压（mmHg）
  dbp_mmhg                REAL,            -- 诊室舒张压（mmHg）
  renal_cilium_risk_grade INTEGER,         -- 纤毛肾脏结构与尿检关注分级（0–3 离散节点）
  renal_us_note           TEXT,            -- 肾脏超声结构与遗尿/多饮多尿原话记录
  bp_protect_note         TEXT,            -- 血压管理与肾脏保护随访医嘱原话（两轨并置不写因果）
  org                     TEXT,
  note                    TEXT,
  is_private              INTEGER NOT NULL DEFAULT 0,
  ver                     INTEGER NOT NULL DEFAULT 1,
  superseded_by           INTEGER
);

/* 6. 内分泌糖脂代谢、甲状腺、肝纤维化与青春期性腺随访日志 */
CREATE TABLE IF NOT EXISTS endocrine_metabolic_logs (
  id                  INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key         TEXT NOT NULL REFERENCES subjects(profile_key),
  assessed_on         TEXT NOT NULL,
  care_cycle_text     TEXT,            -- 当前随访节点（如 半年内分泌联合门诊）
  hba1c_pct           REAL,            -- 糖化血红蛋白（%）
  fasting_insulin_uiu REAL,            -- 空腹胰岛素（µIU/mL）
  tg_mmol             REAL,            -- 甘油三酯（mmol/L）
  tsh_miu             REAL,            -- 促甲状腺激素 TSH（mIU/L）
  liver_stiff_kpa     REAL,            -- 肝脏瞬时弹性硬度（kPa）
  gonad_puberty_note  TEXT,            -- 性腺与青春期发育评估原话
  metabolic_plan_note TEXT,            -- 糖脂代谢与肝脏随访记录原话
  org                 TEXT,
  note                TEXT,
  is_private          INTEGER NOT NULL DEFAULT 0,
  ver                 INTEGER NOT NULL DEFAULT 1,
  superseded_by       INTEGER
);

/* 7. 多指/趾术后康复、听力/口腔/认知 IEP 教育与共病筛查矩阵日志 */
CREATE TABLE IF NOT EXISTS polydactyly_rehab_logs (
  id                       INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key              TEXT NOT NULL REFERENCES subjects(profile_key),
  logged_on                TEXT NOT NULL,
  pta_db_hl                REAL,            -- 纯音平均听阈（dB HL）
  hand_foot_func_score     REAL,            -- 多指/趾术后手足功能活动评分（0–100 分）
  polydactyly_hand_foot_note TEXT,          -- 多指/趾术后抓握、鞋履适配与步态康复原话
  cognitive_iep_note       TEXT,            -- 认知发育评估、学校个别化教育计划（IEP）与大字教材支持
  screen_matrix_note       TEXT,            -- 口腔牙列、嗅觉、心脏超声与泌尿遗尿筛查流程状态摘要
  note                     TEXT,
  is_private               INTEGER NOT NULL DEFAULT 0,
  ver                      INTEGER NOT NULL DEFAULT 1,
  superseded_by            INTEGER
);

/* ---------- 四、私密感受、复诊准备与临床试验（4） ---------- */

CREATE TABLE IF NOT EXISTS feelings_logs (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  kind          TEXT NOT NULL,   -- feel / caregiver_fatigue / school_anxiety / family
  noted_on      TEXT NOT NULL,
  topic         TEXT,            -- 夜间找食安抚焦虑 / 傍晚视力下降担忧 / 肾功复查前心情
  body          TEXT NOT NULL,
  author        TEXT,            -- 患儿母亲 / 患儿父亲 / 家属
  is_private    INTEGER NOT NULL DEFAULT 1,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

CREATE TABLE IF NOT EXISTS visit_prep_items (
  id                  INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key         TEXT NOT NULL REFERENCES subjects(profile_key),
  item_kind           TEXT NOT NULL, -- question / checklist / reminder
  content             TEXT NOT NULL,
  source_ref          TEXT,          -- 来源说明（如 Setmelanotide 滴定复评 / 低视力辅具适配 / 尿蛋白与血压核对）
  selected_for_export INTEGER NOT NULL DEFAULT 1,
  added_on            TEXT,
  answered_on         TEXT,          -- NULL = 待问
  is_private          INTEGER NOT NULL DEFAULT 0,
  ver                 INTEGER NOT NULL DEFAULT 1,
  superseded_by       INTEGER
);

CREATE TABLE IF NOT EXISTS trials_matches (
  id                INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key       TEXT NOT NULL REFERENCES subjects(profile_key),
  nct_id            TEXT NOT NULL,
  record_id         TEXT NOT NULL,
  snapshot_date     TEXT NOT NULL,
  tier_label        TEXT NOT NULL, -- 字段都对得上 / 部分对得上 / 需补充信息 / 硬性条件不满足
  matched_count     INTEGER NOT NULL DEFAULT 0,
  checked_count     INTEGER NOT NULL DEFAULT 0,
  unknown_count     INTEGER NOT NULL DEFAULT 0,
  evidence_json     TEXT,
  status_note       TEXT NOT NULL DEFAULT '登记状态，未核实',
  is_saved          INTEGER NOT NULL DEFAULT 0,
  user_track_state  TEXT,          -- 在跟 / 准备问 / 已归档
  saved_on          TEXT,
  note              TEXT,
  UNIQUE (profile_key, nct_id)
);

CREATE TABLE IF NOT EXISTS viewpoints (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  scope         TEXT,
  body          TEXT NOT NULL,
  author        TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

/* ---------- 五、资料档案、用药、医院与导入闭环（9） ---------- */

CREATE TABLE IF NOT EXISTS reports (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  report_key    TEXT,
  title         TEXT NOT NULL,
  kind          TEXT,            -- 基因检测 / 眼科视网膜与ERG / 肾脏超声与生化 / 内分泌代谢
  reported_on   TEXT,
  source_state  TEXT,            -- 原件已登记 / 官方入口 / 未取得原件 / 仅题录
  key_finding   TEXT,            -- 报告原话摘录
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS hospitals (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  dept          TEXT,
  contact       TEXT,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS documents (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  doc_type      TEXT,
  doc_date      TEXT,
  state         TEXT,            -- 已登记 / 已核对 / 待核对
  file_path     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS meds (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  schedule_text TEXT,            -- 处方医嘱原文照录
  since_on      TEXT,
  note          TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

CREATE TABLE IF NOT EXISTS profile_facts (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  fact_key      TEXT NOT NULL,
  fact_value    TEXT NOT NULL,
  fact_date     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  UNIQUE (profile_key, fact_key, ver)
);

CREATE TABLE IF NOT EXISTS import_batches (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  imported_on   TEXT,
  source_desc   TEXT,
  status        TEXT             -- pending / partial / done / failed
);

CREATE TABLE IF NOT EXISTS import_candidates (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  batch_id      INTEGER NOT NULL REFERENCES import_batches(id),
  target_table  TEXT NOT NULL,
  payload       TEXT NOT NULL,
  in_use        INTEGER NOT NULL DEFAULT 0,
  is_private    INTEGER NOT NULL DEFAULT 0,
  review_note   TEXT
);

CREATE TABLE IF NOT EXISTS import_conflicts (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  batch_id      INTEGER NOT NULL REFERENCES import_batches(id),
  candidate_id  INTEGER REFERENCES import_candidates(id),
  conflict_kind TEXT,            -- duplicate / unit_mismatch / method_mismatch
  detail        TEXT,
  resolved_on   TEXT
);

CREATE TABLE IF NOT EXISTS app_setting (
  key        TEXT PRIMARY KEY,
  value      TEXT,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

/* ---------- 六、查询索引 ---------- */

CREATE INDEX IF NOT EXISTS idx_lab_profile_metric ON lab_results(profile_key, metric_key, measured_on);
CREATE INDEX IF NOT EXISTS idx_bbs_genotype_profile ON bbs_genotype_profile(profile_key, specimen_date);
CREATE INDEX IF NOT EXISTS idx_vision_retina_profile ON vision_retina_assessments(profile_key, assessed_on);
CREATE INDEX IF NOT EXISTS idx_treatments_profile ON treatment_courses(profile_key, start_date);
CREATE INDEX IF NOT EXISTS idx_obesity_hyperphagia_profile ON obesity_hyperphagia_logs(profile_key, logged_on);
CREATE INDEX IF NOT EXISTS idx_renal_bp_profile ON renal_bp_logs(profile_key, logged_on);
CREATE INDEX IF NOT EXISTS idx_endocrine_metabolic_profile ON endocrine_metabolic_logs(profile_key, assessed_on);
CREATE INDEX IF NOT EXISTS idx_polydactyly_rehab_profile ON polydactyly_rehab_logs(profile_key, logged_on);
CREATE INDEX IF NOT EXISTS idx_feelings_profile ON feelings_logs(profile_key, noted_on, is_private);
CREATE INDEX IF NOT EXISTS idx_visits_profile ON visit_prep_items(profile_key, added_on);
CREATE INDEX IF NOT EXISTS idx_trials_profile ON trials_matches(profile_key, is_saved);
