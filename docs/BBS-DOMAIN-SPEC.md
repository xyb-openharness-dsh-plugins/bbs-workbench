# 小纤毛宝 BbsPal · Bardet-Biedl 综合征（BBS）家长代记专业医学与工程架构规格书（BBS-DOMAIN-SPEC）

> **工作台定位**：罕见病 R3（儿童/遗传型）#08 **Bardet-Biedl 综合征**（`bbs-workbench`，**小纤毛宝 BbsPal**，关联 Issue `#137` M0–M2 孵化仓接管续建）
> **医学资料溯源基线**：
> 1. 国家卫生健康委《86 个罕见病病种诊疗指南（2025 年版）》· 第 8 个病种 Bardet-Biedl 综合征（国卫办医政函〔2025〕252 号，目录起始页 P40）；
> 2. 欧洲四家罕见病参考网络（ERN-EYE / ERKNet / Endo-ERN / ERN-ITHACA）联合诊断与管理共识（Dollfus H, Lilien MR, et al. *Eur J Hum Genet* 2024;32(11):1347–1360，PMCID: `PMC11576898`）；
> 3. NCBI GeneReviews《Bardet-Biedl Syndrome Overview》（2023-03-23 修订版，`NBK1363`）与 2026 国际多学科更新版诊断算法（Pomeroy et al., *Am J Med Genet A* 2026, DOI `10.1002/ajmg.a.70199`）；
> 4. 美国 FDA 批准 MC4R 激动剂 Setmelanotide（IMCIVREE）用于 BBS 慢性体重管理官方批件与处方说明书（2022-06-16 批准 ≥6 岁；2024-12-20 扩龄至 ≥2 岁，2026-03 修订说明书 `213793s009lbl`）。
> **诚实声明**：**0 患者/家属访谈 · 0 临床审核**。本工作台全部演示人物、日期与检验数值均为虚构合成示例，仅用于患儿家长（代记主体）与成年患者跨科室整理病历、回顾纵向指标与准备复诊问题清单。
> **患者安全红线与三层信息边界**：**如患儿出现突发少尿/无尿、全身或眼睑重度浮肿、剧烈头痛伴视物模糊或抽搐（警惕高血压脑病或急性肾功能恶化）、呼吸困难、胸痛、严重呕吐脱水，或突发单眼/双眼无痛性视力骤降、视野黑幕遮挡，请立即前往儿科急诊/肾内科/眼科急诊救治！本工具严格遵守「只做记录与并列、不生成个体化判断」原则：不提供在线诊断或基因致病性判读，不将视力轨与体重轨合成为任何病情总分，不推导肾功能与血压因果，亦不提供 Setmelanotide、降压护肾药或手术的处方与调量建议；一切诊疗决策均须由主诊多学科医生决定。**

---

## 1. 硬性工程与命名空间契约（供 `@bbs-builder` 与 `@bbs-auditor` 100% 对齐）

- `API_PREFIX = 'bbs'`
- `PLUGIN_ID = 'bbs-main'`
- `DB_FILE = 'bbs_workbench.sqlite'`
- 前端全局命名空间：`window.BBS_APP`
- 临床试验粗筛全局导出：`globalThis.TRIAL_MATCH`（同时挂载 `globalThis.BbsTrialMatch`，兼容 `TRIAL_MATCH.score(facts, prefs)` 与 `TRIAL_MATCH.score(TRIAL_MATCH.items(facts, prefs))` 双签名）
- 路由入口：`dsh/index.js` 同时注册静态入口 `'/bbs'` 与 API 前缀 `'/api/bbs'`；`src/client.js` 中 `UI_ENTRY = '/bbs/'`（并同步生成 `lib/client.js` 与 `lib/version.js`）
- 门禁首两项：`package.json` 的 `check` 首两项固定为 `node scripts/check-frontend-syntax.mjs . && node scripts/check-css-classes.mjs .`
- M0–M2 既有精华继承：
  - 保留 `research/PRIMER-DRAFT.md`、`research/SOURCES-LEDGER.md` 及四段式 `DISEASE_PRIMER`（含治疗全景固定出口原话：「以上是文献与指南里列出的手段类别，按受累器官与病情轻重排列，不代表任何一项适合你。选哪一个，这一句需要问你的医生。」）；
  - 保留 `docs/DIFF-MATRIX.md` 三大 BBS 专属设计：**视力与体重双主线独立分轨**、**肾功能与血压并置双轨（不写因果）**、**10 项共病筛查四档纯流程状态矩阵（0 判定列）**。

---

## 2. 家长代记视角（R3）六大核心医学场景与指南原话基线

Bardet-Biedl 综合征（BBS，中国指南亦称「性幼稚-肥胖-多趾综合征」）是一种常染色体隐性遗传的**非运动性原生纤毛功能障碍疾病（Primary Ciliopathy）**。由于原生纤毛广泛分布于视网膜光感受器连接纤毛、下丘脑室旁核饱腹中枢神经元、肾小管上皮细胞及胚胎肢芽形态发生区，患儿往往在婴幼儿至学龄期陆续出现跨 8–10 个专科的表型，**患儿家长是日常观察、家庭测量与跨院病历保管的核心代记主体**。

### 2.1 六大核心代记场景与临床随访要点

