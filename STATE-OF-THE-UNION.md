## Current evidence snapshot — 2026-12-26 UTC

**Repository source base reviewed:** `5253ad80bcceda971993e7d7e5de29afe2a6d26a`. Local remediation changes are uncommitted and not present on GitHub `main` or the live deployment.

**Local verification:** typecheck, production build, production dependency audit (`--omit=dev`), and the official `test:all` gate passed. The latter ran 192 registered test gates plus four build/release checks. Runtime smoke and real two-workspace isolation remain unverified because their environment prerequisites were not configured.

**Live evidence:** the site was reachable. The 2026-12-26 04:15 UTC `/api/status` response reported two configured workers, both stale; text AI selected default loopback Ollama; vision was not configured. This status and public route reachability do not prove authenticated product workflows. The deployed Git SHA, worker recovery, live AI inference, provider execution, and authenticated CRUD remain unverified.

**Boundary:** no production database, worker, provider secret, Vercel setting, or deployment was changed in this local remediation pass. Commercial status has not been rechecked; do not treat dated sales statements below as current facts.

---

## Historical snapshot — 2026-11-11 (not current evidence)

**Commercial stage:** pre-sales. ROOF/OS has sold **zero copies** and has **zero paid customers**. One prospective evaluator is considering a proof of concept (POC); this is not a sale or a confirmed production deployment. Do not report invented sales, subscriptions, revenue, or customer counts.

**Repository:** `Gtownrter77/roof-os` is private. Current main baseline: `85ce0e9561517c63d3561fc84b99e28592bd8c64`.

**Open engineering work:** PR #443 repairs onboarding profile/workspace error handling; PR #444 repairs APK certificate fingerprint parsing; PR #445 reduces duplicate CI runner consumption. All three are open and unmerged.

**CI status:** GitHub-hosted jobs currently fail before any step starts (`runner_id: 0`, no runner name, empty steps), including a minimal runner-allocation smoke test. The current evidence does not identify the exact GitHub account-level cause. Do not label these as application test failures or infer a billing cause without account usage evidence.

**CI efficiency finding:** at least 816 workflow runs occurred on 2026-11-09: 120 successful, 338 failed, and 358 cancelled across workflows. The CI workflow ran the full multi-job suite on both feature-branch pushes and pull-request events. PR #445 removes the redundant feature-branch push run. Field dependency consistency is enforced by `npm ci` against the committed `apps/field/package-lock.json` during PR CI; no workflow writes generated lockfile commits back to contributor branches. The `preview-build` job no longer installs `apps/field` dependencies because root `tsconfig.json` excludes `apps` and that job only builds/type-checks the web app.

**Production and billing boundary:** no production data, migrations, deployment, billing settings, repository visibility, secrets, permissions, or branch protections were changed in this repair pass. The optional scheduled GitHub Actions workflow runs in a private repository and may consume included or billable Actions minutes; the earlier documentation describing it as free/public is stale.

**Evidence boundary:** PR #443 and #444 remain unmerged and full CI is unverified because runners are not being allocated. No production release, APK device test, or commercial sale is claimed.

---

## 2026-10-21 current repair checkpoint

Current merged main is `b6520da825cb31cf538894fbfc44c87a38a752c3` after PR #288 and passing post-merge CI. The active branch `repair/next-ten-release-evidence` is source-only and adds staging migration verification, invitation recovery, field-app recovery controls, cron heartbeat evidence, and release contracts. Authenticated production CRUD, live schema parity, two-workspace isolation, physical-device behavior, worker runtime, backup/restore, provider execution, and Vercel deployment evidence remain separately unverified. The feature shortlist is documented separately and is not a claim of shipped functionality.

## 2026-10-05 final synchronized checkpoint

**Runtime source baseline:** `5144836fbc0a949d94cce5e444cd8432dc7c990f`

The current main includes the verified integrity cleanup, the three UI loose-end fixes, and the AI-report authority hardening. The AI screen no longer fabricates a report from browser-entered text; it routes to the persisted photo-estimate workflow and is covered by a regression contract. The CI suite also now registers the existing invoice live-data regression command, which had been present as a test file but missing from package scripts.

**Three-level repository evidence:** the latest merged AI-authority change passed web, mobile, preview-build, migration-safety, build, typecheck, release, security, and the full regression suite, including the AI-report and invoice-live-data checks.

