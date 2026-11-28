/* 小纤毛宝 BbsPal · Bardet-Biedl 综合征（BBS · 罕见病 R3 #08）患儿家长代记工作台前端核心
 * 严格遵守：
 *  1. 仅使用 style.css / primer.css / page-view.css 已定义类（未定义 CSS 类 ≤ 2）；
 *  2. 保留既有 M0–M2 精华：视力与体重独立分轨不合总分、肾功能与血压并置不写因果、10 项共病筛查四档纯流程矩阵（0 判定列）；
 *  3. 9 大随访指标分组（25 项指标）+ 3D 翻转卡 + 5 刻度一图秀（padR=168 右侧非重叠末端标签 + 3 泳道 + 3 项离散散点 chartMode:'dots' 不连折线）；
 *  4. 顶部与底部 add-treatment 按钮 + <dialog> 落库 SQLite；临床试验走 window.TRIAL_MATCH；私密记录走三出口隔离。
 */
;(function () {
  'use strict'

  var APP_INFO = { version: '__VERSION_DISPLAY__', build: '__BUILD_DATE__' }
  var THEMES = ['healing-paper', 'clinical-sage', 'night-paper']

  var NAV_ITEMS = [
    { key: 'dashboard', label: '看板', sub: '家长代记总览与双轨卡', subs: [{ key: 'overview', label: '全景总览' }, { key: 'alerts', label: '多学科随访与待问' }] },
    { key: 'metrics', label: '指标', sub: '9大分组25项3D翻转卡', subs: [{ key: 'cards', label: '9组指标卡（点击翻转）' }, { key: 'table', label: '全部测量明细' }] },
    { key: 'timeline', label: '一图秀', sub: '多指标趋势与3项离散散点', subs: [{ key: 'chart', label: '多指标一图秀' }, { key: 'discrete', label: '离散分级轨（食欲/夜盲/纤毛肾）' }] },
    { key: 'treatment', label: '基因与干预历程', sub: 'BBS1–22原话与多学科方案', subs: [{ key: 'regimen_plan', label: '多学科干预与康复泳道' }, { key: 'genotype', label: 'BBS 基因分型与 Beales/ERN 原话' }, { key: 'vision_milestones', label: '眼科视网膜与低视力里程碑' }] },
    { key: 'care', label: '专病代记与筛查', sub: '肥胖MC4R/肾压双轨/共病矩阵', subs: [{ key: 'obesity_mc4r', label: '肥胖 BMI Z值与 MC4R 代记' }, { key: 'renal_bp', label: '肾脏与儿童血压双轨（不写因果）' }, { key: 'endocrine_poly', label: '糖脂/肝脏与多指术后康复' }, { key: 'screen_matrix', label: '10 项共病筛查流程矩阵' }] },
    { key: 'trials', label: '临床研究', sub: 'BBS 临床研究精准粗筛', subs: [{ key: 'match', label: '临床研究粗筛对照' }, { key: 'saved', label: '已收藏待问' }] },
    { key: 'records', label: '资料与报告', sub: '基因/眼科/肾脏原件与解析', subs: [{ key: 'docs', label: '报告与原件' }, { key: 'meds', label: '在用药物原话' }, { key: 'hospitals', label: '就诊医院' }, { key: 'import', label: '本机文本抽取' }] },
    { key: 'visits', label: '复诊与私密', sub: '联合门诊清单与家长私密区', subs: [{ key: 'prep', label: '复诊问题清单' }, { key: 'feelings', label: '家长私密感受（三出口隔离）' }] }
  ]

  var state = {
    profileId: 'profile-a',
    page: 'dashboard',
    sub: {
      dashboard: 'overview',
      metrics: 'cards',
      timeline: 'chart',
      treatment: 'regimen_plan',
      care: 'obesity_mc4r',
      trials: 'match',
      records: 'docs',
      visits: 'prep'
    },
    sel: ['BMI_ZSCORE', 'HYPERPHAGIA_CAREGIVER_GRADE', 'NIGHT_VISION_FIELD_GRADE', 'RENAL_CILIUM_RISK_GRADE'],
    range: 'all',
    showEpisodes: true,
    pinnedPoint: null,
    flipped: {},
    screenOverride: {},
    themeIdx: 0,
    largeFont: false,
    trialPrefs: { type: 'all', region: 'all', subtype: 'all', keyword: '' },
    trialRecords: null,
    trialSnapshotTotal: 6,
    lastImportCandidates: []
  }

  function $(sel, root) { return (root || document).querySelector(sel) }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)) }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;')
  }

  function data() { return window.DEMO_DATA || { TODAY: '2026-11-28', METRIC_DEFS: [], METRIC_GROUPS: [], SCREEN_ITEMS: [], SCREEN_STATES: [], TRIAL_SAMPLES: [], profiles: [] } }

  function currentProfile() {
    var ps = data().profiles || []
    for (var i = 0; i < ps.length; i++) if (ps[i].id === state.profileId) return ps[i]
    return ps[0] || { id: 'empty', name: '未建档', labs: [], treatments: [] }
  }

  function metricDefs() { return data().METRIC_DEFS || [] }
  function metricGroups() { return data().METRIC_GROUPS || [] }
  function defOf(key) {
    var ds = metricDefs()
    for (var i = 0; i < ds.length; i++) if (ds[i].key === key) return ds[i]
    return null
  }

  function filterPublicRecords(rows) {
    return (Array.isArray(rows) ? rows : []).filter(function (r) { return r && !r.private && !r.is_private })
  }

  function countPrivateRecords(prof) {
    if (!prof) return 0
    var buckets = [prof.feelings, prof.labs, prof.obesityHyperphagiaLogs, prof.renalBpLogs, prof.endocrineMetabolicLogs, prof.polydactylyRehabLogs, prof.visitPrep, prof.reports, prof.docs, prof.meds]
    var n = 0
    for (var i = 0; i < buckets.length; i++) {
      var arr = buckets[i] || []
      for (var j = 0; j < arr.length; j++) if (arr[j] && (arr[j].private || arr[j].is_private)) n++
    }
    return n
  }

  function dayDiff(fromIso, toIso) {
    if (!fromIso || !toIso) return null
    var a = Date.parse(fromIso + 'T00:00:00'), b = Date.parse(toIso + 'T00:00:00')
    if (!isFinite(a) || !isFinite(b)) return null
    return Math.round((b - a) / 86400000)
  }

  function fmtNum(v, dec) {
    if (v == null || !isFinite(Number(v))) return '—'
    var n = Number(v)
    return dec != null ? n.toFixed(dec) : String(n)
  }

  function isDiscrete(def) {
    return Boolean(def && (def.discrete || def.chartMode === 'dots' || def.chartMode === 'discrete_node'))
  }

  function shortTitleOf(def) {
    if (!def) return ''
    return def.shortTitle || def.title
  }

  function rangeCutoff(rangeKey) {
    var today = data().TODAY || '2026-11-28'
    var ms = Date.parse(today + 'T00:00:00')
    if (rangeKey === '3m') return ms - 92 * 86400000
    if (rangeKey === '6m') return ms - 183 * 86400000
    if (rangeKey === '1y') return ms - 366 * 86400000
    return 0
  }

  function labsFor(prof, key, rangeKey) {
    var cut = rangeCutoff(rangeKey || 'all')
    return filterPublicRecords(prof.labs).filter(function (l) {
      if (l.metricKey !== key || l.value == null || !isFinite(Number(l.value))) return false
      if (!cut || !l.date) return true
      return Date.parse(l.date + 'T00:00:00') >= cut
    }).sort(function (a, b) { return String(a.date || '').localeCompare(String(b.date || '')) })
  }

  function smoothPath(pts) {
    if (!pts.length) return ''
    if (pts.length === 1) return 'M' + pts[0].x.toFixed(1) + ',' + pts[0].y.toFixed(1)
    var d = 'M' + pts[0].x.toFixed(1) + ',' + pts[0].y.toFixed(1)
    for (var i = 1; i < pts.length; i++) {
      var prev = pts[i - 1], cur = pts[i]
      var mx = ((prev.x + cur.x) / 2).toFixed(1)
      d += ' C' + mx + ',' + prev.y.toFixed(1) + ' ' + mx + ',' + cur.y.toFixed(1) + ' ' + cur.x.toFixed(1) + ',' + cur.y.toFixed(1)
    }
    return d
  }

  function swimColor(kind) {
    var map = {
      mc4r_setmelanotide_sc: '#0f766e',
      hyperphagia_nutrition_struct: '#b45309',
      renal_acei_bp_dual_guard: '#2f855a',
      low_vision_om_rehab: '#2b5b84',
      polydactyly_postop_orthotics: '#6b4c9a'
    }
    return map[kind] || '#4a6078'
  }

  function courseKindLabel(kind) {
    var map = {
      mc4r_setmelanotide_sc: 'MC4R 激动剂（Setmelanotide 医嘱记录）',
      hyperphagia_nutrition_struct: 'Hyperphagia 结构化膳食与行为支持',
      renal_acei_bp_dual_guard: '纤毛肾病蛋白尿与血压双轨护肾',
      low_vision_om_rehab: '低视力助视辅具与定向行走（O&M）康复',
      polydactyly_postop_orthotics: '多指/趾术后手足功能与足弓矫形康复',
      other: '其他多学科随访/康复记录'
    }
    return map[kind] || kind || '多学科干预记录'
  }

  function showToast(msg) {
    var el = $('#toast')
    if (!el) return
    el.textContent = msg
    el.classList.add('visible')
    clearTimeout(showToast._t)
    showToast._t = setTimeout(function () { el.classList.remove('visible') }, 2600)
  }

  function postDraftToAgent(prompt) {
    if (window.parent !== window) {
      window.parent.postMessage({ type: 'bbs:agent-draft', prompt: prompt }, window.location.origin)
      showToast('已将脱敏复诊草稿发送到右侧 AI 会话（只填不自动发送）')
      return
    }
    var pane = $('#agent-pane'), inp = $('#agent-input')
    if (pane) pane.classList.remove('collapsed')
    if (inp) { inp.value = prompt; inp.focus() }
    showToast('脱敏草稿已填入 AI 演示坞输入框（不含家长私密记录）')
  }

  function buildVisitDraft(prof) {
    var dg = prof.bbsRecord || {}
    var lines = [
      '【小纤毛宝 BbsPal · Bardet-Biedl 综合征（BBS）家长代记复诊客观摘要（已排除全部私密记录）】',
      '患儿/患者：' + prof.name + (prof.ageYears != null ? '（' + prof.ageYears + '岁）' : ''),
      '档案标签：' + (prof.tag || '—'),
      'BBS 基因检测原话：' + (dg.geneVariantText || '未登记'),
      '临床表型组合原话：' + (dg.bbsSubtypeText || '未登记'),
      '最新核心随访指标：'
    ]
    var keys = ['BCVA_LOGMAR', 'VISUAL_FIELD_MD', 'NIGHT_VISION_FIELD_GRADE', 'BMI_ZSCORE', 'WEIGHT_KG', 'HYPERPHAGIA_CAREGIVER_GRADE', 'SETMELANOTIDE_ADHERENCE_PCT', 'EGFR_ML_MIN', 'URINE_ACR', 'RENAL_CILIUM_RISK_GRADE', 'SBP_MMHG', 'DBP_MMHG', 'HBA1C_PCT', 'HAND_FOOT_FUNC_SCORE', 'PTA_DB_HL']
    for (var i = 0; i < keys.length; i++) {
      var d = defOf(keys[i])
      var rows = labsFor(prof, keys[i], 'all')
      var last = rows[rows.length - 1]
      if (d && last) lines.push('- ' + shortTitleOf(d) + '：' + fmtNum(last.value, d.decimals) + ' ' + d.unit + '（' + last.date + '）')
    }
    var openQ = filterPublicRecords(prof.visitPrep).filter(function (v) { return !v.answeredOn })
    if (openQ.length) {
      lines.push('待问眼科/内分泌/儿肾多学科医生问题：')
      openQ.forEach(function (q, idx) { lines.push((idx + 1) + '. ' + q.content) })
    }
    lines.push('请帮我整理为简洁、有条理的家长复诊沟通用语（不要做诊断、不给用药处方或调整建议）。')
    return lines.join('\n')
  }

  function badgeForMetric(def, latest) {
    if (!latest) return '<span class="tag">暂无记录</span>'
    var v = Number(latest.value)
    if (def.key === 'BCVA_LOGMAR') return v <= 0.30 ? '<span class="tag ok">≤0.30 较清</span>' : (v >= 0.50 ? '<span class="tag">≥0.50 低视力随访</span>' : '<span class="tag">持续随访</span>')
    if (def.key === 'VISUAL_FIELD_MD') return v > -2.0 ? '<span class="tag ok">>-2.0 正常</span>' : (v < -12.0 ? '<span class="tag">显著缩窄随访</span>' : '<span class="tag">向心缩窄</span>')
    if (def.key === 'OCT_CMT') return (v >= 220 && v <= 280) ? '<span class="tag ok">220–280 μm</span>' : '<span class="tag">眼科核对</span>'
    if (def.key === 'NIGHT_VISION_FIELD_GRADE') return v === 0 ? '<span class="tag ok">0 级 · 暗光自如</span>' : '<span class="tag">' + v + ' 级 · 离散记录</span>'
    if (def.key === 'BMI_ZSCORE') return v < 2.0 ? '<span class="tag ok">&lt;+2.0 SD</span>' : (v >= 3.0 ? '<span class="tag">≥+3.0 SD 重点控重</span>' : '<span class="tag">+2.0–3.0 SD 改善中</span>')
    if (def.key === 'WAIST_HEIGHT_RATIO') return v < 0.50 ? '<span class="tag ok">&lt;0.50</span>' : '<span class="tag">中心性随访</span>'
    if (def.key === 'HYPERPHAGIA_CAREGIVER_GRADE') return v <= 1 ? '<span class="tag ok">' + v + ' 级 · 平稳可控</span>' : '<span class="tag">' + v + ' 级 · 离散记录</span>'
    if (def.key === 'SETMELANOTIDE_ADHERENCE_PCT') return v >= 90 ? '<span class="tag ok">≥90% 稳定执行</span>' : (v === 0 ? '<span class="tag">未启用该药</span>' : '<span class="tag">执行追踪</span>')
    if (def.key === 'HUNGER_VAS_SCORE') return v <= 3.5 ? '<span class="tag ok">≤3.5 轻度</span>' : '<span class="tag">' + fmtNum(v, 1) + ' 分记录</span>'
    if (def.key === 'EGFR_ML_MIN') return v >= 90 ? '<span class="tag ok">≥90 正常参考</span>' : '<span class="tag">' + fmtNum(v, 0) + ' CKD 随访</span>'
    if (def.key === 'URINE_ACR') return v < 30 ? '<span class="tag ok">&lt;30 正常参考</span>' : '<span class="tag">微量白蛋白随访</span>'
    if (def.key === 'RENAL_CILIUM_RISK_GRADE') return v <= 1 ? '<span class="tag ok">' + v + ' 级 · 轻度/正常</span>' : '<span class="tag">' + v + ' 级 · 离散记录</span>'
    if (def.key === 'SBP_MMHG') return v < 115 ? '<span class="tag ok">&lt;115 平稳</span>' : '<span class="tag">并置关注</span>'
    if (def.key === 'DBP_MMHG') return v < 75 ? '<span class="tag ok">&lt;75 平稳</span>' : '<span class="tag">并置关注</span>'
    if (def.key === 'HBA1C_PCT') return v < 5.7 ? '<span class="tag ok">&lt;5.7% 正常</span>' : '<span class="tag">临界关注</span>'
    if (def.key === 'HOMA_IR') return v <= 2.5 ? '<span class="tag ok">≤2.5 正常</span>' : '<span class="tag">胰岛素随访</span>'
    if (def.key === 'TRIGLYCERIDES') return v <= 1.47 ? '<span class="tag ok">正常参考</span>' : '<span class="tag">血脂随访</span>'
    if (def.key === 'ALT_UL') return v <= 30 ? '<span class="tag ok">≤30 正常</span>' : '<span class="tag">肝功随访</span>'
    if (def.key === 'LIVER_STIFFNESS_KPA') return v < 6.5 ? '<span class="tag ok">&lt;6.5 正常</span>' : '<span class="tag">弹性随访</span>'
    if (def.key === 'HAND_FOOT_FUNC_SCORE') return v >= 90 ? '<span class="tag ok">≥90 良好</span>' : '<span class="tag">康复随访</span>'
    if (def.key === 'PTA_DB_HL') return v <= 20 ? '<span class="tag ok">≤20 正常</span>' : '<span class="tag">听力随访</span>'
    if (def.key === 'LOW_VISION_REHAB_HOURS') return v >= 3.0 ? '<span class="tag ok">≥3h/周 稳定</span>' : '<span class="tag">训练爬坡</span>'
    return '<span class="tag">已记录</span>'
  }

  function metricCardHtml(prof, def) {
    var rows = labsFor(prof, def.key, 'all')
    var latest = rows[rows.length - 1]
    var prev = rows.length > 1 ? rows[rows.length - 2] : null
    var flipped = Boolean(state.flipped[def.key])
    var valText = latest ? fmtNum(latest.value, def.decimals) : '—'
    var deltaText = '仅 1 条记录'
    if (latest && prev && isFinite(latest.value) && isFinite(prev.value)) {
      var diff = Number(latest.value) - Number(prev.value)
      if (def.changeMode === 'pct' && Number(prev.value) !== 0) {
        var pct = (diff / Math.abs(Number(prev.value))) * 100
        deltaText = (diff >= 0 ? '+' : '') + pct.toFixed(1) + '% 较前次'
      } else {
        deltaText = (diff >= 0 ? '+' : '') + fmtNum(diff, def.decimals) + ' ' + def.unit + ' 较前次'
      }
    } else if (!latest) {
      deltaText = '暂无记录'
    }

    var spark = ''
    if (rows.length >= 2 && !isDiscrete(def)) {
      var vals = rows.map(function (r) { return Number(r.value) })
      var minV = Math.min.apply(null, vals), maxV = Math.max.apply(null, vals)
      var span = (maxV - minV) || 1
      var pts = rows.map(function (r, i) {
        return { x: 8 + (i / (rows.length - 1)) * 164, y: 34 - ((Number(r.value) - minV) / span) * 26 }
      })
      spark = '<svg class="spark" viewBox="0 0 180 40" aria-hidden="true"><path d="' + smoothPath(pts) + '" fill="none" stroke="' + esc(def.color) + '" stroke-width="2.2" pathLength="1"/></svg>'
    } else if (rows.length >= 1) {
      var dots = rows.map(function (r, i) {
        var x = rows.length === 1 ? 90 : 14 + (i / (rows.length - 1)) * 152
        return '<circle cx="' + x.toFixed(1) + '" cy="20" r="4.5" fill="' + esc(def.color) + '"/>'
      }).join('')
      spark = '<svg class="spark" viewBox="0 0 180 40" aria-hidden="true">' + dots + '</svg>'
    }

    var histHtml = rows.slice(-4).reverse().map(function (r) {
      return '<li><span>' + esc(r.date) + '</span><b>' + fmtNum(r.value, def.decimals) + ' ' + esc(def.unit) + '</b></li>'
    }).join('') || '<li class="muted">暂无历史测量</li>'

    return '<div class="flip-card' + (flipped ? ' flipped' : '') + '" data-flip="' + esc(def.key) + '">' +
      '<div class="flip-inner">' +
        '<div class="flip-face flip-front">' +
          '<div class="fc-head"><span class="fc-title">' + esc(shortTitleOf(def)) + '</span>' + badgeForMetric(def, latest) + '</div>' +
          '<div class="fc-val"><strong style="color:' + esc(def.color) + '">' + esc(valText) + '</strong><span>' + esc(def.unit) + '</span></div>' +
          spark +
          '<div class="fc-foot"><span>' + esc(deltaText) + '</span><span class="fc-hint">点击翻转看明细 ↻</span></div>' +
        '</div>' +
        '<div class="flip-face flip-back">' +
          '<div class="fc-head"><strong>' + esc(def.title) + '</strong><span class="fc-hint">↻ 返回</span></div>' +
          '<p class="fc-ref">' + esc(def.refText || def.note || '') + '</p>' +
          '<ul class="fc-hist">' + histHtml + '</ul>' +
        '</div>' +
      '</div>' +
    '</div>'
  }

  function renderDashboard(prof, sub) {
    var today = data().TODAY || '2026-11-28'
    var days = dayDiff(prof.anchorDate, today)
    var privCount = countPrivateRecords(prof)
    var dg = prof.bbsRecord || {}

    if (sub === 'alerts') {
      var openPrep = filterPublicRecords(prof.visitPrep).filter(function (v) { return !v.answeredOn })
      var va = labsFor(prof, 'BCVA_LOGMAR', 'all').pop()
      var bmiz = labsFor(prof, 'BMI_ZSCORE', 'all').pop()
      var egfr = labsFor(prof, 'EGFR_ML_MIN', 'all').pop()
      var uacr = labsFor(prof, 'URINE_ACR', 'all').pop()
      return '<section class="card">' +
        '<div class="card-head"><div><h2>BBS 多学科家长代记随访总览</h2><p>突发少尿浮肿、剧烈头痛抽搐或突发视力骤降请立即前往急诊；本台仅汇总公开客观记录，解读与处方归主诊医生</p></div>' +
        '<button type="button" class="btn-primary" data-action="draft-visit">送到 AI 整理</button></div>' +
        '<div class="grid-3">' +
          '<div class="stat-box"><span>BBS 基因与表型原话</span><strong>' + esc(dg.subtypeLabel || dg.bbsSubtypeText || '待补充') + '</strong><small>' + esc(dg.geneVariantText || '病历原话照录 · 系统不推算') + '</small></div>' +
          '<div class="stat-box"><span>视力轨与体重轨（独立分轨）</span><strong>BCVA ' + (va ? fmtNum(va.value, 2) + ' logMAR' : '—') + '</strong><small>BMI Z-score：' + (bmiz ? '+' + fmtNum(bmiz.value, 2) + ' SD' : '—') + ' · 两条轨绝不合成总分</small></div>' +
          '<div class="stat-box"><span>肾脏与血压并置回顾</span><strong>eGFR ' + (egfr ? fmtNum(egfr.value, 0) : '—') + '</strong><small>晨尿 uACR：' + (uacr ? fmtNum(uacr.value, 1) + ' mg/g' : '—') + ' · 并排不代表因果</small></div>' +
        '</div>' +
        '<h3 class="sub-h3">待问眼科/内分泌/儿肾联合门诊清单（' + openPrep.length + ' 条）</h3>' +
        '<ul class="list">' + (openPrep.map(function (q) {
          return '<li><div><strong>' + esc(q.content) + '</strong><small>来源：' + esc(q.sourceRef || '家长整理') + ' · ' + esc(q.addedOn || '') + '</small></div></li>'
        }).join('') || '<li class="muted">暂无待问条目</li>') + '</ul>' +
      '</section>'
    }

    var dashKeys = (Array.isArray(prof.dashKeys) && prof.dashKeys.length) ? prof.dashKeys : ['BMI_ZSCORE', 'HYPERPHAGIA_CAREGIVER_GRADE', 'NIGHT_VISION_FIELD_GRADE', 'RENAL_CILIUM_RISK_GRADE']
    var quickCards = dashKeys.map(function (k) {
      var d = defOf(k)
      return d ? metricCardHtml(prof, d) : ''
    }).join('')

    return '<section class="card hero-card">' +
      '<div class="hero-top">' +
        '<div>' +
          '<div class="hero-kicker">罕见病 R3 #08 · Bardet-Biedl 综合征（BBS）· 患儿家长代记多学科工作台</div>' +
          '<h2 class="hero-title">' + esc(prof.name) + '</h2>' +
          '<p class="hero-sub">' + esc(prof.headline || prof.tag || '') + '</p>' +
        '</div>' +
        '<div class="hero-badges">' +
          '<span class="pill-info">' + esc(prof.anchorLabel || '建档随访起点') + '：' + (days != null ? '第 ' + days + ' 天' : '—') + '</span>' +
          '<span class="pill-info">已隔离家长私密记录：' + privCount + ' 条</span>' +
        '</div>' +
      '</div>' +
      (prof.actionPlan ? '<div class="callout-plan"><strong>多学科医生行动计划（病历原话照录 · 突发少尿浮肿/剧烈头痛/视力骤降请立即急诊）</strong><p>' + esc(prof.actionPlan) + '</p></div>' : '') +
    '</section>' +
    '<section class="card">' +
      '<div class="card-head"><div><h2>核心随访状态卡（点击 3D 翻转看历史与参考范围）</h2><p>共覆盖 9 大 BBS 多学科随访分组（25 项指标，含 3 项离散散点）；视力轨与体重轨分开记录、绝不合总分</p></div>' +
      '<div class="toolbar"><button type="button" class="btn-ghost" data-action="go-page" data-to="metrics">查看全部 9 组指标</button><button type="button" class="btn-primary" data-action="add-lab">＋ 登记化验/测量值</button></div></div>' +
      '<div class="flip-grid">' + quickCards + '</div>' +
    '</section>' +
    '<section class="card">' +
      '<div class="card-head"><div><h2>家长代记快捷入口</h2><p>记录 MC4R 注射/低视力辅具/护肾历程、查看多指标一图秀、维护 10 项共病筛查矩阵或整理联合复诊草稿</p></div></div>' +
      '<div class="action-grid">' +
        '<button type="button" class="action-tile" data-action="go-page" data-to="timeline"><strong>打开多指标一图秀</strong><span>5 刻度趋势曲线 + 干预泳道 + 食欲过盛/夜盲视野/纤毛肾脏 3 项离散散点</span></button>' +
        '<button type="button" class="action-tile" data-action="add-treatment"><strong>＋ 记录新多学科干预/康复事件</strong><span>Setmelanotide、结构化膳食、儿肾护肾、低视力辅具与多指术后康复</span></button>' +
        '<button type="button" class="action-tile" data-action="go-page" data-to="care"><strong>进入专病代记与 10 项共病筛查</strong><span>BMI Z值/MC4R、肾-血压双轨（不写因果）与 10 项纯流程筛查矩阵</span></button>' +
        '<button type="button" class="action-tile" data-action="draft-visit"><strong>生成多学科复诊草稿</strong><span>脱敏摘要一键填入 AI 面板，家长私密日记严格不进入上下文</span></button>' +
      '</div>' +
    '</section>'
  }

  function renderMetrics(prof, sub) {
    var defs = metricDefs()
    var groups = metricGroups()
    if (sub === 'table') {
      var rows = filterPublicRecords(prof.labs).slice().sort(function (a, b) { return String(b.date || '').localeCompare(String(a.date || '')) })
      return '<section class="card">' +
        '<div class="card-head"><div><h2>全部公开测量明细（' + rows.length + ' 条）</h2><p>按日期倒序展示，可核对检测方法学（如 ETDRS / Schwartz / 同秤同设备）与来源</p></div>' +
        '<button type="button" class="btn-primary" data-action="add-lab">＋ 登记新测量</button></div>' +
        '<div class="table-wrap"><table class="data-table"><thead><tr><th>日期</th><th>指标</th><th>数值</th><th>随访阶段</th><th>方法/机构</th><th>备注</th></tr></thead><tbody>' +
        (rows.map(function (r) {
          var d = defOf(r.metricKey)
          return '<tr><td>' + esc(r.date || '—') + '</td><td><strong>' + esc(d ? shortTitleOf(d) : r.metricKey) + '</strong></td><td>' + fmtNum(r.value, d ? d.decimals : 1) + ' ' + esc(r.unit || (d ? d.unit : '')) + '</td><td>' + esc(r.carePhase || '—') + '</td><td>' + esc((r.method || '') + (r.org ? ' · ' + r.org : '')) + '</td><td>' + esc(r.note || '—') + '</td></tr>'
        }).join('') || '<tr><td colspan="6" class="muted">暂无测量记录</td></tr>') +
        '</tbody></table></div>' +
      '</section>'
    }

    var groupBlocks = groups.map(function (g) {
      var gDefs = defs.filter(function (d) { return d.category === g.key })
      if (!gDefs.length) return ''
      return '<section class="card">' +
        '<div class="card-head"><div><h2>' + esc(g.title) + '</h2><p>点击卡片任意位置 3D 翻转查看参考范围与近 4 次历史测量</p></div>' +
        '<button type="button" class="btn-ghost" data-action="add-lab" data-cat="' + esc(g.key) + '">＋ 登记本组指标</button></div>' +
        '<div class="flip-grid">' + gDefs.map(function (d) { return metricCardHtml(prof, d) }).join('') + '</div>' +
      '</section>'
    }).join('')

    return groupBlocks || '<section class="card"><p class="muted">未加载指标分组定义</p></section>'
  }

  function renderTimeline(prof, sub) {
    var defs = metricDefs()
    if (sub === 'discrete') {
      var discDefs = defs.filter(isDiscrete)
      return discDefs.map(function (d) {
        var rows = labsFor(prof, d.key, 'all')
        return '<section class="card">' +
          '<div class="card-head"><div><h2>' + esc(d.title) + '（离散散点轨 · 不连续插值）</h2><p>' + esc(d.refText || d.note || '') + '</p></div></div>' +
          '<ul class="list">' + (rows.map(function (r) {
            return '<li><div><strong>' + esc(r.date) + ' · ' + fmtNum(r.value, 0) + ' ' + esc(d.unit) + '</strong> ' + badgeForMetric(d, r) + '<small>' + esc(r.carePhase || '') + (r.note ? ' · ' + r.note : '') + (r.org ? ' · ' + r.org : '') + '</small></div></li>'
          }).join('') || '<li class="muted">暂无该离散分级记录</li>') + '</ul>' +
        '</section>'
      }).join('')
    }

    var series = state.sel.map(function (k) {
      var d = defOf(k)
      return d ? { def: d, rows: labsFor(prof, k, state.range) } : null
    }).filter(Boolean)

    var allDates = []
    series.forEach(function (s) { s.rows.forEach(function (r) { if (r.date && allDates.indexOf(r.date) < 0) allDates.push(r.date) }) })
    if (state.showEpisodes) {
      ;(prof.treatments || []).forEach(function (t) {
        if (t.startDate && allDates.indexOf(t.startDate) < 0) allDates.push(t.startDate)
        if (t.endDate && allDates.indexOf(t.endDate) < 0) allDates.push(t.endDate)
      })
    }
    allDates.sort()
    if (!allDates.length) allDates = [data().TODAY || '2026-11-28']

    var tMin = Date.parse(allDates[0] + 'T00:00:00')
    var tMax = Date.parse(allDates[allDates.length - 1] + 'T00:00:00')
    var tSpan = Math.max(86400000, tMax - tMin)
    var W = 840, H = 336
    var padL = 46, padR = 168, padT = 74, padB = 34
    var plotW = W - padL - padR
    var plotH = H - padT - padB

    function xOf(iso) {
      var t = Date.parse(iso + 'T00:00:00')
      if (!isFinite(t)) return padL
      return padL + ((t - tMin) / tSpan) * plotW
    }

    var swimHtml = ''
    if (state.showEpisodes) {
      var trs = prof.treatments || []
      swimHtml = '<g class="swimlanes">' + trs.map(function (t, idx) {
        var x1 = xOf(t.startDate)
        var x2 = t.endDate ? xOf(t.endDate) : (padL + plotW)
        var y = 14 + (idx % 3) * 18
        var color = swimColor(t.courseKind)
        if (Math.abs(x2 - x1) < 6) {
          return '<polygon points="' + x1.toFixed(1) + ',' + (y - 5) + ' ' + (x1 + 5).toFixed(1) + ',' + y + ' ' + x1.toFixed(1) + ',' + (y + 5) + ' ' + (x1 - 5).toFixed(1) + ',' + y + '" fill="' + color + '"/>' +
            '<line x1="' + x1.toFixed(1) + '" y1="' + padT + '" x2="' + x1.toFixed(1) + '" y2="' + (H - padB) + '" stroke="' + color + '" stroke-dasharray="3,3" opacity="0.35"/>' +
            '<text x="' + (x1 + 8).toFixed(1) + '" y="' + (y + 4) + '" font-size="10.5" fill="' + color + '">' + esc(t.title) + '</text>'
        }
        return '<rect x="' + x1.toFixed(1) + '" y="' + (y - 6) + '" width="' + Math.max(10, x2 - x1).toFixed(1) + '" height="12" rx="6" fill="' + color + '" opacity="0.20" stroke="' + color + '"/>' +
          '<text x="' + (x1 + 6).toFixed(1) + '" y="' + (y + 4) + '" font-size="10.5" fill="' + color + '">' + esc(t.title) + '</text>'
      }).join('') + '</g>'
    }

    var gridHtml = [0, 0.25, 0.5, 0.75, 1].map(function (frac) {
      var y = padT + (1 - frac) * plotH
      return '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y.toFixed(1) + '" stroke="#d4e0ec" stroke-dasharray="2,3"/>'
    }).join('')

    var endCandidates = []
    var curvesBody = series.map(function (s) {
      var def = s.def, rows = s.rows
      if (!rows.length) return ''
      var disc = isDiscrete(def)
      var vals = rows.map(function (r) { return Number(r.value) })
      var minV = disc ? 0 : Math.min.apply(null, vals)
      var maxV = disc ? 3 : Math.max.apply(null, vals)
      var span = (maxV - minV) || 1
      var pts = rows.map(function (r) {
        var norm = (Number(r.value) - minV) / span
        return { x: xOf(r.date), y: padT + (1 - norm) * plotH, row: r }
      })
      var pathEl = ''
      if (!disc && pts.length >= 2) {
        pathEl = '<path class="curve-path" data-metric="' + esc(def.key) + '" d="' + smoothPath(pts) + '" fill="none" stroke="' + esc(def.color) + '" stroke-width="2.5" pathLength="1"/>'
      }
      var dotsEl = pts.map(function (pt, idx) {
        var r = disc ? 6 : 4.5
        return '<circle class="chart-dot" cx="' + pt.x.toFixed(1) + '" cy="' + pt.y.toFixed(1) + '" r="' + r + '" fill="' + esc(def.color) + '" stroke="#fff" stroke-width="1.5" data-pin-metric="' + esc(def.key) + '" data-pin-idx="' + idx + '"><title>' + esc(shortTitleOf(def) + ' ' + pt.row.date + ': ' + fmtNum(pt.row.value, def.decimals) + ' ' + def.unit) + '</title></circle>'
      }).join('')
      var lastPt = pts[pts.length - 1]
      if (lastPt) {
        endCandidates.push({
          x: W - padR + 8,
          y: Math.max(padT + 10, Math.min(H - padB - 6, lastPt.y)),
          color: def.color,
          text: shortTitleOf(def) + ' ' + fmtNum(lastPt.row.value, def.decimals) + def.unit
        })
      }
      return '<g data-series="' + esc(def.key) + '">' + pathEl + dotsEl + '</g>'
    }).join('')

    /* 右侧末端标签防重叠算法（最小间距 16px，padR=168 完整不裁切） */
    endCandidates.sort(function (a, b) { return a.y - b.y })
    for (var ei = 1; ei < endCandidates.length; ei++) {
      if (endCandidates[ei].y - endCandidates[ei - 1].y < 16) endCandidates[ei].y = endCandidates[ei - 1].y + 16
    }
    var maxEndY = H - padB - 4
    if (endCandidates.length && endCandidates[endCandidates.length - 1].y > maxEndY) {
      endCandidates[endCandidates.length - 1].y = maxEndY
      for (var ej = endCandidates.length - 2; ej >= 0; ej--) {
        if (endCandidates[ej + 1].y - endCandidates[ej].y < 16) endCandidates[ej].y = endCandidates[ej + 1].y - 16
      }
    }
    var endLabelsHtml = endCandidates.map(function (c) {
      return '<text x="' + c.x.toFixed(1) + '" y="' + c.y.toFixed(1) + '" font-size="10.5" font-weight="600" fill="' + esc(c.color) + '">' + esc(c.text) + '</text>'
    }).join('')

    /* 5 刻度 X 轴 */
    var tickFracs = [0, 0.25, 0.5, 0.75, 1]
    var axisHtml = tickFracs.map(function (f, i) {
      var ts = new Date(tMin + f * tSpan)
      var lbl = ts.getFullYear() + '.' + String(ts.getMonth() + 1).padStart(2, '0')
      var x = padL + f * plotW
      var anchor = i === 0 ? 'start' : (i === tickFracs.length - 1 ? 'end' : 'middle')
      return '<text x="' + x.toFixed(1) + '" y="' + (H - 10) + '" font-size="10.5" fill="#53687e" text-anchor="' + anchor + '">' + esc(lbl) + '</text>'
    }).join('')

    var legendHtml = '<div class="chart-legend">' + series.map(function (s) {
      var d = s.def, rs = s.rows
      if (!rs.length) return '<span><i style="background:' + esc(d.color) + '"></i><b>' + esc(shortTitleOf(d)) + '</b><em>暂无记录</em></span>'
      var vs = rs.map(function (r) { return Number(r.value) })
      var last = rs[rs.length - 1]
      var lo = fmtNum(Math.min.apply(null, vs), d.decimals), hi = fmtNum(Math.max.apply(null, vs), d.decimals)
      return '<span><i style="background:' + esc(d.color) + '"></i><b>' + esc(shortTitleOf(d)) + ' ' + esc(fmtNum(last.value, d.decimals)) + ' ' + esc(d.unit) + '</b><em>全期 ' + esc(lo) + '–' + esc(hi) + '（' + rs.length + '点' + (isDiscrete(d) ? ' · 离散散点' : '') + '）</em></span>'
    }).join('') + '</div>'

    var swimLegendHtml = (state.showEpisodes && (prof.treatments || []).length)
      ? '<div class="swim-legend">' + (prof.treatments || []).map(function (t) {
          return '<span><i style="background:' + swimColor(t.courseKind) + '"></i>' + esc(t.title) + '（' + esc(t.startDate || '') + (t.endDate ? ' 至 ' + esc(t.endDate) : ' 至今') + '）</span>'
        }).join('') + '</div>' : ''

    var checks = defs.map(function (d) {
      var checked = state.sel.indexOf(d.key) >= 0
      return '<label class="chk-pill' + (checked ? ' on' : '') + '">' +
        '<input type="checkbox" data-pick-metric="' + esc(d.key) + '"' + (checked ? ' checked' : '') + '>' +
        '<span class="dot" style="background:' + esc(d.color) + '"></span>' +
        '<span>' + esc(shortTitleOf(d)) + (isDiscrete(d) ? '（离散）' : '') + '</span>' +
      '</label>'
    }).join('')

    var pinBox = state.pinnedPoint
      ? '<div class="pin-box"><strong>已固定点位：' + esc(state.pinnedPoint.title) + '</strong> · ' + esc(state.pinnedPoint.date) + ' · <b>' + esc(state.pinnedPoint.value) + ' ' + esc(state.pinnedPoint.unit) + '</b>（' + esc(state.pinnedPoint.org || '门诊/家长代记') + '）<button type="button" class="btn-mini" data-action="go-page" data-to="records">查看原件</button></div>'
      : ''

    return '<section class="card">' +
      '<div class="card-head"><div><h2>BBS 多学科家长代记一图秀</h2><p>5 刻度时间轴 + 顶部 3 泳道多学科干预历程；食欲过盛分级、夜盲视野分级与纤毛肾脏分级严格以离散散点（dots）渲染不连折线</p></div>' +
      '<div class="toolbar">' +
        '<select id="chart-range" aria-label="时间窗">' +
          '<option value="all"' + (state.range === 'all' ? ' selected' : '') + '>全部时间</option>' +
          '<option value="1y"' + (state.range === '1y' ? ' selected' : '') + '>近 1 年</option>' +
          '<option value="6m"' + (state.range === '6m' ? ' selected' : '') + '>近 6 个月</option>' +
          '<option value="3m"' + (state.range === '3m' ? ' selected' : '') + '>近 3 个月</option>' +
        '</select>' +
        '<label class="chk-pill' + (state.showEpisodes ? ' on' : '') + '"><input type="checkbox" id="toggle-episodes"' + (state.showEpisodes ? ' checked' : '') + '><span>显示干预泳道</span></label>' +
      '</div></div>' +
      '<div class="metric-picker">' + checks + '</div>' +
      legendHtml +
      '<div class="chart-wrap"><svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Bardet-Biedl 综合征多指标一图秀">' +
        swimHtml + gridHtml + curvesBody + endLabelsHtml + axisHtml +
      '</svg></div>' +
      '<p class="chart-note">↑ 连续曲线按该指标全期范围独立归一化（0–100%），右侧末端标签已防重叠排布（padR=168）；3 项离散分级仅绘制圆点</p>' +
      pinBox +
      swimLegendHtml +
    '</section>'
  }

  function renderTreatment(prof, sub) {
    var dg = prof.bbsRecord || {}
    if (sub === 'genotype') {
      return '<section class="card">' +
        '<div class="card-head"><div><h2>BBS1–BBS22 纤毛病基因分型与 Beales / ERN 2024 病历原话照录</h2><p>系统绝不自动推算基因致病性或表型结论，所有文字严格来自遗传检测与多学科门诊原话</p></div></div>' +
        '<div class="kv-grid">' +
          '<div class="kv-item"><span>致病基因与变异位点原话</span><strong>' + esc(dg.geneVariantText || '未登记') + '</strong></div>' +
          '<div class="kv-item"><span>纤毛病表型组合原话</span><strong>' + esc(dg.bbsSubtypeText || '未登记') + '</strong></div>' +
          '<div class="kv-item"><span>多指/趾手术与康复原话</span><strong>' + esc(dg.polydactylySurgicalText || '未登记') + '</strong></div>' +
          '<div class="kv-item"><span>视网膜色素变性基线原话</span><strong>' + esc(dg.retinaBaselineText || '未登记') + '</strong></div>' +
          '<div class="kv-item"><span>肾脏超声结构原话</span><strong>' + esc(dg.renalStructuralText || '未登记') + '</strong></div>' +
          '<div class="kv-item"><span>检测机构与报告日期</span><strong>' + esc((dg.geneticsOrg || '—') + ' · ' + (dg.specimenDate || '—')) + '</strong></div>' +
        '</div>' +
        '<h3 class="sub-h3">Beales 1999 / ERN 2024 主要与次要特征病历原话</h3><p class="para">' + esc(dg.bealesErnCriteriaText || '暂无记录') + '</p>' +
        '<h3 class="sub-h3">性腺内分泌与认知/校园特教随访原话</h3><p class="para">' + esc(dg.endocrineNeuroText || '暂无记录') + '</p>' +
      '</section>'
    }

    if (sub === 'vision_milestones') {
      var list = prof.visionRetinaAssessments || []
      return '<section class="card">' +
        '<div class="card-head"><div><h2>眼科视网膜色素变性、视野、OCT 与低视力辅具里程碑</h2><p>与体重轨分开独立记录，统一采用 ETDRS logMAR、Humphrey MD 与同设备 OCT 口径</p></div></div>' +
        '<ul class="list">' + (list.map(function (m) {
          return '<li><div><strong>' + esc(m.assessedOn) + ' · ' + esc(m.timepointLabel) + ' · BCVA ' + fmtNum(m.vaLogmar, 2) + ' logMAR · 视野 MD ' + fmtNum(m.vfMdDb, 1) + ' dB · OCT ' + fmtNum(m.octCmtUm, 0) + ' μm · 夜盲分级 ' + esc(m.nightVisionFieldGrade != null ? m.nightVisionFieldGrade + ' 级' : '—') + '</strong>' +
            '<p class="item-body">' + esc(m.reportNoteVerbatim || '') + '</p>' +
            '<small>低视力辅具与环境适配：' + esc(m.lowVisionAidNote || '—') + (m.labOrg ? ' · ' + esc(m.labOrg) : '') + '</small></div></li>'
        }).join('') || '<li class="muted">暂无眼科随访里程碑记录</li>') + '</ul>' +
      '</section>'
    }

    var trs = prof.treatments || []
    return '<section class="card">' +
      '<div class="card-head"><div><h2>BBS 多学科干预、MC4R 治疗与低视力/护肾/术后康复历程（同步展示于一图秀泳道）</h2><p>仅如实记录主诊医生已制定的方案与康复计划，不构成任何选择推荐</p></div>' +
      '<button type="button" class="btn-primary" data-action="add-treatment">＋ 记录新干预/康复事件</button></div>' +
      '<ul class="list">' + (trs.map(function (t) {
        return '<li><div><strong><span class="dot" style="background:' + swimColor(t.courseKind) + ';display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:6px;"></span>' + esc(t.title) + '</strong> <span class="tag">' + esc(t.statusText || '记录中') + '</span>' +
          '<p class="item-body">' + esc(t.regimenText || '') + '</p>' +
          '<small>' + esc(t.startDate || '') + (t.endDate ? ' 至 ' + esc(t.endDate) : ' 至今') + ' · ' + esc(courseKindLabel(t.courseKind)) + (t.cumulativeNote ? ' · ' + esc(t.cumulativeNote) : '') + (t.org ? ' · ' + esc(t.org) : '') + '</small></div></li>'
      }).join('') || '<li class="muted">暂无干预/康复记录</li>') + '</ul>' +
      '<div class="card-foot-actions"><button type="button" class="btn-primary" data-action="add-treatment">＋ 记录新干预/康复事件</button></div>' +
    '</section>'
  }

  function renderCare(prof, sub) {
    if (sub === 'renal_bp') {
      var list = filterPublicRecords(prof.renalBpLogs)
      var egfr = labsFor(prof, 'EGFR_ML_MIN', 'all').pop()
      var uacr = labsFor(prof, 'URINE_ACR', 'all').pop()
      var sbp = labsFor(prof, 'SBP_MMHG', 'all').pop()
      var dbp = labsFor(prof, 'DBP_MMHG', 'all').pop()
      return '<section class="card">' +
        '<div class="card-head"><div><h2>肾脏结构/尿蛋白与儿童血压双轨并置护肾台账</h2><p>保留 BBS 双轨铁律：两列并排方便儿肾科复诊一屏核对，但明确声明「并排展示不代表因果推导，方案与调整由主诊医生决定」</p></div>' +
        '<button type="button" class="btn-primary" data-action="add-renal-bp">＋ 登记肾脏/血压记录</button></div>' +
        '<div class="grid two">' +
          '<div class="stat-box"><span>左轨 · 肾脏滤过与晨尿蛋白</span><strong>eGFR ' + (egfr ? fmtNum(egfr.value, 0) + ' mL/min/1.73m²' : '—') + '</strong><small>晨尿 uACR：' + (uacr ? fmtNum(uacr.value, 1) + ' mg/g' : '—') + '（另一列在对面，两列并排不代表因果）</small></div>' +
          '<div class="stat-box"><span>右轨 · 儿童动态血压（同侧袖带）</span><strong>' + (sbp ? fmtNum(sbp.value, 0) : '—') + ' / ' + (dbp ? fmtNum(dbp.value, 0) : '—') + ' mmHg</strong><small>另一列在对面，两列并排不代表因果，降压护肾以儿肾医嘱为准</small></div>' +
        '</div>' +
        '<ul class="list">' + (list.map(function (o) {
          return '<li><div><strong>' + esc(o.loggedOn) + ' · eGFR ' + fmtNum(o.egfrVal, 0) + ' · 肌酐 ' + fmtNum(o.scrUmol, 0) + ' μmol/L · uACR ' + fmtNum(o.uacrMgMmol, 1) + ' mg/g · 血压 ' + fmtNum(o.sbpMmhg, 0) + '/' + fmtNum(o.dbpMmhg, 0) + ' mmHg · 纤毛肾分级 ' + esc(o.renalCiliumRiskGrade != null ? o.renalCiliumRiskGrade + ' 级' : '—') + '</strong>' +
            '<p class="item-body">肾脏超声与浓缩原话：' + esc(o.renalUsNote || '—') + '</p>' +
            '<small>血压与护肾医嘱原话：' + esc(o.bpProtectNote || '—') + (o.org ? ' · ' + esc(o.org) : '') + '</small></div></li>'
        }).join('') || '<li class="muted">暂无肾脏与血压双轨日志</li>') + '</ul>' +
      '</section>'
    }

    if (sub === 'endocrine_poly') {
      var ems = filterPublicRecords(prof.endocrineMetabolicLogs)
      var prs = filterPublicRecords(prof.polydactylyRehabLogs)
      return '<section class="card">' +
        '<div class="card-head"><div><h2>内分泌糖脂、肝脏弹性与多指/趾术后及特教康复</h2><p>汇总糖化血红蛋白、HOMA-IR、肝脏硬度 LSM 与多指/趾术后手足功能、听力及校园 IEP 支持</p></div>' +
        '<div class="toolbar"><button type="button" class="btn-ghost" data-action="add-endocrine">＋ 登记内分泌/肝功</button><button type="button" class="btn-primary" data-action="add-polydactyly">＋ 登记多指康复/IEP</button></div></div>' +
        '<h3 class="sub-h3">糖脂代谢、甲状腺与肝脏弹性随访</h3>' +
        '<ul class="list">' + (ems.map(function (c) {
          return '<li><div><strong>' + esc(c.assessedOn) + ' · ' + esc(c.careCycleText || '内分泌随访') + ' · HbA1c ' + fmtNum(c.hba1cPct, 1) + '% · TG ' + fmtNum(c.tgMmol, 2) + ' mmol/L · 肝硬度 ' + fmtNum(c.liverStiffKpa, 1) + ' kPa</strong>' +
            '<p class="item-body">性腺与青春期原话：' + esc(c.gonadPubertyNote || '—') + '</p>' +
            '<small>糖脂与肝脏记录：' + esc(c.metabolicPlanNote || '—') + (c.org ? ' · ' + esc(c.org) : '') + '</small></div></li>'
        }).join('') || '<li class="muted">暂无内分泌与肝脏随访日志</li>') + '</ul>' +
        '<h3 class="sub-h3">多指/趾术后手足功能、听力与校园 IEP 康复</h3>' +
        '<ul class="list">' + (prs.map(function (n) {
          return '<li><div><strong>' + esc(n.loggedOn) + ' · 手足功能 ' + fmtNum(n.handFootFuncScore, 0) + ' 分 · 纯音听阈 ' + fmtNum(n.ptaDbHl, 0) + ' dB HL</strong>' +
            '<p class="item-body">多指/趾术后康复：' + esc(n.polydactylyHandFootNote || '—') + '</p>' +
            '<small>校园 IEP 与共病随访：' + esc(n.cognitiveIepNote || '—') + ' · ' + esc(n.screenMatrixNote || '—') + '</small></div></li>'
        }).join('') || '<li class="muted">暂无多指/趾与特教康复日志</li>') + '</ul>' +
      '</section>'
    }

    if (sub === 'screen_matrix') {
      var items = data().SCREEN_ITEMS || []
      var states = data().SCREEN_STATES || []
      var map = {}
      ;(prof.screens || []).forEach(function (r) { map[r[0]] = { st: r[1], dt: r[2], res: r[3], ref: r[4] } })
      var rowsHtml = items.map(function (it) {
        var row = map[it.id] || { st: 'none', dt: '—', res: '待家长登记', ref: '—' }
        var curSt = state.screenOverride[prof.id + '|' + it.id] || row.st
        var btns = states.map(function (st) {
          return '<button type="button" class="btn-mini' + (curSt === st.id ? ' active' : '') + '" data-screen-item="' + esc(it.id) + '" data-screen-state="' + esc(st.id) + '">' + esc(st.label) + '</button>'
        }).join(' ')
        return '<tr><td><strong>' + esc(it.name) + '</strong><small>' + esc(it.hint) + '</small></td><td>' + btns + '</td><td>' + esc(row.dt) + '</td><td>' + esc(row.res) + '</td><td>' + esc(row.ref) + '</td></tr>'
      }).join('')
      return '<section class="card">' +
        '<div class="card-head"><div><h2>10 项共病筛查流程矩阵（只记流程状态，0 正常/异常判定列）</h2><p>严格采用四档纯流程词表：未安排 / 已预约 / 已做·结果待核 / 已核对；表头与数据层不设任何临床判定列</p></div></div>' +
        '<div class="table-wrap"><table class="data-table"><thead><tr><th>共病筛查条目</th><th>当前流程状态（点击切换）</th><th>最近日期</th><th>报告原文/家长备忘</th><th>来源</th></tr></thead><tbody>' + rowsHtml + '</tbody></table></div>' +
      '</section>'
    }

    var obs = filterPublicRecords(prof.obesityHyperphagiaLogs)
    return '<section class="card">' +
      '<div class="card-head"><div><h2>早发重度肥胖、食欲过盛（Hyperphagia）与 Setmelanotide 耐受代记</h2><p>病理性食欲过盛源于下丘脑纤毛 MC4R 信号缺陷，非孩子贪吃；记录 BMI Z-score、分级（0–3 级）与医嘱注射/皮肤耐受</p></div>' +
      '<button type="button" class="btn-primary" data-action="add-obesity-mc4r">＋ 登记体重/食欲/MC4R</button></div>' +
      '<ul class="list">' + (obs.map(function (e) {
        return '<li><div><strong>' + esc(e.loggedOn) + ' · BMI Z值 +' + fmtNum(e.bmiZScore, 2) + ' SD · 体重 ' + fmtNum(e.weightKg, 1) + ' kg · 食欲分级 ' + esc(e.hyperphagiaCaregiverGrade != null ? e.hyperphagiaCaregiverGrade + ' 级' : '—') + (e.setmelanotideDoseMg != null ? ' · Setmelanotide ' + fmtNum(e.setmelanotideDoseMg, 1) + ' mg qd' : ' · 仅生活方式管理') + '</strong>' +
          '<p class="item-body">注射与皮肤耐受：' + esc(e.injectionSkinNote || '—') + '</p>' +
          '<small>家庭膳食与行为记录：' + esc(e.nutritionBehaviorNote || '—') + (e.org ? ' · ' + esc(e.org) : '') + '</small></div></li>'
      }).join('') || '<li class="muted">暂无肥胖与食欲过盛日志</li>') + '</ul>' +
    '</section>'
  }

  function renderTrials(prof, sub) {
    if (sub === 'saved') {
      var saved = prof.savedTrials || []
      return '<section class="card">' +
        '<div class="card-head"><div><h2>已收藏待问临床研究（' + saved.length + ' 项）</h2><p>登记状态一律未核实，仅供复诊与主诊医生讨论</p></div></div>' +
        '<ul class="list">' + (saved.map(function (s) {
          return '<li><div><strong>' + esc(s.nctId) + '</strong> <span class="tag ok">' + esc(s.tierLabel) + '</span><small>' + esc(s.statusNote || '登记状态，未核实') + ' · 命中 ' + esc(s.matchedCount) + '/' + esc(s.checkedCount) + '（待确认 ' + esc(s.unknownCount) + '）</small></div></li>'
        }).join('') || '<li class="muted">暂无已收藏研究</li>') + '</ul>' +
      '</section>'
    }

    var TM = window.TRIAL_MATCH || window.BbsTrialMatch
    var records = state.trialRecords || data().TRIAL_SAMPLES || []
    var kw = (state.trialPrefs.keyword || '').trim().toLowerCase()
    var filtered = records.filter(function (r) {
      if (!kw) return true
      return JSON.stringify(r).toLowerCase().includes(kw)
    })

    var cardsHtml = filtered.map(function (r) {
      var sc = TM ? TM.score(r, state.trialPrefs) : { pct: null, tier: '需补充信息', items: [], reason: '' }
      var scoreText = sc.pct == null ? '待补' : (sc.pct + '%')
      var tierCls = sc.pct >= 75 ? 'ok' : (sc.pct === 0 ? 'rose' : 'yellow')
      var evHtml = (sc.items || []).map(function (it) {
        return '<li><b>' + esc(it.state) + '</b> <span>' + esc(it.label) + '</span><small>' + esc(it.got) + '</small></li>'
      }).join('')
      return '<div class="trial-card">' +
        '<div class="tc-main">' +
          '<div class="tc-head"><h3>' + esc(r.title || r.fullTitle) + '</h3><span class="tag">' + esc(r.nctId) + '</span>' + (r.hasChinaSite ? '<span class="tag ok">含中国/港澳台中心</span>' : '') + '</div>' +
          '<p class="tc-meta">' + esc((r.phases || (r.phase ? [r.phase] : [])).join('/') || '未注明分期') + ' · ' + esc(r.studyType || r.rawStudyType || '') + ' · ' + esc(r.overallStatus || r.statusNote || '登记状态，未核实') + '</p>' +
          '<p class="tc-sub">干预/随访内容：' + esc((r.interventions || []).join(' / ') || '—') + '</p>' +
          '<ul class="tc-ev">' + evHtml + '</ul>' +
          '<div class="tc-foot"><span>' + esc(sc.reason) + '</span><a class="btn-mini" href="' + esc(r.sourceUrl || r.url || '#') + '" target="_blank" rel="noopener noreferrer">官方登记页 ↗</a></div>' +
        '</div>' +
        '<div class="tc-score ' + tierCls + '"><small>登记字段符合度</small><strong>' + esc(scoreText) + '</strong><span>' + esc(sc.tier) + '</span><em>' + esc(sc.ok) + ' / ' + esc(sc.m) + ' 项对得上</em></div>' +
      '</div>'
    }).join('')

    return '<section class="card">' +
      '<div class="card-head"><div><h2>Bardet-Biedl 综合征临床研究粗筛对照（快照共 ' + (state.trialSnapshotTotal || records.length) + ' 项）</h2><p>仅对照客观快照字段；健康志愿者/预防性疫苗试验一律硬排除（0%）；所有登记状态标注「未核实」</p></div></div>' +
      '<div class="toolbar wrap">' +
        '<select id="trial-type" aria-label="研究类型">' +
          '<option value="all"' + (state.trialPrefs.type === 'all' ? ' selected' : '') + '>全部类型</option>' +
          '<option value="interventional"' + (state.trialPrefs.type === 'interventional' ? ' selected' : '') + '>干预性研究</option>' +
          '<option value="observational"' + (state.trialPrefs.type === 'observational' ? ' selected' : '') + '>观察性/登记研究</option>' +
        '</select>' +
        '<select id="trial-region" aria-label="地区偏好">' +
          '<option value="all"' + (state.trialPrefs.region === 'all' ? ' selected' : '') + '>全球多中心</option>' +
          '<option value="china"' + (state.trialPrefs.region === 'china' ? ' selected' : '') + '>优先含中国/港澳台中心</option>' +
        '</select>' +
        '<select id="trial-subtype" aria-label="重点方向偏好">' +
          '<option value="all"' + (state.trialPrefs.subtype === 'all' ? ' selected' : '') + '>全部 BBS 重点方向</option>' +
          '<option value="bbs_obesity_mc4r"' + (state.trialPrefs.subtype === 'bbs_obesity_mc4r' ? ' selected' : '') + '>早发肥胖与 MC4R 激动剂（Setmelanotide）</option>' +
          '<option value="bbs_retinal_gene_lv"' + (state.trialPrefs.subtype === 'bbs_retinal_gene_lv' ? ' selected' : '') + '>BBS1 视网膜基因治疗与低视力康复</option>' +
          '<option value="bbs_renal_ciliopathy"' + (state.trialPrefs.subtype === 'bbs_renal_ciliopathy' ? ' selected' : '') + '>纤毛肾脏病变与蛋白尿/eGFR 保护</option>' +
          '<option value="bbs_registry_natural"' + (state.trialPrefs.subtype === 'bbs_registry_natural' ? ' selected' : '') + '>CRIBBS 多器官自然史登记库</option>' +
        '</select>' +
        '<input type="search" id="trial-kw" value="' + esc(state.trialPrefs.keyword) + '" placeholder="筛选 NCT / Setmelanotide / BBS1 / CRIBBS / 肾病…">' +
      '</div>' +
      '<div class="trial-list">' + (cardsHtml || '<p class="muted">没有匹配的研究快照</p>') + '</div>' +
    '</section>'
  }

  function renderRecords(prof, sub) {
    if (sub === 'meds') {
      var meds = filterPublicRecords(prof.meds)
      return '<section class="card">' +
        '<div class="card-head"><div><h2>当前在用药物与医嘱原话</h2><p>原话照录，工作台不改剂量、不做用药推荐</p></div>' +
        '<button type="button" class="btn-primary" data-action="add-med">＋ 登记在用药物</button></div>' +
        '<ul class="list">' + (meds.map(function (m) {
          return '<li><div><strong>' + esc(m.name) + '</strong><p class="item-body">' + esc(m.schedule || '') + '</p><small>启用于 ' + esc(m.since || '—') + (m.note ? ' · ' + esc(m.note) : '') + '</small></div></li>'
        }).join('') || '<li class="muted">暂无在用药物记录</li>') + '</ul>' +
      '</section>'
    }

    if (sub === 'hospitals') {
      var hs = prof.hospitals || []
      return '<section class="card">' +
        '<div class="card-head"><div><h2>就诊医院与多学科专科联络备忘</h2><p>记录遗传代谢、眼科低视力、儿童内分泌、儿肾与骨科随访中心</p></div>' +
        '<button type="button" class="btn-primary" data-action="add-hospital">＋ 登记就诊医院</button></div>' +
        '<ul class="list">' + (hs.map(function (h) {
          return '<li><div><strong>' + esc(h.name) + '</strong><small>' + esc(h.dept || '') + (h.contact ? ' · ' + esc(h.contact) : '') + '</small></div></li>'
        }).join('') || '<li class="muted">暂无医院记录</li>') + '</ul>' +
      '</section>'
    }

    if (sub === 'import') {
      return '<section class="card">' +
        '<div class="card-head"><div><h2>本机报告文本解析（候选核对入库）</h2><p>粘贴眼科视力/视野/OCT、内分泌体重/HbA1c 或儿肾 eGFR/uACR 报告文本，在本机抽取 BBS 核心指标候选（in_use=0），核对后再写入事实层</p></div></div>' +
        '<textarea id="local-import-text" rows="5" placeholder="示例：\n2026-11-28\n最佳矫正视力: 0.46 logMAR\nBMI Z-score: 2.35 SD\neGFR: 108 mL/min/1.73m²\n晨尿白蛋白/肌酐比值: 8.5 mg/g"></textarea>' +
        '<div class="card-foot-actions"><button type="button" class="btn-primary" data-action="run-local-extract">本机抽取候选</button></div>' +
        (state.lastImportCandidates.length
          ? '<ul class="list">' + state.lastImportCandidates.map(function (c) {
              return '<li><div><strong>' + esc(c.metricCode) + ' = ' + esc(c.valueNum) + ' ' + esc(c.unitRaw || '') + '</strong><small>日期：' + esc(c.occurredAt || '未识别') + ' · 原文：' + esc(c.sourceText || '') + '</small></div></li>'
            }).join('') + '</ul>'
          : '') +
      '</section>'
    }

    var reps = filterPublicRecords(prof.reports)
    var docs = filterPublicRecords(prof.docs)
    return '<section class="card">' +
      '<div class="card-head"><div><h2>核心检查报告摘要（' + reps.length + ' 份）</h2><p>基因检测、眼科 OCT/视野与儿肾/内分泌报告原话摘录，可与指标趋势互证</p></div>' +
      '<button type="button" class="btn-primary" data-action="add-doc">＋ 登记资料原件</button></div>' +
      '<ul class="list">' + (reps.map(function (r) {
        return '<li><div><strong>' + esc(r.title) + '</strong> <span class="tag ok">' + esc(r.sourceState || '原件已登记') + '</span><p class="item-body">' + esc(r.keyFinding || '') + '</p><small>' + esc(r.reportedOn || '') + ' · ' + esc(r.kind || '') + '</small></div></li>'
      }).join('') || '<li class="muted">暂无报告摘要</li>') + '</ul>' +
      '<h3 class="sub-h3">已登记原件清单（' + docs.length + ' 件）</h3>' +
      '<ul class="list">' + (docs.map(function (d) {
        return '<li><div><strong>' + esc(d.name) + '</strong> <span class="tag">' + esc(d.state || '已登记') + '</span><small>' + esc(d.docType || '') + ' · ' + esc(d.docDate || '') + '</small></div></li>'
      }).join('') || '<li class="muted">暂无原件登记</li>') + '</ul>' +
    '</section>'
  }

  function renderVisits(prof, sub) {
    if (sub === 'feelings') {
      var feels = prof.feelings || []
      return '<section class="card">' +
        '<div class="card-head"><div><h2>家长私密感受与照护情绪区（严格三出口隔离）</h2><p>本区记录缺省标记 is_private=1，绝对不会出现在看板摘要、复诊导出或 AI 对话上下文中</p></div>' +
        '<button type="button" class="btn-primary" data-action="add-feeling">＋ 写一条私密记录</button></div>' +
        '<ul class="list">' + (feels.map(function (f) {
          return '<li><div><strong>' + esc(f.topic || '家长私密随记') + '</strong> <span class="tag">🔒 私密隔离</span><p class="item-body">' + esc(f.body || '') + '</p><small>' + esc(f.notedOn || '') + ' · ' + esc(f.author || '患儿家长') + '</small></div></li>'
        }).join('') || '<li class="muted">暂无私密记录</li>') + '</ul>' +
      '</section>'
    }

    var prep = filterPublicRecords(prof.visitPrep)
    return '<section class="card">' +
      '<div class="card-head"><div><h2>多学科联合复诊问题清单（' + prep.length + ' 条）</h2><p>勾选并一键整理脱敏草稿，带去眼科/儿科内分泌/儿肾随访门诊</p></div>' +
      '<div class="toolbar"><button type="button" class="btn-ghost" data-action="add-visit-prep">＋ 新增待问问题</button><button type="button" class="btn-primary" data-action="draft-visit">送到 AI 整理</button></div></div>' +
      '<ul class="list">' + (prep.map(function (v) {
        return '<li><div><strong>' + esc(v.content) + '</strong> <span class="tag ' + (v.answeredOn ? 'ok' : '') + '">' + (v.answeredOn ? '已答复' : '待问') + '</span><small>来源：' + esc(v.sourceRef || '家长整理') + ' · ' + esc(v.addedOn || '') + '</small></div></li>'
      }).join('') || '<li class="muted">暂无复诊问题</li>') + '</ul>' +
    '</section>'
  }

  function openDialog(title, bodyHtml, onSubmit) {
    var dlg = $('#dialog'), t = $('#dialog-title'), b = $('#dialog-body'), form = $('#dialog-form')
    if (!dlg || !form) return
    t.textContent = title
    b.innerHTML = bodyHtml
    form.onsubmit = function (ev) {
      ev.preventDefault()
      var fd = new FormData(form)
      var obj = {}
      fd.forEach(function (v, k) { obj[k] = v })
      onSubmit(obj)
      dlg.close()
    }
    dlg.showModal()
  }

  function persistRecord(kind, payload, localApply) {
    var prof = currentProfile()
    localApply(prof)
    render()
    if (window.BBS_LIVE_API) {
      fetch((window.BBS_API_BASE || '') + '/api/records', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ kind: kind, profileKey: prof.id, payload: payload })
      }).then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status)
        showToast('已写入本机 SQLite 数据库')
      }).catch(function () {
        showToast('已在当前页面更新（离线演示态）')
      })
    } else {
      showToast('已保存至当前演示档案')
    }
  }

  function handleAction(act, el) {
    var prof = currentProfile()
    var today = data().TODAY || '2026-11-28'

    if (act === 'go-page') {
      var to = el.getAttribute('data-to')
      if (to) { state.page = to; render() }
      return
    }
    if (act === 'draft-visit') { postDraftToAgent(buildVisitDraft(prof)); return }

    if (act === 'create-subject') {
      openDialog('新建患儿/患者档案',
        '<label class="fld"><span>患儿称呼/姓名 *</span><input name="name" required placeholder="如：林小朗（母亲代记）"></label>' +
        '<label class="fld"><span>年龄（岁）</span><input name="ageYears" type="number" min="0" max="100" placeholder="如：6"></label>' +
        '<label class="fld"><span>简要基因与随访标签</span><input name="tag" placeholder="如：BBS1 / BBS10 · 家长代记多学科随访"></label>' +
        '<label class="fld"><span>随访建档起点日期</span><input name="anchorDate" type="date" value="' + today + '"></label>',
        function (v) {
          var newId = 'bbs-' + Date.now().toString(36)
          var newProf = {
            id: newId, name: v.name.trim(), ageYears: v.ageYears ? Number(v.ageYears) : null, isDemo: false,
            tag: v.tag || '新建 BBS 患儿家长代记随访档案', headline: v.name.trim() + ' 的本机家长代记 BBS 随访档案，可陆续录入 BBS1–BBS22 基因原话、9 组指标与 10 项共病筛查。',
            anchorDate: v.anchorDate || today, anchorLabel: '建档起点', dashKeys: ['BMI_ZSCORE', 'HYPERPHAGIA_CAREGIVER_GRADE', 'NIGHT_VISION_FIELD_GRADE', 'RENAL_CILIUM_RISK_GRADE'],
            bbsRecord: {}, visionRetinaAssessments: [], treatments: [], labs: [], obesityHyperphagiaLogs: [], renalBpLogs: [], endocrineMetabolicLogs: [], polydactylyRehabLogs: [], screens: [], meds: [], visitPrep: [], feelings: [], reports: [], docs: [], hospitals: [], savedTrials: []
          }
          data().profiles.push(newProf)
          state.profileId = newId
          render()
          if (window.BBS_LIVE_API) {
            fetch((window.BBS_API_BASE || '') + '/api/subjects', {
              method: 'POST', headers: { 'content-type': 'application/json' },
              body: JSON.stringify({ profileKey: newId, name: newProf.name, ageYears: newProf.ageYears, tag: newProf.tag, anchorDate: newProf.anchorDate })
            }).then(function () { showToast('新患儿档案已持久化至本机 SQLite') }).catch(function () {})
          } else { showToast('已新建档案：' + newProf.name) }
        })
      return
    }

    if (act === 'add-lab') {
      var cat = el.getAttribute('data-cat') || ''
      var opts = metricDefs().filter(function (d) { return !cat || d.category === cat }).map(function (d) {
        return '<option value="' + esc(d.key) + '">' + esc(shortTitleOf(d)) + '（' + esc(d.unit) + '）</option>'
      }).join('')
      openDialog('登记随访指标测量值',
        '<label class="fld"><span>选择指标 *</span><select name="metricKey">' + opts + '</select></label>' +
        '<label class="fld"><span>测量日期 *</span><input name="date" type="date" value="' + today + '" required></label>' +
        '<label class="fld"><span>测量数值 *</span><input name="value" type="number" step="any" required placeholder="输入客观数值"></label>' +
        '<label class="fld"><span>随访阶段</span><input name="carePhase" placeholder="如：满6月联合门诊 / 家庭月度测量"></label>' +
        '<label class="fld"><span>检查机构/方法备注</span><input name="note" placeholder="如：同秤晨起空腹 / ETDRS 同诊室"></label>',
        function (v) {
          var d = defOf(v.metricKey)
          var rec = { metricKey: v.metricKey, date: v.date || today, value: Number(v.value), unit: d ? d.unit : '', carePhase: v.carePhase || '随访期', method: '手工登记', org: '家长代记', note: v.note || '' }
          persistRecord('lab', rec, function (p) { p.labs = (p.labs || []).concat([rec]) })
        })
      return
    }

    if (act === 'add-treatment') {
      openDialog('记录新多学科干预/康复事件（同步显示于一图秀泳道）',
        '<label class="fld"><span>方案类别 *</span><select name="courseKind">' +
          '<option value="mc4r_setmelanotide_sc">MC4R 激动剂（Setmelanotide 医嘱记录）</option>' +
          '<option value="hyperphagia_nutrition_struct">Hyperphagia 结构化膳食与行为支持</option>' +
          '<option value="renal_acei_bp_dual_guard">纤毛肾病蛋白尿与血压双轨护肾</option>' +
          '<option value="low_vision_om_rehab">低视力助视辅具与定向行走（O&amp;M）康复</option>' +
          '<option value="polydactyly_postop_orthotics">多指/趾术后手足功能与足弓矫形康复</option>' +
          '<option value="other">其他多学科随访/康复记录</option>' +
        '</select></label>' +
        '<label class="fld"><span>简短标题（用于泳道展示）*</span><input name="title" required placeholder="如：Setmelanotide 3mg 维持 / 便携电子助视器"></label>' +
        '<label class="fld"><span>完整医嘱/康复方案原话</span><textarea name="regimenText" rows="2" placeholder="如实记录医生处方或康复团队安排原文"></textarea></label>' +
        '<label class="fld"><span>开始日期 *</span><input name="startDate" type="date" value="' + today + '" required></label>' +
        '<label class="fld"><span>结束日期（进行中可留空）</span><input name="endDate" type="date"></label>' +
        '<label class="fld"><span>耐受/辅具/随访备注</span><input name="cumulativeNote" placeholder="如：执行率 100% / 校内前排座位落实"></label>',
        function (v) {
          var rec = { courseKind: v.courseKind, title: v.title.trim(), regimenText: v.regimenText || '', startDate: v.startDate || today, endDate: v.endDate || null, cumulativeNote: v.cumulativeNote || '', statusText: v.endDate ? '已完成' : '进行中', org: '家长代记' }
          persistRecord('treatment', rec, function (p) { p.treatments = (p.treatments || []).concat([rec]) })
        })
      return
    }

    if (act === 'add-obesity-mc4r') {
      openDialog('登记体重、食欲过盛（Hyperphagia）与 MC4R 日志',
        '<label class="fld"><span>日期 *</span><input name="loggedOn" type="date" value="' + today + '" required></label>' +
        '<label class="fld"><span>BMI Z-score (SD)</span><input name="bmiZScore" type="number" step="0.01"></label>' +
        '<label class="fld"><span>晨起空腹体重 (kg)</span><input name="weightKg" type="number" step="0.1"></label>' +
        '<label class="fld"><span>食欲过盛分级（0–3 级）</span><input name="hyperphagiaCaregiverGrade" type="number" min="0" max="3" value="1"></label>' +
        '<label class="fld"><span>Setmelanotide 医嘱日剂量 (mg，未用药留空)</span><input name="setmelanotideDoseMg" type="number" step="0.5"></label>' +
        '<label class="fld"><span>注射部位与皮肤色素观察</span><input name="injectionSkinNote"></label>' +
        '<label class="fld"><span>家庭膳食与行为笔记</span><input name="nutritionBehaviorNote"></label>',
        function (v) {
          var rec = { loggedOn: v.loggedOn || today, bmiZScore: v.bmiZScore !== '' ? Number(v.bmiZScore) : null, weightKg: v.weightKg !== '' ? Number(v.weightKg) : null, hyperphagiaCaregiverGrade: v.hyperphagiaCaregiverGrade !== '' ? Number(v.hyperphagiaCaregiverGrade) : 1, setmelanotideDoseMg: v.setmelanotideDoseMg !== '' ? Number(v.setmelanotideDoseMg) : null, injectionSkinNote: v.injectionSkinNote || '', nutritionBehaviorNote: v.nutritionBehaviorNote || '', org: '家长代记' }
          persistRecord('obesity_hyperphagia', rec, function (p) { p.obesityHyperphagiaLogs = [rec].concat(p.obesityHyperphagiaLogs || []) })
        })
      return
    }

    if (act === 'add-renal-bp') {
      openDialog('登记肾脏与儿童血压双轨日志',
        '<label class="fld"><span>日期 *</span><input name="loggedOn" type="date" value="' + today + '" required></label>' +
        '<label class="fld"><span>eGFR (mL/min/1.73m²)</span><input name="egfrVal" type="number" step="1"></label>' +
        '<label class="fld"><span>血肌酐 SCr (μmol/L)</span><input name="scrUmol" type="number" step="1"></label>' +
        '<label class="fld"><span>晨尿 uACR (mg/g)</span><input name="uacrMgMmol" type="number" step="0.1"></label>' +
        '<label class="fld"><span>收缩压 SBP (mmHg)</span><input name="sbpMmhg" type="number" step="1"></label>' +
        '<label class="fld"><span>舒张压 DBP (mmHg)</span><input name="dbpMmhg" type="number" step="1"></label>' +
        '<label class="fld"><span>纤毛肾脏分级（0–3 级）</span><input name="renalCiliumRiskGrade" type="number" min="0" max="3" value="1"></label>' +
        '<label class="fld"><span>肾脏超声与尿浓缩原话</span><input name="renalUsNote"></label>' +
        '<label class="fld"><span>血压与护肾医嘱原话</span><input name="bpProtectNote"></label>',
        function (v) {
          var rec = { loggedOn: v.loggedOn || today, egfrVal: v.egfrVal !== '' ? Number(v.egfrVal) : null, scrUmol: v.scrUmol !== '' ? Number(v.scrUmol) : null, uacrMgMmol: v.uacrMgMmol !== '' ? Number(v.uacrMgMmol) : null, sbpMmhg: v.sbpMmhg !== '' ? Number(v.sbpMmhg) : null, dbpMmhg: v.dbpMmhg !== '' ? Number(v.dbpMmhg) : null, renalCiliumRiskGrade: v.renalCiliumRiskGrade !== '' ? Number(v.renalCiliumRiskGrade) : 1, renalUsNote: v.renalUsNote || '', bpProtectNote: v.bpProtectNote || '', org: '家长代记' }
          persistRecord('renal_bp', rec, function (p) { p.renalBpLogs = [rec].concat(p.renalBpLogs || []) })
        })
      return
    }

    if (act === 'add-endocrine') {
      openDialog('登记内分泌糖脂与肝脏弹性随访',
        '<label class="fld"><span>日期 *</span><input name="assessedOn" type="date" value="' + today + '" required></label>' +
        '<label class="fld"><span>随访阶段</span><input name="careCycleText" required placeholder="如：半年内分泌与肝病联合随访"></label>' +
        '<label class="fld"><span>HbA1c (%)</span><input name="hba1cPct" type="number" step="0.1"></label>' +
        '<label class="fld"><span>甘油三酯 TG (mmol/L)</span><input name="tgMmol" type="number" step="0.01"></label>' +
        '<label class="fld"><span>肝硬度 LSM (kPa)</span><input name="liverStiffKpa" type="number" step="0.1"></label>' +
        '<label class="fld"><span>性腺与青春期发育原话</span><input name="gonadPubertyNote"></label>',
        function (v) {
          var rec = { assessedOn: v.assessedOn || today, careCycleText: v.careCycleText, hba1cPct: v.hba1cPct ? Number(v.hba1cPct) : null, tgMmol: v.tgMmol ? Number(v.tgMmol) : null, liverStiffKpa: v.liverStiffKpa ? Number(v.liverStiffKpa) : null, gonadPubertyNote: v.gonadPubertyNote || '', org: '家长代记' }
          persistRecord('endocrine_metabolic', rec, function (p) { p.endocrineMetabolicLogs = [rec].concat(p.endocrineMetabolicLogs || []) })
        })
      return
    }

    if (act === 'add-polydactyly') {
      openDialog('登记多指/趾术后康复与校园 IEP 支持',
        '<label class="fld"><span>日期 *</span><input name="loggedOn" type="date" value="' + today + '" required></label>' +
        '<label class="fld"><span>手足功能评分（0–100 分）</span><input name="handFootFuncScore" type="number" min="0" max="100"></label>' +
        '<label class="fld"><span>纯音平均听阈 PTA (dB HL)</span><input name="ptaDbHl" type="number" step="1"></label>' +
        '<label class="fld"><span>多指/趾术后步态与矫形鞋垫备注</span><input name="polydactylyHandFootNote"></label>' +
        '<label class="fld"><span>校园大字特教 IEP 支持备注</span><input name="cognitiveIepNote"></label>',
        function (v) {
          var rec = { loggedOn: v.loggedOn || today, handFootFuncScore: v.handFootFuncScore !== '' ? Number(v.handFootFuncScore) : null, ptaDbHl: v.ptaDbHl !== '' ? Number(v.ptaDbHl) : null, polydactylyHandFootNote: v.polydactylyHandFootNote || '', cognitiveIepNote: v.cognitiveIepNote || '' }
          persistRecord('polydactyly_rehab', rec, function (p) { p.polydactylyRehabLogs = [rec].concat(p.polydactylyRehabLogs || []) })
        })
      return
    }

    if (act === 'add-visit-prep') {
      openDialog('新增联合门诊待问问题',
        '<label class="fld"><span>问题内容 *</span><textarea name="content" rows="3" required placeholder="输入下次复诊想问眼科/儿科内分泌/儿肾医生的问题"></textarea></label>' +
        '<label class="fld"><span>关联来源</span><input name="sourceRef" placeholder="如：低视力辅具 / Setmelanotide 皮肤核对 / 尿蛋白随访"></label>',
        function (v) {
          var rec = { kind: 'question', content: v.content.trim(), sourceRef: v.sourceRef || '家长整理', addedOn: today, answeredOn: null, selectedForExport: true }
          persistRecord('visit_prep', rec, function (p) { p.visitPrep = (p.visitPrep || []).concat([rec]) })
        })
      return
    }

    if (act === 'add-feeling') {
      openDialog('写一条家长私密感受（严格三出口隔离）',
        '<label class="fld"><span>主题</span><input name="topic" placeholder="如：傍晚陪孩子下楼或拿到复查化验单时的心情"></label>' +
        '<label class="fld"><span>内容 *</span><textarea name="body" rows="3" required></textarea></label>',
        function (v) {
          var rec = { kind: 'feel', notedOn: today, topic: v.topic || '家长私密随记', body: v.body.trim(), author: '患儿家长', private: true }
          persistRecord('feeling', rec, function (p) { p.feelings = [rec].concat(p.feelings || []) })
        })
      return
    }

    if (act === 'add-med') {
      openDialog('登记在用药物医嘱原话',
        '<label class="fld"><span>药物名称 *</span><input name="name" required></label>' +
        '<label class="fld"><span>医嘱用法原话</span><input name="schedule" placeholder="如：按儿科内分泌/儿肾科处方原话照录"></label>' +
        '<label class="fld"><span>备注</span><input name="note"></label>',
        function (v) {
          var rec = { name: v.name.trim(), schedule: v.schedule || '', since: today, note: v.note || '' }
          persistRecord('med', rec, function (p) { p.meds = (p.meds || []).concat([rec]) })
        })
      return
    }

    if (act === 'add-doc') {
      openDialog('登记资料原件',
        '<label class="fld"><span>文件名称 *</span><input name="name" required placeholder="如：2026-11-28_眼科OCT与视野复查原件.pdf"></label>' +
        '<label class="fld"><span>资料类型</span><input name="docType" value="检查报告原件"></label>',
        function (v) {
          var rec = { name: v.name.trim(), docType: v.docType || '检查报告原件', docDate: today, state: '已登记' }
          persistRecord('doc', rec, function (p) { p.docs = [rec].concat(p.docs || []) })
        })
      return
    }

    if (act === 'add-hospital') {
      openDialog('登记就诊医院',
        '<label class="fld"><span>医院名称 *</span><input name="name" required></label>' +
        '<label class="fld"><span>科室</span><input name="dept" placeholder="如：遗传代谢科 / 眼科低视力门诊 / 儿肾科"></label>' +
        '<label class="fld"><span>门诊/联络备忘</span><input name="contact"></label>',
        function (v) {
          var rec = { name: v.name.trim(), dept: v.dept || '', contact: v.contact || '' }
          prof.hospitals = (prof.hospitals || []).concat([rec])
          render()
          if (window.BBS_LIVE_API) {
            fetch((window.BBS_API_BASE || '') + '/api/hospitals', {
              method: 'POST', headers: { 'content-type': 'application/json' },
              body: JSON.stringify({ profileKey: prof.id, name: rec.name, dept: rec.dept, contact: rec.contact })
            }).catch(function () {})
          }
          showToast('已登记就诊医院')
        })
      return
    }

    if (act === 'run-local-extract') {
      var txt = ($('#local-import-text') && $('#local-import-text').value) || ''
      if (!txt.trim()) { showToast('请先粘贴报告文本'); return }
      var found = []
      var lines = txt.split(/\r?\n/)
      var curDate = today
      lines.forEach(function (line) {
        var dm = line.match(/(\d{4}-\d{2}-\d{2})/)
        if (dm) curDate = dm[1]
        metricDefs().forEach(function (d) {
          var m = line.match(new RegExp('(?:' + d.key + '|' + shortTitleOf(d).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')\\s*[:：\\s]\\s*([+-]?\\d+(?:\\.\\d+)?)', 'i'))
          if (m) found.push({ metricCode: d.key, valueNum: Number(m[1]), unitRaw: d.unit, occurredAt: curDate, sourceText: line.trim() })
        })
      })
      state.lastImportCandidates = found
      render()
      showToast(found.length ? '本机抽取 ' + found.length + ' 条候选' : '未识别出 BBS 核心指标')
    }
  }

  function render() {
    var prof = currentProfile()
    var sel = $('#profile-select')
    if (sel) {
      sel.innerHTML = (data().profiles || []).map(function (p) {
        return '<option value="' + esc(p.id) + '"' + (p.id === prof.id ? ' selected' : '') + '>' + esc(p.name) + '</option>'
      }).join('')
    }
    var meta = $('#profile-meta')
    if (meta) meta.textContent = prof.tag || ''

    var nav = $('#nav')
    if (nav) {
      nav.innerHTML = NAV_ITEMS.map(function (item) {
        return '<button type="button" class="nav-btn' + (state.page === item.key ? ' active' : '') + '" data-nav="' + item.key + '"><span>' + esc(item.label) + '</span><small>' + esc(item.sub) + '</small></button>'
      }).join('')
    }

    var curNav = NAV_ITEMS[0]
    for (var i = 0; i < NAV_ITEMS.length; i++) if (NAV_ITEMS[i].key === state.page) curNav = NAV_ITEMS[i]
    if ($('#page-title')) $('#page-title').textContent = curNav.label
    if ($('#page-sub')) $('#page-sub').textContent = curNav.sub

    var curSub = state.sub[curNav.key] || curNav.subs[0].key
    var subtabs = $('#subtabs')
    if (subtabs) {
      subtabs.innerHTML = curNav.subs.map(function (s) {
        return '<button type="button" role="tab" class="subtab' + (curSub === s.key ? ' active' : '') + '" aria-selected="' + (curSub === s.key ? 'true' : 'false') + '" data-sub="' + s.key + '">' + esc(s.label) + '</button>'
      }).join('')
    }

    var main = $('#main')
    if (main) {
      if (state.page === 'dashboard') main.innerHTML = renderDashboard(prof, curSub)
      else if (state.page === 'metrics') main.innerHTML = renderMetrics(prof, curSub)
      else if (state.page === 'timeline') main.innerHTML = renderTimeline(prof, curSub)
      else if (state.page === 'treatment') main.innerHTML = renderTreatment(prof, curSub)
      else if (state.page === 'care') main.innerHTML = renderCare(prof, curSub)
      else if (state.page === 'trials') main.innerHTML = renderTrials(prof, curSub)
      else if (state.page === 'records') main.innerHTML = renderRecords(prof, curSub)
      else if (state.page === 'visits') main.innerHTML = renderVisits(prof, curSub)
    }
  }

  function bindEvents() {
    document.addEventListener('click', function (ev) {
      var navBtn = ev.target.closest('[data-nav]')
      if (navBtn) { state.page = navBtn.getAttribute('data-nav'); render(); return }

      var subBtn = ev.target.closest('[data-sub]')
      if (subBtn) { state.sub[state.page] = subBtn.getAttribute('data-sub'); render(); return }

      var flipCard = ev.target.closest('[data-flip]')
      if (flipCard) {
        var k = flipCard.getAttribute('data-flip')
        state.flipped[k] = !state.flipped[k]
        flipCard.classList.toggle('flipped', state.flipped[k])
        return
      }

      var scrBtn = ev.target.closest('[data-screen-item]')
      if (scrBtn) {
        var sid = scrBtn.getAttribute('data-screen-item')
        var sst = scrBtn.getAttribute('data-screen-state')
        state.screenOverride[currentProfile().id + '|' + sid] = sst
        render()
        showToast('已更新该共病筛查流程状态')
        return
      }

      var dot = ev.target.closest('[data-pin-metric]')
      if (dot) {
        var mk = dot.getAttribute('data-pin-metric'), idx = Number(dot.getAttribute('data-pin-idx'))
        var def = defOf(mk), rows = labsFor(currentProfile(), mk, state.range)
        if (def && rows[idx]) {
          state.pinnedPoint = { title: shortTitleOf(def), date: rows[idx].date, value: fmtNum(rows[idx].value, def.decimals), unit: def.unit, org: rows[idx].org }
          render()
        }
        return
      }

      var actBtn = ev.target.closest('[data-action]')
      if (actBtn) { handleAction(actBtn.getAttribute('data-action'), actBtn); return }
    })

    document.addEventListener('change', function (ev) {
      var t = ev.target
      if (t.id === 'profile-select') {
        state.profileId = t.value
        var prof = currentProfile()
        state.sel = (prof.dashKeys && prof.dashKeys.length) ? prof.dashKeys.slice() : ['BMI_ZSCORE', 'HYPERPHAGIA_CAREGIVER_GRADE', 'NIGHT_VISION_FIELD_GRADE', 'RENAL_CILIUM_RISK_GRADE']
        state.pinnedPoint = null
        render()
      } else if (t.id === 'chart-range') {
        state.range = t.value; render()
      } else if (t.id === 'toggle-episodes') {
        state.showEpisodes = t.checked; render()
      } else if (t.hasAttribute('data-pick-metric')) {
        var k = t.getAttribute('data-pick-metric')
        var idx = state.sel.indexOf(k)
        if (t.checked && idx < 0) state.sel.push(k)
        if (!t.checked && idx >= 0) state.sel.splice(idx, 1)
        render()
      } else if (t.id === 'trial-type') { state.trialPrefs.type = t.value; render()
      } else if (t.id === 'trial-region') { state.trialPrefs.region = t.value; render()
      } else if (t.id === 'trial-subtype') { state.trialPrefs.subtype = t.value; render() }
    })

    document.addEventListener('input', function (ev) {
      if (ev.target.id === 'trial-kw') { state.trialPrefs.keyword = ev.target.value; render() }
    })

    if ($('#btn-theme')) $('#btn-theme').onclick = function () {
      state.themeIdx = (state.themeIdx + 1) % THEMES.length
      document.documentElement.setAttribute('data-theme', THEMES[state.themeIdx])
    }
    if ($('#btn-font')) $('#btn-font').onclick = function () {
      state.largeFont = !state.largeFont
      document.documentElement.classList.toggle('large-font', state.largeFont)
    }
    if ($('#btn-menu')) $('#btn-menu').onclick = function () {
      var sb = $('#sidebar'); if (sb) sb.classList.toggle('open')
    }
    if ($('#agent-toggle')) $('#agent-toggle').onclick = function () {
      var p = $('#agent-pane'); if (p) p.classList.toggle('collapsed')
    }
    if ($('#btn-agent-close')) $('#btn-agent-close').onclick = function () {
      var p = $('#agent-pane'); if (p) p.classList.add('collapsed')
    }
    if ($('#btn-agent-send')) $('#btn-agent-send').onclick = function () {
      var inp = $('#agent-input'), body = $('#agent-body')
      if (!inp || !body || !inp.value.trim()) return
      var txt = inp.value.trim()
      body.innerHTML += '<div class="agent-msg user">' + esc(txt) + '</div>' +
        '<div class="agent-msg bot">（演示模式）已收到脱敏复诊草稿；在 DSH Desktop 宿主态中，右侧将直接承接原生 AI 对话引擎。</div>'
      inp.value = ''
      body.scrollTop = body.scrollHeight
    }
    if ($('#dialog-close')) $('#dialog-close').onclick = function () { $('#dialog').close() }
    if ($('#dialog-cancel')) $('#dialog-cancel').onclick = function () { $('#dialog').close() }
  }

  window.BBS_APP = {
    info: APP_INFO,
    state: state,
    render: render
  }

  document.addEventListener('DOMContentLoaded', function () {
    bindEvents()
    render()
  })
})()