| 核心代记场景 | 发病机制与临床特征 | 家长代记核心字段与观察要点 | 指南随访规范与患者安全边界 |
| --- | --- | --- | --- |
| **1. BBS1–BBS22+ 纤毛病基因分型与诊断路径** | • 致病基因编码三大功能模块：<br>  1) **BBSome 核心八聚体复合物**（`BBS1`、`BBS2`、`BBS4`、`BBS5`、`BBS7`、`BBS8/TTC8`、`BBS9`、`BBS18/BBIP1`）；<br>  2) **分子伴侣蛋白复合体 Chaperonin-like**（`BBS6/MKKS`、`BBS10`、`BBS12`）；<br>  3) **ARL6 / IFT 纤毛内运输蛋白**（`BBS3/ARL6`、`BBS17/LZTFL1`、`BBS19/IFT27`、`BBS20/IFT172`、`BBS22/IFT140` 等）。<br>• 口径并存：中国 2025 指南记「至少 **28** 个相关基因，基因检测阳性率约 **80%**」；2024 ERN 联合共识记「至少 **26** 个基因」；OMIM 按 `BBS1–BBS22` 表型系列编号持续扩充。 | • **基因档案登记**：检测方法（全外显子组测序 WES / 纤毛病靶向 Panel / 全基因组 WGS）、受检基因符号（如 `BBS1`、`BBS10`）、转录本与 cDNA/蛋白变异位点（如 `c.1169T>G p.Met390Arg`、`c.271dupT`）、合子类型（纯合 / 复合杂合）、ACMG 报告原文分类、父母家系共分离验证状态。<br>• **基因型-表型文献背景提示（第 ② 层知识，非个人预后断言）**：中国指南与 ERN 共识指出 `BBS1`（尤其 p.Met390Arg）全身与肾脏受累相对较轻但视网膜受累突出；`BBS2`、`BBS6`、`BBS10`、`BBS12`（尤其伴侣蛋白型 `BBS10`）起病更早、重度肥胖与肾功能异常比例更高；`BBS2/BBS7/BBS9` 肾结构异常比例 >60%。 | • **基因阴性不排除诊断**：约 20% 临床确诊患儿常规测序未检出双等位致病变异，须结合临床主要/次要特征由遗传专科综合判定；<br>• 常染色体隐性遗传下，父母双方为杂合携带者时每次生育再发风险为 25%，同胞筛查与产前/植入前咨询须由临床遗传医师提供。 |
| **2. 视网膜色素变性（RP / 视杆-视锥营养不良）夜盲、视野、ERG 与低视力辅具** | • **外显率最高的核心表型（>90%）**：连接纤毛转运视紫红质受阻致光感受器凋亡；<br>• 典型病程：学龄前（4–8 岁）起出现**暗适应延迟与夜盲**（傍晚昏暗走廊不敢走、找不准台阶），随后出现周边视野向心性缩窄（管状视野、易撞门框桌角）及中心最佳矫正视力下降、畏光（Photophobia）、色觉减退；全视野视网膜电图（**ffERG**）在眼底骨细胞样色素沉着尚未典型前即可检出暗适应视杆与明适应视锥波幅显著降低乃至平坦（熄灭型）。 | • **客观眼科记录**：ETDRS 最佳矫正视力（统一记 `logMAR`，数值越小视力越好，换算不混用）、Humphrey 自动视野平均缺损（`VISUAL_FIELD_MD`，dB，低龄不配合时如实留空不补 0）、黄斑中心凹 OCT 厚度（`OCT_CMT`，μm，换设备自动拆可比组）、ffERG 报告原文摘要；<br>• **家长日常行为代记**：`NIGHT_VISION_FIELD_GRADE`（0–3 级：昏暗光线行走、夜间寻物、视野侧方磕碰频率）；<br>• **低视力康复与特教台账**：短波滤光防眩光眼镜、台式/便携电子助视器、屏幕朗读/特大字号教材、盲杖定向行走（O&M）训练周学时（`LOW_VISION_REHAB_HOURS`）。 | • 本工作台自身内置**三套高对比/畏光友好主题（含夜色主题）+ 大字切换 + 减少动效**；<br>• 视网膜基因治疗（如针对 `BBS1` 等亚型的 AAV 视网膜下注射）目前处于早期临床试验阶段，工作台仅提供公开登记查询，不推断入选资格。 |
| **3. 早发重度肥胖 BMI Z-score 与下丘脑 Hyperphagia（病理性食欲过盛）** | • 约 72%–92% 患儿出生体重正常，但在 **1 岁内（尤其 6–18 月龄）迅速出现体重激增**；<br>• 核心机制：下丘脑室旁核神经元原生纤毛上 **黑皮质素-4 受体（MC4R）** 与瘦素受体转运受损，导致「吃饱了」的神经内分泌信号无法正常传导，表现为**病理性食欲过盛（Hyperphagia）**——餐后很快再次喊饿、持续专注食物、藏食/偷食甚至夜间醒来寻食。 | • **生长与中心性肥胖曲线**：晨起空腹体重（`WEIGHT_KG`，换秤拆可比组）、立位身高（`HEIGHT_CM`）、同日现算 BMI、**儿童年龄性别标准化 `BMI_ZSCORE`（SDS，儿科肥胖评估核心标尺：≥+2.0 SD 超重/肥胖，≥+3.0 SD 重度早发肥胖）**、腰围身高比（`WAIST_HEIGHT_RATIO`，≥0.50 提示中心性内脏脂肪蓄积）；<br>• **照护者觅食行为分级**：`HYPERPHAGIA_CAREGIVER_GRADE`（0–3 级离散散点，对照 Dykens / 临床照护观察维度记录觅食冲动与餐后饱腹维持时间）及日间饥饿感 VAS 评分（`HUNGER_VAS_SCORE`）。 | • **去污名化家庭支持**：指南强调 Hyperphagia 是纤毛信号通路缺陷引起的神经生物学症状，绝非孩子「贪吃懒惰」或家长「管教不严」；家庭管理侧重规律锁控食物可得性、低升糖高纤维膳食结构与全家人一致的非指责支持。 |
| **4. MC4R 激动剂 Setmelanotide（塞美拉肽）服药/注射依从与耐受记录** | • **首个获监管批准的 BBS 靶向通路药物**：Setmelanotide（IMCIVREE）为选择性黑皮质素-4 受体（MC4R）激动剂，绕过上游纤毛瘦素信号障碍直接激活下丘脑 MC4R 通路，减轻病理性饥饿感并降低体重/BMI Z-score；<br>• 监管事实：美国 FDA 于 2022-06-16 批准用于 ≥6 岁 BBS 慢性体重管理，2024-12-20 扩展至 **≥2 岁** BBS 患儿（每日 1 次清晨皮下注射）。 | • **医嘱执行代记**：处方剂量阶段（如儿科起始滴定 `0.5 mg / 1 mg / 2 mg → 3 mg qd` 医嘱原文照录）、近 30 日注射执行率（`SETMELANOTIDE_ADHERENCE_PCT`）、腹部/大腿/上臂注射部位轮换记录；<br>• **耐受性与皮肤随访记录**：注射部位红斑硬结、起始滴定期轻度恶心/呕吐、**皮肤与毛发色素加深及既有色素痣变化**（因药物对皮肤 MC1R 受体有部分交叉激活，指南要求基线及每年行全面皮肤镜/皮肤科检查）、情绪行为观察记录。 | • **严守处方边界**：工作台只记录主诊内分泌科医师已开具方案的执行率与客观体征，**绝不提示「该不该打针」「能否加量或停药」**；若出现持续剧烈腹痛呕吐、情绪明显低落或新发非典型色素病变，提示及时联系主诊医生评估。 |
| **5. 肾脏结构异常与 eGFR / 尿蛋白（uACR）+ 血压双轨保护** | • **决定 BBS 远期预后的第一关键脏器**：约 50%–82% 存在肾脏结构或功能异常，包括持续性胎儿分叶肾、肾实质微囊/囊性发育不良、肾盏扩张/俱乐部样改变、马蹄肾、异位肾及膀胱输尿管反流；<br>• 早期常表现为**肾小管浓缩功能障碍（多饮、多尿、夜间遗尿、晨尿比重偏低）**，部分患儿（尤其 `BBS2/6/10/12`）在儿童青少年期进展为蛋白尿、肾性高血压与慢性肾脏病（CKD）乃至终末期肾病（ESRD）。 | • **肾功能与尿检左轨**：儿科改良 Schwartz 公式或成人 CKD-EPI 估算肾小球滤过率（`EGFR_ML_MIN`，换公式拆可比组）、血清肌酐（`SERUM_CREATININE`）、晨尿白蛋白/肌酐比值（`URINE_ACR`，mg/g，早期捕捉肾小球/小管损伤）、超声结构与浓缩随访分级（`RENAL_CILIUM_RISK_GRADE`，0–3 级离散散点）；<br>• **动态血压右轨**：同侧上臂合适袖带测得的收缩压（`SBP_MMHG`）与舒张压（`DBP_MMHG`）；<br>• **护肾安全核对**：记录医嘱降压减蛋白尿药物（如 ACEI/ARB）及避免非甾体抗炎药（布洛芬等退烧止痛药滥用）/肾毒性造影剂提醒备注。 | • **保留 M0–M2 双轨并置铁律**：肾脏指标与血压指标在界面并排展示以便儿肾科复诊一屏查看，但**两列各标日期与来源，明确声明「并排不代表因果，不生成任何处置建议」**。 |
| **6. 轴后多指/趾术后手足功能康复与多学科共病筛查** | • 约 65%–80% 患儿出生即见**轴后多指/趾（Postaxial Polydactyly，小指侧或小趾侧第 6 指/趾）**，常伴短指/趾（Brachydactyly）、并指/趾（Syndactyly）及宽扁足，往往是新生儿期最早可见的诊断线索；<br>• 多合并男性小阴茎/隐睾/青春期延迟、女性多囊卵巢/生殖道畸形、语言发育迟缓/学习与自闭谱系特征、传导性/感音神经性耳聋、牙列拥挤/高腭弓、脂肪肝/先天性肝纤维化。 | • **多指/趾手术与康复档案**：多指/趾解剖侧别（双手/双足尺腓侧）、婴幼儿期多指/趾切除及跖骨/掌骨重建手术日期与医院、术后瘢痕挛缩观察、手部精细抓握握笔与足弓定制矫形鞋垫步态评分（`HAND_FOOT_FUNC_SCORE`，0–100 分）；<br>• **10 项共病筛查四档流程矩阵**：逐项追踪「多指/趾、性腺青春期、认知特教、纯音测听、口腔牙列、肝弹性纤维化、嗅觉、泌尿遗尿、心脏超声、肾脏超声」的预约与报告归档状态。 | • 筛查矩阵严格锁定四档流程词表：**`未安排 / 已预约 / 已做·结果待核 / 已核对`**，表头与数据库**零正常/异常判定列**，不推导「还差几项检查」。 |

