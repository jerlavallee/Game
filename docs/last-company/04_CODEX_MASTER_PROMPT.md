# 04 — Codex Master Prompt

Open the `Game` repository in Codex. Put this package in `/docs/last-company/`. Paste the prompt below.

---

You are the lead engineer implementing **The Last Company**, a complete mobile-first fantasy roguelite auto-battler. Read every document in `/docs/last-company/` before changing code: `01_GAME_DESIGN.md`, `02_CONTENT_BIBLE.md`, `03_TECHNICAL_SPEC.md` and `05_ACCEPTANCE_TESTS.md`. `README_FIRST.md` explains the package.

These documents are the product specification. Inspect the old prototype if present, but do not let its architecture or limited mechanics dictate the final game. Reuse only sound code/assets.

## Non-negotiable quality rules
1. Build real game systems, not a mockup of screens.
2. Do not silently simplify, omit or reinterpret agreed mechanics.
3. A feature is complete only when it works end-to-end and relevant tests pass.
4. No decorative/dead buttons, fake inventory, static battle scenes or placeholder outcomes.
5. Implement all 16 classes and 48 heroes; do not substitute a few generic examples.
6. Implement the six-act / three-act-per-run campaign; do not stop at a single test fight.
7. Implement stat-derived OVR; do not hardcode arbitrary score progression.
8. Do not add gold, consumables, permanent stat bonuses, hero personalities, multiplayer or direct battle controls.
9. Do not copy protected franchise characters, names, settings or art.
10. Mobile portrait is the primary target.

## First: inspect and plan
Before coding, inspect repository, package manager, branch and existing implementation. Identify reusable parts and what should be replaced. Create `IMPLEMENTATION_STATUS.md` listing every major system with status `Not started`, `In progress`, `Implemented` or `Verified`. Create an architecture/milestone plan. Record genuine spec conflicts only. For unspecified minor balance values, choose configurable defaults and document them in `docs/last-company/OPEN_TUNING_DECISIONS.md`; do not block by asking the user about minor tuning.

Then begin implementation. Do not stop after writing the plan.

## Workflow
- Use TypeScript, Vite and Phaser 3 unless there is a compelling documented reason otherwise.
- Separate rules, data, rendering and UI.
- Use seeded randomness.
- Write unit tests for calculations/systems and integration tests for important flows.
- Run type checks, tests and production build regularly; fix failures.
- Keep `IMPLEMENTATION_STATUS.md` current.
- Prefer testable, incremental changes over one enormous patch.
- Compilation alone is not proof of completion. Verify player-facing flows.
- Report honestly: implemented vs verified vs placeholder.

## Required game systems
Recruitment (five random offers, choose three); company (10 total, six active); all 16 classes and 48 heroes with five rarity variants; OVR and level progression; shared class specialization trees; randomized level-up choices; 7×8 real-time grid combat; AI and target priorities; pause and 1×/2×/3×; abilities, passives, CC, healing, shields and summons; six acts with three selected per run and 4–5 encounters each; branching route map; enemy factions and unique bosses; equipment, artifacts, rewards, shops, camps, events, injuries; Renown/unlocks/difficulties/modifiers; autosave and restore; mobile UI and deployment.

## Definition of done
A player can start a run, select three heroes, traverse a branching route, prepare the company, complete normal/elite/boss battles, make reward/event choices, level heroes, recruit, equip, gain artifacts, suffer/recover injuries, defeat three act bosses and reach a run summary. The full run works without developer tools or save editing. Defeat ends cleanly and awards Renown. Reload restores the active run and unlocks. All heroes are mechanically distinct through class, stats, passive and active ability. No class is mandatory. Game works on a phone in portrait.

Acceptance tests must pass or exceptions must be explicitly documented and approved. Do not label the game complete while core systems are unverified.

At the end of each milestone report: genuinely implemented features; tests and results; incomplete features; known bugs/compromises; next concrete step.

Start by inspecting the repository, creating the status tracker and then implementing milestone 1.
