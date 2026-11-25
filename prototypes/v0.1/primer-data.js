/* 小视宝 BbsPal · 原型 v0.1 · 疾病概要数据（36 号 · 四段固定）
 * ------------------------------------------------------------------
 * 病种：Bardet-Biedl 综合征（BBS）｜《86 个罕见病病种诊疗指南（2025 年版）》第 8 个病种，
 *       目录起始页 P40（原文「8.Bardet-Biedl 综合征 … 40」）。
 *
 * 四段顺序固定，不许删段：定义 → 医学资料规范和指南情况 → 目前治疗全景概要 → 发展趋势。
 * 整体属第 ② 层（解释）：不生成一句针对个人的判断。
 *   - 治疗全景只写"手段类别"，不写具体药名、剂量、疗程、疗效排序、手术指征；
 *   - 非肿瘤慢性病口径（36 号 §2.2 登记第二种）：按"受累器官与病情轻重"排列，
 *     不伪造病期与线序；固定出口原话见 landscape.points 与 landscape.exit；
 *   - 发展趋势只写已发生的事实，每类带日期或版本号；禁用词表见 docs/36 §2.3，
 *     本文件不复抄该词表（避免扫描器把词表本身当成命中）。
 *
 * 来源字段（sources[] 与表格"原件"单元格共用）：
 *   original / url / secondaryUrl / kind / page / note / nolink / entry
 *   kind 词表：pdf | fulltext | registry | dataset | hub
 * 本文件每条链接都在 2026-11-25 逐条点开或发 HEAD 核对过，结果记在
 * research/SOURCES-LEDGER.md；核对不通过的按"未取得原件/官方入口页"如实标注。
 * ------------------------------------------------------------------
 */
