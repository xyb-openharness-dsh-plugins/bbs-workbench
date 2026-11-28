# DEV-PLAN · 小纤毛宝 BbsPal（Bardet-Biedl 综合征 · 罕见病 R3 #08）接管续建开发计划

- **项目标识**：`bbs-workbench` · `@xyb-community/bbs-workbench` · 罕见病 R3（儿童/遗传型）目录第 8 项 · 关联 Issue `#137`
- **产品定名**：**小纤毛宝 BbsPal**（M0–M2 孵化期暂用名「小视宝 BbsPal」；M3–M7 续建升级为「小纤毛宝 BbsPal」，精准映射非运动性原生纤毛与 BBSome/伴侣蛋白/IFT 功能障碍致多器官共病本质，并完整保留 M0–M2 既有 G1 草案与交互原型精华）
- **当前阶段**：M0–M2 已有孵化仓接管续建 → 推进 M3–M7 完整生产级落地（SQLite 25 表、DSH 服务端与客户端挂载、9 大指标分组、双患儿家长代记档案、16 项单测与 25 项门禁全绿）
- **诚实声明**：**0 患者/家属访谈 · 0 临床医生审校**（延续 `docs/USER-RESEARCH.md` 第一句铁律；所有界面演示档案均为合成虚构数据，仅作病历归档、随访趋势回顾与复诊沟通准备，不生成任何诊断、分期、因果推导或处方建议）

---

## 一、M0–M2 既有孵化资产盘点与精华保留策略

本仓在前期孵化（v0.1.0，2026-11-25）已完成扎实的医学文献溯源与交互原型设计，接管续建严禁推倒重来，按「**保留医学边界精华 + 深化 R3 家长代记视角 + 补齐 M3–M7 生产工程**」推进：

| 既有资产 | 盘点结论 | 续建保留与升级策略 |
| --- | --- | --- |
| `research/PRIMER-DRAFT.md` & `research/SOURCES-LEDGER.md` | 已核对国家卫健委《86 个罕见病病种诊疗指南（2025 年版）》#8（P40）、2024 欧洲四参考网络（ERN-EYE / ERKNet / Endo-ERN / ERN-ITHACA）联合共识（PMC11576898）、NCBI GeneReviews、FDA Setmelanotide 2022/2024 批件与 2026 Pomeroy 诊断算法，46 项链接结构断言全绿 | **100% 保留来源台账、原件状态诚实标注与四段式疾病概要口径**；同步至 `public/primer-data.js` 与 `README.md` |
| `docs/SPEC.md` / `docs/BRIEF.md` / `docs/DIFF-MATRIX.md` | 确立 I1–I10 十大不变量：**① 视力轨与体重轨独立分轨、绝不合成跨专科病情评分；② 肾功能与血压两列并置联合展示、绝不写因果推导；③ 10 项共病筛查矩阵仅记四档流程状态（`未安排 / 已预约 / 已做·结果待核 / 已核对`），0 判定列；④ 换设备/换秤/换公式拆可比组** | **完整保留三大差异化设计（DIFF-MATRIX 1–3）与 I1–I10 不变量**，在生产级 `public/` 与 SQLite 25 表（0 主观判断列）中严格兑现 |
| `docs/USER-RESEARCH.md` / `docs/SCENARIOS.md` | 明确 0 访谈声明、A/B/C 三级证据分层、S1–S6 核心场景及低视力无障碍（三套主题/三档字号/减少动效） | **升级 R3 儿童遗传病「家长代记（Caregiver Proxy）」双患儿视角**，细化低龄与学龄期患儿家庭跨十科随访高频痛点 |
| `prototypes/v0.1/`（`index.html` / `demo-data.js` / `primer-data.js`） | 单文件交互原型已过 40 条浏览器断言，具备看板、分轨一图秀、3D 翻转卡、筛查矩阵与疾病概要整页 | 对齐生产基线扩展 `METRIC_GROUPS`（9 大分组 25 项指标，含 3 项 `chartMode: 'dots'` 离散散点）与双患儿家长代记画像（**陈小宇、周小涵**），实现 `prototypes/v0.1` 与 `public/` UI Parity 对齐 |

---

## 二、R3 家长代记视角六大临床专科深化要点

针对 Bardet-Biedl 综合征患儿多在婴幼儿至学龄期因「轴后多指/趾 + 早发重度肥胖/觅食冲动 + 学龄前夜盲/视力下降 + 肾脏超声结构异常」跨多科就诊的特点，续建重点补齐家长代记六大核心维度（详规见 [docs/BBS-DOMAIN-SPEC.md](BBS-DOMAIN-SPEC.md)）：

