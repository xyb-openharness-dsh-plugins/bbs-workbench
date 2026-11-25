# SPEC · 小视宝 BbsPal（BBS 工作台）v0.1

> 状态：**G1 草案（未签）** · 版本 v0.1 · 2026-11-25
> 上游：`docs/BRIEF.md`、`docs/SCENARIOS.md`、`docs/DIFF-MATRIX.md`、`docs/USER-RESEARCH.md`
> 本 SPEC 只覆盖**一期原型**；生产实现（SQLite / 宿主 API / Agent 面板）待 G2 签认后再细化。

## 1. 范围与不变量

### 1.1 一期交付

可双击打开的单文件交互原型 `prototypes/v0.1/index.html`：看板 + 5 页签 + 指标卡 3D 翻面 + 一图秀
（视力轨 / 体重轨 / 肾-血压联合轨道）+ 共病筛查矩阵 + 复诊准备（可导出 `.txt`）+ 疾病概要整页 + 设置（三主题/三字号/减少动效）+ 版本 chip。

### 1.2 不变量（任何版本都不许破）

| 编号 | 不变量 | 判据 |
|---|---|---|
| I1 | 只做记录与并列，不生成判断 | 无"该做/该查/该停"类推导句；固定出口原话在治疗全景段 |
| I2 | 视力与体重是两条独立主线 | 两个独立 SVG；无跨主线合成字段 |
| I3 | 肾功能与血压并置不写因果 | 两张独立图；两列各有"不代表有因果"的说明 |
| I4 | 共病筛查只记流程状态 | 四档词表写死；表头无判定列 |
| I5 | 可比组不可跨组连线/算差值 | 换方法/机构 → 拆组，旧组只画空心点 |
| I6 | 每条线按自身全期 min/max 归一化 | 改时间窗后曲线形状不变 |
| I7 | 单点不连线、空窗口给空态 | 无 `<path>` 只有 `<circle>` + 文案 |
| I8 | 疾病概要四段固定、全部第 ② 层 | 段序 definition→evidence→landscape→trend |
| I9 | 零网络请求 | `performance.getEntriesByType('resource')` 中 http(s) = 0 |
| I10 | 演示数据明确标注为虚构 | 首屏 banner + 设置页 + demo-data.js 文件头 |

## 2. 功能规格

### 2.1 看板（`#dash`）

| 区块 | 内容 | 交互 |
|---|---|---|
| 状态卡 | eyebrow「距下一次复诊（科室）」/ 大字「D-N」/ 档案 + 锚点 + 现状 + 下次 / 两个出口按钮 | 主按钮 → ④ 复诊准备；副按钮 → 疾病概要（`data-primer-entry="home"`） |
| 视线轨卡 | 最近视力、最近视野 MD、各带日期 | 「看这条轨」→ ① 页 |
| 体重轨卡 | 最近体重（含方法）、最新 BMI（缺同日身高时显示"算不出来"） | 「看这条轨」→ ② 页 |
| 肾-血压联合轨道 | `.dual` 两列：左 eGFR/肌酐，右 SBP/DBP；两列各带"不代表有因果"句 | 无跳转（数值就在看板） |
| 筛查摘要 | 已核对 x/10、已安排或已做待核 y、未安排 z（纯计数） | → ④ 页 |
| 准备摘要 | 本次已勾 k/n 条 | → ④ 页 |

### 2.2 ① 视力与视野

- 一图秀：默认选 `vaLog` + `vfMd`（有数据的前 2 项），最多 4 条；时间窗（全期/12/6/3 月）、缩放缓杆（40–100%，右端锚定最新）、事件泳道开关、放大到整页。
- 指标卡：按类别分组（视力与视野），固定高度 3D 翻面；正面 = 最近值/单位/同组前次差值/次数/日期/来源；背面 = 同组最近 5 次迷你折线 + 首末日期 + 末值 + 可比组数。
- 空态：`vfMd` 在档案 A 没有记录 → 卡片不出现、目录项仍在 `<details>` 里可查；一图秀若窗口内无点 → 空态 + 两个出口。

### 2.3 ② 体重与代谢

同 2.2，指标集 `weight / height / bmi(派生) / hba1c / tg`。BMI 由体重与身高**同日**现算，缺同日身高不补、不借用别日。

### 2.4 ③ 肾脏与血压（联合轨道）

- 结构：`.dual` 内两个独立 `renderOneChart`（`renal` 与 `bp`），各有自己的时间窗/选择/缩放/泳道状态。
- 固定说明：两列各一句"另一列在对面，两列并排不代表有因果，也不代表任何处置"；区域收尾句指向固定出口。
- 图下再放 `肾脏与血压`、`其它已记录指标`（听力、肝硬度）两组指标卡。

### 2.5 ④ 共病筛查与复诊准备

- 矩阵：10 行 × 5 列。流程状态四档 `未安排 / 已预约 / 已做·结果待核 / 已核对`，点一下即改（内存）。
- 行可点开整页「筛查项详情」：该项为什么被列进来 + 原文摘要 + 原件状态（缺就写缺）。
- 准备清单：勾选（内存）→「生成清单文本」→ 文本框；「导出为 .txt」→ Blob 下载；「放大看（整页）」→ 整页版（含清单原文 + 最近数值表 + 出口）。
- 随访流水：按日期倒序列出事件，点开单条 → 详情页 → 再一层「来源详情」。

### 2.6 ⑤ 疾病概要