**Vercel boundary:** the current main commit has a Vercel status of **failure due to the account build-rate limit**. This is a platform deployment constraint, not a code-test pass. Production deployment is therefore not marked verified.

**Authority boundary:** AI observations remain non-authoritative. Technician verification, source attribution, required signatures, and manager approval remain mandatory before a Golden Report is customer-ready.

## 2026-10-05 synchronized repository checkpoint

**Current main:** `d72f734f616352e1ba38691bafcd1e82b07ae428`

This checkpoint supersedes older documentation snapshots. The current main now includes the latest integrity cleanup plus three additional verified loose-end fixes: building-code guidance requires a locality lookup before production guidance, workspace switching surfaces authentication/membership/request failures instead of silently failing, and lead CSV export neutralizes spreadsheet formula injection.

**Authority boundary:** AI observations remain non-authoritative. Technician verification, source attribution, required signatures, and manager approval remain mandatory before a Golden Report is customer-ready.

**Production boundary:** GitHub merge and CI evidence are not proof of a successful Vercel production deployment or live provider execution. Those remain separately evidence-gated.

# ROOF/OS State of the Union — 2026-10-02

**Repository:** `Gtownrter77/roof-os`  
**Production:** https://roof-os-lemon.vercel.app  
**Current `main`:** `f29981076c23b7a289b579c2852c916be368325e`  
**Active hardening branch:** `backend/production-hardening-20261002`  
**Supabase project:** `xksumagfbegdlapwysps`

## Executive state

ROOF/OS has a real office workflow with Supabase-backed persistence, workspace-aware authorization, inspection/reporting foundations, pricing configuration, automation infrastructure, and an AI receptionist surface.

The latest verified engineering work is a **receptionist workspace/tenant-isolation hardening pass**. That scope is complete at the code and production-database level. The application deployment itself was not changed by that pass.

This document separates verified behavior from broader product work that remains incomplete or unproven.

## Evidence standard

- **VERIFIED:** exercised and observed with supporting repository, CI, or live-database evidence.
- **PARTIAL:** implemented in meaningful layers, but an end-to-end proof is still missing.
- **BLOCKED:** required external access is unavailable.
- **NOT IMPLEMENTED:** absent or remains experimental.

## Current repository and release state

- Current `main` is `f29981076c23b7a289b579c2852c916be368325e`.
- That main commit adds explicit prototype disclosures for `/chat`, `/notifications`, and `/status`.
- The active hardening branch has been reconciled with that latest main baseline and contains the intended seven receptionist-hardening files on top of it.
- PR #72 remains open: https://github.com/Gtownrter77/roof-os/pull/72
- No automatic merge has been performed.

## Receptionist hardening — VERIFIED

The following boundaries are implemented and verified:

| Area | Status | Evidence |
|---|---|---|
| Receptionist lead lookup/creation | **VERIFIED** | Workspace + owner scoping; owner membership validated; new leads carry workspace ID. |
| Stripe payment-link authorization | **VERIFIED** | Authenticated user + workspace-admin check before provider action; ledger operations use authenticated client. |
| Twilio outbound voice | **VERIFIED** | Workspace-admin gate before provider action; optional lead ID is workspace-validated. |
| Twilio outbound SMS | **VERIFIED** | Workspace-admin gate before provider action; optional lead ID is workspace-validated. |
| Twilio session lookup | **VERIFIED** | Session query explicitly scoped by workspace. |
| Appointment booking RPC | **VERIFIED** | Workspace-local creator/lead checks; empty search path; worker-only execution. |
| `leads.workspace_id` | **VERIFIED** | Production column is NOT NULL; 0/2 leads missing workspace ID. |
| Cross-workspace negative cases | **VERIFIED** | Creator/lead mismatch attempts rejected; no test rows remained. |
| Production relationship integrity | **VERIFIED** | Zero observed mismatches across receptionist events, appointments, leads, invoices, payment links, and payment/lead relationships. |

### CI

The latest hardening validation before the newest main-sync/documentation checkpoint was CI run **#567**, which completed successfully for:

- web
- mobile
- preview-build
- migration-safety

A new CI result is the final validation of the fully synchronized branch after the current main update.

## Production database — VERIFIED

Migration `receptionist_workspace_integrity` was applied to production on **2026-10-02**.