1. **BBS1–BBS22+ 纤毛病基因分型与遗传咨询代记**：支持记录受检基因（如 BBSome 核心八聚体 `BBS1/2/4/5/7/8/9/18`、伴侣蛋白复合体 `BBS6/MKKS`、`BBS10`、`BBS12`、纤毛内运输 `BBS3/ARL6`、`BBS17`、`BBS19/20/22` 等）、cDNA/氨基酸位点、合子状态与父母验证状态；客观并列中国指南「至少 28 个基因、阳性率约 80%」与 ERN 共识「至少 26 个基因」口径。
2. **视网膜色素变性（RP / 视杆-视锥营养不良）与低视力辅具康复**：家长代记暗适应夜盲与功能性视野观察分级（`NIGHT_VISION_FIELD_GRADE`，`dots`）、ETDRS 最佳矫正视力（`BCVA_LOGMAR`）、Humphrey 视野平均缺损（`VISUAL_FIELD_MD`）、黄斑 OCT 厚度（`OCT_CMT`），以及全视野 ERG 波形记录、滤光镜/电子助视器/盲杖定向行走（O&M）与学校大字无障碍支持台账。
3. **早发重度肥胖 BMI Z-score 与病理性食欲过盛（Hyperphagia）照护记录**：记录儿童年龄性别标准化 `BMI_ZSCORE`（SDS）、体重 `WEIGHT_KG`、腰围身高比 `WAIST_HEIGHT_RATIO`，以及照护者观察到的觅食/藏食/夜间寻食冲动分级（`HYPERPHAGIA_CAREGIVER_GRADE`，`dots`），帮助家长区分下丘脑原生纤毛 MC4R 通路受损与普通饮食习惯问题。
4. **MC4R 激动剂 Setmelanotide（塞美拉肽）医嘱执行与皮肤耐受追踪**：针对已由专科医生处方 MC4R 激动剂的患儿，代记每日皮下注射执行率（`SETMELANOTIDE_ADHERENCE_PCT`）、日间最高饥饿感评分（`HUNGER_VAS_SCORE`）、注射部位反应及皮肤/毛发/既有色素痣加深皮肤科随访记录（仅作医嘱执行与客观反应归档，绝不推荐用药或调量）。
5. **肾脏纤毛结构异常与 eGFR / 尿蛋白（uACR）+ 血压双轨终生保护**：覆盖胎儿分叶肾、肾实质囊性发育不良、肾盏扩张及多饮多尿（尿浓缩功能减退），并置追踪儿科 Schwartz `EGFR_ML_MIN`、`SERUM_CREATININE`、晨尿 `URINE_ACR`、肾脏结构与浓缩随访分级（`RENAL_CILIUM_RISK_GRADE`，`dots`）以及诊室/家庭 `SBP_MMHG` / `DBP_MMHG`。
6. **轴后多指/趾术后康复与 10 项共病筛查流程矩阵**：记录婴幼儿期多指/趾切除及跖掌骨矫形术后抓握与步态鞋具适配评分（`HAND_FOOT_FUNC_SCORE`），并以四档纯流程状态管理多指/趾、性腺发育、认知特教、听力、牙列、肝纤维化、嗅觉、泌尿遗尿、心脏超声、肾脏超声十项跨科随访进度。

---

## 三、工程架构与硬性身份契约（M3–M7）

