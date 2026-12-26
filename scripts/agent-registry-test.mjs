import assert from 'node:assert/strict'
import { AGENT_KEYS, getAgentRegistration, evaluateAgentReadiness } from '../workers/agent-registry.ts'

assert.deepEqual(AGENT_KEYS, ['intake_router', 'scheduler', 'inspection_quality', 'office_copilot'])

const intake = getAgentRegistration('intake_router')
assert.equal(intake.agentKey, 'intake_router')
assert.equal(intake.implemented, true)
assert.equal(intake.entryPoint, '/api/cron/intake-router')
assert.equal(intake.heartbeatSource, 'app/api/cron/intake-router/route.ts')

const quality = getAgentRegistration('inspection_quality')
assert.equal(quality.implemented, true)
assert.match(quality.entryPoint, /inspection-quality/)

const office = getAgentRegistration('office_copilot')
assert.equal(office.implemented, true)
assert.equal(office.entryPoint, '/api/cron/office-copilot')
assert.equal(office.heartbeatSource, 'app/api/cron/office-copilot/route.ts')

const now = '2026-11-03T20:00:00.000Z'
assert.deepEqual(
  evaluateAgentReadiness(quality, { status: 'healthy', last_seen_at: '2026-11-03T19:59:00.000Z' }, now, 5 * 60 * 1000),
  { ready: true, reason: 'healthy' },
)
assert.deepEqual(
  evaluateAgentReadiness(quality, { status: 'healthy', last_seen_at: '2026-11-03T19:00:00.000Z' }, now, 5 * 60 * 1000),
  { ready: false, reason: 'heartbeat_stale' },
)
assert.deepEqual(
  evaluateAgentReadiness(intake, { status: 'healthy', last_seen_at: '2026-11-03T19:59:00.000Z' }, now, 5 * 60 * 1000),
  { ready: true, reason: 'healthy' },
)
assert.deepEqual(
  evaluateAgentReadiness(quality, { status: 'healthy', last_seen_at: '2026-11-02T19:00:00.000Z' }, now),
  { ready: true, reason: 'healthy' },
  'daily worker should remain ready within the 26-hour heartbeat window',
)
assert.deepEqual(
  evaluateAgentReadiness(quality, { status: 'healthy', last_seen_at: '2026-11-02T17:00:00.000Z' }, now),
  { ready: false, reason: 'heartbeat_stale' },
  'daily worker should become stale beyond the 26-hour heartbeat window',
)
assert.deepEqual(
  evaluateAgentReadiness(quality, { status: 'stopped', last_seen_at: now }, now, 5 * 60 * 1000),
  { ready: false, reason: 'worker_stopped' },
)
console.log('agent-registry-test: PASS')
