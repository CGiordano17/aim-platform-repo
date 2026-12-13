# AIM Platform — Product Requirements & Engineering Framework

**Status:** Living document. This is the source of truth for the AIM (AI Measurement) platform. Any new feature, mockup, or engineering decision should be checked against this document first, and this document should be updated whenever a decision changes.

**Last consolidated:** From design/ideation conversation covering readiness scoring, workflow scale-up, transformation goals, and ROI measurement architecture.

---

## 1. Product Overview

AIM is a workforce AI-transformation platform built around a human-centered framework (see §2.1). It measures three complementary, intentionally separate workstreams:

1. **Readiness** — are people (individuals, departments, the org) ready to adopt AI, and where do they sit on the Rogers adoption curve.
2. **Workflows** — which specific work tasks are being identified, AI-augmented, piloted, and eventually standardized ("paved").
3. **Transformation Goals** — the enterprise-level ROI statements everything above ladders up into, each with an explicit measurement mechanism.

These three are peers in the navigation, not nested under one another. Interventions are the lever that turns Readiness data into action: a respondent's Pathway (§2.2) routes them into an Essentials program or straight into Role-Based, and Role-Based — augmenting a specific high-value workflow — is where the platform's actual ROI gets created (§2.5).

---

## 2. Conceptual Framework

### 2.1 The First Person Framework (client's framework — grounds all product decisions)

Five stages, each starting with "I": **Identify → Inform → Invest → Inspire → Instill**.

| Stage | Meaning | Maps to product area |
|---|---|---|
| Identify | Assess needs, define AI Transformation Goals from use cases | Transformation Goals module, Readiness assessment |
| Inform | Communicate what the business will do, clearly, without surprise | Workflows (the "action" being taken) |
| Invest | Personalized, informed enablement of specific people | Readiness-routed Interventions: Essentials (adoption) → Role-Based (ROI) — see §2.5 |
| Inspire | Peer-to-peer, bottom-up sustainment, organization-wide, after Role-Based | Sustainment Sessions — see §2.5 |
| Instill | Replace old processes with proven AI-enabled ones — **"pave the walking path"** — and measure it | Workflows (Bank/Scale stage), Nudges, backend integrations |

