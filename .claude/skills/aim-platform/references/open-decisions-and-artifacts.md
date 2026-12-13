# Open Decisions Log & Reference Artifacts

Mirrors PRD §7–8. Full text: `docs/PRD-Engineering-Framework.md`.

## 7. Open Decisions Log

Flagged during design but **not yet resolved** — resolve before building
the affected feature. If a task touches one of these, don't silently pick
an answer; either ask, or note the assumption explicitly and flag it back
into the PRD.

- [ ] Workflow adoption rollup: plain average, or weighted (by headcount,
      dollar value, or deal size)?
- [ ] Piloting-to-standard usage threshold: fixed platform-wide, or
      configurable per workflow/functional leader?
- [ ] Paving trigger: automatic once threshold is crossed, or requires
      explicit functional-leader approval?
- [ ] Should Workflows be *required* to link to a Transformation Goal, or
      is tagging optional?
- [ ] Should the 3 illustrative Tier-0 Nudge entries
      (productivity/quality/revenue) become real, admin-authored questions
      per category, rather than fixed seed content?
- [ ] ROI ladder card interaction: always show the full goal sentence, or
      collapse to title-only with expand-on-click/hover for density?
- [x] Real auth approach: **resolved** — email/password (hashed) **and**
      vendor-agnostic enterprise SSO (`signInWithSSO({ domain })`, resolving
      to any SAML/OIDC IdP an enterprise registers — Okta, Entra ID,
      OneLogin, etc.), plus Microsoft OAuth as a separate convenience
      sign-in. Deliberately **no Google** — explicit client steer that many
      enterprises avoid it.
- [ ] Pyramid/rollup depth: fixed template (Use Case → Functional →
      Cross-Functional → Enterprise), or fully flexible levels an org
      defines themselves?
- [ ] Role-based edit permissions for Workflows and Transformation Goals
      tabs (currently only view-access is role-gated in the nav; edit
      rights within those tabs are undefined).
- [ ] **(Added 2026-11-29, from §2.5)** How to represent "graduated from
      Essentials into Role-Based": a status field, a reference from the
      Role-Based row back to the Essentials row, or something else?
- [ ] **(Added 2026-11-29, from §2.5)** Does the individual →
      functional/departmental → organizational ROI scope become an
      explicit tracked field, or stay a Dashboard-level interpretation of
      Workflow adoption %?
- [ ] **(Added 2026-11-29, from §2.5)** How do Role-Based's "purposeful
      questions" get scoped to a specific workflow — a new
      `linkedWorkflowId`/`linkedGoalId` on `Question`, or a naming
      convention on `dimension`? How is "enrolled in this Role-Based
      program" tracked, so only the right respondents get asked?
- [ ] **(Added 2026-11-29, from §2.5)** Does Role-Based's pre/post
      comparison ride on the existing org-wide Take Assessment cycle, or
      does each Role-Based program get its own cycle keyed to enrollment
      date?
- [x] **(Added 2026-11-29, from §2.6 audit)** Leader vs. Manager role.
      **Resolved** — no new role; the existing `manager` role is the leader
      track.
- [x] **(Added 2026-11-29, from §2.6 audit)** Functional area vs.
      department. **Resolved** — same concept; org hierarchy builds on the
      existing `department` field, no new table.
- [x] **(Added 2026-11-29, from §2.6 audit)** Single- vs. multi-tenant
      architecture. **Resolved** — multi-tenant, `org_id`-scoped and
      RLS-enforced, one shared schema; regional deployment reserved for
      data-residency needs, not per-client. See §2.7 of the PRD for the
      reasoning and the independent compliance action items (unencrypted
      Integration tokens, no general audit trail, no DPA/sub-processor
      list, no retention policy).
- [x] **(Added 2026-11-29, from §2.5)** Is Pathway → program-type routing
      fully automatic? **Resolved** — no, a human confirms it before an
      Intervention is created; required for GDPR Article 22 compliance.
