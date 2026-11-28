# 小纤毛宝 BbsPal · Bardet-Biedl 综合征（BBS）患儿家庭与患者工作台

**小纤毛宝 BbsPal**（`@xyb-community/bbs-workbench`，罕见病 R3 儿童/遗传型目录第 8 项，Issue `#137`）是面向 **Bardet-Biedl 综合征（BBS）患儿家长（代记主体）与成年患者** 的本机优先个人健康工作台：围绕 BBS1–BBS22+ 纤毛病基因分型档案、视网膜色素变性（夜盲/视野/OCT/ERG 与低视力辅具）、早发重度肥胖（BMI Z-score 与病理性食欲过盛 Hyperphagia 观察）、MC4R 激动剂医嘱依从与皮肤耐受、肾脏结构异常与 eGFR/尿蛋白 + 血压双轨保护、轴后多指/趾术后康复及 10 项共病筛查流程矩阵，帮助家庭把散落在近十个专科的记录集中整理为一页清晰的复诊准备单。

> **诚实声明与安全边界**：本仓 **0 患者/家属访谈 · 0 临床医生审校**（见 [docs/USER-RESEARCH.md](docs/USER-RESEARCH.md)）。内置双患儿家长代记档案（**陈小宇、周小涵**）全部数字均为虚构合成数据。工作台严格遵守三层信息边界：**只做记录、归档与并列回顾，不生成任何个体化诊断、跨专科病情总分、肾-血压因果推导或处方/调量建议**。规划与规格详见 [DEV-PLAN](docs/DEV-PLAN.md)、[BBS-DOMAIN-SPEC](docs/BBS-DOMAIN-SPEC.md)、[BRIEF](docs/BRIEF.md)、[SPEC](docs/SPEC.md) 与 [DIFF-MATRIX](docs/DIFF-MATRIX.md)；部署约束先读 [AGENTS](AGENTS.md)。

## 疾病概要

> 与看板顶栏「?」打开的整页是**同一份数据**（`prototypes/v0.1/primer-data.js` 与 `public/primer-data.js` 的 `window.DISEASE_PRIMER`）。
> 四段固定、顺序不变；整体属**第 ② 层（解释）**，不生成任何针对个人的判断。
> 调研与核对过程见 [research/PRIMER-DRAFT.md](research/PRIMER-DRAFT.md) 与 [research/SOURCES-LEDGER.md](research/SOURCES-LEDGER.md)。

### 定义

Bardet-Biedl 综合征（Bardet-Biedl syndrome，BBS）是一种常染色体隐性遗传的**纤毛疾病**；中国《86 个罕见病病种诊疗指南（2025 年版）》
把它归为"非运动性纤毛功能障碍疾病"，并写明它又称"性幼稚-肥胖-多趾综合征"。机制上，编码 BBS 蛋白体（BBSome）、伴侣蛋白与
纤毛内运输蛋白（IFT）的基因变异后，纤毛跨膜信号蛋白的运输与稳态受影响，因此表现为**多器官同时受累**而不是单一器官病：
视网膜（色素变性/视网膜营养不良）、体重与食欲调节（早发肥胖、hyperphagia）、肾脏与泌尿系统、手足与骨骼（多指/趾）、
性腺发育、认知与学习，另可涉及听力、牙齿、嗅觉与肝脏。

关于口径，本台照原文并存、不合并：中国指南写"至少 **28** 个相关基因"，2024 年欧洲四家参考网络（ERN-EYE / ERKNet /
Endo-ERN / ERN-ITHACA）联合共识写"至少 **26** 个"；基因检测阳性率约 **80%**（指南原文），阴性不能完全排除。
临床诊断沿用 1999 年 Beales 标准（4 条主要症状，或 3 条主要 + 2 条次要）；2024 年 ERN 共识提出修订路径，把分子诊断结果
一并纳入判定。患病率在检索到的来源里有多个互不一致的数字，中国人群数据本台未取得，因此**不给单一数字**。

### 医学资料规范和指南情况