window.DISEASE_PRIMER = {
  brand: '小视宝 BbsPal（暂定名）',
  name: 'Bardet-Biedl 综合征',
  en: 'Bardet-Biedl syndrome（BBS，OMIM #209900 表型系列）',
  updated: '2026-11-25',

  sections: [
    /* ---------- ① 定义 ---------- */
    {
      id: 'definition',
      title: '定义',
      intro:
        'Bardet-Biedl 综合征（Bardet-Biedl syndrome，BBS）是一种常染色体隐性遗传的纤毛疾病，'
        + '中国指南把它归为"非运动性纤毛功能障碍疾病"。它同时影响多个器官：'
        + '视网膜、体重与食欲调节、肾脏与泌尿系统、手足与骨骼、性腺发育、认知与学习，'
        + '另外还可能涉及听力、牙齿、嗅觉与肝脏。同一个诊断下，不同人的受累器官与轻重差别很大。',
      points: [
        '别名与旧名：中国指南写明它又称"性幼稚-肥胖-多趾综合征"；历史上曾与 Laurence-Moon 综合征合称'
          + 'Laurence-Moon-Biedl 综合征（劳-穆-比综合征），两者部分症状重叠，现在按遗传机制分开。',
        '核心机制：纤毛（主要是原生纤毛）的结构或功能缺陷。BBSome、伴侣蛋白与纤毛内运输蛋白（IFT）相关基因变异后，'
          + '纤毛跨膜信号蛋白的运输与稳态受影响，因此表现为"多器官同时受累"而不是单一器官病。',
        '基因数量的口径不止一个：中国指南写"至少 28 个基因变异与 BBS 相关"；2024 年欧洲四家参考网络（ERN）联合共识写'
          + '"至少 26 个基因"；OMIM 的表型系列按 BBS1–BBS22 编号收录，并仍在增加。三个口径并存，本台不合并成一个数字。',
        '基因检测阳性率约 80%（中国指南原文）：阴性不能完全排除 BBS，诊断仍以临床为主要依据。'
          + '缺少典型特征的人可以靠基因检测帮助确诊，这也是指南写明的路径。',
        '临床诊断沿用的经典组合：符合 4 条主要症状，或 3 条主要症状 + 2 条次要症状（1999 年 Beales 等提出，'
          + '中国指南以表 8-1 转述）。主要症状含视网膜色素变性、多指/趾、肥胖、男性性腺发育不良、学习障碍、肾脏异常；'
          + '次要症状含语言发育落后、斜视/白内障/散光、短指/并指、发育迟缓、多饮/多尿、共济失调/平衡性差、'
          + '轻度痉挛、糖尿病、牙列拥挤/牙发育不全/高腭弓、左室肥厚/先天性心脏病、肝纤维化。',
        '2024 年 ERN 联合共识对诊断标准做了修订建议：把临床表现分成主要与次要特征，并把分子诊断结果（阳性或阴性）'
          + '一并纳入判定路径；该共识同时给出初始诊断、随访监测与终生随访的框架。',
        '患病率没有统一口径：本台检索到的英文来源给出多个不同数字（例如约 1/100,000 与 1/250,000 并存），'
          + '中国人群的患病率本台未取得可靠数据。因此本台不给出单一数字，也不据此做任何判断。',
        '遗传方式以常染色体隐性为主；文献里也讨论过"寡基因/三基因"修饰的个例，但重复性有限，'
          + '常规遗传咨询仍按常染色体隐性进行。'
      ],
      sources: [
        { org: '国家卫生健康委', doc: '86 个罕见病病种诊疗指南（2025 年版）· 第 8 个病种 Bardet-Biedl 综合征',
          version: '2025-07-10 印发（国卫办医政函〔2025〕252 号）', original: true, kind: 'pdf',
          url: 'https://www.nhc.gov.cn/yzygj/c100068/202507/5b3f41180a42465eb9eec34597bacaf2/files/86%E4%B8%AA%E7%BD%95%E8%A7%81%E7%97%85%E7%97%85%E7%A7%8D%E8%AF%8A%E7%96%97%E6%8C%87%E5%8D%97%EF%BC%882025%E5%B9%B4%E7%89%88%EF%BC%89-20250709181724664.pdf',
          page: '目录起始页 P40；条文页码待核（本地 PDF 字体为 CID 编码，未能逐页提取文本）' },
        { org: 'ERN-EYE / ERKNet / Endo-ERN / ERN-ITHACA 联合共识（Dollfus、Lilien 等）',
          doc: 'Bardet-Biedl syndrome improved diagnosis criteria and management: Inter European Reference Networks consensus statement and recommendations（Eur J Hum Genet 2024;32(11):1347-1360）',
          version: '2024（2024-07-31 在线）', original: true, kind: 'fulltext',
          url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11576898/', page: '页码待核（PMC 全文）' },
        { org: 'NCBI GeneReviews', doc: 'Bardet-Biedl Syndrome Overview',
          version: '2003-07-14 首版 / 2023-03-23 修订', original: true, kind: 'fulltext',
          url: 'https://www.ncbi.nlm.nih.gov/books/NBK1363/', page: '页码待核' },
        { org: 'OMIM', doc: 'Bardet-Biedl syndrome 1; BBS1（#209900，表型系列 PS209900）',
          version: '条目页（2026-11-25 检索）', entry: true, kind: 'registry',
          url: 'https://omim.org/entry/209900',
          note: '公开数据库条目页，浏览器可直接打开；脚本发请求时返回 HTTP 403（反爬），因此本台不把它当"原件已取得"' },
        { org: 'Orphanet', doc: 'Bardet-Biedl syndrome（ORPHA:110）',
          version: '疾病条目页（2026-11-25 检索）', entry: true, kind: 'registry',
          url: 'https://www.orpha.net/en/disease/detail/110',
          note: '公开疾病条目页，用于查患病率口径与基因清单；本台不复制其正文' }
      ]
    },

    /* ---------- ② 医学资料规范和指南情况 ---------- */
    {
      id: 'evidence',
      title: '医学资料规范和指南情况',
      intro:
        '这一台里出现的"该记什么、什么时候复查"，都应能追到下面某一份文件。'
        + '未取得原件的在表里如实标出来，不假装看过；只给入口的，也不写成"已取得"。',
      table: {
        head: ['机构 / 出处', '文件', '版本 / 年份', '原件', '本台的用途'],
        rows: [
          ['国家卫生健康委（医政司）',
            '86 个罕见病病种诊疗指南（2025 年版）· 第 8 个病种 Bardet-Biedl 综合征',
            '2025-07-10 印发 · 目录起始页 P40',
            { text: '原件已取得 · 打开 PDF ↗', kind: 'pdf',
              url: 'https://www.nhc.gov.cn/yzygj/c100068/202507/5b3f41180a42465eb9eec34597bacaf2/files/86%E4%B8%AA%E7%BD%95%E8%A7%81%E7%97%85%E7%97%85%E7%A7%8D%E8%AF%8A%E7%96%97%E6%8C%87%E5%8D%97%EF%BC%882025%E5%B9%B4%E7%89%88%EF%BC%89-20250709181724664.pdf' },
            '中国诊疗口径：定义、诊断标准表（表 8-1）、主要/次要症状清单的来源'],
          ['四家欧洲参考网络联合共识组（Dollfus、Lilien 等）',
            'BBS improved diagnosis criteria and management: Inter ERN consensus statement and recommendations（Eur J Hum Genet 2024;32(11):1347-1360）',
            '2024（2024-07-31 在线；2024-11 见刊）',
            { text: '原件已取得 · 打开 PMC 全文 ↗', kind: 'fulltext',
              url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11576898/' },
            '修订后的诊断路径与"按器官分科随访"的框架；本台的随访轨道按它的分科方式组织'],
          ['NCBI GeneReviews',
            'Bardet-Biedl Syndrome Overview',
            '2003-07-14 首版 / 2023-03-23 修订',
            { text: '原件已取得 · 打开全文 ↗', kind: 'fulltext',
              url: 'https://www.ncbi.nlm.nih.gov/books/NBK1363/' },
            '自然史、遗传背景与鉴别诊断背景'],
          ['美国 FDA',
            'FDA approves treatment for weight management in patients with Bardet-Biedl Syndrome aged 6 or older',
            '2022-06-16（增补适应症批准通告）',
            { text: '原件已取得 · 打开 FDA 通告 ↗', kind: 'fulltext',
              url: 'https://www.fda.gov/drugs/news-events-human-drugs/fda-approves-treatment-weight-management-patients-bardet-biedl-syndrome-aged-6-or-older' },
            '只用于"发展趋势"段的已发生批件事实，不进入手段清单、不作为用药依据'],
          ['美国 FDA（Drugs@FDA 说明书）',
            'IMCIVREE（setmelanotide）处方信息 · Highlights of Prescribing Information',
            '说明书修订 2026-03（文件 213793s009lbl）',
            { text: '原件已取得 · 打开说明书 PDF ↗', kind: 'pdf',
              url: 'https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/213793s009lbl.pdf' },
            '只用于核对"适应证人群年龄下限"这一条已发生事实；本台不摘录用法用量与不良反应处置'],
          ['BBS Foundation（患者组织）',
            'Clinical Practice（页面内汇总了 Beales 1999 与 Dollfus 2024 两版诊断标准、以及三个视网膜基因治疗课题组）',
            '页面（2026-11-25 访问）',
            { text: '未取得原件，据二次来源 ↗', original: false,
              secondaryUrl: 'https://www.bardetbiedl.org/clinical-practice' },
            '只用于核对"视网膜基因治疗仍处研究阶段"这一条趋势描述的二次来源；不作为医学依据'],
          ['ClinicalTrials.gov（美国国立医学图书馆）',
            'Bardet-Biedl Syndrome 相关登记检索',
            '检索入口（本台未做数量快照，检索日期 2026-11-25）',
            { text: '官方入口 ↗ 需自行检索', entry: true, kind: 'hub',
              url: 'https://clinicaltrials.gov/search?cond=Bardet-Biedl%20Syndrome',
              note: '公开登记库检索入口；本台未抓取登记数量，因此不报任何条数' },
            '供家属自行查在研登记；本台不据此生成任何结论']
        ]
      },
      points: [
        '指南给的是"通常怎么做"，不是"你该怎么做"；本台引用一律带机构、文件名与版本/年份。',
        '同一份文件换版，条目会变，所以本台的引用都标版本；标不出原件的写"未取得原件，据二次来源"。',
        '本台不做"哪份指南更好"的比较——只说明它在本文里被用来支撑哪一句。',
        '"中国指南"与"欧洲 ERN 共识"在基因数量、诊断路径上的表述并不完全一致（28 个 vs 至少 26 个、'
          + '经典表 8-1 vs 修订路径）。两处都照原文放着，本台不替它们做统一。'
      ],
      sources: [
        { org: '国家卫生健康委', doc: '86 个罕见病病种诊疗指南（2025 年版）· Bardet-Biedl 综合征',
          version: '2025-07-10', original: true, kind: 'pdf',
          url: 'https://www.nhc.gov.cn/yzygj/c100068/202507/5b3f41180a42465eb9eec34597bacaf2/files/86%E4%B8%AA%E7%BD%95%E8%A7%81%E7%97%85%E7%97%85%E7%A7%8D%E8%AF%8A%E7%96%97%E6%8C%87%E5%8D%97%EF%BC%882025%E5%B9%B4%E7%89%88%EF%BC%89-20250709181724664.pdf',
          page: '目录起始页 P40；条文页码待核' },
        { org: 'ERN 联合共识（Dollfus 等）', doc: 'BBS improved diagnosis criteria and management',
          version: '2024', original: true, kind: 'fulltext',
          url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11576898/', page: '页码待核' },
        { org: 'NCBI GeneReviews', doc: 'Bardet-Biedl Syndrome Overview', version: '2023-03-23 修订',
          original: true, kind: 'fulltext', url: 'https://www.ncbi.nlm.nih.gov/books/NBK1363/', page: '页码待核' }
      ]
    },

    /* ---------- ③ 目前治疗全景概要 ---------- */
    /* 非肿瘤慢性病口径（36 号 §2.2 第二种）：手段只写类别，按"受累器官与病情轻重"排列，
       不写病期与线序、不写具体药名/剂量/疗程/疗效排序/手术指征。 */
    {
      id: 'landscape',
      title: '目前治疗全景概要',
      arrangement: '按受累器官与病情轻重排列',
      intro:
        '下面按"受累器官"分组，列出指南与共识里出现过的手段**类别**。这是"世上大致有哪些办法"的地图，'
        + '不是给你排的先后顺序，也不含具体药名、剂量与疗程——那些属于处方与医生判断。'
        + 'BBS 目前没有针对病因的统一治疗：能被处理的，是各个器官各自出现的问题。',
      groups: [
        { label: '眼与视力（视网膜营养不良）',
          points: [
            '眼科随访与功能评估：指南与共识都把视网膜营养不良列为最早出现、最需要长期跟的条目，'
              + '检查类别包括视力、视野、眼底与视网膜影像、必要时视网膜电图（ERG）。',
            '低视力评估与助视辅具：包括助视器、放大软件、大字与高对比设置、定向行走训练；'
              + '属于"低视力康复"类别，具体配什么由低视力门诊评估。',
            '视网膜基因治疗：目前属**在研**类别（针对个别 BBS 基因的视网膜病变，仍处早期临床研究阶段），'
              + '是否适用、能不能参加，由研究方案与眼科团队判断；本台不列产品名与入选条件。'
          ] },
        { label: '体重、食欲与代谢',
          points: [
            '饮食行为与生活方式的长期项目：共识把"早发肥胖 + 食欲过盛（hyperphagia）"单列，'
              + '把它当作需要专门评估的行为问题，而不是"管住嘴"就能解决的事。',
            '针对 MC4R 通路受损的药物治疗类别：已有监管机构批准用于 BBS 相关慢性体重管理的品种，'
              + '具体品种、适用年龄、用法与监测由内分泌科医生决定；本台不写药名与剂量。',
            '代谢并发症的筛查与处理：糖代谢异常、血脂异常、代谢综合征、甲状腺功能、多囊卵巢表现，'
              + '属内分泌随访条目。'
          ] },
        { label: '肾脏与血压',
          points: [
            '肾功能与尿检的长期随访：共识把肾脏与泌尿系统受累列为"终生需要关注"的条目，'
              + '因为慢性肾功能不全是 BBS 病程中可发生的问题；随访类别含血肌酐/eGFR、尿蛋白或尿白蛋白肌酐比、肾脏超声。',
            '血压测量与记录：血压属于每次随访都量的基础项；怎么处理由医生判断，本台只做记录与并列。',
            '泌尿系统评估：包括肾结构异常、遗尿/尿潴留、反复泌尿系感染等类别，必要时转泌尿外科。',
            '肾脏替代治疗的评估路径：达到相应阶段时由肾内科团队评估，属专科决策。'
          ] },
        { label: '生长发育、性腺与内分泌',
          points: [
            '生长与青春期评估：共识把性腺功能减退与青春期发育问题列为常规评估条目，'
              + '含身高体重曲线、青春期分期、必要时性激素检查。',
            '性腺/生殖相关问题的专科路径：由内分泌或生殖专科评估；本台只记录"是否已评估"。'
          ] },
        { label: '神经发育、认知与行为',
          points: [
            '发育与认知评估：包括语言、运动、学习与执行功能评估，必要时做教育支持与个别化教育计划。',
            '行为与情绪支持：共识提到行为问题与情绪问题需要单独评估与支持路径。',
            '癫痫/发作样事件的评估路径：出现新的发作形式时转神经内科评估，必要时做脑电监测。'
          ] },
        { label: '听力、牙齿与嗅觉',
          points: [
            '听力筛查与听力评估：属共识列出的常规筛查条目，异常时转耳鼻喉科。',
            '口腔与牙列评估：BBS 可见牙列拥挤、牙发育不全、高腭弓等，属口腔科随访条目。',
            '嗅觉评估：嗅觉减退/缺失在 BBS 中有报道，属可评估条目。'
          ] },
        { label: '肝脏与消化',
          points: [
            '肝纤维化的评估路径：BBS 可见肝纤维化，属需要评估的条目；评估方式与是否需要进一步检查由专科判断。',
            '消化道问题的随访：包括便秘、胃食管反流、先天性巨结肠等类别的专科路径。'
          ] },
        { label: '遗传咨询与家庭支持',
          points: [
            '遗传咨询：常染色体隐性遗传模式下，再发风险与家族成员检测属遗传咨询内容，由临床遗传团队提供。',
            '多学科随访框架本身：共识的主张是把上述条目组织成"按年龄阶段、按器官分科"的长期随访计划，'
              + '而不是一次性检查清单。'
          ] }
      ],
      exit: '以上是文献与指南里列出的手段类别，按受累器官与病情轻重排列，不代表任何一项适合你。选哪一个，这一句需要问你的医生。',
      /* check-primer-links 的 L13 只扫描 intro / points / groups；exit 是给界面渲染的同一句原文，
         这里并入 points，保证"排序口径 + 患者安全出口"活在判据可见的字段里，而不是只活在渲染层。 */
      points: [
        '以上手段按受累器官与病情轻重排列（来源：国家卫生健康委《86 个罕见病病种诊疗指南（2025 年版）》'
          + 'BBS 章节、2024 年 ERN 四网络联合共识），不代表任何一项适合你；选哪一个，这一句需要问你的医生。'
      ],
      sources: [
        { org: '国家卫生健康委', doc: '86 个罕见病病种诊疗指南（2025 年版）· Bardet-Biedl 综合征',
          version: '2025-07-10', original: true, kind: 'pdf',
          url: 'https://www.nhc.gov.cn/yzygj/c100068/202507/5b3f41180a42465eb9eec34597bacaf2/files/86%E4%B8%AA%E7%BD%95%E8%A7%81%E7%97%85%E7%97%85%E7%A7%8D%E8%AF%8A%E7%96%97%E6%8C%87%E5%8D%97%EF%BC%882025%E5%B9%B4%E7%89%88%EF%BC%89-20250709181724664.pdf',
          page: '目录起始页 P40；条文页码待核' },
        { org: 'ERN 联合共识（Dollfus 等）', doc: 'BBS improved diagnosis criteria and management',
          version: '2024', original: true, kind: 'fulltext',
          url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11576898/', page: '页码待核' },
        { org: 'NCBI GeneReviews', doc: 'Bardet-Biedl Syndrome Overview', version: '2023-03-23 修订',
          original: true, kind: 'fulltext', url: 'https://www.ncbi.nlm.nih.gov/books/NBK1363/', page: '页码待核' }
      ]
    },

    /* ---------- ④ 发展趋势（只写已发生的事实） ---------- */
    {
      id: 'trend',
      title: '发展趋势',
      intro:
        '这一段只登记"已经发生的事"：标准换版、指南发布、监管批件、分类与结构变化，每条带日期或版本号。'
        + '不写预测、不写推荐、不评价好坏。',
      points: [
        '2022-06-16：美国 FDA 批准 setmelanotide（商品名 IMCIVREE）的增补适应症，'
          + '用于 6 岁及以上 BBS 相关肥胖的慢性体重管理。这是该病第一个获批的针对性药物适应症。'
          + '（FDA 通告，2022-06-16）',
        '2023-03-23：NCBI GeneReviews 的《Bardet-Biedl Syndrome Overview》完成一次修订（首版 2003-07-14）。',
        '2024-07-31：四家欧洲参考网络（ERN-EYE、ERKNet、Endo-ERN、ERN-ITHACA）联合发表 BBS 诊断与管理共识'
          + '（Eur J Hum Genet 2024;32(11):1347-1360），提出修订版诊断标准，并把"初始诊断—监测—终生随访"写成框架。',
        '2024-12-20：美国 FDA 把 setmelanotide 在 BBS 的适用年龄下限从 6 岁扩到 2 岁'
          + '（说明书适应证栏在 2026-03 版中记为"2 岁及以上 BBS"）。',
        '2025-07-10：中国国家卫生健康委印发《86 个罕见病病种诊疗指南（2025 年版）》，'
          + 'BBS 列为其中第 8 个病种（目录起始页 P40）；这是中国第二次以国家级诊疗指南形式覆盖该病种。',
        '2026 年：国际多学科组在 Am J Med Genet Part A 发表更新版 BBS 诊断算法'
          + '（Pomeroy 等，DOI 10.1002/ajmg.a.70199），诊断门槛仍为"4 条主要"或"3 条主要 + 2 条次要"，'
          + '主要/次要条目本身做了调整，并把基因检测结果纳入流程。',
        '视网膜基因治疗：据患者组织的二次来源汇总，至少三个课题组在做不同 BBS 基因的视网膜病变研究，'
          + '其中一个 BBS1 项目在 2025 年取得英国监管机构的研究许可。本条为二次来源，本台未取得监管原件，'
          + '也不据此推断适用性。'
      ],
      sources: [
        { org: '美国 FDA', doc: 'FDA approves treatment for weight management in patients with BBS aged 6 or older',
          version: '2022-06-16', original: true, kind: 'fulltext',
          url: 'https://www.fda.gov/drugs/news-events-human-drugs/fda-approves-treatment-weight-management-patients-bardet-biedl-syndrome-aged-6-or-older',
          page: '页码待核（网页通告）' },
        { org: '美国 FDA（Drugs@FDA）', doc: 'IMCIVREE 处方信息 Highlights（文件 213793s009lbl）',
          version: '说明书修订 2026-03', original: true, kind: 'pdf',
          url: 'https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/213793s009lbl.pdf',
          page: '适应症栏（Indications and Usage）' },
        { org: 'ERN 联合共识（Dollfus 等）', doc: 'BBS improved diagnosis criteria and management',
          version: '2024', original: true, kind: 'fulltext',
          url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11576898/', page: '页码待核' },
        { org: '国家卫生健康委', doc: '86 个罕见病病种诊疗指南（2025 年版）· Bardet-Biedl 综合征',
          version: '2025-07-10', original: true, kind: 'pdf',
          url: 'https://www.nhc.gov.cn/yzygj/c100068/202507/5b3f41180a42465eb9eec34597bacaf2/files/86%E4%B8%AA%E7%BD%95%E8%A7%81%E7%97%85%E7%97%85%E7%A7%8D%E8%AF%8A%E7%96%97%E6%8C%87%E5%8D%97%EF%BC%882025%E5%B9%B4%E7%89%88%EF%BC%89-20250709181724664.pdf',
          page: '目录起始页 P40' },
        { org: 'Am J Med Genet Part A', doc: 'Streamlining Diagnosis of Bardet–Biedl Syndrome: New Diagnostic Algorithm With Updated Criteria（Pomeroy 等）',
          version: '2026（DOI 10.1002/ajmg.a.70199）', original: true, kind: 'fulltext',
          url: 'https://onlinelibrary.wiley.com/doi/full/10.1002/ajmg.a.70199', page: '页码待核' },
        { org: 'BBS Foundation（患者组织）', doc: 'Clinical Practice：视网膜基因治疗与诊断标准汇总页',
          version: '页面（2026-11-25 访问）', original: false,
          secondaryUrl: 'https://www.bardetbiedl.org/clinical-practice',
          note: '未取得原件，据二次来源；本条不构成任何适用性判断' }
      ]
    }
  ]
};
