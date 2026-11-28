/**
 * MinerU 六部件（Bardet-Biedl 综合征 · 小纤毛宝 BbsPal 版）：
 * 导入 → 队列 → 解析 → 候选（in_use=0）→ 人工核对入库 → 重复冲突分流。
 * Token 解析严格遵守「密钥文件先于环境变量」优先级；不落数据库、不进日志。
 */
import { readFileSync as readFileSyncFn, writeFileSync as writeFileSyncFn, mkdirSync, chmodSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { readZip } from '../lib/zip.js'

export const MINERU_TOKEN_URL = 'https://mineru.net/apiManage/token'
export const SECRETS_FILE = '.secrets/mineru-token'

export function defaultTokenFile() {
  return join(homedir(), '.bbs-workbench', 'mineru-token')
}

export function resolveToken({ readFileFn, env, tokenFile } = {}) {
  return resolveMineruToken({ readFileFn, env, tokenFile })
}

export function resolveMineruToken({ readFileFn, env, tokenFile } = {}) {
  const read = readFileFn || ((p) => { try { return readFileSyncFn(p, 'utf8') } catch { return null } })
  const secretFile = tokenFile || defaultTokenFile()
  const fromFile = read(secretFile)
  if (fromFile && typeof fromFile === 'string' && fromFile.trim()) return { source: 'file', token: fromFile.trim() }
  const fromEnv = env?.MINERU_TOKEN ?? process.env.MINERU_TOKEN
  if (fromEnv && String(fromEnv).trim()) return { source: 'env', token: String(fromEnv).trim() }
  return null
}

export function saveMineruToken(token, { writeFileFn, tokenFile } = {}) {
  const t = String(token || '').trim()
  if (!t) return { saved: false, reason: 'empty-token' }
  if (t.length > 4096) return { saved: false, reason: 'token-too-long' }
  const file = tokenFile || defaultTokenFile()
  const write = writeFileFn || ((p, s) => {
    mkdirSync(join(file, '..'), { recursive: true })
    writeFileSyncFn(p, s, 'utf8')
    try { chmodSync(p, 0o600) } catch { /* 权限收紧失败不阻塞 */ }
    return true
  })
  write(file, t)
  return { saved: true, path: file }
}

export function importFiles(files, { maxBytes = 50 * 1024 * 1024 } = {}) {
  const supported = ['.txt', '.md', '.csv', '.pdf', '.png', '.jpg', '.jpeg', '.webp', '.docx', '.xlsx']
  const accepted = []
  const rejected = []
  for (const f of files || []) {
    const name = String(f?.name || '')
    const ext = name.slice(name.lastIndexOf('.')).toLowerCase()
    if (!supported.includes(ext)) rejected.push({ name, reason: 'unsupported-type' })
    else if ((f?.size ?? 0) > maxBytes) rejected.push({ name, reason: 'too-large' })
    else accepted.push({ name, ext, size: f?.size ?? null, localOnly: ['.txt', '.md', '.csv'].includes(ext) })
  }
  return { batchId: 'batch-' + Date.now().toString(36), accepted, rejected }
}

export function enqueue(batch) {
  const jobs = (batch?.accepted || []).map((f, i) => ({
    jobId: `${batch.batchId}-${i}`,
    file: f.name,
    channel: f.localOnly ? 'local' : 'mineru-cloud',
    status: f.localOnly ? 'ready' : 'queued',
  }))
  return { batchId: batch?.batchId ?? null, jobs }
}

export function parseJob(job, { token } = {}) {
  if (job.channel === 'mineru-cloud' && !token) {
    return { ...job, status: 'needsSetup', reason: 'MINERU_TOKEN 未配置（设置页填 Token 后启用云解析）', tokenUrl: MINERU_TOKEN_URL }
  }
  return { ...job, status: job.status === 'ready' || token ? 'parsing' : job.status }
}

const NUM = /^[<>≥≤+-]?\s*\d+(?:\.\d+)?$/

export const METRIC_DICT = [
  { code: 'BCVA_LOGMAR', names: ['最佳矫正视力', 'BCVA', 'logMAR', 'BCVA_LOGMAR'] },
  { code: 'VISUAL_FIELD_MD', names: ['视野平均缺损', '自动视野MD', '视野MD', 'VISUAL_FIELD_MD'] },
  { code: 'OCT_CMT', names: ['黄斑中心凹视网膜厚度', '黄斑中心厚度', 'OCT厚度', 'OCT_CMT'] },
  { code: 'NIGHT_VISION_FIELD_GRADE', names: ['暗适应夜盲与视野受限照护分级', '夜盲与视野分级', '夜盲分级', 'NIGHT_VISION_FIELD_GRADE'] },
  { code: 'BMI_ZSCORE', names: ['BMI Z-score', 'BMI Z值', 'BMI_ZSCORE'] },
  { code: 'WEIGHT_KG', names: ['清晨空腹体重', '晨起空腹体重', '体重', 'WEIGHT_KG'] },
  { code: 'WAIST_HEIGHT_RATIO', names: ['腰围身高比', 'WHtR', 'WAIST_HEIGHT_RATIO'] },
  { code: 'HYPERPHAGIA_CAREGIVER_GRADE', names: ['照护者食欲过盛与觅食行为分级', '食欲过盛分级', 'HYPERPHAGIA_CAREGIVER_GRADE'] },
  { code: 'SETMELANOTIDE_ADHERENCE_PCT', names: ['塞美拉肽医嘱执行率', 'Setmelanotide依从率', 'SETMELANOTIDE_ADHERENCE_PCT'] },
  { code: 'HUNGER_VAS_SCORE', names: ['日间最高饥饿感评分', '饥饿感VAS', 'HUNGER_VAS_SCORE'] },
  { code: 'EGFR_ML_MIN', names: ['估算肾小球滤过率', 'eGFR', 'EGFR_ML_MIN'] },
  { code: 'SERUM_CREATININE', names: ['血清肌酐', '血肌酐', 'SCr', 'SERUM_CREATININE'] },
  { code: 'URINE_ACR', names: ['晨尿白蛋白/肌酐比值', '尿白蛋白/肌酐比', 'uACR', 'UACR', 'URINE_ACR'] },
  { code: 'RENAL_CILIUM_RISK_GRADE', names: ['肾脏超声结构与尿浓缩随访分级', '纤毛肾脏分级', 'RENAL_CILIUM_RISK_GRADE'] },
  { code: 'SBP_MMHG', names: ['收缩压', 'SBP', 'SBP_MMHG'] },
  { code: 'DBP_MMHG', names: ['舒张压', 'DBP', 'DBP_MMHG'] },
  { code: 'HBA1C_PCT', names: ['糖化血红蛋白', 'HbA1c', 'HBA1C_PCT'] },
  { code: 'HOMA_IR', names: ['胰岛素抵抗指数', 'HOMA-IR', 'HOMA_IR'] },
  { code: 'TRIGLYCERIDES', names: ['空腹甘油三酯', '甘油三酯', 'TG', 'TRIGLYCERIDES'] },
  { code: 'ALT_UL', names: ['丙氨酸氨基转移酶', 'ALT', 'ALT_UL'] },
  { code: 'LIVER_STIFFNESS_KPA', names: ['肝脏瞬时弹性成像硬度值', '肝脏弹性硬度', '肝硬度', 'LSM', 'LIVER_STIFFNESS_KPA'] },
  { code: 'HEIGHT_CM', names: ['立位身高', '身高', 'HEIGHT_CM'] },
  { code: 'HAND_FOOT_FUNC_SCORE', names: ['多指/趾术后手足功能评分', '手足功能评分', 'HAND_FOOT_FUNC_SCORE'] },
  { code: 'PTA_DB_HL', names: ['纯音平均听阈', '平均听阈', 'PTA', 'PTA_DB_HL'] },
  { code: 'LOW_VISION_REHAB_HOURS', names: ['低视力与特教康复时长', '低视力康复时长', 'LOW_VISION_REHAB_HOURS'] },
]

export function parseLocalText(text, { dateHint } = {}) {
  const out = []
  let currentDate = dateHint ?? null
  const lines = String(text || '').split(/\r?\n/)
  for (const raw of lines) {
    const line = raw.trim()
    if (!line) continue
    const dm = line.match(/(\d{4}[-/年]\d{1,2}[-/月]\d{1,2})/)
    if (dm) {
      const parts = dm[1].replace(/年|月|\//g, '-').replace(/日/g, '').split('-')
      currentDate = `${parts[0]}-${parts[1].padStart(2, '0')}-${parts[2].padStart(2, '0')}`
    }
    for (const entry of METRIC_DICT) {
      let matchedLine = false
      for (const name of entry.names) {
        const re = new RegExp('(?:^|\\s|｜|\\|)' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*[:：\\s]\\s*([<>≥≤+-]?\\s*\\d+(?:\\.\\d+)?)\\s*([a-zA-Z/\\u4e00-\\u9fa5%·°⁹²μµ]+)?', 'i')
        const m = line.match(re)
        if (m && NUM.test(m[1])) {
          out.push({
            code: entry.code,
            matchedName: name,
            date: currentDate,
            valueText: m[1].trim(),
            unit: (m[2] || '').trim() || null,
            kind: 'metric',
          })
          matchedLine = true
          break
        }
      }
      if (matchedLine) break
    }
  }
  return out
}

export function extractObservationCandidates(text, dateHint = null) {
  return parseLocalText(text, { dateHint }).map((c) => {
    const num = Number(c.valueText.replace(/[<>≥≤\s]/g, ''))
    return {
      sourceLocator: `line:${c.matchedName}`,
      confidence: 0.9,
      payload: {
        metricCode: c.code,
        valueNum: num,
        valueRaw: c.valueText,
        comparator: /[<>≥≤]/.test(c.valueText) ? (c.valueText.includes('<') ? '<' : '>') : '=',
        unitRaw: c.unit,
        occurredAt: c.date ?? dateHint ?? null,
        sourceText: `${c.matchedName} ${c.valueText}${c.unit ? ' ' + c.unit : ''}`,
      },
    }
  }).filter((c) => Number.isFinite(c.payload.valueNum))
}

export function toCandidates(parsed) {
  return (parsed || []).map((c) => ({ ...c, inUse: 0 }))
}

export function describeMineruFailure(error) {
  const status = error?.status ?? error?.httpStatus ?? null
  if (status === 401 || status === 403) return { kind: 'AUTH', message: `Token 无效或已过期，请前往 ${MINERU_TOKEN_URL} 重新获取` }
  if (status === 429) return { kind: 'QUOTA', message: 'MinerU 配额受限，请稍后重试或更换 Token' }
  return { kind: 'NETWORK', message: String(error?.message || error || '云解析失败') }
}

export async function extractWithMineru(bytes, ext, { token, fetchImpl = globalThis.fetch } = {}) {
  if (!token) {
    const err = new Error(`缺少 MinerU Token，请先前往 ${MINERU_TOKEN_URL} 申请并在设置页保存`)
    err.kind = 'NO_TOKEN'
    throw err
  }
  if (typeof fetchImpl !== 'function') throw new Error('当前运行时缺少 fetch 实现')
  if (ext === '.zip') {
    const zip = readZip(bytes)
    const mdName = zip.names.find((n) => n.endsWith('.md'))
    if (mdName) return { markdown: zip.text(mdName) }
  }
  const err = new Error('当前为离线/本机环境，未发起外部云上传；请确认网络与 Token 后在客户端触发解析')
  err.kind = 'OFFLINE'
  throw err
}