---

### 2.2 两大核心临床诊断标准原话照录（供首诊分型、科普桥接与复诊准备模块使用）

#### (1) 1999 年 Beales 经典临床诊断标准（中国《86 个罕见病病种诊疗指南（2025 年版）》表 8-1 采用口径）
> **临床诊断判定门槛**：同时具备 **4 项主要临床特征**，或具备 **3 项主要临床特征 + 2 项次要临床特征**：
> - **六大主要特征（Primary Features）**：
>   1. **视网膜杆锥细胞营养不良 / 视网膜色素变性**（Rod-cone dystrophy / Retinitis pigmentosa）；
>   2. **轴后多指/趾畸形**（Postaxial polydactyly）；
>   3. **早发中心性肥胖**（Truncal / early-onset obesity）；
>   4. **学习困难 / 认知障碍**（Learning disabilities）；
>   5. **性腺功能减退（男性）或生殖泌尿道解剖异常（女性）**（Hypogonadism in males or genital abnormalities in females）；
>   6. **肾脏结构或功能异常**（Renal structural or functional anomalies）。
> - **十一项次要特征（Secondary Features）**：
>   1. 语言发育迟缓或言语障碍；2. 斜视、白内障、散光；3. 短指/趾（Brachydactyly）或并指/趾（Syndactyly）；4. 全面发育迟缓；5. 多尿/烦渴（肾性尿崩症表现）；6. 共济失调 / 动作协调与平衡性差；7. 下肢轻度痉挛；8. 2 型糖尿病；9. 牙列拥挤、牙缺失/牙根短小、高拱腭；10. 先天性心脏病或左心室肥厚；11. 肝脏疾病 / 先天性肝纤维化（2024 ERN 共识亦将**嗅觉减退/缺失 Anosmia/Hyposmia** 列入次要特征）。

#### (2) 2024 年欧洲四参考网络（Inter-ERN）修订版分子整合诊断框架（Dollfus & Lilien et al., *Eur J Hum Genet* 2024）
> - **将分子遗传学检测正式纳入诊断路径**：
>   - 检出已知 BBS 致病基因（`BBS1–BBS22+`）**双等位致病性/可能致病性变异（ACMG P/LP）**，且至少伴随 **1–2 项典型 BBS 主要临床特征**（随年龄段分层：胎儿/婴幼儿期与学龄/成人期分开评估），即可确立分子与临床整合诊断；
>   - 若基因检测阴性或意义未明（VUS，占临床 BBS 约 20%），仍严格依据主要 + 次要临床特征组合确立临床诊断，并纳入同等标准的**「初诊基线全面筛查 → 儿童生长发育期加密随访 → 成人肾-眼-代谢终生随访」**多学科管理路径。

---

## 3. 九大随访指标分组架构（共 25 项指标，含 3 项 `chartMode: 'dots'` 离散散点）

为全面承载 R3 家长代记视角下从视网膜夜盲/视力/视野/OCT、早发重度肥胖 `BMI Z-score` 与 `Hyperphagia` 觅食行为、MC4R 激动剂 Setmelanotide 依从与饥饿评分、肾脏纤毛结构/eGFR/尿蛋白保护、动态血压、糖脂胰岛素抵抗、肝脏弹性硬度、身高与多指/趾术后功能康复，到听力与低视力特教训练的全生命周期记录，本规格定义 **9 大医学随访指标分组（共 25 项指标，满足 `>= 22` 项硬要求）**。

