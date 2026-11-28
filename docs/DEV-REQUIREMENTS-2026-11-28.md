# DEV-REQUIREMENTS-2026-11-28 · 小纤毛宝 BbsPal 续建强约束清单

> 本文件登记 `bbs-workbench`（罕见病 R3 #08 Bardet-Biedl 综合征 · **小纤毛宝 BbsPal** · Issue `#137` 续建）从 M0–M2 孵化仓升级至 M3–M7 生产包的可验证硬约束。每一条均对应自动化检查脚本、单元测试或实渲截图判据。

## 1. 工程身份与路由强约束

| 编号 | 强约束内容 | 验证命令 / 判据 |
| --- | --- | --- |
| R-ID-01 | `API_PREFIX = 'bbs'`、`PLUGIN_ID = 'bbs-main'`、`DB_FILE = 'bbs_workbench.sqlite'`、`window.BBS_APP` 四处同源 | `node scripts/check-route-prefix.mjs` & `npm test` |
| R-ID-02 | `dsh/index.js` 同时注册 UI 静态前缀 `'/bbs'` 与 API 前缀 `'/api/bbs'`；`src/client.js` 中 `UI_ENTRY = '/bbs/'` 并同步构建 `lib/client.js` | `node scripts/smoke-activate.mjs` & `node scripts/check-conformance.mjs .` |
| R-ID-03 | `lib/layout.js` 为面板参数唯一来源，`customFrame: true`、`businessWidth: 0.65`（`0.55–0.70` 宿主安全区间）、`AGENT_PANE` 可拖区间 `25%–45%` | `node scripts/check-agent-pane-contract.mjs .` |
| R-ID-04 | `package.json` 的 `check` 脚本首两项固定为 `node scripts/check-frontend-syntax.mjs . && node scripts/check-css-classes.mjs .`（未定义 CSS 类 ≤ 2） | `npm run check` |
| R-ID-05 | 零跨病种残留：全仓 `dsh/`、`lib/`、`public/`、`src/`、`prototypes/`、`schema/`、`test/`、`README.md` 不含任何移植底本病种词或品牌词 | `node scripts/check-derivative-leftovers.mjs .` |

## 2. 数据层与医学合规强约束

| 编号 | 强约束内容 | 验证命令 / 判据 |
| --- | --- | --- |
| R-DATA-01 | SQLite 生产库包含完整 **25 张表**（含迁移账本、主体档案、纤毛基因档案、指标观察、随访事件、用药/康复疗程、10 项共病筛查流程、文档解析候选等），**0 主观判断/严重度/结论列** | `node scripts/check-schema-words.mjs .` & `test/db.test.mjs` |
| R-DATA-02 | 随访指标目录覆盖 **9 大分组、25 项指标**（`>= 22` 项），其中 `HYPERPHAGIA_CAREGIVER_GRADE`、`NIGHT_VISION_FIELD_GRADE`、`RENAL_CILIUM_RISK_GRADE` 3 项必须配置 `chartMode: 'dots'` 离散散点，其余为 `chartMode: 'curve'` | `test/` 指标契约断言 & `docs/shots/03-timeline-chart.png` |
| R-DATA-03 | 内置两套 R3 家长代记合成演示档案：**陈小宇**（8 岁男童，母亲代记，`BBS1` 型，RP 夜盲 + 早发重度肥胖接受 Setmelanotide 随访）与 **周小涵**（11 岁女童，父亲代记，`BBS10` 型，肾囊性发育不良伴 CKD G2 期护肾与低视力特教随访），切换档案整页联动且不串档 | `node scripts/check-patient-create.mjs .` & `test/` |
| R-DATA-04 | 保留 M0–M2 G1 草案核心边界：视力轨与体重轨分轨归一化（不合成病情评分）；肾功能与血压并置回顾（不写因果推导）；筛查矩阵仅用四档流程词表；疾病概要四段固定且含治疗全景固定出口原话 | `node scripts/check-wording.mjs .` & `node scripts/check-primer-links.mjs` |
| R-DATA-05 | `public/trial-match.js` 导出 `globalThis.TRIAL_MATCH`，支持双调用签名，对健康志愿者或预防性疫苗试验硬性排除并返回 `{ pct: 0, tier: '硬性条件不满足' }` | `node --test test/trial-match.test.mjs` |

## 3. 视觉与无障碍实渲验收强约束

| 编号 | 强约束内容 | 验证命令 / 判据 |
| --- | --- | --- |
| R-UI-01 | 指标卡 3D 翻转显式声明 `.flip-front`（`rotateY(0deg)`）与 `.flip-back`（`rotateY(180deg)`）双面 `backface-visibility: hidden` 及 `-webkit-backface-visibility: hidden`，截图等待 `>= 750ms` 无镜像叠字 | `docs/shots/02-metrics-cards-flip.png` 人工审阅 |
| R-UI-02 | 一图秀 SVG 右侧留白 `padR >= 168`，末端标签完整不截断；离散分级指标只画圆点不连折线 | `docs/shots/03-timeline-chart.png` 人工审阅 |
| R-UI-03 | 支持低视力友好三套主题、标准/大字切换与减少动效模式，首屏看板层次清晰无溢出 | `docs/shots/01-dashboard-overview.png` 人工审阅 |
