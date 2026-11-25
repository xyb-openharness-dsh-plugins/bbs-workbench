# MILESTONE-EVIDENCE · BBS 工作台 v0.1

> 规矩：没有证据不算完成。本文件逐条登记**跑过的命令、真实输出、未验证项**。
> 作者：bbs-dev（子任务会话）· 日期：2026-11-25 · 工作区未提交（工作树脏）

## M0 · 交付物清单

| # | 文件 | 说明 |
|---|---|---|
| 1 | `docs/USER-RESEARCH.md` | 证据分层 + 缺口 + **0 访谈声明** |
| 2 | `docs/BRIEF.md` | 一期范围与边界清单 |
| 3 | `docs/SCENARIOS.md` | S1–S6 场景 + 五层落地 |
| 4 | `docs/DIFF-MATRIX.md` | **3 条 BBS 特有差异** + 2 条家族偏离记录 |
| 5 | `docs/SPEC.md` | G1 草案（不变量 I1–I10、状态模型、数据合同候选） |
| 6 | `research/PRIMER-DRAFT.md` | 36 号四段调研稿 |
| 7 | `research/SOURCES-LEDGER.md` | 逐条链接核对动作与结果 |
| 8 | `prototypes/v0.1/index.html` | 单文件原型（看板 + 5 页签 + 4 处一图秀 + 矩阵 + 整页视图 + 设置） |
| 9 | `prototypes/v0.1/demo-data.js` | `window.BBS_DEMO`，两套虚构档案 A/B |
| 10 | `prototypes/v0.1/primer-data.js` | `window.DISEASE_PRIMER`，四段 + sources |
| 11 | `docs/PROTOTYPE-REVIEW.md` | **G2 未签** + 6 条待确认 + 5 条已知偏差 |
| 12 | `docs/MILESTONE-EVIDENCE.md` | 本文件 |
| 13 | `docs/ACCEPTANCE.md`（新增「原型 v0.1 自检矩阵」段）+ `README.md` 的 `## 疾病概要` 四段 | 逐行销项 + 同源四段 |

未改 `scripts/`、未改 `package.json` 的 check 链、未提交 git。

## M1 · 静态闸门（三条命令的真实输出见 §5）

| 命令 | 退出码 | 关键数字 |
|---|---|---|
| `npm run check` | **0** | 23 段子闸门全部通过或按阶段 SKIP；wording 扫 4 个文件 0 命中；primer-links 46 项 0 失败 |
| `npm run audit:loop` | **0** | **15 pass / 6 skip / 0 fail（共 21）** |
| `node scripts/check-primer-links.mjs` | **0** | **46 项结构，44 通过，0 失败** |

6 条 skip 的 reason（skip ≠ 通过）：

| 门禁 | skip 原因 |
|---|---|
| data-dir | 尚无「资料目录」能力（pickDirectory / showDirectoryPicker / webkitdirectory / setDataRoot / `/root` 写入端点皆无） |
| patient-create | 尚无患者/档案功能面（无创建入口、无 `/profiles` 路由、无建表） |
| schema-words | 无 `schema/` 目录（M3 未开始） |
| trial-chain | 无临床试验后端且 `research/` 无试验快照 |
| trial-snapshot | 无 clinical snapshot |
| ui-parity | 还没有 `prototypes/v0.2` 或 `public/`（M5 移植后自动生效） |

## M2 · 原型浏览器自检（CDP · Chrome 156.0.8078.81 headless）

- 方式：`chrome --headless=new --remote-debugging-port` + Node 22 内置 WebSocket 驱动 CDP；
  断言脚本在仓外的临时目录（`%TEMP%\bbs-cdp.mjs`），**不作为仓内产物**。
- 结果：**40 / 40 断言通过**（`CDP_EXIT=0`）。
- 覆盖：零网络请求、只有本地数据脚本且无 module/import/fetch、版本 chip 两处同源、五页签渲染、
  卡片 `matrix3d` 翻面且矩形不变、翻面独立 + 正面 inert、每条线独立归一化 + 图上"不可比"说明、
  单点不连线、只标末点、关泳道 `path[d]` 不变、`pathLength=1`、每点 `<title>`、
  减少动效 `stroke-dashoffset=0px` 且可见、三套主题背景色互不相同、大字 body 18.4px 且卡高 276→312、
  整页四段顺序、面板高 772/804、返回+关闭两入口、`#page=primer`、Esc 只退一层、焦点回触发元素、
  滚动位置保持、两个 primer 入口、固定出口原话在页面上、档案 A/B 切换不串档、10 行筛查矩阵只改流程状态、
  无硬约束禁词、导出文本含固定出口、390/1440 无整页横向溢出。
- 另一次 `chrome --headless=new --dump-dom`：DOM 139,091 字节，关键标记齐全
  （`小视宝 BbsPal`×2、`v0.1.0`×4、`视线轨`×4、`chart-svg`×16）。

## M3 · 过程中真实修掉的缺陷（写在证据里，不藏）