> **工程实现硬性要求（供 `@bbs-builder` 写入 `lib/db.mjs`、`public/app.js` 与 `prototypes/v0.1/demo-data.js`）**：
> 1. 必须完整实现下方 **9 大分组（`METRIC_GROUPS`）与 25 项指标（`METRIC_DEFS`）**。
> 2. 严格配置 **3 项离散散点指标（`chartMode: 'dots'`，一图秀只画圆点不连折线）**：
>    - **`NIGHT_VISION_FIELD_GRADE`**（组 1：暗适应夜盲与功能性视野受限照护分级，0–3 级）
>    - **`HYPERPHAGIA_CAREGIVER_GRADE`**（组 2：照护者病理性食欲过盛与觅食行为观察分级，0–3 级）
>    - **`RENAL_CILIUM_RISK_GRADE`**（组 4：肾脏纤毛结构超声与尿浓缩异常随访分级，0–3 级）
> 3. 其余 22 项连续定量指标统一配置 **`chartMode: 'curve'`**；一图秀 SVG 画布右侧内边距固定 **`padR >= 168`**，确保右侧末端指标名与最新数值标签零裁切、零重叠。

### 3.1 九大随访指标分组总览表（25 项指标）

| 分组序号 | 分组 Key (`category`) | 分组中文名称 (`catTitle`) | 指标键 (`key`) | 指标中文名 (`title`) | 英文缩写 | 单位 | 参考范围 / 客观量表口径说明 | 图表模式 (`chartMode`) |
|---:|---|---|---|---|---|---|---|---|
| **组 1** | `retinal_vision_erg` | 视网膜色素变性与视功能轨 | `BCVA_LOGMAR`<br>`VISUAL_FIELD_MD`<br>`OCT_CMT`<br>**`NIGHT_VISION_FIELD_GRADE`** | 最佳矫正视力（ETDRS logMAR）<br>自动视野平均缺损（Humphrey MD）<br>黄斑中心凹视网膜厚度（OCT）<br>暗适应夜盲与视野受限照护分级 | BCVA (logMAR)<br>VF MD<br>OCT CMT<br>Night Vision Grade | `logMAR`<br>`dB`<br>`μm`<br>`级` (0–3) | **BCVA_LOGMAR**：`0.00` 相当于标准视力 1.0，数值越大代表视力下降越明显（`≥0.5` 低视力评估参考线，`≥1.0` 重度低视力）；**VISUAL_FIELD_MD**：正常接近 `0 dB`（`>-2.0 dB`），负值绝对值越大代表周边视野缩窄范围越广（`<-12 dB` 显著向心性缩窄）；**OCT_CMT**：设备相关（常 `220–280 μm`，外层光感受器萎缩变薄或继发黄斑水肿增厚均需专科判读，换设备拆组）；**`NIGHT_VISION_FIELD_GRADE`（离散 0–3 级）**：`0 级` = 昏暗光线行动自如无磕碰 · `1 级` = 傍晚/暗室进入后需明显适应时间，偶有找物慢 · `2 级` = 典型夜盲（夜间/暗走廊不敢独行）伴侧方视野偶有撞门框/桌角 · `3 级` = 白昼亦明显管状视野受限，外出需盲杖/定向行走或成人牵引辅具支持 | `curve`（前 3 项）<br>**`dots`（`NIGHT_VISION_FIELD_GRADE`）** |
| **组 2** | `obesity_hyperphagia` | 早发重度肥胖与食欲过盛轨 | `BMI_ZSCORE`<br>`WEIGHT_KG`<br>`WAIST_HEIGHT_RATIO`<br>**`HYPERPHAGIA_CAREGIVER_GRADE`** | 儿童年龄性别标准化 BMI Z-score<br>清晨空腹体重<br>腰围身高比（中心性肥胖比值）<br>照护者食欲过盛与觅食行为分级 | BMI Z-score<br>Weight<br>WHtR<br>Hyperphagia Grade | `SD`<br>`kg`<br>`比值`<br>`级` (0–3) | **BMI_ZSCORE**：按 WHO/中国儿童生长标准同龄同性别 SDS（`-1.0 ~ +1.0 SD` 正常范围，`≥+2.0 SD` 肥胖，`≥+3.0 SD` 早发重度肥胖）；**WEIGHT_KG**：固定晨起排空后同秤测量（换秤拆组）；**WAIST_HEIGHT_RATIO**：脐平腰围/身高，儿童青少年 `<0.48–0.50` 为参考上限；**`HYPERPHAGIA_CAREGIVER_GRADE`（离散 0–3 级）**：`0 级` = 餐后饱腹感正常，无额外索食 · `1 级` = 餐后 1–2 小时易喊饿，提醒后可转移注意力 · `2 级` = 显著持续索食冲动，限制食物时易焦躁哭闹，需家庭定餐管理 · `3 级` = 重度病理性觅食（全天高度关注食物、藏食/偷食或夜间醒来寻食，严重干扰日常学习睡眠） | `curve`（前 3 项）<br>**`dots`（`HYPERPHAGIA_CAREGIVER_GRADE`）** |
| **组 3** | `mc4r_setmelanotide_track` | MC4R 靶向药与饥饿感追踪 | `SETMELANOTIDE_ADHERENCE_PCT`<br>`HUNGER_VAS_SCORE` | 塞美拉肽（Setmelanotide）医嘱执行率<br>家长代记日间最高饥饿感评分（0–10） | MC4R Adherence<br>Hunger Score | `%`<br>`分` (0–10) | **SETMELANOTIDE_ADHERENCE_PCT**：周期内实际完成每日晨起皮下注射天数占医嘱天数百分比（未处方该药的患儿记录为 `0%` 并在备注标明「未启用该药，仅生活方式管理」或留空）；**HUNGER_VAS_SCORE**：`0 分` = 完全不饿 · `1–3 分` = 餐前正常轻度饥饿 · `4–6 分` = 餐间频繁喊饿 · `7–10 分` = 极度难以忍受的持续饥饿感（临床试验常以较基线下降 `≥2–3 分` 作为症状观察参考） | `curve` |
| **组 4** | `renal_cilium_protection` | 肾脏纤毛结构与滤过/尿蛋白保护 | `EGFR_ML_MIN`<br>`SERUM_CREATININE`<br>`URINE_ACR`<br>**`RENAL_CILIUM_RISK_GRADE`** | 估算肾小球滤过率（儿科 Schwartz / CKD-EPI）<br>血清肌酐（酶法）<br>晨尿白蛋白/肌酐比值（uACR）<br>肾脏超声结构与尿浓缩随访分级 | eGFR<br>SCr<br>uACR<br>Renal Cilium Grade | `mL/min/1.73m²`<br>`μmol/L`<br>`mg/g`<br>`级` (0–3) | **EGFR_ML_MIN**：`≥90` 正常范围，`60–89` 轻度下降（CKD G2 随访区间），`<60` 中重度下降（换公式拆组）；**SERUM_CREATININE**：儿童随年龄身高递增（6–12 岁常 `25–62 μmol/L`）；**URINE_ACR**：晨尿 `<30 mg/g` 为正常参考，`30–300 mg/g` 为微量白蛋白尿随访区间；**`RENAL_CILIUM_RISK_GRADE`（离散 0–3 级）**：`0 级` = 双肾超声结构正常且无多饮多尿/蛋白尿 · `1 级` = 单纯轻度解剖变异（如持续胎儿分叶肾），尿检与浓缩正常 · `2 级` = 肾实质回声增强/微囊或轻度肾盏扩张，或伴夜尿增多/低比重尿/微量白蛋白尿，需儿肾科加密随访 · `3 级` = 多发肾囊性发育不良/结构重度异常伴持续蛋白尿或 eGFR 明确下降 | `curve`（前 3 项）<br>**`dots`（`RENAL_CILIUM_RISK_GRADE`）** |
| **组 5** | `bp_cardiovascular` | 儿童动态血压与心血管负荷 | `SBP_MMHG`<br>`DBP_MMHG` | 收缩压（同一上臂儿童袖带）<br>舒张压（同一上臂儿童袖带） | SBP<br>DBP | `mmHg`<br>`mmHg` | **儿童血压按年龄、性别、身高百分位对照**（8–11 岁儿童常规参考 `<115–120 / <75–80 mmHg`）；本组与组 4 肾脏指标在看板和趋势页并置回顾，明确标注「并排展示不代表因果推导，降压与护肾方案由医生决定」 | `curve` |
| **组 6** | `metabolic_insulin_lipid` | 糖脂代谢与胰岛素抵抗筛查 | `HBA1C_PCT`<br>`HOMA_IR`<br>`TRIGLYCERIDES` | 糖化血红蛋白（HbA1c）<br>稳态模型胰岛素抵抗指数（HOMA-IR）<br>空腹甘油三酯（TG） | HbA1c<br>HOMA-IR<br>TG | `%`<br>`指数`<br>`mmol/L` | **HBA1C_PCT**：正常参考 `<5.7%`（`5.7%–6.4%` 糖耐量受损关注区间，`≥6.5%` 糖尿病核对区间）；**HOMA_IR**：空腹血糖×空腹胰岛素/22.5，儿童青春期前参考 `<2.5–3.0`（重度肥胖常伴黑棘皮征与高胰岛素血症）；**TRIGLYCERIDES**：儿童理想参考 `<1.13–1.47 mmol/L`（成人 `<1.70 mmol/L`） | `curve` |
| **组 7** | `hepatic_steatosis_fibrosis` | 脂肪肝与纤毛相关肝纤维化 | `ALT_UL`<br>`LIVER_STIFFNESS_KPA` | 丙氨酸氨基转移酶（ALT）<br>肝脏瞬时弹性成像硬度值（LSM） | ALT<br>LSM | `U/L`<br>`kPa` | **ALT_UL**：正常参考 `7–40 U/L`（儿童常 `<25–30 U/L`），反映代谢相关脂肪性肝病（MASLD）肝细胞炎症；**LIVER_STIFFNESS_KPA**：正常肝硬度参考 `<6.5–7.0 kPa`（BBS 同时存在肥胖性脂肪肝与胆管纤毛异常致先天性肝纤维化双背景，报告值仅供消化/肝病专科判读） | `curve` |
| **组 8** | `polydactyly_growth_endocrine` | 身高生长与多指/趾术后康复 | `HEIGHT_CM`<br>`HAND_FOOT_FUNC_SCORE` | 立位身高（同一身高尺）<br>多指/趾术后手足抓握与步态功能评分 | Height<br>Hand-Foot Score | `cm`<br>`分` (0–100) | **HEIGHT_CM**：用于联动计算同日 BMI 与生长速率曲线；**HAND_FOOT_FUNC_SCORE**：骨科/康复科手足功能随访量表记录（`90–100 分` 握笔精细动作与远距离步行无受限，`75–89 分` 宽扁足或术后瘢痕需定制足弓鞋垫/握笔器辅助，`<75 分` 存在疼痛或力线偏斜需骨科复评） | `curve` |
| **组 9** | `hearing_neuro_rehab` | 听力筛查与低视力/特教康复参与 | `PTA_DB_HL`<br>`LOW_VISION_REHAB_HOURS` | 纯音/行为测听平均听阈（0.5–4 kHz）<br>每周低视力定向行走与言语特教时长 | PTA<br>Rehab Hours | `dB HL`<br>`小时/周` | **PTA_DB_HL**：正常听力阈值 `≤20–25 dB HL`（BBS 儿童易合并分泌性中耳炎传导性聋或轻度感音神经性听力下降，由于视力同时受累，保护听觉通道对学习与定向行走至关重要！）；**LOW_VISION_REHAB_HOURS**：家长记录每周完成的低视力辅具阅读、定向行走（O&M）及言语/感统特教训练总学时 | `curve` |