**AI Transformation Statement recipe** (from the client's source deck, slide 18):

> **Inform:** The business will **[ACTION]**
> **Invest/Inspire:** by people who **[RESOURCES/behavior]**
> **Instill:** to achieve **[OUTCOME]**

Example (client's own): *"The business will replace ⅔ of its CS agents with chatbots by people who receive more time to do other critical work to achieve bottom line improvements and lower consumer costs."*

Every Transformation Goal in the product must be expressible in this exact three-part form. This is not optional flavor text — it's the unit of measurement the whole Goals module is built around.

### 2.2 Rogers Diffusion of Innovation (Readiness workstream)

Population distribution across 5 segments, standard Rogers percentages:

| Segment | % of population | Score range (0–5 scale) |
|---|---|---|
| Laggards | 16% | 1.0 – 2.2 |
| Late majority | 34% | 2.3 – 2.9 |
| Early majority | 34% | 3.0 – 3.6 |
| Early adopters | 13.5% | 3.7 – 4.2 |
| Innovators | 2.5% | 4.3 – 5.0 |

**Dimension scores** (per respondent): Trust, Willingness, Preparedness. Preparedness has three sub-areas (Foundations, Workflow, Tech) shown as detail, not as separate top-level categories. `overall` = average of Trust, Willingness, and Preparedness, plus any custom dimensions.

**(Updated 2026-12-13, twice in one day — see both notes.)** First pass: Prep — Tech was added as a real, measured dimension — 19 questions (`AIMPT01`–`09`, `AIMPTA01`–`13`), added after the client's authoritative question list surfaced a gap: the live assessment only ever asked Trust/Willingness/Foundations/Workflow, so Prep — Tech always fell back to a synthetic average of the other two Prep dimensions, which also silently skewed `overall` (this is what the user-testing-machine QA project's finding **C2**, "overall ≠ mean of displayed dimensions," turned out to be). "Prep — Tech — Agentic" is on the client's list as a related but distinct set of questions — scored as the *same* `Prep — Tech` dimension, not split out. Two questions live before this (`AIMPC01`, `AIMPW09`) weren't on the client's list and were removed.

**Second pass, same day (R1):** that fix made `overall` a genuine 5-way mean (Trust, Willingness, Foundations, Workflow, Tech) instead of the old synthetic one — which made the real problem *worse*: Preparedness-related dimensions now made up 3 of 5 terms, 60% of `overall`, against 20% each for Trust and Willingness. The owner's fix, R1: exactly **three** top-level categories. `preparedness` (`src/lib/scoring.ts`) is the equal-weighted mean of the three sub-areas *regardless of each one's question count* (Foundations 13, Workflow 7, Tech 19 — a straight pooled mean of all 39 Prep questions would let Tech's larger count dominate Preparedness itself, not just `overall`). `overall` is then the mean of exactly Trust, Willingness, and `preparedness` (plus customs, unchanged). Sub-areas are still stored and shown as detail (completion screen, Reports), just not folded into `overall` individually anymore.

**Pathway placement** (training track), derived from trust/prep/willingness:

| Pathway | Trust | Prep | Willingness | Curve range |
|---|---|---|---|---|
| AI Enabled | ≤ 3.0 | ≤ 2.5 | ≤ 3.0 | Late majority + Laggards |
| AI Augmented | 3.1–4.0 | 2.6–3.9 | 3.1–4.0 | Early majority + Early adopters |
| AI Superpowered | ≥ 4.1 | ≥ 4.0 | ≥ 4.1 | Innovators + Early adopters |

**(Updated 2026-12-13, R1.)** "Prep" here is now exactly the `preparedness` category above — the same value used in `overall` and in the Dashboard's Preparedness stat, not a separately-computed composite. Routing, `overall`, and the Dashboard all read one number now, closing a gap where they could drift apart.

**Still open (R2, not yet implemented):** the *adopter segment* (`scoreToSegment`, the Rogers-curve label) still thresholds `overall` directly, which the owner has flagged as wrong — "Trust and Willingness set the ceiling; skill alone never makes an advanced adopter" (a skilled skeptic should land in Late Majority, not Early Adopter). This needs a real rule change, not just a terminology fix — see `docs/TO_AIM_PROJECT_2026-12-13.md` §2 (R2) and `ADOPTER_MAPPING_PROPOSAL.md` (user-testing-machine repo, not yet reviewed here) before implementing. Segment, not just Pathway, is what gates AI Champions eligibility (program catalog, see below) — do not implement Champions eligibility against the current, unfixed segment logic.

**Dimension-to-score-bucket resolution:** questions map to a scoring bucket via `canonicalDimensionKey(dimensionText)` — a keyword match (contains "trust" → trust, "willing" → willingness, etc.), **not** exact string equality. This means renaming a dimension's display label doesn't silently break scoring; a genuinely new/unmapped dimension becomes a visible `custom:*` bucket that still counts toward `overall`, flagged in the Assessment Builder UI rather than silently dropped.

**Question types and scoring:**
- `likert` (1–5): direct numeric value.
- `multiple_choice`: each option carries an editable 1–5 `optionScore`; selected option's score feeds the bucket.
- `text`: sent to Claude with a per-question rubric (`scoringPrompt`), scored 1–5, with a neutral midpoint (3) fallback if the call fails. This is a real API call, not a mock — it must remain reliable in production (retry/fallback logic required).

### 2.3 Workflow scale-up lifecycle ("dirt path → pave it")

| Stage | Meaning |
|---|---|
| 1. Identify | High-value workflow flagged, broken into individual tasks |
| 2. Augment | Specific tasks within it are redesigned with AI assistance |
| 3. Pilot | Usage measured organically — the "dirt path" forming |
| 4. Bank & Scale | Once usage crosses a threshold, functional leader makes it the required standard — "paving" the path |
| 5. Comply | Adoption of the now-required workflow is tracked going forward |

**Open question (unresolved):** is paving automatic-at-threshold, or does it require explicit functional-leader approval? Is the usage threshold (mockups used 60%) fixed platform-wide or configurable per workflow/leader? → See §7.

### 2.4 Transformation Goals & ROI Measurability Ladder

**Four categories** (client's own framework, exact names):
1. Productivity & Efficiency — owner: COO · CHRO · Operations
2. Quality & Risk — owner: Functional leads · GC · CISO
3. Revenue & Impact — owner: CEO · CRO · CCO
4. Workforce Capability — owner: CLO · CHRO

**Four measurement tiers** (bottom = easiest to start, top = highest engineering cost and rigor):

| Tier | Name | Mechanism | Engineering need |
|---|---|---|---|
| 0 | Self-reported | Nudge micro-prompt or Readiness Assessment | None — already in-app |
| 1 | Manual tagging / expert review | A human adds a flag or scores an output by hand | Simple admin form |
| 2 | Native vendor reporting | Data already sits in a vendor admin console (Viva, Zendesk, Salesforce, GitHub) | OAuth connector per vendor |
| 3 | Deep system / API integration | Token telemetry, cross-system BI models, compliance logging | Custom integration + data pipeline |

**Important honesty note:** the client's original 16-method ROI grid was explicitly designed to avoid self-report ("no self-report surveys"). Tier 0 in the product is therefore mostly populated by new Nudge-sourced entries added specifically to complete the ladder, not by reclassifying the original 16 — only "workforce readiness" among the original 16 is genuinely self-report. Do not force-fit system-sourced methods into Tier 0 to make the ladder look more populated than it honestly is.

**Every Goal card must show, in this order:**
1. **Title** — a short business-impact name (e.g. "Efficiency Gains," "Quality Control," "Deal Velocity," "Trust Signal") — never a vague research-question label.
2. **Statement** — the full three-part goal sentence, with the three lead-in phrases visually distinguished: `The business will…` (cyan), `by people who…` (amber), `to achieve…` (green).
3. **Tier + GA maturity tags** — measurement tier (0–3) and organizational maturity stage (literate/applied/operational/transformational) are two *different* axes; show both, don't conflate them.

**Goal → evidence convergence (the "pyramid"):** selecting an objective (via a picker of common CLO/CFO/CRO objectives, or free-text matched by Claude) highlights the specific goals that build its evidence case (primary = strong match, secondary = supporting), and those converge visually into a single claim. This is an honest pyramid — it only forms once a claim is chosen — rather than a fake mathematical rollup applied to the whole grid at rest.

### 2.5 Interventions: Readiness-routed, Goal-customized, Role-Based is the destination

**(Added 2026-11-29 — planning-stage model. None of the relationships below exist in the schema yet; Interventions has no admin UI at all today.)** Full diagram: `design/active/interventions-pathway-flow.html`.

Readiness (§2.2) doesn't just score people — its Pathway output is the entry point into Interventions:

| Pathway | Entry point | What happens there |
|---|---|---|
| AI Enabled | **Essentials** | Baseline `training_moment` / `casual_collision` programs. Measures **Adoption** via the same behavioral Take Assessment questions (Trust/Willingness/Preparedness) used everywhere else — not a different or simpler instrument. A starting point, not a destination. |
| AI Augmented / AI Superpowered | **Role-Based** (direct entry, skipping Essentials) | `role_based_training` programs. Augments a specific high-value Workflow (§2.3). Keeps the same behavioral questions **and** adds purposeful questions targeting that specific workflow — the **ROI** signal is measured change in those targeted questions, ideally the existing pre/post cycle already built into Take Assessment, just scoped to a workflow instead of the whole org. |

**One instrument throughout, not two.** Adoption and ROI aren't different measurement mechanisms — both are read off the same Take Assessment question engine. Role-Based doesn't switch metrics, it adds scope: purposeful, workflow-targeted questions layered on top of the standard battery. This is a concrete schema gap, not just a conceptual one: `Question` (§4) has no field to scope a question to a specific Workflow or Goal today, only a free-text `dimension` resolved by keyword match — adding a `linkedWorkflowId`/`linkedGoalId` to `Question`, plus a way to know which respondents are enrolled in which Role-Based program, is what this needs.

**Essentials graduates into Role-Based — it is a pipeline stage, not a parallel track.** Someone who starts in Essentials because of a low Pathway score is expected to graduate into Role-Based once ready; someone who scores Augmented/Superpowered skips Essentials entirely. Every Transformation Goal and every Intervention this platform runs exists in service of one outcome: getting someone into a Role-Based program augmenting a real workflow. A feature that doesn't serve that is probably out of scope for this model.

**Transformation Goals customize both program types**, not just Role-Based: a Goal's category/statement shapes what an Essentials program's adoption target actually is, and which high-value workflow — and which purposeful questions — a Role-Based program targets.

**ROI scope widens as the augmented workflow spreads** — individual → functional/departmental → organizational — tracking the same progression as the Workflow lifecycle (§2.3) itself: `Piloting` usage is narrow, `Standard` means it crossed the adoption threshold org-wide. This is currently an interpretation of Workflow adoption %, not a separate tracked field — see §7 for whether it should become one.

**Sustainment Sessions run after Role-Based, organization-wide — deliberately not nested inside Essentials.** `sustainment_session` is a real `Intervention.type` value, but conceptually it belongs to the *Inspire* stage of the First Person Framework (§2.1): peer-to-peer reinforcement once a workflow augmentation is already underway, for the whole org — not a third Essentials activity alongside `training_moment`/`casual_collision`.

**What's real in the schema today vs. what this model needs:**
- Real: `interventions.type` already includes `role_based_training`; `interventions.linked_workflow_ids` already lets a Role-Based Intervention hold several Workflows; the Take Assessment pre/post question-and-scoring engine (§2.2) is real and already does exactly the kind of behavioral measurement this model needs — it just isn't scoped to a specific Workflow/Goal yet.
- Not real: no `linked_goal_id` on `interventions` (needed for Goal customization of either program type); no field or status tracking "graduated from Essentials into Role-Based"; no automatic Pathway → program-type routing (today a human would read the Dashboard and decide manually); no `linkedWorkflowId`/`linkedGoalId` on `Question` (needed for Role-Based's purposeful, workflow-targeted questions) or a way to know which respondents are enrolled in which Role-Based program; no explicit individual/functional/organizational scope field.

### 2.6 Leader/Manager Track & Org Hierarchy

**(Added 2026-11-29 — planning-stage model, from a 7-step employee/leader journey audit. Nothing below exists in the schema yet; §2.5's Interventions has no admin UI at all today, and this track needs even more than that.)**

The `manager` role (§3) is confirmed as the leader track — no separate or higher-tier role is being added; if a real need for one shows up later (e.g. an exec who should see org-wide rollups but not individual-level data a first-line manager can see), that's a scoping problem to solve within the existing role, not a new role. "Functional area" and "department" are the same concept, not two different scopes — org hierarchy is built on the existing `department` field, not a new table.

**What this track needs that doesn't exist today:**
- **Org hierarchy** — `profiles` has no `manager_id`/reports-to relationship at all; a leader can't be scoped to "my people" without one. Minimal fix: a self-referencing `manager_id` on `profiles`, scoped against the existing `department` field.
- **Program enrollment** — a new `program_enrollments` table (`respondent_id`, `program_type: 'essentials'|'role_based'`, `started_at`, `graduated_at`, `linked_goal_id`) — makes §2.5's Pathway-routing and Essentials-graduates-into-Role-Based model queryable instead of conceptual.
- **Workflow authorship + proposal status** — `Workflow.owner` (§4) is free text with no proposer distinction, and `status` has no "proposed, pending leader review" value — needs a real `profiles` FK and a new status, to distinguish a workflow a leader identified from one an employee proposed.
- **Usage-attempt telemetry** — `Workflow.usageRate` (§4) is a number an admin types in by hand, not derived from real usage. "Leaders get notified of attempts/usage" needs an actual event log (e.g. `workflow_usage_events`), which doesn't exist and depends on which vendor eventually reports it (§2.4 Tier 2/3).
- **Leader-initiated accelerant interventions** — 1:1s, showcases, demo days, hackathons don't fit the existing `Intervention.type` enum or the Essentials/Role-Based split; they're a third, leader-initiated category, distinct from both.
- **Leader decision log** — a table shaped like `goal_review_entries` (§4) — append-only: `leader_id`, `decision_type`, `note`, linked workflow/goal/employee, `created_at` — but with an achievement/outcome field `goal_review_entries` doesn't have, since "formalize the science of these decisions" implies tracking whether the goal set was later hit, not just that a decision was logged.
- **Event-triggered Nudge scheduling** — today's dispatcher (§6.3 step 8) checks a flat cadence against `lastDispatchedAt`. "Preset moments... in between or after adoption intervention programs" needs triggers tied to `program_enrollments` state changes, not just calendar time.

**New features this implies, not yet built:** an Interventions admin UI split into three surfaces (org-admin config, a Leader Dashboard scoped to "my people," and a workflow-proposal inbox); a leader notification feed (reusing the real `NotificationProvider` send mechanism from §6.3 step 8, with new trigger logic); a guided decision wizard, so leaders get a structured decision point instead of raw numbers; a goal-assignment UI, attaching a specific Transformation Goal to a specific graduated employee.

### 2.7 Multi-Tenancy & Compliance Posture (SOC 2 / ISO 27001 / GDPR)

**(Added 2026-11-29 — architecture decision, not yet built. Today's actual deployment is one Supabase + Vercel project per client, confirmed during the first client's real deployment — not multi-tenant at all.)**

**Decision: multi-tenant, not per-client infrastructure.** Every table — existing and every new one from §2.6 — gets an `org_id` column, enforced via RLS, inside one shared schema/codebase. A per-client Supabase project (today's actual model) doesn't scale as a sales motion: every new client means re-running every migration, re-configuring env vars, and separately SOC 2/ISO 27001-auditing a whole piece of infrastructure. Logical tenant isolation via `org_id` + RLS is itself a standard, auditable SOC 2 control — not a compliance compromise relative to physical separation.

**Data residency stays solved at the deployment-region level, not the tenant level.** GDPR doesn't require one deployment per client — it requires EU client data to physically stay in the EU. That's satisfied by standing up a second regional instance of the same multi-tenant schema (e.g. an EU-region Supabase project alongside a US one) when a client actually needs it, and assigning that client's `org_id` to the right region — not by giving every client their own project by default.

**Concrete compliance action items, independent of the multi-tenancy build-out:**
- `Integration.accessToken`/`refreshToken` (§4) are plaintext today — flagged since build phase 6 (§6.3 step 6), and a real blocker before any SOC 2 process starts, not something to defer into it.
- No general audit trail exists outside the one-off `goal_review_entries`/leader-decision-log pattern (§2.6) — SOC 2 wants access-control evidence across the app, not just one table.
- Each client needs a DPA (Data Processing Agreement) and a disclosed sub-processor list (Supabase, Vercel, Anthropic, Slack, Microsoft) — contractual, not code, but should be tracked somewhere real rather than left implicit.
- A data retention/deletion policy for respondent-level behavioral data doesn't exist yet — needs defining before it becomes a GDPR gap instead of a design choice.

**GDPR Article 22 and Pathway routing:** automated Pathway routing (§2.2) determines what training someone is required to do — exactly the kind of automated, significant decision Article 22 protects against when it's made *solely* by algorithm. This resolves §7's "is Pathway routing fully automatic" question: it isn't, by design — a human (the person's manager/leader, §2.6) confirms it before an Intervention is created.

---

## 3. Information Architecture / Navigation

Top-level tabs (peers, not nested):

| Tab | Purpose | Role access |
|---|---|---|
| Take Assessment | Respondent-facing survey flow (pre/post) | All roles |
| Overview (Dashboard) | Org-wide readiness stats, adoption curve | All roles |
| Assessment Builder | Author/edit questions, dimensions, scoring rubrics | superadmin, hradmin |
| Scoring Engine | Read-only view of cut-score rules and thresholds | superadmin, hradmin, manager |
| Workflows | Kanban: Identified → Augmented → Piloting → Standard | All roles (edit: TBD by role) |
| Interventions | Plan training moments, casual collisions, sustainment sessions, role-based trainings | superadmin, hradmin |
| Transformation Goals | ROI Measurability Ladder, goal authoring, objective picker | All roles (edit: TBD by role) |
| Nudges | Individual-level self-report micro-surveys tied to Goals/Workflows, pushed organically to Slack/Teams rather than requiring a site visit (§6.2) | superadmin, hradmin |
| Integrations | Connector registry — OAuth/bot-credential connect buttons per vendor, for both nudge delivery and future metrics-sync vendors | superadmin only |
| Reports | Org / department / individual drill-down | All roles |
| Teams | User directory, role management | superadmin, hradmin |
| Config | Thresholds, feature flags, privacy | superadmin only |

**Roles:** `superadmin`, `hradmin`, `manager`, `viewer`. Real auth is Supabase Auth: email/password (hashed) plus vendor-agnostic enterprise SSO (any SAML/OIDC identity provider an enterprise's IT team already runs — Okta, Entra ID, OneLogin, etc.) and Microsoft OAuth as a separate convenience sign-in. No Google option, by explicit client steer — see §7.

---

## 4. Data Models

> Field lists below reflect what's been built/decided in the prototype and design conversation. Types are illustrative (TypeScript-ish), not a final schema — final schema is an engineering task once this moves to a real backend.

### User
```
{ id, name, email, role: 'superadmin'|'hradmin'|'manager'|'viewer', department, passcode }
```
⚠️ `passcode` plaintext storage is a known, flagged limitation of the prototype only.

### Question
```
{ id, code, dimension, text, type: 'likert'|'multiple_choice'|'text',
  phase: 'pre'|'post'|'both', options?: string[], optionScores?: number[],
  scoringPrompt?: string, required: boolean }
```
`dimension` is free-text, resolved by keyword match (§2.2) — real today, and sufficient for the
org-wide Trust/Willingness/Preparedness battery. §2.5's Role-Based "purposeful questions targeting a
specific workflow" need more than that: a `linkedWorkflowId`/`linkedGoalId` so a question can be scoped
to one workflow's augmentation effort rather than matched by keyword, plus a way to know which
respondents are enrolled in which Role-Based program so the right subset gets asked. Not built — see §7.

### Respondent
```
{ id, name, department, role, level,
  preScore: { trust, willingness, prepFoundations, prepWorkflow, prepTech, preparedness, overall, custom?: {} },
  postScore?: (same shape),
  preSegment, postSegment?, pathway, completedPre, completedPost }
```
`preparedness` added 2026-12-13 (R1) — see §2.2. `overall` and Pathway routing
use it, not the three sub-areas directly; the sub-areas are still stored and
shown as detail. `preScore`/`postScore` are JSONB (`supabase/migrations/
0001_init.sql`), so adding this field needed no migration — only new
submissions have it; historical respondents weren't retroactively
recomputed.

### Workflow
```
{ id, name, department, owner,
  tasks: [{ id, name, aiAugmented: boolean }],
  status: 'identified'|'augmented'|'piloting'|'standard',
  usageRate?: number,        // % during piloting
  adoptionThreshold?: number,// % required to trigger paving
  complianceRate?: number,   // % once standardized
  linkedGoalIds: string[],
  dateIdentified, dateAugmented?, dateScaled? }
```

### Intervention
```
{ id, type: 'training_moment'|'casual_collision'|'sustainment_session'|'role_based_training',
  format: 'virtual'|'in_person', title, description, date,
  linkedWorkflowIds: string[], linkedDepartment?, participants: string[],
  status: 'planned'|'completed', facilitator }
```
This is the shape in `supabase/migrations/0001_init.sql` today — real, but with no admin UI built
against it yet. §2.5 describes a planning-stage model (Essentials → Role-Based, Pathway-routed,
Goal-customized) that this shape only partly supports: `type` already distinguishes
`role_based_training` from the others, and `linkedWorkflowIds` already lets a Role-Based Intervention
hold several Workflows — but there's no `linkedGoalId` (for Goal customization of either program type)
and no field tracking "graduated from Essentials into Role-Based." Don't add either speculatively
without reading §2.5 and §7 first; the exact shape of the graduation link is still an open decision.

### TransformationGoal
```
{ id, title,                 // business-impact name, e.g. "Efficiency Gains"
  category: 'productivity'|'quality'|'revenue'|'capability',
  tier: 0|1|2|3,
  maturity: 'literate'|'applied'|'operational'|'transformational', // GA stage — see §2.4, distinct axis from tier
  statement: { action, resources, outcome },  // the three sentence fragments
  measurementSource: 'nudge'|'manual'|'vendor_api'|'system_api',
  measures?: string,           // the underlying question/signal this goal tracks
  sourceDetail?: string,       // how the measurement is actually captured
  currentValue, targetValue?, unit?,
  linkedWorkflowIds: string[], linkedNudgeIds: string[],
  vendorSources?: [{ name, notes }],          // for tiers 2-3
  implementationSteps?: [{ title, detail }],
  roiExample?: string,
  lastUpdated, updatedBy }
```
*(`maturity` was added 2026-08-30, during the phase-2 build: §2.4 already required every Goal
card to show "Tier + GA maturity tags," but this schema had omitted the field. `measures` and
`sourceDetail` were also added to carry over context from the client's real ROI grid content
now seeded in `app/App.jsx`.)*

### Nudge
```
{ id, questionText, linkedGoalId, cadence: 'per-completion'|'weekly'|'monthly',
  targetAudience: { department?, role?, individualIds? },
  lastDispatchedAt?,
  responses: [{ respondentId, value, timestamp }] }
```
Delivery is a separate concern from the nudge definition itself — see
`NotificationIdentity` and `NudgeDelivery` below. A nudge can be answered
either organically (a reply to the Slack/Teams message) or via the
Dashboard's "Nudges for you" widget; both write to the same `responses` list.

### Integration
```
{ id, vendorName, purpose: 'notification'|'metrics_sync', authType: 'oauth'|'bot_token',
  status: 'connected'|'disconnected', scopes: string[], connectedAt?, lastSync?,
  syncedMetrics: string[], config, accessToken?, refreshToken?, tokenExpiresAt? }
```
`purpose` distinguishes two unrelated uses of the same registry pattern:
nudge-delivery connectors (Slack, Microsoft Teams — real, chosen) and
Transformation-Goal metrics-sync connectors (Tier 2/3 — still no vendor
chosen). Don't conflate the two when adding a new connector.

### NotificationIdentity — *added for push-style Nudge delivery*
```
{ id, profileId, provider: 'slack'|'microsoft_teams', externalUserId, createdAt }
```
Resolve-and-cache mapping from a platform user to their identity on a given
notification vendor (e.g. their Slack member ID), looked up by email once
and reused — there's no separate "connect your account" step for end users.

### NudgeDelivery — *added for push-style Nudge delivery*
```
{ id, nudgeId, profileId, provider: 'slack'|'microsoft_teams',
  status: 'sent'|'failed'|'responded', dispatchedAt, respondedAt? }
```
One row per individual push attempt — this is what the Nudges admin tab's
delivery stats (sent/failed/responded, which providers) are computed from,
distinct from the self-report `responses` list on the Nudge itself.

---

## 5. Design System

**Typography:**
- Display/hero headers: `Michroma` (sparingly — main title only)
- UI headers, nav, body: `Rajdhani` (500/600/700 weights)
- All data values, technical labels, codes: `JetBrains Mono`

**Color tokens (dark HUD aesthetic):**
```
--bg: #030507 / #07090B      background canvas
--cyan: #5EE6FF              primary accent, "action" phrase, Tier 2
--amber: #F0A94E             secondary accent, "resources" phrase, Tier 0
--green: #7FE0A0             "outcome" phrase only
--violet: #C79EF0            Quality category, Tier 3
--rose: #F08FB0              Capability category
--sub: #6E8790               muted text / labels
```
Category color (shown on column headers) and tier color (shown on card left-border) are **deliberately different hues** so the two axes never visually collide.

**Signature component patterns:**
- Corner-bracket panel framing (four short L-shaped strokes, not a solid border) instead of flat cards.
- Chamfered/clip-path corners on buttons and chips — never fully rounded rects.
- Window-chrome title bars (label + minimize/maximize/close glyphs) on major panels.
- Radial gauges and the animated Rogers curve (real curve math, not decorative) as the signature data visualizations.
- ALL CAPS + wide letter-spacing reserved for small monospace eyebrows/labels only — body and goal-statement text stays in sentence case for readability.

**Explicitly rejected directions** (for future reference — don't re-propose): plain "broadsheet hairline" neutral admin-dashboard look (the original default this whole redesign moved away from); a literal 3D rotating globe as a *decorative replacement* for the Rogers curve (rejected pre-launch for being less legible/on-topic). That's distinct from the real WebGL curve added below, which renders the *same* curve math in 3D rather than swapping in an unrelated shape.

**Three.js/WebGL layer (added 2026-10-16, §6.3 step 10):** real, data-driven 3D views — the Dashboard adoption curve, the ROI Measurability Ladder (Transformation Goals), and the Workflows pipeline — plus one purely decorative piece, a faint ambient starfield behind the whole app shell and the login page. Every data-bearing scene falls back to a real 2D/CSS equivalent (never a blank panel) when WebGL is unavailable or `prefers-reduced-motion` is set — locked-down enterprise devices routinely disable WebGL via group policy, the same class of device this client's own workforce uses. Full detail, including two real bugs found building this layer (an `html`/`body` CSS stacking gotcha and a `@react-three/drei` unmount issue), lives in `.claude/skills/aim-platform/references/design-system.md`.

---

## 6. Engineering Framework

### 6.1 Current state (prototype)
- Single-file React artifact, in-browser only, using the artifact `window.storage` key-value API (shared scope) for Respondents/Questions/Users.
- No real backend, no real auth, no real vendor integrations, no persistence outside this storage layer.
- Known limitations, explicitly accepted for prototyping only: shared-blob storage (last-write-wins, not concurrency-safe), plaintext passcodes, no audit trail.

### 6.2 Target production architecture
- **Hosting:** Vercel (frontend) — chosen for the easy/free path.
- **Backend + DB:** Supabase (Postgres + built-in Auth) — replaces plaintext passcode auth with real hashed/SSO auth in the same move.
- **Auth:** email/password (hashed) plus vendor-agnostic enterprise SSO (`signInWithSSO({ domain })` — any SAML/OIDC IdP the enterprise registers) and Microsoft OAuth as a convenience option. No Google, by explicit client steer (§7).
- **Notification delivery (organic Nudge push):** a vendor-agnostic `NotificationProvider` interface, implemented for Slack and Microsoft Teams — chosen specifically because the client flagged that many enterprises avoid Google. Delivery runs entirely over outbound-only HTTPS (webhook replies included, verified via HMAC/JWT rather than an inbound connection), which is what survives enterprise firewall/egress policy without requiring VPN peering or an installed agent. See §6.3 step 8.
- **Integrations registry:** a `connectors` table (vendor, auth config, field mappings) + OAuth token storage (encrypted) + a scheduled sync worker per connector. The admin-facing "Integrations" tab is just a list view over this registry with Connect/Disconnect buttons — all connector logic is pre-built, never written ad hoc per Goal. Populated for notification-purpose connectors (Slack, Teams); still empty for metrics-sync connectors (Tier 2/3) since that vendor isn't chosen.
- **Scoring engine:** the text-answer LLM scoring call (Claude) must move server-side in production (currently client-side in the prototype) to protect API keys and add retry/rate-limit handling.

### 6.3 Build sequence
**Note (2026-08-30): executed out of the order below.** The backend/auth
migration (originally step 5) was pulled forward at the user's request, done
immediately after step 2, ahead of Nudges and Tier-1 forms — because the
user wanted a real standalone application, not continued artifact-prototype
iteration. Steps below are kept in their original numbering for continuity
with the rest of this document, but treat `README.md`'s "Next steps"
section and the aim-platform skill's `references/engineering.md` as the
current source of truth for what's actually done.

1. ✅ Consolidate this spec (current step).
2. ✅ Add **Transformation Goals** as a real data model — first in the prototype (still `window.storage`), editable `currentValue` by hand for every tier — makes the ROI ladder live instead of static. Seed content is the client's real ROI grid (19 goals across all 4 categories × 4 tiers), transcribed from `design/active/roi-ladder.html` — not placeholder data. `currentValue` seeds as `null` on every goal — the `roiExample` strings are the client's own illustrative case-study language, not this org's live numbers, so a fabricated starting value would misrepresent them as real.
3. ✅ Build **Nudges** tab; wire Tier 0 goals to real Nudge response data and existing Readiness scores — done, once Take Assessment (step 5) unblocked it. Admin-only nudge authoring (superadmin/hradmin per §3) with department/role targeting (not yet per-individual); each nudge shows its linked goal and live response data next to it. Actual response collection lives on the Dashboard's "Nudges for you" widget (All roles) rather than the Nudges tab itself, since §3 restricts that tab's nav access to admins — a nudge is delivered *to* someone, not something they navigate to an admin page to find.
4. ✅ Add manual-entry admin forms for Tier 1 goals — done. The generic `currentValue` field (step 2) only covers a single overwritable scalar; Tier 1's own mechanism (manual tagging/expert review) implied a log of individual review events instead, so this added a `goal_review_entries` table (`supabase/migrations/0002_tier1_review_log.sql`) plus a review-log UI on each Tier 1 goal's detail view — reviewer note, flagged/not, running flagged-rate — rather than stretching `currentValue` to cover something it wasn't shaped for.
5. ✅ **Migrate off `window.storage` to the real backend** (Next.js + Supabase, hosting on Vercel) — done, pulled forward ahead of steps 3-4. Real auth (email/password + SSO) replaces plaintext passcodes. Full schema + RLS for every §4 data model exists in `supabase/migrations/0001_init.sql`. All six prototype tabs (Dashboard, Assessment Builder, Take Assessment, Scoring Engine, Reports, Teams) are now ported and real — `prototype/App.jsx` is purely historical reference. Verified with `npm run build`/`typecheck`/`lint`; not yet deployed to a live Vercel/Supabase project, not yet browser-tested.
6. ✅ Build the Integrations registry **framework** (no vendor connector — per explicit user decision, since no vendor is chosen). Done: `public.integrations` extended with `config`/`access_token`/`refresh_token`/`token_expires_at` columns (`0003_integrations_registry.sql`) to match this section's "connectors table + OAuth token storage" description; a typed, currently-empty `CONNECTOR_REGISTRY` in `src/lib/integrations/registry.ts` — adding a real connector is a code change there, not a runtime setting; an Integrations tab (superadmin only, PRD §3) listing connected instances (real Disconnect action) and available connectors (honestly empty, explaining why rather than showing a non-functional "Connect" button). Token columns are explicitly *not* encrypted yet — that's real infrastructure work for whenever the first real vendor OAuth flow gets built, not something to fake now.

   Also closed during this pass: the **Workflows** tab, referenced in this section 3's nav table and mocked in `design/active/workflows-interventions.html`, but never actually built in any phase above or in the original prototype. Real Kanban board (Identified → Augmented → Piloting → Standard) over the already-existing `workflows` schema; stage advancement is always a manual admin action, and `adoptionThreshold` stays per-workflow-editable — neither of §7's two open Workflows questions (auto-vs-approved paving, fixed-vs-configurable threshold) got silently resolved by the implementation.
7. Build deep system integrations (Tier 3) — token telemetry, compliance logging, cross-system models — last, since it's the highest cost and benefits from patterns proven in step 6. Also still open: a real Vercel + Supabase project needs to actually be stood up and the app browser-tested — everything above has only been verified with `npm run build`/`typecheck`/`lint`.
8. ✅ **(Added, 2026-10-16) Build organic push-style Nudge delivery (Slack + Microsoft Teams), and replace the Google SSO option with vendor-agnostic enterprise SSO.** Driven directly by the client's explicit production-UX requirement: people should answer Nudges as they come up during the day, not by visiting a site, and leaders need a portal view of whether delivery actually reached people, not just whether someone eventually answered. Two separate things landed together because they share one root cause — enterprise firewalls and IT policy:
   - **Notification delivery**: a vendor-agnostic `NotificationProvider` interface (`src/lib/notifications/provider.ts`) with real implementations for Slack (`chat.postMessage`, HMAC-signed webhook for replies) and Microsoft Teams (Bot Framework proactive messaging, JWT-verified webhook). Both work over normal outbound-only HTTPS, which is what survives enterprise egress policy — no inbound port, no VPN peering, no agent installed on anyone's machine. `dispatchNudge`/`dispatchDueNudges` (`src/lib/notifications/dispatch.ts`) resolve each targeted person's identity on whichever provider is connected (cached in the new `NotificationIdentity` table), send, and log the attempt (`NudgeDelivery`). A Vercel Cron job (`vercel.json`) fires `dispatchDueNudges` daily (the Hobby-plan cron granularity floor); the Nudges admin tab also gets a manual "Send now" per-nudge action for testing a connector or sending ad hoc. New migration: `0004_notification_delivery.sql`.
   - **Vendor choice, explicit**: the client flagged that many enterprises explicitly avoid Google, and asked for either a vendor-agnostic setup or a different vendor. Slack and Microsoft Teams were chosen as the two delivery vendors (both already enterprise-standard chat platforms, neither is Google); the `NotificationProvider` interface itself is vendor-agnostic so a third provider (e.g. an email fallback) can be added without touching the dispatch engine.
   - **Enterprise SSO, made vendor-agnostic rather than vendor-picked**: the login page's Google OAuth button is removed entirely (not replaced with another single hardcoded vendor). In its place, a domain-based "company SSO" form calls Supabase's `signInWithSSO({ domain })`, which resolves to whatever SAML/OIDC identity provider each enterprise customer has registered for their own email domain (Okta, Entra ID, OneLogin, PingFederate — anything their IT team already runs) — this codebase never chooses the IdP vendor. Microsoft OAuth remains as a separate, optional convenience sign-in, not the enterprise path. This resolves §7's auth-approach question more specifically than it was originally posed.
   - **Integrations registry**, populated for the first time: `CONNECTOR_REGISTRY` now has real entries for Slack and Microsoft Teams (`purpose: "notification"`), with a `testConnection()` contract so "Connect" actually verifies the credential instead of only starting an OAuth redirect. The Tier 2/3 metrics-sync side of the registry (`purpose: "metrics_sync"`) is still empty — that vendor choice remains open and separate from this one. New migration: `0005_integrations_vendor_unique.sql` (unique constraint needed for the registry's upsert-on-connect).
9. ✅ **(Added, 2026-10-16) Three.js/WebGL UI pass**, driven by an explicit "make the UI innovative, use three.js" request, built on top of the existing dark HUD direction (§5) rather than replacing it. Four real visualizations: the Dashboard adoption curve and the ROI Measurability Ladder reimagined in WebGL (each with a working 2D/list fallback), a Workflows pipeline view shown above the real Kanban board, and a purely decorative ambient starfield behind the app shell and login page. Every data-bearing scene respects WebGL-unavailable and `prefers-reduced-motion` — a real concern here, not hypothetical, since enterprise-managed devices (this client's own workforce included) routinely disable WebGL via group policy. Paired with an app-wide editorial pass: intentional asymmetry (the login page's offset split-screen, the Dashboard's featured-stat row) and one consistent deliberate transition timing applied globally via `globals.css` rather than per-component. Full detail — including two real bugs found and fixed (an `html`/`body` CSS painting-order gotcha, a `@react-three/drei` unmount issue under React 19) — lives in `.claude/skills/aim-platform/references/design-system.md`'s "Three.js / WebGL layer" section.

### 6.4 Process going forward
- This document is the reference for any new feature discussion — check it before proposing new data shapes or visual patterns.
- Once stable, this spec should be packaged into a Claude **Skill** so future sessions (including a fresh conversation) start from these conventions automatically rather than being re-derived from memory or re-improvised.
- Actual implementation (backend, integrations, migrations) should move to **Claude Code** in a real repository with version control and tests once this spec is stable — chat-based artifact iteration is the right tool for design exploration, not for production engineering.

---

## 7. Open Decisions Log

Flagged during design but not yet resolved — resolve before building the affected feature:

- [ ] Workflow adoption rollup: plain average, or weighted (by headcount, dollar value, or deal size)?
- [ ] Piloting-to-standard usage threshold: fixed platform-wide, or configurable per workflow/functional leader?
- [ ] Paving trigger: automatic once threshold is crossed, or requires explicit functional-leader approval?
- [ ] Should Workflows be *required* to link to a Transformation Goal, or is tagging optional?
- [ ] Should the 3 illustrative Tier-0 Nudge entries (productivity/quality/revenue) become real, admin-authored questions per category, rather than fixed seed content?
- [ ] ROI ladder card interaction: always show the full goal sentence, or collapse to title-only with expand-on-click/hover for density?
- [x] Real auth approach: **resolved 2026-10-16** — email/password (hashed via Supabase Auth) **and** vendor-agnostic enterprise SSO (`signInWithSSO({ domain })`, resolving to whatever SAML/OIDC IdP each enterprise registers — Okta, Entra ID, OneLogin, etc.), plus Microsoft OAuth as a separate convenience sign-in. Deliberately **no Google** option — explicit client steer that many enterprises avoid it; see §6.3 step 8.
- [ ] Pyramid/rollup depth: fixed template (Use Case → Functional → Cross-Functional → Enterprise), or fully flexible levels an org defines themselves?
- [ ] Role-based edit permissions for Workflows and Transformation Goals tabs (currently only view-access is role-gated in the nav; edit rights within those tabs are undefined).
- [ ] **(Added 2026-11-29, from §2.5)** How to represent "graduated from Essentials into Role-Based": a status field, a reference from the Role-Based row back to the Essentials row, or something else?
- [x] **(Added 2026-11-29, from §2.5)** Is Pathway → program-type routing fully automatic, or does a human (manager/HR admin) confirm it before an Intervention gets created? **Resolved 2026-11-29, from §2.7** — a human confirms it. Required for GDPR Article 22 compliance (no solely-automated significant decision without human review) — see §2.7.
- [ ] **(Added 2026-11-29, from §2.5)** Does the individual → functional/departmental → organizational ROI scope become an explicit tracked field (on the Goal, the Workflow, or the Intervention), or stay a Dashboard-level interpretation of Workflow adoption %?
- [ ] **(Added 2026-11-29, from §2.5)** How do Role-Based "purposeful questions" get scoped to a specific workflow — a new `linkedWorkflowId`/`linkedGoalId` on `Question`, or reusing `dimension` with a workflow-specific naming convention? And how is "this respondent is enrolled in this Role-Based program" tracked, so only the right people get asked?
- [ ] **(Added 2026-11-29, from §2.5)** Does Role-Based's pre/post comparison ride on the existing org-wide Take Assessment pre/post cycle, or does each Role-Based program get its own pre/post cycle keyed to when a person enrolled in it?
- [x] **(Added 2026-11-29, from §2.6 audit)** Leader vs. Manager — is the leader track a new role? **Resolved 2026-11-29** — no, it's the existing `manager` role; revisit only if a real scoping need shows up (e.g. exec rollup without individual-level visibility).
- [x] **(Added 2026-11-29, from §2.6 audit)** Functional area vs. department — same scope, or does one span multiple of the other? **Resolved 2026-11-29** — same concept; org hierarchy (§2.6) is built on the existing `department` field, no separate functional-area table.
- [x] **(Added 2026-11-29, from §2.6 audit)** Single-tenant vs. multi-tenant architecture. **Resolved 2026-11-29, from §2.7** — multi-tenant, `org_id`-scoped and RLS-enforced, one shared schema/codebase; regional deployment (e.g. EU vs. US project) reserved for data-residency requirements, not provisioned per client. See §2.7 for the full reasoning and the compliance action items (unencrypted Integration tokens, no general audit trail, no DPA/sub-processor list, no data retention policy) that are independent of this build-out.
- [x] **(Added 2026-12-13, owner decision R1)** How should Preparedness aggregate its three sub-areas, given Foundations/Workflow/Tech have very different question counts (13/7/19)? **Resolved 2026-12-13** — equal weight per sub-area, not per question; see §2.2.
- [ ] **(Added 2026-12-13, owner decision R2, from `docs/TO_AIM_PROJECT_2026-12-13.md` §2)** The adopter segment (`scoreToSegment`) must come from Trust/Willingness/Preparedness as a profile, with Trust+Willingness as a ceiling — not a flat threshold on `overall`, which currently lets a skilled skeptic (e.g. Trust 2.8, Preparedness 4.8) show as "Early Adopters." Exact rule not yet implemented — a draft (`ADOPTER_MAPPING_PROPOSAL.md`, user-testing-machine repo) exists but hasn't been reviewed here. Blocks AI Champions eligibility (program catalog, below) — don't gate Champions on the current, unfixed segment logic.
- [x] **(Added 2026-12-13, user-testing-machine finding N4)** Prep — Tech was scored/stored but never shown anywhere in the UI. **Resolved 2026-12-13** — added to the assessment completion screen and Reports' Individual dimension breakdown.
- [x] **(Added 2026-12-13, user-testing-machine finding N5, sev 3)** `transformation_goals`' UPDATE policy had no role check (`using (true)`) — any signed-in user could edit any goal. **Resolved 2026-12-13** — restricted to superadmin/hradmin, matching the table's own insert/delete policies (`0007_goals_update_admin_only.sql`). Goal-level ownership (the goal's own people-leader, once that field exists) is deferred to the goal-library work below, not done here.
- [x] **(Added 2026-12-13, user-testing-machine finding N6)** The 19 seeded Transformation Goals' `roiExample` reads like a real recorded result (e.g. "usage hit 61%") but isn't. **Resolved 2026-12-13** — labeled "Illustrative example — not a recorded result" wherever shown (`GoalDetail.tsx`), not removed.
- [ ] **(Added 2026-12-13, owner decision R3)** Usage frequency moves out of the assessment entirely into a new "ROI phase": a baseline captured at program enrollment, then checked in on a timeline. Not built — no program-enrollment concept exists yet (see below).
- [ ] **(Added 2026-12-13, owner decision R5)** People Leaders (managers), not just admins, should be able to define high-value Workflows and their ROI baseline info. Today `workflows` insert/update isn't role-gated beyond "any authenticated user" at the nav level — the actual write-permission model for this needs designing, not just a role added to an existing form.
- [ ] **(Added 2026-12-13, goal-library governance, `docs/TO_AIM_PROJECT_programs_2026-12-13.md` §5b)** The 19 seeded goals have no recorded owner/editor at all. Owner's proposal: treat them as an editable starter library — People Leaders pick from it or add their own, each tagged with a Kirkpatrick level, baseline date, and owner. Not yet designed or built; the N5 fix above only restricts *who* can edit, it doesn't add per-goal ownership.
- [ ] **(Added 2026-12-13, owner decision — new capability, `docs/TO_AIM_PROJECT_2026-12-13.md` §3)** A full program-enrollment + Kirkpatrick ROI tracking system (target Level 4, Phillips Level 5 optional): programs → levels → cohorts with enrollment records; a baseline questionnaire at enrollment tied to 1–3 chosen workflows; check-ins via Nudges on a Kirkpatrick-level cadence (session-end, every 2 weeks for 90 days, monthly/90/180 days); goal roll-ups person → team → department → org. Draft question set by level exists in that document. This is the same gap flagged earlier as "no `program_enrollments` table" (§2.6) — that section's plan should be reconciled with this fuller spec before building, not built twice.
- [ ] **(Added 2026-12-13, owner decision — program catalog, `docs/TO_AIM_PROJECT_programs_2026-12-13.md`)** A configurable catalog of 5 programs (AI for Leaders, AI Champions, AI Superpowered, AI Augmented, AI Enabled) with a default rollout sequence, cohort math (max 25/cohort), and a recommendation engine driven by selected departments/teams + budget/time constraints. Extends, and partly supersedes the naming of, §2.5's Essentials/Role-Based model — "AI Enabled" maps to the old "Essentials," "AI Superpowered"/"AI Augmented" split what §2.5 called "Role-Based" into two named programs; §2.5 should be reconciled with this once the catalog is built, not left to drift. **8 open questions** from the owner's own document, not yet settled: leaders who also qualify as Champions (dual-enrolled or covered?); cohort grouping (department vs. cross-functional vs. pathway-only); Champions placed as peer coaches in pathway cohorts or kept separate; whether People Leaders need their own session before their team starts; whether sales gets a draft proposal to edit or clients see recommendations directly; what else besides the default order should affect sequencing (workflow value, department readiness, quick wins); the goal-library starter-set question above; minimum cohort size when only a few people are eligible. None of these block the N4/N5/N6/R1 fixes already shipped, but do block the catalog/recommendation engine itself.
- [ ] **(Added 2026-12-13)** AI Champions' peer-adoption ladder (1:1s → team meeting → demo day → larger internal event) needs its own goal/tracking shape — the existing `Intervention.type` enum and Nudge model don't yet have a place for "count of 1:1s held" or "which rung of the ladder." Related to §2.6's already-flagged "leader-initiated accelerant interventions" gap — same underlying need, now with a concrete 4-step shape from the owner.

---

## 8. Reference Artifacts

Prior mockups produced during design exploration (for historical reference — superseded by the decisions in this document where they conflict):

| Artifact | What it explored |
|---|---|
| `prototype/App.jsx` | Full working prototype: survey flow, live scoring, storage-backed persistence, role-gated login. Superseded by the real app in `src/` as of the phase-5 migration for anything already ported (currently just Transformation Goals) — still the reference for what isn't ported yet. |
| `design-directions.html` | Three early visual directions (Instrument Panel, Field Notebook, Diffusion Spectrum) |
| `hud-direction.html`, `layout-options.html`, `typography-options.html` | JARVIS/HUD visual refinement — palette, layout skeletons, typography pairings |
| `jarvis-mockup-v2/v3/v4.html` | Hero visualization evolution: 3D globe → animated Rogers curve → fully interactive per-respondent curve |
| `workflows-interventions.html` | Workflow pipeline board + Interventions planner, first pass — the Interventions half is superseded by `interventions-pathway-flow.html` below |
| `goals-wizard.html` | Use case → Transformation Goal statement builder wizard |
| `interventions-pathway-flow.html` | Interventions planning model (§2.5): Pathway routes into Essentials vs. Role-Based, Essentials graduates into Role-Based, Role-Based augments Workflows, Sustainment Sessions run after, org-wide |
| `roi-pyramid.html`, `roi-pyramid-v2.html` | Early value-tree/pyramid exploration (superseded — see honesty note in §2.4) |
| `roi-grid-pyramid.html`, `roi-ladder.html`, `roi-ladder-v2.html` | Final ROI Measurability Ladder — client's real 16+ methods, 4 categories × 4 tiers, goal-statement formatting |

---

*End of document. Update this file as decisions change — do not let new features get designed without a corresponding update here.*