| 机构 / 出处 | 文件 | 版本 / 年份 | 原件状态 |
|---|---|---|---|
| 国家卫生健康委（医政司） | 《86 个罕见病病种诊疗指南（2025 年版）》· 第 8 个病种 Bardet-Biedl 综合征 | 2025-07-10 印发（国卫办医政函〔2025〕252 号），目录起始页 P40 | **原件已取得**（PDF 已下载；条文页码待核） |
| 四家欧洲参考网络联合共识（Dollfus、Lilien 等） | *BBS improved diagnosis criteria and management: Inter ERN consensus statement and recommendations* | Eur J Hum Genet 2024;32(11):1347-1360 | 原件已取得（PMC 全文，页码待核） |
| NCBI GeneReviews | *Bardet-Biedl Syndrome Overview* | 2003-07-14 首版 / 2023-03-23 修订 | 原件已取得 |
| 美国 FDA | FDA 批准 setmelanotide 用于 ≥6 岁 BBS 慢性体重管理（增补适应症） | 2022-06-16 | 原件已取得（官方通告） |
| BBS Foundation（患者组织） | Clinical Practice 页（诊断标准与基因治疗汇总） | 页面（2026-11-25 访问） | **未取得原件，据二次来源** |
| ClinicalTrials.gov | BBS 相关登记检索入口 | 检索入口 | 官方入口（需自行检索；本台不报条数） |

### 目前治疗全景概要

BBS 目前没有针对病因的统一治疗，能被处理的的是各个器官各自出现的问题。指南与共识里出现的手段**按受累器官与病情轻重排列**，
只写类别、不写具体药名与剂量：眼与视力（眼科功能评估与影像随访、低视力评估与助视辅具、定向行走训练；视网膜基因治疗**属在研类别**）；
体重、食欲与代谢（饮食行为与生活方式长期项目、针对 MC4R 通路受损的**药物治疗类别**、代谢并发症筛查）；
肾脏与血压（肾功能与尿检长期随访、血压测量与记录、泌尿系统评估、肾脏替代治疗的评估路径）；
生长发育与性腺（生长与青春期评估、生殖专科路径）；神经发育与行为（发育与认知评估、教育支持、行为与情绪支持、发作样事件转诊路径）；
听力牙齿与嗅觉（筛查与专科评估）；肝脏与消化（肝纤维化评估路径、消化道专科路径）；以及遗传咨询与多学科长期随访框架本身。

以上是文献与指南里列出的手段**类别**，按受累器官与病情轻重排列，**不代表任何一项适合你**。选哪一个，这一句需要问你的医生。

### 发展趋势

- **2022-06-16**：美国 FDA 批准 setmelanotide（IMCIVREE）增补适应症，用于 6 岁及以上 BBS 相关肥胖的慢性体重管理；这是该病第一个获批的针对性药物适应症。
- **2023-03-23**：NCBI GeneReviews《Bardet-Biedl Syndrome Overview》完成一次修订（首版 2003-07-14）。
- **2024-07-31**：四家欧洲参考网络联合发表 BBS 诊断与管理共识（Eur J Hum Genet 2024;32(11):1347-1360），提出修订版诊断标准，并把"初始诊断—监测—终生随访"写成框架。
- **2024-12-20**：美国 FDA 把 setmelanotide 在 BBS 的适用年龄下限从 6 岁扩到 2 岁（说明书 2026-03 版适应证栏记为"2 岁及以上 BBS"）。
- **2025-07-10**：中国国家卫生健康委印发《86 个罕见病病种诊疗指南（2025 年版）》，BBS 列为第 8 个病种（目录起始页 P40）。
- **2026 年**：国际多学科组在 *Am J Med Genet Part A* 发表更新版诊断算法（Pomeroy 等，DOI 10.1002/ajmg.a.70199），门槛仍为"4 条主要"或"3 条主要 + 2 条次要"，条目有调整并纳入基因检测结果。
- **视网膜基因治疗**：据患者组织二次来源汇总，至少三个课题组在做不同 BBS 基因的视网膜病变研究，其中一个 BBS1 项目在 2025 年取得英国监管机构的研究许可（**未取得监管原件**，本台不据此推断适用性）。

## 核心能力与家长代记场景（R3）

