# SOURCES-LEDGER · 来源台账（BBS 工作台 v0.1）

> 版本：v0.1（2026-11-25）· 对应 `prototypes/v0.1/primer-data.js`
> 纪律：**没打开过的来源不许写内容；没取得原件的写"未取得原件，据二次来源"；页码不明写"页码待核"。**
> 本台账记录"我到底做了什么核对动作、结果是什么"，与 `docs/36-DISEASE-PRIMER.md` §2.5 的 L1–L13 断言配套。

## 1. 核对动作记录（2026-11-25 实测）

### 1.1 HTTP 可达性（HEAD 或 GET，`User-Agent: Mozilla/5.0 … Chrome/131`）

| URL | 结果 | 判定 |
|---|---|---|
| `https://pmc.ncbi.nlm.nih.gov/articles/PMC11576898/` | `200` | 可达，作 `kind: fulltext` 原件 |
| `https://www.ncbi.nlm.nih.gov/books/NBK1363/` | `200` | 可达，作 `kind: fulltext` 原件 |
| `https://www.fda.gov/drugs/news-events-human-drugs/fda-approves-treatment-weight-management-patients-bardet-biedl-syndrome-aged-6-or-older` | `200` | 可达，作 `kind: fulltext` 原件 |
| `https://www.nature.com/articles/s41431-024-01634-7` | `200` | 可达（正文页需要 JS/有反爬重定向，故本台引用 PMC 版） |
| `https://www.orpha.net/en/disease/detail/110` | `200` | 可达，作官方入口页（`entry: true`） |
| `https://clinicaltrials.gov/search?cond=Bardet-Biedl%20Syndrome` | `200` | 可达，作官方入口页（`entry: true`） |
| `https://omim.org/entry/209900` | **`403`** | 脚本被反爬拦截；浏览器可开。**因此不标"原件已取得"**，改标 `entry: true` 并在 note 写明 |
| NHC 指南 PDF（见 1.2） | `200`，`15,611,195` 字节 | 已下载到本机临时目录；作 `kind: pdf` 原件 |

### 1.2 NHC《86 个罕见病病种诊疗指南（2025 年版）》PDF

- 直链：`https://www.nhc.gov.cn/yzygj/c100068/202507/5b3f41180a42465eb9eec34597bacaf2/files/86个罕见病病种诊疗指南（2025年版）-20250709181724664.pdf`（URL 编码后写入数据文件）
- 下载：`HTTP 200`，15,611,195 字节（`%TEMP%\nhc86.pdf`）
- 通知页：`https://www.nhc.gov.cn/yzygj/c100068/202507/5b3f41180a42465eb9eec34597bacaf2.shtml`（国卫办医政函〔2025〕252 号，2025-07-10 发布，2025-06-17 成文）
- **文本化尝试（失败，如实记录）**：
  - `zlib` 解压出 554 条 content stream；检索 `Bardet` **命中 0**；
  - 字体统计：`/Type0` 17 个、`ToUnicode` 17 个、`DCTDecode` 102 个；字形码形如 `<1D2C>Tj`；
  - 结论：正文字体为 CID 编码，未做逐页 ToUnicode 映射 → **不声称读过任何条文**。
- **目录行核对**：通过同一份 PDF 的镜像文本提取核对到
  「`8.Bardet-Biedl 综合征 …… 40`」，与任务口径「#40」一致 → 数据文件写
  「目录起始页 P40；条文页码待核」。

### 1.3 文献元数据（PubMed E-utilities，经本地代理）

| PMID | 条目 | 用途 |
|---|---|---|
| 39085583 | Dollfus H, Lilien MR 等. *Bardet-Biedl syndrome improved diagnosis criteria and management: Inter ERN consensus statement and recommendations.* Eur J Hum Genet. 2024 Nov;32(11):1347-1360. doi:10.1038/s41431-024-01634-7. PMCID: PMC11576898 | 摘要原句用作 ① 定义与 ③ 分科框架的依据；确认「at least 26 genes」「clinical Primary and Secondary features」「lifelong follow-up」 |