Live checks found:

- 2 workspaces.
- 2 workspace-member records.
- 2 leads, all assigned to workspace 1.
- Workspace 2 sees 0 leads under authenticated simulation.
- Each owner is admin only in their own workspace.
- No receptionist sessions visible in the simulated workspaces.
- Booking RPC: anonymous/authenticated execution denied; service-role execution allowed.
- Cross-workspace booking attempts denied.
- No test data leaked into production.

## Broader product state

### Real / substantially implemented

- Supabase authentication and workspace model.
- Leads and workspace-scoped persistence.
- Inspections, photo workflows, and Golden Report authority gates.
- Estimate-draft authority protections and technician approval source linkage.
- Owner pricing configuration and retailer reference-price infrastructure.
- Bounded automation/cron architecture.
- AI receptionist routes and provider adapters.
- Mobile field-app shell and offline architecture.
- Security headers, release checks, type checks, dependency auditing, and targeted regression suites.
- Explicit prototype disclosures for known non-production surfaces.

### Partial / still requires runtime evidence

- Real two-user/two-workspace browser RLS and Storage isolation across the full UI.
- Full authenticated browser CRUD and magic-link end-to-end verification.
- Invitation email delivery and acceptance lifecycle.
- Real scheduled cron execution/provider success-retry-failure evidence.
- Live Stripe/Twilio provider success/failure testing.
- Multi-workspace UI switching with two actual users.
- Mobile device behavior, offline retry, camera upload, and signed APK verification.
- Direct inspection of Vercel project/environment configuration.
- Jurisdiction-authoritative building-code sourcing.
- Licensed insurance/claims pricing integration.

## Production and commercial boundaries

Retailer prices remain reference pricing, not licensed Xactimate/Verisk/carrier rates.

AI image analysis and aerial/OSM geometry remain non-authoritative until the documented human review, calibration, and approval gates are satisfied.

Prototype screens remain experimental and are disclosed as such; they are not represented as completed commercial capabilities.

## Known security review items outside this hardening scope

Supabase's existing security advisor still reports:

- six authenticated SECURITY DEFINER warnings on shared auth/workspace RPCs;
- leaked-password protection disabled.

Supabase performance advice also reports unindexed foreign keys. These are separate review items, not evidence of the receptionist tenant-isolation defect addressed here.

## Bottom line

**Receptionist hardening:** VERIFIED COMPLETE.  
**Production database hardening:** VERIFIED COMPLETE for this scope.  
**Current synchronized branch:** ready for final CI confirmation and owner-directed PR review.  
**Whole-product commercial verification:** NOT COMPLETE; several end-to-end and external-provider gates remain.

## Resume point

1. Confirm the synchronized-branch CI is green.
2. Review PR #72.
3. Merge only on explicit owner instruction.
4. Continue the remaining runtime/commercial verification items above without treating prototype or reference-price surfaces as production-authoritative.


## 2026-10-02 receptionist hardening — current evidence supersedes older release-candidate rows

**Current main:** `f29981076c23b7a289b579c2852c916be368325e`  
**Current hardening branch:** `backend/production-hardening-20261002`  
**Current branch SHA:** `f81278881cf6e28809b6317811a7614e0293338f`  
**PR #72:** open; merge only by explicit owner direction.

The earlier scoreboard entries that describe receptionist functionality as **NOT IMPLEMENTED** are historical and no longer describe the current hardening branch. The receptionist routes and worker-only booking path are now present in source and their targeted tenant-boundary contracts have been verified.

### Current receptionist/security scoreboard

| Capability | Status | Evidence |
| --- | --- | --- |
| Receptionist lead workspace/owner scoping | **VERIFIED** | Configured owner membership required; reads and inserts are workspace-scoped. |
| Stripe payment-link admin boundary | **VERIFIED** | Auth + active workspace + workspace-admin gate before provider action; ledger access is workspace-scoped. |
| Twilio outbound voice authorization | **VERIFIED** | Workspace-admin gate before provider call; optional lead ID is workspace-validated. |
| Twilio outbound SMS authorization | **VERIFIED** | Workspace-admin gate before provider call; optional lead ID is workspace-validated. |
| Twilio receptionist session tenancy | **VERIFIED** | Session lookup explicitly scoped to active workspace. |
| Worker-only appointment booking | **VERIFIED** | Creator/lead workspace checks, empty search path, workspace-scoped idempotency/conflict handling, service-role-only execution. |
| Production lead workspace integrity | **VERIFIED** | `leads.workspace_id` is NOT NULL; 0/2 live leads missing workspace IDs. |
| Cross-workspace negative booking tests | **VERIFIED** | Mismatched creator/lead combinations rejected; no test rows remained. |
| Audited production relationship integrity | **VERIFIED** | Zero observed mismatches across receptionist events, appointments, leads, invoices, payment links, and lead/payment relationships. |