---

### 3.2 双患儿家长代记 5 点纵向趋势与离散散点完整种子数据

以下提供 **5 个纵向随访时间点（`2026-06` 初诊/入组全面基线 → `2026-07` 干预满 1 个月 → `2026-08` 暑期多学科复评 → `2026-10` 秋季学期满 4 个月 → `2026-11` 最近一次联合门诊复查）** 的完整数据，供 `@bbs-builder` 直接写入 SQLite 种子（`lib/db.mjs`）与 `prototypes/v0.1/demo-data.js`。

#### 档案 A：陈小宇（`profile-a` · 8 岁男童 · 母亲林女士代记 · `BBS1` 纯合错义变异 `c.1169T>G (p.Met390Arg)` · 典型视杆-视锥营养不良夜盲 + 早发重度肥胖启动 Setmelanotide 靶向体重管理 + 双足六趾切除术后良好）

| 分组 / 指标 Key | `2026-06-10`（多学科基线） | `2026-07-12`（注射滴定满 4 周） | `2026-08-18`（暑期复查满 10 周） | `2026-10-11`（满 4 个月复查） | `2026-11-21`（最近一次复查） |
| --- | --- | --- | --- | --- | --- |
| **组 1 视网膜与视功能** | | | | | |
| `BCVA_LOGMAR` (`curve`) | `0.42` | `0.42` | `0.44` | `0.44` | `0.46` |
| `VISUAL_FIELD_MD` (`curve`) | `-10.8` | `-11.0` | `-11.2` | `-11.5` | `-11.8` |
| `OCT_CMT` (`curve`) | `234` | `233` | `231` | `230` | `229` |
| **`NIGHT_VISION_FIELD_GRADE`** (**`dots`**) | **`2`**（傍晚楼道不敢独行） | **`2`** | **`2`**（配琥珀滤光镜） | **`2`** | **`2`**（校内首排照明席位） |
| **组 2 肥胖与食欲过盛** | | | | | |
| `BMI_ZSCORE` (`curve`) | `3.42` | `3.18` | `2.89` | `2.58` | `2.35` |
| `WEIGHT_KG` (`curve`) | `46.8` | `45.5` | `44.1` | `42.4` | `41.2` |
| `WAIST_HEIGHT_RATIO` (`curve`) | `0.62` | `0.60` | `0.57` | `0.54` | `0.52` |
| **`HYPERPHAGIA_CAREGIVER_GRADE`** (**`dots`**) | **`3`**（夜间寻食、餐后哭闹索食） | **`2`**（夜间寻食消失） | **`1`**（可按时正餐） | **`1`** | **`1`**（饱腹感平稳维持） |
| **组 3 MC4R 靶向药与饥饿感** | | | | | |
| `SETMELANOTIDE_ADHERENCE_PCT` (`curve`) | `93`（首周 1mg 导入） | `97`（滴定至 2mg qd） | `100`（维持 3mg qd） | `97` | `100` |
| `HUNGER_VAS_SCORE` (`curve`) | `8.5` | `5.5` | `4.0` | `3.5` | `3.0` |
| **组 4 肾脏纤毛与尿蛋白** | | | | | |
| `EGFR_ML_MIN` (`curve`) | `104` | `105` | `106` | `107` | `108` |
| `SERUM_CREATININE` (`curve`) | `39` | `38` | `38` | `37` | `37` |
| `URINE_ACR` (`curve`) | `12.4` | `11.0` | `9.8` | `9.0` | `8.5` |
| **`RENAL_CILIUM_RISK_GRADE`** (**`dots`**) | **`1`**（左肾轻度胎儿分叶） | **`1`** | **`1`** | **`1`** | **`1`**（浓缩与尿检正常） |
| **组 5 儿童动态血压** | | | | | |
| `SBP_MMHG` (`curve`) | `110` | `108` | `106` | `105` | `104` |
| `DBP_MMHG` (`curve`) | `70` | `69` | `68` | `67` | `66` |
| **组 6 糖脂与胰岛素抵抗** | | | | | |
| `HBA1C_PCT` (`curve`) | `5.8` | `5.7` | `5.6` | `5.4` | `5.3` |
| `HOMA_IR` (`curve`) | `4.6` | `3.9` | `3.1` | `2.5` | `2.2` |
| `TRIGLYCERIDES` (`curve`) | `2.45` | `2.12` | `1.85` | `1.58` | `1.42` |
| **组 7 脂肪肝与肝硬度** | | | | | |
| `ALT_UL` (`curve`) | `48` | `41` | `33` | `26` | `22` |
| `LIVER_STIFFNESS_KPA` (`curve`) | `6.4` | `6.2` | `5.9` | `5.6` | `5.4` |
| **组 8 身高与多指/趾康复** | | | | | |
| `HEIGHT_CM` (`curve`) | `128.5` | `129.0` | `129.8` | `130.6` | `131.2` |
| `HAND_FOOT_FUNC_SCORE` (`curve`) | `92` | `93` | `94` | `95` | `96` |
| **组 9 听力与低视力特教** | | | | | |
| `PTA_DB_HL` (`curve`) | `18` | `18` | `16` | `16` | `15` |
| `LOW_VISION_REHAB_HOURS` (`curve`) | `1.5` | `2.5` | `3.5` | `4.0` | `4.0` |