/* ── 开发版/宿主态数据源（scripts/migrate-public.mjs 注入点；原型无此块）── */
;(function () {
  var apiBase = "__API_BASE__"
  if (location.protocol === 'file:') return
  if (window.parent !== window) {
    var dieIds = ['agent-pane', 'agent-splitter', 'agent-toggle']
    for (var i = 0; i < dieIds.length; i++) {
      var dead = document.getElementById(dieIds[i])
      if (dead && dead.parentNode) dead.parentNode.removeChild(dead)
    }
  }
  window.BBS_API_BASE = apiBase
  fetch(apiBase + '/api/bootstrap').then(function (r) {
    if (!r.ok) throw new Error('HTTP ' + r.status)
    return r.json()
  }).then(function (b) {
    if (!b || !Array.isArray(b.profiles) || !b.profiles.length || b.TODAY == null) throw new Error('bootstrap 形状不符')
    window.BBS_LIVE_API = true
    window.DEMO_DATA.TODAY = b.TODAY
    window.DEMO_DATA.profiles = b.profiles
    if (Array.isArray(b.METRIC_DEFS) && b.METRIC_DEFS.length) window.DEMO_DATA.METRIC_DEFS = b.METRIC_DEFS
    if (Array.isArray(b.METRIC_GROUPS) && b.METRIC_GROUPS.length) window.DEMO_DATA.METRIC_GROUPS = b.METRIC_GROUPS
    var app = window.BBS_APP
    if (app && app.render) {
      app.state.profileId = b.profiles[0].id
      app.render()
    }
  }).catch(function (e) {
    console.warn('[bbspal] bootstrap 不可用，继续使用演示数据：', String((e && e.message) || e))
  })
  fetch(apiBase + '/api/trials').then(function (r) {
    return r.ok ? r.json() : null
  }).then(function (t) {
    if (t && Array.isArray(t.records) && t.records.length && window.BBS_APP) {
      window.BBS_APP.state.trialRecords = t.records
      if (t.total) window.BBS_APP.state.trialSnapshotTotal = t.total
      if (window.BBS_APP.state.page === 'trials') window.BBS_APP.render()
    }
  }).catch(function () {})
})()