- [x] **(Added 2026-12-13, owner decision R1)** How should Preparedness
      aggregate Foundations/Workflow/Tech, given very different question
      counts? **Resolved** — equal weight per sub-area, not per question.
- [ ] **(Added 2026-12-13, owner decision R2)** Adopter segment must come
      from Trust/Willingness/Preparedness with Trust+Willingness as a
      ceiling, not a flat threshold on `overall`. Not yet implemented — a
      draft rule exists in `ADOPTER_MAPPING_PROPOSAL.md` (user-testing-machine
      repo, not yet reviewed here). Blocks AI Champions eligibility.
- [x] **(Added 2026-12-13, N4/N5/N6 — user-testing-machine findings)**
      Prep — Tech not shown in UI; goals UPDATE policy had no role check;
      seeded `roiExample` read as real results. **All resolved** — added
      to completion screen/Reports, restricted to admins
      (`0007_goals_update_admin_only.sql`), labeled "illustrative."
- [ ] **(Added 2026-12-13, owner decisions R3/R5, goal-library governance,
      program catalog, Kirkpatrick ROI tracking)** Several large,
      not-yet-built initiatives — see PRD §7 for the full list with source
      documents: usage-frequency moving to a new ROI-enrollment phase;
      People-Leader write access to Workflows; per-goal ownership on the
      goal library; a full program-enrollment + Kirkpatrick Level 1–4
      check-in system; a configurable 5-program catalog (Leaders/Champions/
      Superpowered/Augmented/Enabled) with a cohort-recommendation engine
      and 8 of its own open questions; a tracking shape for AI Champions'
      peer-adoption ladder. None block fixes already shipped.

**When one of these gets resolved:** update this list (checked off, with
the decision noted) *and* the corresponding item in
`docs/PRD-Engineering-Framework.md` §7 — don't let the two drift apart.

## 8. Reference Artifacts

Prior mockups produced during design exploration (for historical reference
— superseded by the decisions in this skill/PRD where they conflict):

| Artifact | What it explored |
|---|---|
| `prototype/App.jsx` | Full working prototype: survey flow, live scoring, storage-backed persistence, role-gated login. Superseded by `src/` for anything already ported (currently just Transformation Goals) — still the reference for what isn't. |
| `design/archive/design-directions.html` | Three early visual directions (Instrument Panel, Field Notebook, Diffusion Spectrum) |
| `design/archive/hud-direction.html`, `layout-options.html`, `typography-options.html` | JARVIS/HUD visual refinement — palette, layout skeletons, typography pairings |
| `design/archive/jarvis-mockup-v2/v3/v4.html`, `jarvis-mockup.html` | Hero visualization evolution: 3D globe → animated Rogers curve → fully interactive per-respondent curve |
| `design/active/workflows-interventions.html` | Workflow pipeline board + Interventions planner, first pass — the Interventions half is superseded by `interventions-pathway-flow.html` below |
| `design/active/goals-wizard.html` | Use case → Transformation Goal statement builder wizard |
| `design/active/interventions-pathway-flow.html` | Interventions planning model (§2.5): Pathway routes into Essentials vs. Role-Based, Essentials graduates into Role-Based, Role-Based augments Workflows, Sustainment Sessions run after, org-wide |
| `design/archive/roi-pyramid.html`, `roi-pyramid-v2.html` | Early value-tree/pyramid exploration (superseded — see honesty note in `references/product-and-framework.md` §2.4) |
| `design/archive/roi-grid-pyramid.html`, `roi-ladder.html`, `design/active/roi-ladder.html` | Final ROI Measurability Ladder — client's real 16+ methods, 4 categories × 4 tiers, goal-statement formatting |
| `docs/architecture-wireframe.html` | Visual system architecture (built vs. planned layers) |

`design/active/` = mockups that still represent current, un-superseded
decisions. `design/archive/` = superseded design exploration, kept for
history only.
