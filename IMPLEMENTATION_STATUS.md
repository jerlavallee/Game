# Implementation Status

Last updated: 2026-12-06

Statuses: **Not started**, **In progress**, **Implemented**, **Verified**. Implemented means code exists; Verified means the stated behavior has been exercised.

## Delivery plan

1. Foundation: project shell, navigation, seeded RNG, versioned persistence and data model.
2. Heroes/company: 48 heroes, 16 classes, recruitment, roster, OVR, leveling and specializations.
3. Simulation: deterministic grid combat, targeting, abilities/statuses, controls and result flow.
4. Campaign: three ordered acts per run, route nodes, enemy factions and bosses.
5. Run systems: gear, artifacts, rewards, events, camp/shop, injuries, Renown and unlocks.
6. Release: end-to-end runs, save recovery, mobile polish, QA and static deployment.

## Repository assessment

The workspace arrived without application code, assets, package manifest, branch or Git CLI. The seven supplied documents were in the provided Temp folder and are copied into `docs/last-company/`. The prototype described in the spec was not present. The implementation uses native browser modules, DOM and Canvas because Node was available but npm/Git and installed packages were not. Gameplay rules, content, storage and rendering live in separate modules. This is a documented tooling deviation from TypeScript/Vite/Phaser.

## System tracker

| System | Status | Evidence / next work |
|---|---|---|
| Seeded RNG and run generation | Verified | Seed reproduces five opening offers; route generator exercised in Node tests. |
| Static production build / GitHub Pages workflow | Verified locally | `node scripts/build.mjs` creates `dist/`; same-origin asset requests return HTTP 200 under simulated `/Game/`. Actions workflow builds/tests and deploys on `main` or manual dispatch. GitHub Pages repository settings and actual deployment are not configured or verified. |
| Versioned save/load and autosave | In progress | Versioned local storage and save boundaries are coded; reload round-trip and corrupt-save recovery untested. |
| 16 classes / 48 heroes / rarity | Implemented | 48 unique definitions / 16 classes; portraits remain visibly labeled typographic fallbacks. |
| Five offers, choose three | Implemented | Domain enforces exactly three; UI flow untested in browser. |
| Company cap, bench, formation, targets | In progress | 10/6 caps and row/column/gear/target controls coded; UX untested. |
| OVR formula and hero detail | Verified | Formula documented; start calibration, gear/injury response and level changes pass unit checks. Full-run targets remain unverified. |
| Leveling and specializations | In progress | XP shares, cap 10, three randomized choices and combat modifiers coded; player flow not verified. |
| 7×8 deterministic combat | In progress | Fixed 100 ms tick, frontline targeting, Warrior/Berserker cleave, damage/status/heal/shield/summon/resurrection and timeout coded. Eight rule tests pass; three seeded team matchups show a melee-only loss gap. |
| Battle rendering and controls | In progress | Canvas, pause, target changes, speed and log coded. Diagnosis 2026-12-06: `npm run serve` is configured for Python, while the available runner used `work/preview-server.mjs` (Node, `0.0.0.0:4173`). A Node listener in the long-lived exec session made a second listener report `EADDRINUSE`, yet PowerShell/curl in separate exec calls saw no listener and timed out; a server created inside one PowerShell invocation could be queried from that same invocation (HTTP 404 when its working directory defaulted outside the repo). This demonstrates per-command process/network isolation in this runner, not an application response failure. Chrome cannot reach a listener from the runner either. No way to keep a runner-local server reachable from the separate Chrome process was found; page not browser-verified. |
| Six acts / three-act campaign | Implemented | Six identities and seeded selection of three in order; complete campaign not verified. |
| Branching route and node outcomes | In progress | All seven node types lead to real outcomes; end-to-end route untested. |
| Enemies and bosses | In progress | Six act rosters and boss plus minions with phase/act behaviors; faction mechanics and balance need work. |
| Equipment and functional effects | In progress | Four slots, stat effects, transfer and named effects coded; UI not verified. |
| Unified artifacts | In progress | Thirty named artifacts and operative company/combat effects; not every named effect is implemented/tested. |
| Rewards, shops, camps and events | In progress | Tiered choices, 18 three-choice events and special-node actions coded; UI and reload flows unverified. |
| Injuries and recovery | In progress | Chance-based injury, duration and removal coded; timing not playtested. |
| Renown, unlocks, difficulty | In progress | Victory/defeat Renown and unlock markers coded; unlocks/modifiers do not yet alter all content/mechanics. |
| Mobile UX / visual assets | In progress | Responsive layout and full-grid canvas coded. Illustrated portraits, battle sprites, distinct act backgrounds and real-device QA are outstanding. |
| Full-run acceptance suite | Not started | No browser run, reload-to-finish, no-Cleric run, summon-focused run, defeat flow or iPhone Safari check verified. |

## Verification evidence

On 2026-12-06, the bundled Node.js v24.22.3 runtime passed eight unit tests covering seeded offers, 48/16 catalog counts, OVR changes/calibration, recruitment rules, branching routes, deterministic ticks independent of step batching, boss composition/outcome, and gear/artifact/specialization hooks. `node --check src/main.js` also passed. Separate seeded three-team × three-encounter simulations recorded outcomes/timings, but did not yet capture the requested per-tick position/target/cooldown/damage telemetry. A balanced trio won normal 33.4s, elite 46.6s, boss 44.5s; a summoner trio won 25.0s, 36.7s, 42.3s. Warrior/Rogue/Berserker lost/timed out in normal and elite. The melee root cause remains undiagnosed; no combat fix or regression test for a diagnosed cause is claimed. The browser-validation milestone remains blocked before the first screen by process/network isolation, so none of the requested UI flows or viewport sizes are marked verified.

An isolated Chrome test window could not connect to the local preview server (`127.0.0.1:4173` timed out); a same-sandbox probe also failed with a loopback connection error. No browser/device result is marked Pass. The complete acceptance checklist remains in `docs/last-company/05_ACCEPTANCE_TESTS.md`; all player-flow checks remain Not tested.

## Current milestone

Foundation, content and a playable run skeleton are implemented. Battle and run systems are still in progress. The server failure is understood as process/network isolation across tool invocations; keeping a server in a runner session does not expose it to this Chrome process. Melee-only losses still need the requested telemetry comparison; no root cause, fix, or regression test is claimed. Remaining checks include browser UI flows, desktop/mobile viewport, save/reload, and full-run acceptance. This is not a complete or release-verified game.
