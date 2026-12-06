# Technical Implementation Plan

## Repository assessment

The repository arrived empty: it contains only workspace `work/` and `outputs/` directories. There is no prototype, source, package manager manifest, assets, Git CLI, or branch available to inspect or reuse. The seven supplied specification files were provided in Temp, so working copies are stored alongside this plan. The old standalone HTML prototype is explicitly not source of truth in `README_FIRST.md`.

## Architecture

Start with browser-native ES modules and no external runtime dependencies because this environment exposes Node but no npm, Git, or package manager. Use DOM for menus/roster and HTML Canvas for the battlefield. Keep these modules separate:

- `src/data/`: authored hero, act, enemy, gear, artifact and event catalogues.
- `src/game/`: pure deterministic rules, seeded generation, progression, routes, rewards and combat ticks.
- `src/persistence/`: versioned safe-boundary local save/load and migration/validation.
- `src/ui/`: responsive screens and controls; view code does not resolve combat.
- `src/styles/`: portrait-first presentation and accessibility.

The run seed is the source of deterministic choices. Rendering runs at browser frame rate while combat advances in fixed simulation ticks. Native browser storage is behind a small persistence API. No server or login is introduced.

## Milestones and exit criteria

1. **Foundation** — application launches; seeded RNG is reproducible; schema-versioned state saves and restores; menu flow can begin a run.
2. **Heroes and company** — complete 48 unique definitions and class trees; exactly five opening offers and three selections; 10/6 roster limits; rarity-aware stats and tested OVR; progression choices.
3. **Combat** — deterministic 7×8 positions, automatic targeting and effects, readable battle controls, clean win/loss and timeout.
4. **Campaign** — select three of six ordered acts; 4–5 nodes each, all node kinds, faction-specific encounter compositions and boss behaviors.
5. **Run systems** — gear/artifacts have operative effects; reward tiers, meaningful event/shop/camp choices, recovery/injuries, Renown/unlocks and difficulties.
6. **Release quality** — full run, reload, defeat and optional-cleric flows; mobile layout, browser interaction, production/static deployment, documented known limits.

Each milestone reports implemented vs verified behavior separately. The definition of done is the complete three-boss player flow in the Master Prompt; no mock screen or compilation-only result is a pass.

## Verification strategy

No test framework can be installed in this environment. Keep the rules dependency-free and expose deterministic functions to exercise via Node's built-in runner when available. Use a browser for player flows and viewport checks. A test result is only Pass when actual behavior is observed and the acceptance checklist records environment/date/notes. Actual iPhone Safari testing requires a device and cannot be claimed by desktop checks.

## Current limitations and decision

The specification recommends TypeScript/Vite/Phaser/Vitest/Playwright. The current workspace has none of these tools or packages and the shell exposes only a direct Node binary. Native modules and Canvas let implementation begin and remain deployable as static files. This is a tooling deviation, not a relaxation of gameplay requirements. No mechanical conflict has been found; unspecified balance values will be configurable and recorded in `OPEN_TUNING_DECISIONS.md`.