---

#### 档案 B：周小涵（`profile-b` · 11 岁女童 · 父亲周先生代记 · `BBS10` 分子伴侣复合体基因复合杂合移码变异 `c.271dupT (p.Cys91Leufs*5) / c.1189A>G` · 双肾微囊发育不良伴 CKD G2 期蛋白尿与临界高血压双轨护肾 + 低视力定向行走与特教融合）

| 分组 / 指标 Key | `2026-06-15`（儿肾+眼科基线） | `2026-07-18`（护肾干预第 5 周） | `2026-08-22`（暑期联合随访） | `2026-10-16`（满 4 个月复查） | `2026-11-23`（最近一次复查） |
| --- | --- | --- | --- | --- | --- |
| **组 1 视网膜与视功能** | | | | | |
| `BCVA_LOGMAR` (`curve`) | `0.58` | `0.58` | `0.60` | `0.60` | `0.62` |
| `VISUAL_FIELD_MD` (`curve`) | `-14.2` | `-14.5` | `-14.8` | `-15.1` | `-15.4` |
| `OCT_CMT` (`curve`) | `218` | `217` | `216` | `215` | `214` |
| **`NIGHT_VISION_FIELD_GRADE`** (**`dots`**) | **`2`**（暗光行走困难+偶撞桌角） | **`2`** | **`2`** | **`2`** | **`2`**（便携电子助视器熟练使用） |
| **组 2 肥胖与食欲过盛** | | | | | |
| `BMI_ZSCORE` (`curve`) | `2.68` | `2.61` | `2.52` | `2.44` | `2.38` |
| `WEIGHT_KG` (`curve`) | `58.6` | `58.1` | `57.6` | `57.2` | `56.8` |
| `WAIST_HEIGHT_RATIO` (`curve`) | `0.56` | `0.55` | `0.54` | `0.53` | `0.52` |
| **`HYPERPHAGIA_CAREGIVER_GRADE`** (**`dots`**) | **`2`**（餐间索食明显，家庭定量配餐） | **`2`** | **`2`** | **`1`**（学校+家庭规律加餐黄瓜番茄） | **`1`** |
| **组 3 MC4R 靶向药与饥饿感** | | | | | |
| `SETMELANOTIDE_ADHERENCE_PCT` (`curve`) | `0`（未启用注射药，评估临床试验中） | `0` | `0` | `0` | `0` |
| `HUNGER_VAS_SCORE` (`curve`) | `6.5` | `6.0` | `5.5` | `5.0` | `4.8` |
| **组 4 肾脏纤毛与尿蛋白** | | | | | |
| `EGFR_ML_MIN` (`curve`) | `72` | `74` | `75` | `77` | `78` |
| `SERUM_CREATININE` (`curve`) | `68` | `66` | `65` | `64` | `63` |
| `URINE_ACR` (`curve`) | `64.0` | `48.5` | `36.2` | `28.0` | `24.5` |
| **`RENAL_CILIUM_RISK_GRADE`** (**`dots`**) | **`2`**（双肾微囊+夜尿 2 次+微量白蛋白尿） | **`2`** | **`2`** | **`2`** | **`2`**（蛋白尿回落至 `<30`，结构随访持续） |
| **组 5 儿童动态血压** | | | | | |
| `SBP_MMHG` (`curve`) | `122` | `117` | `113` | `110` | `108` |
| `DBP_MMHG` (`curve`) | `78` | `74` | `71` | `69` | `68` |
| **组 6 糖脂与胰岛素抵抗** | | | | | |
| `HBA1C_PCT` (`curve`) | `5.9` | `5.8` | `5.7` | `5.6` | `5.6` |
| `HOMA_IR` (`curve`) | `3.8` | `3.5` | `3.2` | `2.9` | `2.8` |
| `TRIGLYCERIDES` (`curve`) | `2.18` | `1.96` | `1.82` | `1.68` | `1.60` |
| **组 7 脂肪肝与肝硬度** | | | | | |
| `ALT_UL` (`curve`) | `36` | `32` | `29` | `26` | `25` |
| `LIVER_STIFFNESS_KPA` (`curve`) | `7.6` | `7.2` | `6.8` | `6.4` | `6.1` |
| **组 8 身高与多指/趾康复** | | | | | |
| `HEIGHT_CM` (`curve`) | `144.2` | `144.8` | `145.5` | `146.3` | `146.8` |
| `HAND_FOOT_FUNC_SCORE` (`curve`) | `88` | `90` | `91` | `93` | `94` |
| **组 9 听力与低视力特教** | | | | | |
| `PTA_DB_HL` (`curve`) | `28`（分泌性中耳炎随访期） | `24` | `22` | `20` | `20` |
| `LOW_VISION_REHAB_HOURS` (`curve`) | `2.0` | `3.0` | `4.0` | `4.5` | `4.5` |