### Branch/CI state

The direct comparison from current `main` to the hardening branch is **14 commits ahead / 0 behind**. The application delta is the intended seven hardening files. CI run **#567** passed web, mobile, preview-build, and migration-safety for the synchronized application tree before this documentation-only checkpoint.

### Product boundary

This verified hardening result is **not** a claim that all ROOF/OS product capabilities are commercially complete. Prototype surfaces remain disclosed, retailer prices remain reference data rather than licensed carrier/Xactimate prices, and the broader runtime/commercial evidence backlog remains documented in this file.

### Remaining non-receptionist evidence

The project still has partial or blocked areas including full two-user/two-workspace browser RLS/Storage testing, end-to-end authentication acceptance, invitation delivery/acceptance, live provider success/failure tests, cron execution evidence, mobile device/APK verification, jurisdiction-authoritative code sourcing, licensed insurance pricing, and Vercel project configuration inspection.

### Production security advisories outside scope

Supabase's pre-existing advisor findings remain documented: six authenticated SECURITY DEFINER warnings, disabled leaked-password protection, and performance/indexing notices. These were intentionally not altered during receptionist hardening.

**Current conclusion:** receptionist backend hardening and its production database integrity scope are **VERIFIED COMPLETE**. Whole-product commercial verification remains a separate, incomplete track.


## 2026-10-04 Mobile field batch 1 — current evidence

**Branch:** `mobile/field-batch-1-job-agenda-photo-albums`

The first mobile-only upgrade batch is implemented on a separate branch: a workspace lead/job picker, a Today agenda for appointments and open tasks, and selectable photo albums carried through the offline queue and private Storage metadata.

The work is additive to the existing mobile login, camera capture, GPS, manual measurement, local draft, retry queue, workspace-scoped sync, and private inspection-photo upload paths. No database migration was added and no existing feature was intentionally removed.

### Verification

- Field TypeScript compile: **VERIFIED PASS**.
- Existing mobile release contract check: **VERIFIED PASS**.
- Repository security check: **VERIFIED PASS**.
- Diff whitespace check: **VERIFIED PASS**.
- Expo web export and Expo config validation: **VERIFIED PASS** after a temporary local dependency workaround for the repository's vendored `braces` package.
- Browser smoke rendering: **VERIFIED PASS** for the exported sign-in screen.

### Remaining evidence boundary

The authenticated mobile feature screen has not yet been verified with a live Supabase session in this environment. A signed Android APK has not been produced. The branch is not merged to `main`. Therefore this batch is **PARTIAL**, not commercially verified or release-complete.

The next gate is an authenticated device/emulator smoke test covering lead selection, agenda loading, offline draft persistence, photo album persistence, and sync. The next feature batch must not start until that gate is green.


## 2026-10-04 APK build path

A manual workflow was added at `.github/workflows/mobile-apk.yml`. It accepts a branch or commit, installs and compiles the field app, validates Expo configuration, starts an EAS Android preview build, waits for completion, downloads the APK, and uploads it as the `roof-os-field-preview-apk` artifact.

This path requires the repository Actions secret `EXPO_TOKEN`. The workflow has not yet produced an artifact, so APK verification remains **BLOCKED/PENDING** until a successful run is observed.


## 2026-10-04 clean-install bundle fix

The EAS JavaScript bundle failure was reproduced locally and fixed. The cause was a broken clean-install link to the vendored `braces` mitigation plus an undeclared top-level `fill-range` dependency. The field app now uses a field-local vendored package path and explicitly installs `fill-range`. Fresh `npm ci`, `braces` loading, Android Expo embedding, TypeScript, mobile release, offline-sync, and security checks pass locally. APK artifact verification remains pending on the next EAS run.