- **双患儿家长代记档案切换**：内置两套合成代记画像——**陈小宇**（8 岁男童，母亲代记，`BBS1` 型，视网膜色素变性夜盲 + 早发重度肥胖接受 MC4R 靶向干预随访）与 **周小涵**（11 岁女童，父亲代记，`BBS10` 分子伴侣型，肾脏微囊发育不良伴 CKD G2 期双轨护肾与低视力融合教育随访），切换档案整页无串档重绘。
- **9 大随访分组 · 25 项定量与离散指标**：涵盖①视网膜色素变性与视功能轨（`BCVA_LOGMAR`、`VISUAL_FIELD_MD`、`OCT_CMT`、`NIGHT_VISION_FIELD_GRADE` 散点）、②早发重度肥胖与食欲过盛轨（`BMI_ZSCORE`、`WEIGHT_KG`、`WAIST_HEIGHT_RATIO`、`HYPERPHAGIA_CAREGIVER_GRADE` 散点）、③MC4R 激动剂依从与饥饿评分、④肾脏纤毛结构与 eGFR/尿蛋白保护（含 `RENAL_CILIUM_RISK_GRADE` 散点）、⑤儿童动态血压、⑥糖脂与胰岛素抵抗、⑦脂肪肝与肝弹性硬度、⑧身高与多指/趾术后抓握步态康复、⑨听力筛查与低视力特教训练。
- **一图秀纵向趋势与 3D 翻转指标卡**：连续曲线（`curve`）与离散分级散点（`dots`）同屏清晰呈现，换秤/换设备/换公式严守可比组边界；指标卡正面看最新值与可比差值，3D 翻面看近 5 次微折线与采集口径。
- **10 项共病筛查矩阵与复诊准备单**：以 `未安排 / 已预约 / 已做·结果待核 / 已核对` 四档纯流程状态管理跨十科筛查进度（0 主观判定列），一键生成复诊待问与近期记录摘要。
- **公开临床试验登记快照与低视力友好设置**：内置 BBS 相关研究登记字段对照（严格排除健康志愿者试验，仅展示登记字段符合度分母明细）；支持暖纸/临床青/夜色畏光三套主题、大字模式与减少动效。

## 开发顺序

先共创 [SPEC](docs/SPEC.md) 和候选数据关系，保留交互原型（`prototypes/v0.1/`）核心分轨与边界设计，再落实 25 张 SQLite 表（`schema/`）、DSH 服务端路由（`dsh/`）与前端单页工作台（`public/`）。数据设计严格区分领域事实、流程状态和页面读模型，见 [14-HTML-AND-DATA-CONTRACT](docs/14-HTML-AND-DATA-CONTRACT.md)。

## 开发与本地验收

需要 Node.js 22+、Git、包管理器和可用 DSH Desktop（内置 `node:sqlite`）。

```bash
npm install
npm test
npm run check
npm run audit
npm run pack:check
```

- `npm run check`：首两项前置执行 `check-frontend-syntax.mjs` 与 `check-css-classes.mjs`，并串联宿主合同、路由前缀、文案红线（`check-wording.mjs`）、数据表禁词（`check-schema-words.mjs`）、来源链接（`check-primer-links.mjs`）、底本残留（`check-derivative-leftovers.mjs`）等 25 道门禁。
- `npm test`：覆盖 SQLite 25 表 CRUD、API 路由、临床试验粗筛边界（含健康志愿者硬性排除）、UI 契约与打包清单单测。
- `npm run audit`（`check-conformance.mjs`）：核验版本四处一致、`lib/layout.js`（`customFrame: true, businessWidth: 0.65`）、随包 `public/` 路由与密钥卫生。

本地安装入口以当前 DSH Desktop（仅安装至 `~/.dsh-desktop/harness`，详见 [AGENTS.md](AGENTS.md)）为准。安装后按 [docs/06-VALIDATION-AND-RELEASE.md](docs/06-VALIDATION-AND-RELEASE.md) 完成真实 UI 与截图肉眼验收，并记录于 [docs/ACCEPTANCE.md](docs/ACCEPTANCE.md)。

Logo 来源与使用限制见 `assets/README.md`。感谢小x宝社区、DataElement 社区，以及 sam / hhx / 繁华的 ❤️ 贡献。
