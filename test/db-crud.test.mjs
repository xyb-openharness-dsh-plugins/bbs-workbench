import test from 'node:test'
import assert from 'node:assert/strict'
import { openStore, closeStore, seedDemoData, readBootstrap, createSubject, deleteSubject, addRecord, saveHospital } from '../lib/db.mjs'

test('SQLite 演示播种、建档、新增 BBS 记录与删档闭环', () => {
  const db = openStore(':memory:')
  try {
    const seeded = seedDemoData(db)
    assert.equal(seeded.skipped, false)
    assert.equal(seeded.profiles, 2)

    const boot = readBootstrap(db)
    assert.equal(boot.METRIC_GROUPS.length, 9)
    assert.ok(boot.METRIC_DEFS.length >= 22)
    assert.equal(boot.profiles[0].id, 'profile-a')
    assert.ok(boot.profiles[0].name.includes('陈小宇'))
    assert.ok(boot.profiles[1].name.includes('周小涵'))
    assert.ok(boot.profiles[0].bbsRecord.geneVariantText.includes('BBS1'))
    assert.ok(boot.profiles[1].bbsRecord.geneVariantText.includes('BBS10'))

    const dotsKeys = boot.METRIC_DEFS.filter((m) => m.chartMode === 'dots').map((m) => m.key).sort()
    assert.deepEqual(dotsKeys, ['HYPERPHAGIA_CAREGIVER_GRADE', 'NIGHT_VISION_FIELD_GRADE', 'RENAL_CILIUM_RISK_GRADE'])

    const created = createSubject(db, { name: '林小朗', ageYears: 6, tag: 'BBS1 · 家长代记', geneVariantText: 'BBS1 c.1169T>G', bbsSubtypeText: 'Bardet-Biedl 综合征' })
    assert.equal(created.ok, true)

    const r1 = addRecord(db, { kind: 'lab', profileKey: created.profileKey, payload: { metricKey: 'BMI_ZSCORE', value: 2.85, unit: 'SD' } })
    assert.equal(r1.ok, true)
    const r2 = addRecord(db, { kind: 'treatment', profileKey: created.profileKey, payload: { courseKind: 'mc4r_setmelanotide_sc', title: 'Setmelanotide 1mg qd 导入', startDate: '2026-11-20' } })
    assert.equal(r2.ok, true)
    const r3 = addRecord(db, { kind: 'obesity_hyperphagia', profileKey: created.profileKey, payload: { bmiZScore: 2.85, weightKg: 34.2, hyperphagiaCaregiverGrade: 2, setmelanotideDoseMg: 1.0 } })
    assert.equal(r3.ok, true)
    const r4 = saveHospital(db, { profileKey: created.profileKey, name: '儿童医学中心', dept: '遗传代谢与眼科低视力门诊' })
    assert.equal(r4.ok, true)

    const del = deleteSubject(db, created.profileKey)
    assert.equal(del.ok, true)
  } finally {
    closeStore(db)
  }
})