- 数据源 `window.DISEASE_PRIMER`（`prototypes/v0.1/primer-data.js`），四段固定。
- 形态 = 整页视图（32 号），不是弹窗：`open` 压一条 history（`#page=primer`）、`close` 走 `history.back()`、Esc 只退一层、关闭后焦点回触发元素、主页滚动位置不变。
- 两个入口：顶栏「?」+ 看板状态卡文字按钮（都有 `data-primer-open`，带 `data-primer-entry`）。

### 2.7 设置（整页）

| 项 | 取值 | 效果 |
|---|---|---|
| 主题 | `paper`（暖纸古蓝，默认）/ `sage`（临床青）/ `night`（夜色） | 只换语义令牌，结构不变 |
| 字号 | `standard` / `large`(×1.15) / `xlarge`(×1.32) | `--tz` 与 `--card-h` 同步变，正反面等高等宽 |
| 动效 | `auto`（跟随系统）/ `reduce` | 翻转瞬时、曲线给终态（不隐藏） |

偏好存 `localStorage['bbspal.prototype.prefs.v1']`；`file://` 下不可用时静默降级。

## 3. 交互与状态模型

```js
state = { profileId: 'A'|'B', tab, prefs: { theme, tz, motion }, flipped: { 'A|vaLog': true } }
local = { pid, prep: [{id,text,checked}], screenOverride: { itemId: stateId } }   // 只活在本页内存
chartState[track] = { range: 'all'|'m12'|'m6'|'m3', zoom: 40..100, sel: [code] (≤4), lane: bool, pin: {code,date}|null }
```

- 切换档案：清空 `flipped`、重置 `local`、重置四个图表的 `chartState`，然后整页重渲染 —— **不串档**。
- 只改图表状态的交互（时间窗/缩放/选择/泳道/固定点）只重绘该图表容器，不整页重渲染。
- 翻面只切 `aria-pressed` 与两面 `aria-hidden`/`inert`，不重排 DOM、不改高度。

## 4. 数据合同（生产候选，非一期实现）

| 实体 | 关键字段 |
|---|---|
| 主体 case | `caseId / label / birthYear / anchorEvent(date,kind) / careTeam[]` |
| 指标定义 metric | `metricId / displayName / aliases / categoryId / expectedUnits / decimals / kind(measure|lab|derived) / derivation / methodDefault` |
| 观察记录 observation | `observationId / caseId / metricId / rawValue / numericValue / rawUnit / sampleDate(+precision) / reportDate / method / laboratory / referenceRangeText / documentId / pageAnchor / sourceText / reviewState / recordRevision / supersedesId` |
| 可比序列读模型 series | identity = `(caseId, metricId, unit, method, laboratory)`；`confirmedRows / latest / previousComparableInGroup / delta / connectable` |
| 筛查项 screenItem | `itemId / displayName / whyListed / sourceRef`（目录，随包） |
| 筛查状态 screenStatus | `caseId / itemId / flowState(4) / lastDate / resultSummaryText / originalDocState / updatedBy / updatedAt` |
| 随访事件 event | `eventId / caseId / date / kind(visit|lab|self|planned) / label / ref` |
| 卡片/图表视图状态 | `caseId+seriesIdentity → flipped`；筛选与选择可按档案存偏好，**不得把病例内容写进偏好** |

**关键约束**：`flowState` 只有四档流程值，**不存任何判定/分级字段**（无 severity / diagnosis 类列）；
结果好坏、优先级、处置不在数据层出现。

## 5. 验收与证据

| 层 | 判据 | 证据位置 |
|---|---|---|
| 静态闸门 | `npm run check` / `npm run audit:loop` / `check-primer-links.mjs` 全绿（skip 逐条说明） | `docs/MILESTONE-EVIDENCE.md` |
| 浏览器断言 | 40 条 CDP 断言（见 ACCEPTANCE） | `docs/MILESTONE-EVIDENCE.md` §3 |
| 一图秀 C1–C12 | **属 G2 签认范围**，开发自测只覆盖可自动化部分（C1/C2/C4/C5/C9/C10/C11/C12） | ACCEPTANCE 行 |
| 整页视图 A1–A10 | A2/A3/A4/A5/A6/A9/A10 已断言；A1（宿主 body 不滚）与 A7（深链刷新）待人工 | ACCEPTANCE 行 |
| 疾病概要 P1–P9 | P1/P2/P3/P4/P5/P6/P1b + L13 已断言；P7 已测（Esc）；P8/P9 待 `probe-disease-primer.mjs` 正式跑 | ACCEPTANCE 行 |

## 6. 边界（逐条对应实现）

- 治疗全景只写手段**类别**，不写药名/剂量/疗程/疗效排序/手术指征 → `primer-data.js` landscape 段。
- 固定出口原话（非肿瘤第二种口径）："以上是文献与指南里列出的手段类别，按受累器官与病情轻重排列，不代表任何一项适合你。选哪一个，这一句需要问你的医生。" → 同时出现在 `landscape.points`（闸门可见）与 `landscape.exit`（渲染）。
- 发展趋势只写已发生事实（版本更替、批件、指南发布、诊断算法更新），每条带日期或版本号。
- 未取得原件写"未取得原件，据二次来源"；页码不明写"页码待核"。

## 7. 待签与待办

| 项 | 状态 |
|---|---|
| G1 需求签认 | **未签**（等开发者） |
| G2 原型签认 | **未签**（`docs/PROTOTYPE-REVIEW.md`） |
| `probe-disease-primer.mjs --url` 正式跑 | 未跑（需要本地 HTTP 端口） |
| `probe-page-view.mjs` | 未跑（对着 family 示例页，不是本仓原型） |
| 390/1440 真机 | 已用 CDP 设备模拟实测；**未在真机/真 Mobile Safari 实测** |
| 医学审校 | 未做 |
| 装机后 Desktop 验收 | 未做 |
