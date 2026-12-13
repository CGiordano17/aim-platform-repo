# Product & Conceptual Framework

Mirrors PRD §1–2. Full text: `docs/PRD-Engineering-Framework.md`.

## 1. Product Overview

AIM is a workforce AI-transformation platform built around a human-centered
framework (the First Person Framework, below). It measures three
complementary, **intentionally separate** workstreams:

1. **Readiness** — are people (individuals, departments, the org) ready to
   adopt AI, and where do they sit on the Rogers adoption curve.
2. **Workflows** — which specific work tasks are being identified,
   AI-augmented, piloted, and eventually standardized ("paved").
3. **Transformation Goals** — the enterprise-level ROI statements everything
   above ladders up into, each with an explicit measurement mechanism.

These three are **peers in the navigation, not nested under one another**.
Interventions are the lever that turns Readiness data into action — not a
fourth peer workstream. A respondent's Pathway (§2.2) routes them into an
Essentials program or straight into Role-Based, and Role-Based — augmenting
a specific high-value workflow — is where the platform's actual ROI gets
created (§2.5).

## 2.1 The First Person Framework (client's framework — grounds all product decisions)

Five stages, each starting with "I": **Identify → Inform → Invest → Inspire
→ Instill**.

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

Example (client's own): *"The business will replace ⅔ of its CS agents with
chatbots by people who receive more time to do other critical work to
achieve bottom line improvements and lower consumer costs."*

Every Transformation Goal in the product must be expressible in this exact
three-part form. This is not optional flavor text — it's the unit of
measurement the whole Goals module is built around.

## 2.2 Rogers Diffusion of Innovation (Readiness workstream)

Population distribution across 5 segments, standard Rogers percentages:

| Segment | % of population | Score range (0–5 scale) |
|---|---|---|
| Laggards | 16% | 1.0 – 2.2 |
| Late majority | 34% | 2.3 – 2.9 |
| Early majority | 34% | 3.0 – 3.6 |
| Early adopters | 13.5% | 3.7 – 4.2 |
| Innovators | 2.5% | 4.3 – 5.0 |

**Dimension scores** (per respondent): Trust, Willingness, Preparedness.
Preparedness has three sub-areas (Foundations, Workflow, Tech) shown as
detail, not separate top-level categories. `overall` = average of Trust,
Willingness, and Preparedness, plus any custom dimensions.

**(Updated 2026-12-13, twice.)** First: Prep — Tech was added as a real,
measured dimension — 19 questions (`AIMPT01`–`09`, `AIMPTA01`–`13`, the
latter "Agentic," scored as the same dimension). That made `overall` a
genuine 5-way mean, which made the real problem (Preparedness dominating
`overall`) *worse* — 3 of 5 terms, 60% weight. **Second, same day (owner
decision R1):** exactly three top-level categories. `preparedness` is the
equal-weighted mean of the three sub-areas *regardless of question count*
(Foundations 13, Workflow 7, Tech 19 — pooling all 39 Prep questions
directly would let Tech dominate Preparedness itself). `overall` = mean of
Trust, Willingness, `preparedness` (plus customs). Sub-areas are still
stored and shown as detail.

**Pathway placement** (training track), derived from trust/prep/willingness:

| Pathway | Trust | Prep | Willingness | Curve range |
|---|---|---|---|---|
| AI Enabled | ≤ 3.0 | ≤ 2.5 | ≤ 3.0 | Late majority + Laggards |
| AI Augmented | 3.1–4.0 | 2.6–3.9 | 3.1–4.0 | Early majority + Early adopters |
| AI Superpowered | ≥ 4.1 | ≥ 4.0 | ≥ 4.1 | Innovators + Early adopters |

**(Updated 2026-12-13, R1.)** "Prep" here is exactly the `preparedness`
category above — the same value used in `overall` and the Dashboard, not a
separately-computed composite.

**Still open (R2):** the adopter *segment* (Rogers-curve label) still
thresholds `overall` directly — flagged as wrong by the owner ("Trust and
Willingness set the ceiling; skill alone never makes an advanced adopter").
Not yet implemented; blocks AI Champions eligibility in the new program
catalog (see below) — don't gate Champions on current segment logic.

**Dimension-to-score-bucket resolution:** questions map to a scoring bucket
via `canonicalDimensionKey(dimensionText)` — a keyword match (contains
"trust" → trust, "willing" → willingness, etc.), **not** exact string
equality. Renaming a dimension's display label doesn't silently break
scoring; a genuinely new/unmapped dimension becomes a visible `custom:*`
bucket that still counts toward `overall`, flagged in the Assessment
Builder UI rather than silently dropped.

**Question types and scoring:**
- `likert` (1–5): direct numeric value.
- `multiple_choice`: each option carries an editable 1–5 `optionScore`;
  selected option's score feeds the bucket.
- `text`: sent to Claude with a per-question rubric (`scoringPrompt`),
  scored 1–5, with a neutral midpoint (3) fallback if the call fails. This
  is a real API call, not a mock — it must remain reliable in production
  (retry/fallback logic required).

## 2.3 Workflow scale-up lifecycle ("dirt path → pave it")

| Stage | Meaning |
|---|---|
| 1. Identify | High-value workflow flagged, broken into individual tasks |
| 2. Augment | Specific tasks within it are redesigned with AI assistance |
| 3. Pilot | Usage measured organically — the "dirt path" forming |
| 4. Bank & Scale | Once usage crosses a threshold, functional leader makes it the required standard — "paving" the path |
| 5. Comply | Adoption of the now-required workflow is tracked going forward |

**Open question (unresolved):** is paving automatic-at-threshold, or does it
require explicit functional-leader approval? Is the usage threshold
(mockups used 60%) fixed platform-wide or configurable per
workflow/leader? → See `references/open-decisions-and-artifacts.md`.

## 2.4 Transformation Goals & ROI Measurability Ladder

**Four categories** (client's own framework, exact names):
1. Productivity & Efficiency — owner: COO · CHRO · Operations
2. Quality & Risk — owner: Functional leads · GC · CISO
3. Revenue & Impact — owner: CEO · CRO · CCO
4. Workforce Capability — owner: CLO · CHRO

**Four measurement tiers** (bottom = easiest to start, top = highest
engineering cost and rigor):

| Tier | Name | Mechanism | Engineering need |
|---|---|---|---|
| 0 | Self-reported | Nudge micro-prompt or Readiness Assessment | None — already in-app |
| 1 | Manual tagging / expert review | A human adds a flag or scores an output by hand | Simple admin form |
| 2 | Native vendor reporting | Data already sits in a vendor admin console (Viva, Zendesk, Salesforce, GitHub) | OAuth connector per vendor |
| 3 | Deep system / API integration | Token telemetry, cross-system BI models, compliance logging | Custom integration + data pipeline |

**Important honesty note:** the client's original 16-method ROI grid was
explicitly designed to avoid self-report ("no self-report surveys"). Tier 0
in the product is therefore mostly populated by new Nudge-sourced entries
added specifically to complete the ladder, not by reclassifying the
original 16 — only "workforce readiness" among the original 16 is genuinely
self-report. **Do not force-fit system-sourced methods into Tier 0** to make
the ladder look more populated than it honestly is.

**Every Goal card must show, in this order:**
1. **Title** — a short business-impact name (e.g. "Efficiency Gains,"
   "Quality Control," "Deal Velocity," "Trust Signal") — never a vague
   research-question label.
2. **Statement** — the full three-part goal sentence, with the three
   lead-in phrases visually distinguished: `The business will…` (cyan),
   `by people who…` (amber), `to achieve…` (green).
3. **Tier + GA maturity tags** — measurement tier (0–3) and organizational
   maturity stage (literate/applied/operational/transformational) are two
   *different* axes; show both, don't conflate them.

**Goal → evidence convergence (the "pyramid"):** selecting an objective (via
a picker of common CLO/CFO/CRO objectives, or free-text matched by Claude)
highlights the specific goals that build its evidence case (primary =
strong match, secondary = supporting), and those converge visually into a
single claim. This is an honest pyramid — it only forms once a claim is
chosen — rather than a fake mathematical rollup applied to the whole grid
at rest.

## 2.5 Interventions: Readiness-routed, Goal-customized, Role-Based is the destination

**(Added 2026-11-29 — planning-stage model. None of the relationships below
exist in the schema yet; Interventions has no admin UI at all today.)**
Full diagram: `design/active/interventions-pathway-flow.html`.

Readiness's Pathway output is the entry point into Interventions:

| Pathway | Entry point | What happens there |
|---|---|---|
| AI Enabled | **Essentials** | Baseline `training_moment` / `casual_collision` programs. Measures **Adoption** via the same behavioral Take Assessment questions (Trust/Willingness/Preparedness) used everywhere else — not a different instrument. A starting point, not a destination. |
| AI Augmented / AI Superpowered | **Role-Based** (direct entry, skipping Essentials) | `role_based_training` programs. Augments a specific high-value Workflow (§2.3). Keeps the same behavioral questions **and** adds purposeful questions targeting that workflow — **ROI** is measured change in those, ideally the existing pre/post cycle scoped to a workflow instead of the whole org. |

**One instrument throughout, not two.** Adoption and ROI are both read off
the same Take Assessment question engine — Role-Based doesn't switch
metrics, it adds scope. `Question` has no field to scope a question to a
specific Workflow/Goal today, only a free-text `dimension` matched by
keyword — a `linkedWorkflowId`/`linkedGoalId` on `Question`, plus program
enrollment tracking, is the concrete gap this creates.

**Essentials graduates into Role-Based — a pipeline stage, not a parallel
track.** A low-Pathway-score respondent starts in Essentials and graduates
into Role-Based; an Augmented/Superpowered respondent skips Essentials
entirely. Everything upstream (pathway routing, Goal customization) exists
to get someone into a Role-Based program augmenting a real workflow — a
feature that doesn't serve that is probably out of scope for this model.

**Transformation Goals customize both program types**, not just Role-Based:
a Goal's category/statement shapes an Essentials program's adoption target
and which workflow — and which purposeful questions — a Role-Based program
targets.

**ROI scope widens as the augmented workflow spreads** — individual →
functional/departmental → organizational — tracking the Workflow lifecycle
itself (`Piloting` = narrow, `Standard` = crossed the org-wide threshold).
Currently an interpretation of Workflow adoption %, not a tracked field —
see `references/open-decisions-and-artifacts.md`.

**Sustainment Sessions run after Role-Based, organization-wide —
deliberately not nested inside Essentials.** `sustainment_session` is a real
`Intervention.type` value, but belongs to the *Inspire* stage (§2.1):
peer-to-peer reinforcement once workflow augmentation is underway, org-wide
— not a third Essentials activity.

**Real in the schema today:** `interventions.type` includes
`role_based_training`; `interventions.linked_workflow_ids` already lets a
Role-Based Intervention hold several Workflows; the Take Assessment
pre/post question-and-scoring engine already does the kind of behavioral
measurement this model needs, just not scoped to a Workflow/Goal yet.
**Not real:** no `linked_goal_id` on `interventions`; no "graduated from
Essentials" field; no automatic Pathway → program-type routing; no
`linkedWorkflowId`/`linkedGoalId` on `Question`; no explicit scope field.

## 2.6 Leader/Manager Track & Org Hierarchy

**(Added 2026-11-29 — planning-stage, from a 7-step employee/leader journey
audit. Nothing below exists in the schema yet.)**

`manager` (§3) is the leader track — no new/higher role. "Functional area"
and "department" are the same concept — org hierarchy is built on the
existing `department` field, not a new table.

**What's missing:** org hierarchy (no `manager_id`/reports-to on `profiles`
at all); program enrollment (`program_enrollments`: respondent, program
type, started/graduated timestamps, linked goal — makes Pathway-routing and
Essentials→Role-Based graduation queryable); Workflow authorship + a
"proposed, pending leader review" status (`owner` is free text today, no
proposer FK); usage-attempt telemetry (`usageRate` is hand-typed, not real
events); leader-initiated accelerant interventions (1:1s, showcases, demo
days, hackathons — a third `Intervention.type` category, not Essentials or
Role-Based); a leader decision log (shaped like `goal_review_entries` but
with an achievement/outcome field it lacks); event-triggered Nudge
scheduling tied to `program_enrollments` state changes, not calendar cadence.

**Implied new features:** an Interventions admin UI split into org-admin
config / Leader Dashboard ("my people") / workflow-proposal inbox; a leader
notification feed (reuses the real `NotificationProvider` send mechanism,
new trigger logic); a guided decision wizard; a goal-assignment UI.

## 2.7 Multi-Tenancy & Compliance Posture (SOC 2 / ISO 27001 / GDPR)

**(Added 2026-11-29 — architecture decision, not yet built. Today's actual
deployment is one Supabase + Vercel project per client — not multi-tenant.)**

**Decision: multi-tenant, not per-client infrastructure.** Every table
(existing and every new one from §2.6) gets an `org_id` column, RLS-enforced,
in one shared schema/codebase — per-client infrastructure doesn't scale as a
sales motion, and logical tenant isolation via `org_id` + RLS is itself a
standard, auditable SOC 2 control. **Data residency** stays solved at the
deployment-region level (a second regional Supabase project when a client
needs EU residency), not by giving every client their own project.

**Compliance action items, independent of the tenancy build-out:**
`Integration.accessToken`/`refreshToken` are plaintext today (flagged since
build phase 6) — fix before any SOC 2 process starts; no general audit trail
exists outside `goal_review_entries`/the leader decision log; each client
needs a DPA + disclosed sub-processor list (Supabase, Vercel, Anthropic,
Slack, Microsoft); no data retention/deletion policy exists yet for
respondent-level behavioral data.

**GDPR Article 22:** automated Pathway routing determines required training
— exactly what Article 22 protects against when solely automated. Resolves
the "is Pathway routing automatic" question: it isn't — a human (manager/
leader) confirms it before an Intervention is created.