| 维度 | 契约取值 / 工程要求 |
| --- | --- |
| 核心身份常量 | `API_PREFIX = 'bbs'` · `PLUGIN_ID = 'bbs-main'` · `DB_FILE = 'bbs_workbench.sqlite'` · `window.BBS_APP` |
| 宿主路由与挂载 | `dsh/index.js` 同时注册静态入口 `'/bbs'` 与数据接口 `'/api/bbs'`；`src/client.js` 设 `UI_ENTRY = '/bbs/'`（编译生成 `lib/client.js`）；`lib/layout.js` 单一来源开启 `customFrame: true, businessWidth: 0.65` |
| 数据层（M3） | `schema/0001_initial.sql` + `schema/schema.sql` + `schema/freeze-contract.md`：完整 25 张 SQLite 表，**0 主观判断/风险分级/诊断结论列**（通过 `check-schema-words.mjs`） |
| 随访指标体系 | **9 大分组、25 项指标**（满足 `>= 22` 项），其中 `HYPERPHAGIA_CAREGIVER_GRADE`、`NIGHT_VISION_FIELD_GRADE`、`RENAL_CILIUM_RISK_GRADE` 采用 `chartMode: 'dots'` 离散散点，其余 22 项采用 `chartMode: 'curve'`；一图秀 `padR >= 168` 防末端标签裁切 |
| 双患儿家长代记档案 | **档案 A：陈小宇**（8 岁男童，母亲代记，`BBS1` 型，RP 夜盲+重度肥胖接受 Setmelanotide 治疗随访）<br>**档案 B：周小涵**（11 岁女童，父亲代记，`BBS10` 伴侣蛋白型，肾囊性发育不良伴 CKD G2 期双轨护肾与低视力融合教育随访） |
| 临床研究粗筛（M4） | `public/trial-match.js` 导出 `globalThis.TRIAL_MATCH`，内置 6 项真实 BBS 登记研究快照（Setmelanotide ≥6 岁/2–5 岁、BBS1 视网膜基因治疗、CRIBBS 自然史、纤毛肾病与低视力康复），对健康志愿者与预防性疫苗试验硬性排除返回 `{ pct: 0, tier: '硬性条件不满足' }` |
| 门禁与验收（M5–M7） | `package.json` 的 `check` 首两项固定为 `node scripts/check-frontend-syntax.mjs . && node scripts/check-css-classes.mjs .`；交付标准：`npm test`（16/16 PASS）、`npm run check`（25/25 PASS）、3 张实渲截图（看板总览、3D 翻转指标卡背面、一图秀趋势与散点）肉眼审阅合格 |

---

## 四、里程碑推进表（接管续建实排）

| 里程碑 | 状态 | 核心交付物 | 验收闸口 |
| --- | --- | --- | --- |
| **M0 骨架初始化** | 已完成（孵化期） | `package.json`、`cordis.patch.yml`、`AGENTS.md`、基础脚本链 | 宿主包结构校验通过 |
| **M1 医学调研与 G1 草案** | 已完成并续建深化 | `research/PRIMER-DRAFT.md`、`SOURCES-LEDGER.md`、`docs/SPEC.md`、`DIFF-MATRIX.md`、`BBS-DOMAIN-SPEC.md`、`DEV-PLAN.md`、`README.md` | 46 项来源链接静态断言全绿 + 家长代记规格冻结 |
| **M2 交互原型** | 已完成并对齐生产 | `prototypes/v0.1/`（对齐 9 组指标与陈小宇/周小涵双患儿代记数据） | `check-ui-parity.mjs` & `check-wording.mjs` 通过 |
| **M3 SQLite 数据模型** | 续建实施（Builder） | `schema/0001_initial.sql`、`schema/schema.sql`、`schema/freeze-contract.md`、`lib/db.mjs` | 25 张表、0 判定列、冻结合同哈希一致 |
| **M4 临床试验快照与粗筛** | 续建实施（Builder） | `research/trials-snapshot.json`、`public/trial-match.js`、`test/trial-match.test.mjs` | 6 项 BBS 试验快照 + 健康志愿者硬排除单测通过 |
| **M5 生产全栈实现** | 续建实施（Builder） | `lib/identity.js`、`lib/layout.js`、`dsh/`、`src/client.js` → `lib/client.js`、`public/`、`test/*.test.mjs` | `npm test` 16/16 PASS · `npm run check` 25/25 PASS · 0 残留词 |
| **M6/M7 视觉实渲与收官审计** | 续建验收（Auditor） | `docs/shots/01-dashboard-overview.png`、`02-metrics-cards-flip.png`、`03-timeline-chart.png` | 探针全绿 + 3 张截图逐张肉眼审阅无遮挡/无裁切/无翻转穿模 |

---

## 五、风险控制与防错红线

1. **零底本残留**：从生产参考仓迁移工程骨架时，全量重写身份标识、表注释、指标定义、科普文案、试验快照与测试用例，跑 `check-derivative-leftovers.mjs` 与全仓正则扫描，确保零前任病种（如静脉血栓/急淋等）词条残留。
2. **三层信息边界铁律**：第 ① 层（患者/家长代记原始事实）与第 ② 层（公共指南类别与已发生监管事实）严格守界；第 ③ 层（个体化诊断、因果归因、风险定级、用药启停或调量建议）**零生成**。
3. **3D 翻转与一图秀防裁切**：`public/style.css` 显式保留 `.flip-front`（`rotateY(0deg)`）与 `.flip-back`（`rotateY(180deg)`）的 `backface-visibility: hidden` 及 `-webkit-backface-visibility: hidden`；一图秀 SVG 右侧内边距 `padR >= 168`，确保 25 项长名称指标末端数值标签完整显示。
