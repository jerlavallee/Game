# 03 — Technical Architecture and Implementation Specification

## Recommended stack
TypeScript + Vite + Phaser 3 for the battlefield; HTML/CSS UI for menus and management; Vitest for unit tests; Playwright for browser flows where practical. Deploy as a static GitHub Pages site. Use IndexedDB (preferred) or localStorage behind a persistence interface. No backend, account or cloud service is required initially.

## Architecture rules
1. Separate game rules from rendering.
2. Keep content data separate from code.
3. Use seeded deterministic randomness for runs and encounters.
4. Make player-facing effects testable.
5. Keep UI screens separate from battle simulation.
6. Use stable IDs for heroes, items, artifacts, enemies, events and nodes.
7. Version and migrate save data.
8. Put tuning values in one data/config layer.
9. Avoid one giant HTML file or monolithic game class.
10. Never treat a visual effect as the implementation of a mechanic.

## Suggested project structure
```text
/
  index.html
  package.json
  vite.config.ts
  tsconfig.json
  public/assets/{portraits,battle,backgrounds,effects,ui}/
  src/
    main.ts
    app/{App.ts,Router.ts,state/,screens/}
    game/
      config/{balance.ts,progression.ts}
      data/{heroes.ts,classes.ts,enemies.ts,acts.ts,bosses.ts,equipment.ts,artifacts.ts,events.ts,rewards.ts}
      domain/{RunState.ts,Company.ts,Hero.ts,Equipment.ts,Artifact.ts,Encounter.ts,RouteMap.ts}
      systems/{RunGenerator.ts,RouteGenerator.ts,RecruitmentSystem.ts,ProgressionSystem.ts,OvrCalculator.ts,EquipmentSystem.ts,ArtifactSystem.ts,InjurySystem.ts,RewardSystem.ts,RenownSystem.ts,SaveSystem.ts}
      combat/{BattleSimulation.ts,Combatant.ts,TargetingAI.ts,AbilitySystem.ts,StatusEffectSystem.ts,SummonSystem.ts,Pathfinding.ts,CombatLog.ts}
    rendering/{PhaserGame.ts,scenes/,entities/,effects/,animations/}
    ui/{components/,styles/}
    utils/{rng.ts,ids.ts,validation.ts}
  tests/{unit/,integration/,e2e/}
```
Do not create empty files just to match this tree; create modules when they contain working behaviour.

## Domain model
`RunState` must include schema version, run ID/seed, difficulty/modifiers, selected acts, current act/encounter, generated route/current node, company roster (max 10), inventory/equipment assignments, artifacts, encounter history/choices, run status and Renown earned. Include battle state only if mid-battle saving is supported.

`HeroInstance` includes definition ID, instance ID, rarity, level/XP, calculated stats, upgrades, specialization, equipment slots, injuries/durations, target priority and active/bench status. Keep immutable base definitions separate from instances.

Battle state supports 7×8 grid, combatants/positions/health/cooldowns/statuses/summons, target priority/AI state, speed/pause, deterministic simulation clock, boss phase, combat log and outcome.

## Combat simulation
Use a fixed timestep or deterministic tick system independent of rendering frame rate. Rendering interpolates positions and effects; it must not decide hits or ability triggers.

Required systems: grid occupancy/movement; target acquisition; range/line/area targeting; basic attacks; ability cooldowns/AI triggers; damage/armor/resistance/crit/dodge; healing/shields; status effects and stacking; summon caps/lifecycle; boss phases; death/resurrection/injury outcome; win/loss and safety timeout.

Use composable ability effect primitives: damage, area damage, heal, shield, status, summon, taunt, pull, knockback, mark, cleanse, resurrect, buff/debuff, etc. Avoid one-off bespoke code for every ability.

Targeting must never select dead/invalid/untargetable units, must avoid unreachable pathfinding loops, and must fall back to valid targets. Backline access must respect protection/taunt. Friendly fire is disabled.

Battle duration targets at 1×: normal 30–60s, elite 45–90s, boss 60–90s. Test many compositions. Avoid infinite fights and use a deterministic understandable timeout.

## OVR
Implement a documented formula from class-weighted stats, equipment and injuries; exclude temporary battle buffs. Calibrate and test:
- Common/Uncommon starting heroes typically 23–27 (range 20–30).
- Mid-run heroes 50–70.
- Late-run heroes 75–90.
- Exceptional builds 90–99.
Tests: meaningful gear/stat upgrade raises OVR; injury reduces it when relevant; temporary battle buff does not change it; fresh Legendary is not near cap; invested Common can exceed fresh Legendary.

## Balance configuration
Keep XP by encounter, active/bench XP share, level thresholds, upgrade weights/effects, rarity probabilities/modifiers, recruit pools, reward tables, injury probabilities/durations, enemy scaling, boss phase thresholds, summon caps/durations, CC caps and cooldown reduction cap in configurable data. Exact numeric values were not all fixed in design; document initial defaults in `OPEN_TUNING_DECISIONS.md`.

## Persistence
Autosave after every encounter and important out-of-combat choice. Version saves; validate loaded data; recover gracefully from corrupt/outdated saves. Store permanent unlocks separately from active run. Provide confirmed reset-progress action. Test reload after recruitment, level-up, equipment changes, artifact gain, injury and route selection. If mid-battle saving is unsupported, save before/after battle and clearly explain safe-boundary behaviour.

## Mobile UX
Portrait first, then desktop. No tiny text, dense tables or hover-only actions. Touch targets roughly 44 CSS px where practical. Entire battlefield visible without scrolling. Roster cards show portrait, name, class, rarity, OVR, level, injury and four class-relevant stats. Full details on demand. Prevent accidental page zoom/scroll during battle without harming accessibility. Respect reduced-motion settings where practical.

## Art pipeline
Use stable asset IDs and fallback handling. Use original/licensed assets only; no franchise art. Hero portraits are distinct illustrated busts, consistent framing/lighting, graphic fantasy, no embedded text. Battle sprites may be simplified but need readable class/faction silhouettes. Use a consistent act/faction visual language. Temporary assets must be intentional and labelled as temporary; do not present coloured circles as finished art.

## Performance and deployment
Target smooth recent iPhone Safari performance. Avoid expensive per-frame DOM work; pool effects; limit particles/summons. Speed controls must alter simulation speed consistently. Test desktop and mobile viewport; manually test real iPhone Safari. Configure Vite base path for GitHub Pages repository subpath, and verify production output at that subpath.

## Milestones
1. Project foundation, routing/screens, data model, seeded RNG, save/load.
2. Hero/class data, recruitment, company management, OVR and progression.
3. Combat simulation and tests.
4. Battle rendering/controls integrated with simulation.
5. Route map, acts, enemy compositions and boss mechanics.
6. Equipment, artifacts, rewards, shops, camps, events and injuries.
7. Renown, unlocks, difficulty and modifiers.
8. Visual polish, assets, mobile QA and deployment.

This is a sequence, not permission to stop after an early milestone. Maintain the full feature checklist throughout.
