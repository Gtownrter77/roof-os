import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { resolve, dirname } from 'node:path'
import vm from 'node:vm'
import ts from 'typescript'
import { creationApprovalFields, rollbackFailure } from '../lib/estimates/creation-safety.ts'

function loadEstimateModule(path) {
  const filename = resolve(path)
  const module = { exports: {} }
  const nativeRequire = createRequire(filename)
  const code = ts.transpileModule(readFileSync(filename, 'utf8'), {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
  }).outputText
  const require = (name) => {
    if (name === './estimate-types') return { computeEstimateTotals: () => { throw new Error('unpriced path must not calculate totals') } }
    if (name === '../ai/local-vision.mjs') return { getOllamaVisionModel: () => null }
    if (name.startsWith('.')) return loadEstimateModule(resolve(dirname(filename), name + '.ts'))
    return nativeRequire(name)
  }
  vm.runInThisContext(`(function(require,module,exports){${code}\n})`, { filename })(require, module, module.exports)
  return module.exports
}

const { generateEstimateFromMeasurements } = loadEstimateModule('lib/estimates/ai-estimate.ts')

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8')
const USER = '55555555-5555-4555-8555-555555555555'
const NOW = '2026-11-22T12:00:00.000Z'

// An admin who creates an approved estimate must also record who approved it,
// when, and the completed self lock. Otherwise downstream gates reject the
// estimate even though its status says approved.
const approved = creationApprovalFields('approved', USER, NOW)
assert.equal(approved.approved_by, USER)
assert.equal(approved.approved_at, NOW)
assert.deepEqual(approved.approval_tags, [{ step: 'self', layer: 'admin', user_id: USER, tagged_at: NOW }])
const draft = creationApprovalFields('draft', USER, NOW)
assert.equal(draft.approved_by, null)
assert.equal(draft.approved_at, null)
assert.deepEqual(draft.approval_tags, [])
assert.equal(creationApprovalFields('approved', USER, 'bad-clock'), null, 'invalid clocks must fail closed')

// A failed compensating delete must never be silently swallowed: the caller
// needs the orphan estimate id for cleanup and an honest error.
const lineError = 'line item insert failed'
assert.deepEqual(rollbackFailure('est-1', null, lineError), { error: 'Could not create estimate line items.', detail: lineError })
const failedRollback = rollbackFailure('est-1', { message: 'delete blocked' }, lineError)
assert.match(failedRollback.error, /needs operator cleanup/, 'rollback failure must be operator-visible')
assert.match(failedRollback.detail, /est-1/, 'orphan id must be reported')

const route = read('../app/api/estimates/route.ts')
assert.match(route, /creationApprovalFields\(status, user\.id, nowIso\)/, 'POST must build approval fields from a single clock')
assert.match(route, /\.\.\.approvalFields/, 'approval fields must be included in the insert payload')
assert.match(route, /rollbackFailure\(/, 'POST must use the honest rollback helper')
assert.match(route, /const \{ error: rollbackError \} = await supabase/, 'the compensating delete error must be captured')
assert.match(route, /if \(status === 'approved'\)/, 'admin approval authority is still required')

const estimateGenerator = read('../lib/estimates/ai-estimate.ts')
assert.ok(estimateGenerator.includes('pricingAvailable: false'), 'unimplemented price-book generation must state that pricing is unavailable')
assert.ok(estimateGenerator.includes('No price book pricing is applied'), 'generated items must explain their unpriced state')
const previousLlamaFlag = process.env.LLAMA_AGENT_ENABLED
try {
  delete process.env.LLAMA_AGENT_ENABLED
  const generated = await generateEstimateFromMeasurements({
    roofSquares: 20, gutterLf: 120, ridgeLf: 40, hipLf: 0, valleyLf: 0,
    pitch: '4:12', stories: 1, roofStyle: 'gable', roofMaterial: 'shingle', layers: 1,
    hasDripEdge: true, hasIceWaterShield: true,
  }, 'owner-price-book')
  assert.equal(generated.pricingAvailable, false)
  assert.ok(generated.lineItems.length > 0, 'quantity takeoff can still be generated')
  assert.ok(generated.lineItems.every((item) => item.unit_cost === null && item.line_total === null), 'unpriced quantities never carry fabricated costs')
  assert.deepEqual(generated.totals, { material: null, labor: null, subtotal: null, tax: null, total: null }, 'unpriced estimate has no bid totals')
  assert.ok(generated.warnings.some((warning) => /price book/i.test(warning)), 'price-book limitation is explicit')
} finally {
  if (previousLlamaFlag === undefined) delete process.env.LLAMA_AGENT_ENABLED
  else process.env.LLAMA_AGENT_ENABLED = previousLlamaFlag
}

console.log('estimate-creation-safety-test: PASS (approval metadata, honest rollback, and quantity-only estimates without fabricated prices)')