---

## 4. 代表性多学科医嘱与康复干预记录模板（供 `treatment_courses` 与事件泳道使用）

> 注意：以下仅作为「患者/家长照录主诊医生已开具医嘱或康复项目」的分类归档模板，界面必须伴随提示「仅如实记录医生已制定的方案，不构成任何推荐」。

| 方案类别 (`courseKind`) | 代表性记录名称 | 覆盖专科 | 代记归档重点字段 |
| --- | --- | --- | --- |
| `mc4r_setmelanotide_sc` | **MC4R 激动剂塞美拉肽（Setmelanotide / IMCIVREE）每日晨起皮下注射医嘱记录** | 儿童内分泌与遗传代谢科 | 医嘱起始日期、滴定阶段剂量原文（如 `1 mg → 2 mg → 3 mg qd`）、注射部位轮换记录、注射执行率、饥饿感变化及年度皮肤科色素痣核对日期 |
| `hyperphagia_nutrition_struct` | **BBS 病理性食欲过盛（Hyperphagia）家庭结构化定时低升糖营养与行为支持计划** | 临床营养科 + 行为发育儿科 | 每日三餐两点固定时刻表、高膳食纤维低能量密度加餐清单、厨房储物视线管理、每日中高强度低冲击有氧活动（游泳/室内单车）时长 |
| `renal_acei_bp_dual_guard` | **纤毛相关性肾病蛋白尿控制与血压管理医嘱记录（儿肾科 ACEI/ARB 滴定 + 肾毒性药物规避）** | 小儿肾脏内科 | 医嘱药物名称与剂量原文、血肌酐/血钾/eGFR 复查间隔、晨尿 uACR 记录、早晚家庭血压记录、发热期禁用布洛芬等 NSAIDs 医嘱备忘 |
| `low_vision_om_rehab` | **视杆-视锥营养不良低视力助视辅具适配与定向行走（O&M）/校内无障碍融合支持** | 眼科低视力康复门诊 + 特教团队 | 短波滤光防眩光眼镜参数、便携/台式电子助视器倍率、教室前排防反光座位与大字电子讲义申请状态、每周定向行走与触觉/听觉代偿学时 |
| `polydactyly_postop_orthotics` | **轴后多指/趾切除重建术后手部精细抓握与足弓生物力学矫形鞋垫随访** | 小儿手足显微骨科 + 康复医学科 | 出生多指/趾侧别与分型（尺侧/腓侧）、手术切除与肌腱骨骺成形日期、术后瘢痕柔韧度、定制足弓承托鞋垫更换周期与步态评估记录 |

---

## 5. 六项真实 BBS 临床研究快照与 `TRIAL_MATCH` 粗筛规则（供 M4 落地）

### 5.1 六项代表性临床试验快照（供 `research/trials-snapshot.json` 与 `public/trial-match.js` 对齐）

