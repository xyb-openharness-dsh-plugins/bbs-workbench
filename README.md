# Bardet-Biedl 综合征（BBS）患者与家属工作台

Bardet-Biedl 综合征（BBS）患者与家属的本机优先工作台：视力与视野随访、体重与代谢监测、肾功能与血压、多指/性腺/认知共病筛查与就诊准备

这是接入骨架，尚未实现真实业务。初始化后先将 [项目设计提示词](docs/DESIGN-PROMPT.md) 交给当前Agent；它应展示实际路径并以已有用户/场景/流程素材对齐设计者、研究与取舍原则。癌种项目另有 [完整专用提示词](prompts/NEW-CANCER-WORKBENCH.md)。需求见 [BRIEF](docs/BRIEF.md)，规格见 [SPEC](docs/SPEC.md)，任务见 [TASKS](docs/TASKS.md)；先读 [AGENTS](AGENTS.md)。CLI输出交接与首问，实际对话由Agent接续。

## 疾病概要

> 与看板顶栏「?」打开的整页是**同一份数据**（`prototypes/v0.1/primer-data.js` 的 `window.DISEASE_PRIMER`）。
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

BBS 目前没有针对病因的统一治疗，能被处理的是各个器官各自出现的问题。指南与共识里出现的手段**按受累器官与病情轻重排列**，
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


## 开发顺序

先共创SPEC和候选数据关系，再交付HTML交互工作台；由用户确认对应版本/模块后，复核SCHEMA/API并实现生产功能。确认记录见docs/PROTOTYPE-REVIEW.md；模型不依赖前端Tab/流程。模板骨架不是业务已确认。

## 当前能力

- 一个 DSH 工作台注册、认证的健康接口、版本展示与标准/大字切换。
- 已明确选择布局：business-first。business-first 使用 customFrame；模板不创建会话或复制聊天。需要 AI 协助时按官方合同接入原生 conversation 和会话管理。
- 无业务数据库、无演示患者、无真实密钥；所有业务页按确认 spec 逐项实现。

## 开发与本地验收

需要 Node.js 22+、Git、包管理器和可用 DSH Desktop；采用 SQLite 时另核验 node:sqlite 版本条件。宿主 peers 的范围仅是模板基线，请与目标 Desktop 实际依赖核对。

```bash
npm install
npm run check
npm run pack:check
npm pack
```

`npm run check` 只保证"能装"（语法 + 装包合同），第一天就该是绿的。`npm run audit` 管"还是不是家族里的一员"：版本三处一致、`lib/layout.js` 面板参数单一来源、检查链完整、文档与密钥卫生，**只看代码与文件，不看文档自述**。新项目刚生成时 audit 必然有 fail，那是待办清单；交付/发布前必须清零，存在 fail 不得发布（`npm run release:check` 一次跑完两者）。

跑的时间点：**每次改完**跑 `check`；**G2 原型确认后、写业务代码前**先跑一次 `audit`（这时缺的多是 `lib/layout.js`、`VERSION` 这类结构，越早补越便宜）；**交付/装机前**必须跑 `release:check`；**发布或投稿前**把 `npm run audit --json` 的 `xx/xx 通过 · N 失败 · M 待人工` 抄进 `docs/RELEASE.md` 的「家族一致性」一行。`✗` 是结构缺口（补齐，或在 `docs/DEV-REQUIREMENTS-<日期>.md` 写明偏离理由并由用户确认），`!` 是需人工判断的项（逐条给「已人工确认 / 确实没有」）。

`npm install` 可能按 npm 策略解析 peer；勿为消警告重复打包宿主 runtime。客户端本身是单文件；引入 TS/组件库后需添加构建步骤并保留单文件导出。

本地安装入口以当前 Desktop/CLI 帮助为准。安装后按 [docs/06-VALIDATION-AND-RELEASE.md](docs/06-VALIDATION-AND-RELEASE.md) 与官方自测完成真实 UI 验收，并填写 [docs/ACCEPTANCE.md](docs/ACCEPTANCE.md)。静态检查不代表已加载。

Logo 来源与使用限制见 assets/README.md。许可证、作者、仓库/发布策略由本项目维护者确认后填写；模板默认为 private/UNLICENSED。

感谢小x宝社区、DataElement 社区，以及 sam / hhx / 繁华的 ❤️ 贡献。

初始化来源记录见 `.dsh-wb-starter.json`。更新社区脚手架不会覆盖本项目；需要升级时先用相同确认配置在临时目录生成，再审阅差异。CLI 用法见 [docs/CLI-GIT.md](docs/CLI-GIT.md)。

## HTML先行与数据演进

业务开发前先交付HTML交互工作台原型、实际预览并由用户确认版本/hash和范围。数据设计先区分领域事实、流程状态和页面读模型，走查前端/流程变化、兼容与迁移；原型对象不直接作为表。见[规范](docs/14-HTML-AND-DATA-CONTRACT.md)。
