# 05 — Acceptance Tests and QA Checklist

Record status as `Not tested`, `Pass`, `Fail` or `Blocked`, with date, browser/device and notes. A screen existing is not a pass; test actual behaviour.

## A. Start and recruitment
- [ ] Five random offers generated.
- [ ] No forced role/class diversity or anti-duplicate protection.
- [ ] Select exactly three.
- [ ] Starting rarity normally Common, occasional Uncommon; no fresh Legendary near endgame OVR.
- [ ] Seed reproduces same initial offers.
- [ ] Cards show portrait, name, class, rarity, OVR and four relevant stats.
- [ ] Detail view shows full stats, passive and active.

## B. Company
- [ ] Maximum 10 heroes; maximum six active.
- [ ] Bench management and pre-battle swaps work.
- [ ] Formation, equipment transfer and target priorities editable before combat.
- [ ] Lineup/equipment lock during battle.
- [ ] Recruiting at cap requires replacement/dismissal.
- [ ] Dismissal affects current run only.

## C. Hero roster and progression
- [ ] All 16 classes and 48 distinct named heroes exist.
- [ ] Each hero has individual stat profile, passive, active and portrait assignment.
- [ ] Same-class heroes share specialization tree.
- [ ] Every hero can roll all five rarity tiers.
- [ ] Rarity affects mechanics/stats, not just cosmetics.
- [ ] Invested Common can outgrow fresh Legendary.
- [ ] Level cap 10; three randomized choices at every level-up.
- [ ] Active XP full, bench XP reduced; XP beyond cap discarded.
- [ ] Specializations materially change playstyle.
- [ ] No ordinary respec.

## D. OVR
- [ ] Starting typical 23–27, overall target 20–30.
- [ ] Mid-run 50–70; late 75–90; exceptional 90–99.
- [ ] Meaningful stat/gear changes affect OVR.
- [ ] Relevant injuries lower OVR.
- [ ] Temporary battle buffs do not affect OVR.
- [ ] Fresh Legendary does not start near 90.
- [ ] Formula documented and unit-tested.

## E. Campaign
- [ ] Six acts exist; each run selects three in coherent progression.
- [ ] Each act has 4–5 encounters including boss; run has 12–15 encounters and three bosses.
- [ ] Branching route includes normal, elite, boss, shop, camp, event and treasure.
- [ ] Nodes have real consequences.
- [ ] All classes remain available in all acts.
- [ ] Act visuals, factions and rewards feel distinct.
- [ ] Boss mechanics differ from normal enemies; phases/telegraphs work.
- [ ] Secret challenge optional.

## F. Combat
- [ ] 7×8 grid; allies bottom half and enemies top half.
- [ ] Entire battlefield visible in portrait without scroll/zoom.
- [ ] Combat automatic; pause/resume works.
- [ ] Individual target priorities can be changed during battle.
- [ ] 1×/2×/3× speed works consistently.
- [ ] Priorities: nearest, lowest HP, highest threat, backline, support/healer where valid.
- [ ] AI never targets dead/invalid units and does not loop on unreachable targets.
- [ ] Position/range affects attacks and target access.
- [ ] Basic attacks, passives and active abilities differ and work.
- [ ] Abilities auto-trigger appropriately and respect cooldowns.
- [ ] AoE never damages allies.
- [ ] Damage, armor, resistance, crit and dodge work.
- [ ] Healing, shields, CC and summons work.
- [ ] Summons have caps/lifecycles.
- [ ] Resurrection works only for eligible effects and respects limits.
- [ ] Boss phases and mechanics work.
- [ ] Normal battles generally 30–60 sec at 1×; elite/boss 45–90 sec.
- [ ] No infinite battles; timeout is deterministic and understandable.
- [ ] Combat log accurately records major events.

## G. Recovery and injuries
- [ ] Survivors return to full health after encounters.
- [ ] Downed heroes survive but may receive injury; not every down guarantees one.
- [ ] Injury penalties/duration visible and count down correctly.
- [ ] Injury expires automatically and can be removed early by valid effects.
- [ ] Full company defeat ends run.

## H. Equipment and artifacts
- [ ] Weapon, armor and two accessory slots.
- [ ] Gear transfers outside battle.
- [ ] Rarity tiers have distinct strength/mechanics.
- [ ] Item effects work, not just tooltips.
- [ ] Artifacts are unified; no separate company-upgrade system.
- [ ] Artifacts affect company, hero, class or combat mechanics.
- [ ] No hard artifact cap; 6–8 in successful run is target.
- [ ] Trade-offs are clear and functional.

## I. Rewards/economy/events
- [ ] Normal: XP + choose one of three rewards.
- [ ] Elite: more XP + choose two of three + better rare gear/special chances.
- [ ] Boss: major XP + one major reward of three + guaranteed special loot.
- [ ] Reward types include equipment, artifacts, recruitment, training/XP and special rewards.
- [ ] No gold currency and no consumable inventory.
- [ ] Shop/event options 2–3, with meaningful free/trade-off choices.
- [ ] Camps offer 2–3 meaningful choices.
- [ ] Events offer 2–3 choices with distinct outcomes.

## J. Renown and difficulty
- [ ] Renown earned on victory and defeat based on accomplishments.
- [ ] Fixed automatic unlock track, not spendable currency.
- [ ] Unlocks span heroes, gear, artifacts, enemies, bosses, events, modifiers and difficulty.
- [ ] No permanent stat bonuses, starting gold or XP multipliers.
- [ ] Higher difficulty unlocks after wins and adds mechanics/variety, not only stats.
- [ ] Optional modifiers change strategy and are explained before run.

## K. Save integrity
- [ ] Autosave after each encounter and important choice.
- [ ] Save includes acts/map/heroes/XP/upgrades/spec/equipment/artifacts/injuries/choices/unlocks/Renown.
- [ ] Reload restores accurately.
- [ ] Save is versioned; corrupt/outdated data handled gracefully.
- [ ] Reset requires confirmation.
- [ ] Mid-battle save limitations are honestly explained.

## L. Mobile and visual quality
- [ ] Portrait layout works on common phone dimensions.
- [ ] Battle screen fits without scrolling.
- [ ] Text readable without pinch zoom; touch targets comfortable.
- [ ] No hover-only interactions.
- [ ] Hero portraits distinct; sprites readable by silhouette.
- [ ] Acts visually distinct.
- [ ] Effects communicate damage/status/cooldowns/boss telegraphs.
- [ ] Regular attacks fast; specials impactful without slowing run.
- [ ] No dead buttons or fake controls presented as complete.

## M. End-to-end runs
- [ ] Complete a full three-act run without developer tools.
- [ ] Run includes normal, elite, camp, event, shop and treasure.
- [ ] Complete a run without Cleric.
- [ ] Complete a summon-focused run.
- [ ] Complete a deliberately imbalanced starting trio.
- [ ] Lose a battle; verify run ends and awards Renown.
- [ ] Reload mid-run and finish after restore.
- [ ] Test on actual iPhone Safari.
- [ ] Verify production build and GitHub Pages subpath deployment.

## Release gate
Do not label complete while any core section A–K or M is unverified. Visual polish can be staged, but all core systems must work. List known issues prominently.