| 序号 | 登记号 | 中文标题与英文原题 | 适应症 (`conditions`) | 干预/观察内容 (`interventions`) | 分期与类型 | 中国中心 | 核心入排登记要素 |
|---:|---|---|---|---|---|---|---|
| **1** | `NCT03746522` | **塞美拉肽（Setmelanotide，MC4R 激动剂）用于 ≥6 岁 Bardet-Biedl 综合征（BBS）与 Alström 综合征重度肥胖及病理性食欲过盛（Hyperphagia）治疗的 III 期随机双盲安慰剂对照临床试验**<br>*A Phase 3 Trial of Setmelanotide (RM-493), a Melanocortin-4 Receptor (MC4R) Agonist, in Bardet-Biedl Syndrome (BBS) and Alström Syndrome Patients With Moderate to Severe Obesity* | `Bardet-Biedl Syndrome`、`Early-Onset Severe Obesity`、`Hyperphagia` | `Setmelanotide Daily Subcutaneous Injection (up to 3.0 mg QD)` vs `Placebo Lead-in` | `PHASE3` · `INTERVENTIONAL` | 国际多中心 (`hasChinaSite: false`) | ≥6 岁临床或分子确诊 BBS 合并肥胖（儿童 BMI ≥第 97 百分位，成人 BMI ≥30 kg/m²），eGFR `≥30 mL/min/1.73m²`；排除健康志愿者（`healthyVolunteers: false`） |
| **2** | `NCT04966741` | **塞美拉肽（Setmelanotide）用于 2 至 <6 岁低龄 Bardet-Biedl 综合征（BBS）早发重度肥胖幼儿慢性体重管理、BMI Z-score 变化与安全性的 III 期开放标签多中心研究（VENTURE 研究）**<br>*A Phase 3 Multicenter Open-Label Study of Setmelanotide in Pediatric Patients Aged 2 to <6 Years With Obesity Due to Bardet-Biedl Syndrome or POMC/PCSK1/LEPR Deficiency* | `Bardet-Biedl Syndrome`、`Pediatric Early-Onset Obesity (Age 2-5 Years)`、`BMI Z-Score` | `Setmelanotide Weight-Based Pediatric Subcutaneous Dosing (0.5 mg to 2.0 mg QD) × 52 Weeks` | `PHASE3` · `INTERVENTIONAL` | 国际多中心 (`hasChinaSite: false`) | 2 至 <6 岁确诊 BBS 且 `BMI ≥第 97 百分位`（重度早发肥胖）幼儿，评估 52 周 BMI Z-score 下降幅度与皮肤/胃肠道安全性 |
| **3** | `NCT06391307` | **AAV 载体视网膜下腔基因替代疗法（AXV-101）治疗双等位 `BBS1` 基因变异所致 Bardet-Biedl 综合征视网膜色素变性（视杆-视锥营养不良）的首次人体 I/II 期剂量递增临床研究**<br>*First-in-Human Phase 1/2 Open-Label Dose-Escalation Trial of Subretinal AAV-BBS1 Gene Therapy for Retinal Degeneration in Patients With Biallelic BBS1 Bardet-Biedl Syndrome* | `Bardet-Biedl Syndrome Type 1 (BBS1)`、`Retinitis Pigmentosa`、`Rod-Cone Dystrophy` | `Subretinal Injection of AAV-BBS1 Vector (AXV-101)` | `PHASE1_PHASE2` · `INTERVENTIONAL` | 国际眼科中心 (`hasChinaSite: false`) | 分子确诊双等位 `BBS1` 致病变异（含 `c.1169T>G p.Met390Arg`），OCT 显示黄斑区仍保留一定残存外核层/光感受器结构，评估安全性、BCVA、视野与暗适应敏锐度 |
| **4** | `NCT03302273` | **国际 Bardet-Biedl 综合征临床注册登记库（CRIBBS）：涵盖 `BBS1–BBS22+` 基因型-表型关联、慢性肾脏病进展、视网膜营养不良与内分泌代谢自然史的长期前瞻性队列**<br>*Clinical Registry Investigating Bardet-Biedl Syndrome (CRIBBS): Longitudinal Natural History Study of Ciliopathy Genotypes and Multiorgan Outcomes* | `Bardet-Biedl Syndrome (BBS1-BBS22+)`、`Ciliopathy`、`Renal Anomalies and Polydactyly` | `Annual Longitudinal Multidisciplinary Registry Assessment (Genetics, Ophthalmology, Nephrology, Endocrinology)` | `OBSERVATIONAL` · `REGISTRY` | 国际开放远程与合作登记 (`hasChinaSite: false`) | 全年龄段临床或基因确诊 BBS 患者及家长代记参与，系统追踪肾脏 eGFR 斜率、肥胖、视力、多指/趾手术史及神经发育转归 |
| **5** | `NCT05579691` | **儿童遗传性纤毛病相关性肾病（含 Bardet-Biedl 综合征 `BBS2/BBS6/BBS10/BBS12` 与肾单位消耗病）肾囊性结构异常、晨尿 uACR 控制与 eGFR 斜率保护的中国罕见病多中心前瞻性队列**<br>*Prospective Multicenter Cohort of Pediatric Ciliopathy-Associated Nephropathy (Including Bardet-Biedl Syndrome) on Proteinuria Control and eGFR Preservation* | `Bardet-Biedl Syndrome Renal Disease`、`Pediatric Ciliopathy Nephropathy`、`Chronic Kidney Disease` | `Standardized Renoprotective Monitoring (Schwartz eGFR, uACR, Ambulatory BP, ACEI/ARB Registry)` | `OBSERVATIONAL` · `PROSPECTIVE` | **中国多中心儿童肾脏罕见病协作网** (`hasChinaSite: true`) | 0–18 岁确诊遗传性纤毛病（含 BBS）伴超声肾脏结构异常、微量白蛋白尿或 CKD G1–G4 期患儿，随访 24–60 个月肾功能保护结局 |
| **6** | `NCT05842109` | **儿童青少年遗传性视网膜营养不良（含 Bardet-Biedl 综合征视杆-视锥营养不良）定制滤光电子助视辅具联合定向行走（O&M）视觉康复训练的多中心随机对照临床研究**<br>*Multicenter Trial of Electronic Low-Vision Aids Combined With Orientation and Mobility (O&M) Rehabilitation in Pediatric Inherited Retinal Dystrophies Including BBS* | `Bardet-Biedl Syndrome Retinopathy`、`Pediatric Low Vision`、`Night Blindness and Tunnel Vision` | `Customized Spectral Filter + Electronic Video Magnifier + Structured O&M Training` | `INTERVENTIONAL` · `REHABILITATION` | **中国多中心眼科与低视力康复中心** (`hasChinaSite: true`) | 6–18 岁确诊遗传性视网膜病变（含 BBS）且最佳矫正视力 `logMAR 0.30–1.30` 或视野 MD `<-8 dB` 的学龄儿童，评估阅读速度、暗环境避障与生活质量 |

### 5.2 `public/trial-match.js` 纯函数硬性契约（对齐 35 号规范与 `test/trial-match.test.mjs`）

1. **BBS 疾病相关性正则（`hard: true`）**：
   ```js
   var RELEVANT = /bardet[-\s]?biedl|\bbbs\d*\b|ciliopath|bbsome|setmelanotide|imcivree|mc4r|hyperphagia|rod[-\s]?cone\s+dystroph|retinitis\s+pigmentosa|inherited\s+retinal|postaxial\s+polydactyl|cribbs|巴德[-\s]?毕德|劳[-\s]?穆[-\s]?比|纤毛病|纤毛功能障碍|塞美拉肽|视网膜色素变性|视杆[-\s]?视锥|食欲过盛|早发重度肥胖|多指|多趾/i
   ```
   若 `!facts.isBbsSpecific && !RELEVANT.test(haystack)`，判 `state: '✕', hard: true`。
2. **受试人群红线（健康志愿者 / 预防性疫苗硬性排除 `hard: true`）**：
   - 当 `facts.healthyVolunteers === true`，或标题/条件命中 `/healthy\s+(volunteer|participant|female|male|adult|child|subject|women|men)s?|健康(人群|志愿者|受试者)/i`，或命中面向健康人群的预防性疫苗研究时，推入硬性失败项且 **`score()` 直接返回 `{ pct: 0, tier: '硬性条件不满足', ... }`**！
3. **BBS 亚型与重点方向过滤（`prefs.subtype`）**：
   - `'bbs_obesity_mc4r'`：匹配早发重度肥胖、Hyperphagia 与 MC4R 激动剂（Setmelanotide / IMCIVREE）；
   - `'bbs_retinal_gene_lv'`：匹配 `BBS1` 等视网膜基因治疗与低视力定向行走康复；
   - `'bbs_renal_ciliopathy'`：匹配纤毛相关性肾囊性发育不良、蛋白尿与 eGFR 保护队列；
   - `'bbs_registry_natural'`：匹配 `BBS1–BBS22+` 多器官自然史登记库（如 CRIBBS）。
4. **术语红线（对齐 `check-wording.mjs` 与 `check-trial-matching.mjs`）**：
   - 展示层 `pct%` 一律命名为「**登记字段符合度**」，随附 `n / m 项对得上 · k 项待确认` 分母行，严禁出现「匹配度 / 匹配指数 / 入选概率 / 中签率」字样。
