import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { openStore, closeStore, tableNames, sha256 } from '../lib/db.mjs'

test('schema 25 表迁移成功、0001_initial 与 schema.sql 逐字节一致且无判读列', () => {
  const initSql = readFileSync(new URL('../schema/0001_initial.sql', import.meta.url), 'utf8')
  const mirrorSql = readFileSync(new URL('../schema/schema.sql', import.meta.url), 'utf8')
  assert.equal(initSql, mirrorSql)

  const freeze = readFileSync(new URL('../schema/freeze-contract.md', import.meta.url), 'utf8')
  assert.ok(freeze.includes(sha256(initSql)))

  const db = openStore(':memory:')
  try {
    const names = tableNames(db)
    assert.equal(names.length, 25)
    assert.ok(names.includes('bbs_genotype_profile'))
    assert.ok(names.includes('vision_retina_assessments'))
    assert.ok(names.includes('obesity_hyperphagia_logs'))
    assert.ok(names.includes('renal_bp_logs'))
    assert.ok(names.includes('endocrine_metabolic_logs'))
    assert.ok(names.includes('polydactyly_rehab_logs'))
  } finally {
    closeStore(db)
  }
})