> 检索式：`Bardet-Biedl syndrome management consensus clinical care`（1 条命中，即上述）。
> 其他背景仅作交叉核对，未写入数据文件。

## 2. 数据文件里每条来源的状态一览

| # | 机构 | 文件 | 版本 | 状态字段 | 页码 |
|---|---|---|---|---|---|
| 1 | 国家卫生健康委 | 86 个罕见病病种诊疗指南（2025 年版）· 第 8 个病种 BBS | 2025-07-10 | `original: true, kind: 'pdf'` | 目录起始页 P40；条文页码待核 |
| 2 | ERN-EYE / ERKNet / Endo-ERN / ERN-ITHACA | BBS improved diagnosis criteria and management | 2024 | `original: true, kind: 'fulltext'` | 页码待核（PMC 全文） |
| 3 | NCBI GeneReviews | Bardet-Biedl Syndrome Overview | 2003-07-14 / 2023-03-23 修订 | `original: true, kind: 'fulltext'` | 页码待核 |
| 4 | 美国 FDA | FDA approves treatment for weight management in patients with BBS aged 6 or older | 2022-06-16 | `original: true, kind: 'fulltext'` | 页码待核（网页通告） |
| 5 | 美国 FDA（Drugs@FDA） | IMCIVREE 处方信息 Highlights（213793s009lbl） | 2026-03 修订 | `original: true, kind: 'pdf'` | 适应症栏 |
| 6 | BBS Foundation | Clinical Practice 页（诊断标准与基因治疗汇总） | 页面（2026-11-25 访问） | `original: false` + `secondaryUrl` | — |
| 7 | ClinicalTrials.gov | BBS 相关登记检索入口 | 检索入口 | `entry: true, kind: 'hub'` | — |
| 8 | OMIM | Bardet-Biedl syndrome 1（#209900） | 条目页 | `entry: true, kind: 'registry'`（脚本 403） | — |
| 9 | Orphanet | Bardet-Biedl syndrome（ORPHA:110） | 条目页 | `entry: true, kind: 'registry'` | — |
| 10 | Am J Med Genet Part A | Streamlining Diagnosis of BBS: New Diagnostic Algorithm | 2026（DOI 10.1002/ajmg.a.70199） | `original: true, kind: 'fulltext'` | 页码待核 |

## 3. 闸门结果（粘贴真实输出）

```
$ node scripts/check-primer-links.mjs
...
✓ 链接断言：46 项结构 + 未联网，44 通过，0 失败
```

`--http` 联网实测**未跑**（本批以静态断言为准）。**未跑的原因**：`--http` 会逐条请求 10 个外部站点，
其中 OMIM 已知 403、FDA 与 NHC 对脚本有反爬策略，会产生 WARN；跑出来的 WARN 也不等于通过。
按 36 号要求这属于"需要人工点开"的项，已在本台账 §1.1 逐条记录人工核对结论。**未验证项照实写在这里。**

## 4. 已知不确定项（不许包装成确定）

| 项 | 现状 | 影响 |
|---|---|---|
| NHC 指南条文页码 | 只有目录行 P40 | 引用只能到"目录起始页"，不能写具体页 |
| NHC 指南条文原文 | 未文本化（CID 字体） | 本台对 A1 的引用来自**镜像文本提取**与官方 PDF 目录行，不是本地逐页阅读 |
| 「至少 28 个基因」vs「至少 26 个基因」 | 两份文件口径不同 | 本台照原文并存，不合并 |
| 「基因检测阳性率 80%」 | 只出现在 A1 | 未与第三方核对 |
| 英国 BBS1 基因治疗研究许可 | 只有二次来源 | 已标 `original: false`，不推断适用性 |
| 中国人群患病率 | 未取得 | 本台不写任何单一数字 |
| 2026 年诊断算法的正式刊期/卷页 | 只有 DOI 与在线页 | 标"2026（DOI …）"，不编卷页 |