| # | 现象 | 根因 | 修法 | 复测 |
|---|---|---|---|---|
| 1 | 一图秀一条 path 都不画（`path=0` 但有 2 条线） | `buildSeries` 的可比组 key 用 `' \| '`（带空格），`chartModels` 用 `'\|'`，`latestKey` 永远匹配不上 | 抽出 `groupKey(pt)` 单点函数，三处统一调用 | 复测 `path=2 / label=2` 通过 |
| 2 | 自检里 C11 报 `transform=none` | **测试写错**：`getComputedStyle` 返回活对象，等到第二次点击后才读值 | 等待结束后立刻快照成字符串 | 复测 `matrix3d(-1,0,0,0,…)` 通过 |
| 3 | C12 报 `back inert=false` | **测试写错**：翻到背面时 back 本就不该 inert（应检查 front） | 改断言为 front=true / back=false | 通过 |
| 4 | C4 报 `laneBack=false` | **测试写错**：重渲染换掉了 checkbox 节点，第二次改了脱落的旧节点 | 每次重新查询控件 | 通过 |
| 5 | P4 报 history 2→2 | **测试口径错**：`back()` 之后 `history.length` 不再增长，`pushState` 只截断前进栈 | 改断言 `location.hash === '#page=primer'` | 通过 |
| 6 | M3 报 `banned=true` | **测试口径错**：把合法话题词「结论」当禁词（页面有"不下结论"） | 只查三条硬约束禁词（建议治疗/可能复发/可以停药/无需就医/治愈率） | 通过 |

## M4 · 未验证项（照实登记）

| # | 项 | 为什么没做 |
|---|---|---|
| 1 | `probe-disease-primer.mjs --url http://127.0.0.1:<port>/…` | 需要本地 HTTP 端口；本轮只用 CDP 跑了 P1–P6 的等价断言，P7–P9（排版对齐三档）没有脚本级证据 |
| 2 | `probe-page-view.mjs` | 该探针默认打 family 示例页；A1（宿主 body 不滚）与 A7（深链刷新）未验 |
| 3 | `check-primer-links.mjs --http` | 会触发 OMIM 403 / FDA / NHC 反爬；人工核对结论记在 `research/SOURCES-LEDGER.md` §1.1 |
| 4 | 真机 390 / 1440 | 只有 CDP `Emulation.setDeviceMetricsOverride` |
| 5 | 装机后 DSH Desktop 加载 | 未 `npm pack`、未安装、未重启 |
| 6 | 医学审校 | 未请临床医生通读 |
| 7 | 真实用户验证 | **0 访谈**（`docs/USER-RESEARCH.md` §3 G1/G2） |
| 8 | `npm run audit`（check-conformance） | 缺 `docs/DEV-PLAN.md` 等脚手架文档，属脚手架遗留缺口，不在本轮三条命令内 |

## M5 · 复现方式

```bash
cd E:\Development\xyb-dsh-插件生态\bbs-workbench
npm run check && npm run audit:loop && node scripts/check-primer-links.mjs
# 浏览器（无构建）
"C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --disable-gpu \
  --user-data-dir=%TEMP%\bbs-chrome-prof --virtual-time-budget=4000 --dump-dom \
  "file:///E:/Development/xyb-dsh-插件生态/bbs-workbench/prototypes/v0.1/index.html"
```

## 浏览器层实测（验收方补齐，2026-11-25）

家族官方探针 `probe-page-view` / `probe-disease-primer` 依赖 `puppeteer-core`，本机无该依赖（exit 2）。
为不让"浏览器层"继续空着，本仓加入 **零依赖 CDP 探针** `scripts/probe-cdp-universal.mjs`
（Node 内置 `child_process` + 全局 `WebSocket`，自动找 Chrome、临时 profile、跑完清理）。

```bash
node scripts/probe-cdp-universal.mjs              # 正测
node scripts/probe-cdp-universal.mjs --self-test  # 反向对照：空壳夹具必须报 FAIL
```

**实测结果：`SUMMARY pass=11 fail=0 total=11`**

| 断言 | 内容 | 实测 |
|---|---|---|
| B1 | 页面能打开且 JS 执行 | DOM 渲染 2792 字符正文 |
| B2 | 零外部网络请求 | 零外部 http(s) 请求 |
| B3 | 无 ES module import / 无 fetch( | 无 ES module import、无 fetch( |
| B4 | 五个以上一级页签 | 5 个页签：vision,metabolic,renal,care,primer |
| B5 | 指标卡 preserve-3d 与卡高 | preserve-3d 存在；卡高 276 |
| B6 | 一图秀有真实 svg 图表 | 图表 svg=5 path=4 circle=26 |
| B7 | 整页视图 history 导航 | history.length=2，pushState 与 history.back 均存在 |
| B8 | 减少动效下曲线仍可见 | 减少动效生效；可见 path 4/4 |
| B9 | 两档宽度无整页横向溢出 | 390 宽：scrollWidth=390 ≤ clientWidth=390 |
| B9 | 两档宽度无整页横向溢出 | 1440 宽：scrollWidth=1440 ≤ clientWidth=1440 |
| B10 | 版本 chip 可见 | 版本 chip 可见：v0.1.0 |

**诚实边界（不许读成"官方探针已过"）**：
1. 自研探针 ≠ 官方 A1–A10 / P1–P8 细则；官方探针仍未跑。
2. 探针只验**结构**，不验**交互状态切换**（如两套档案切换不串档仍属"未点击走查"）。
3. 390 / 1440 是 CDP 设备模拟，不是真机。
