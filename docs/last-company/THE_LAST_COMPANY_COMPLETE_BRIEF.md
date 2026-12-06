# THE LAST COMPANY — Complete Codex Brief


---

# THE LAST COMPANY — Codex Development Package

Read in order:
1. `01_GAME_DESIGN.md` — authoritative gameplay specification.
2. `02_CONTENT_BIBLE.md` — hero, faction, boss and content catalogue.
3. `03_TECHNICAL_SPEC.md` — architecture and engineering requirements.
4. `04_CODEX_MASTER_PROMPT.md` — paste into Codex with the repository open.
5. `05_ACCEPTANCE_TESTS.md` — functional QA and release criteria.

The old standalone HTML prototype is not the source of truth. Reuse only sound ideas or assets; build a maintainable project from this specification.

The target is a complete playable game, not a vertical slice. Values not explicitly fixed in the design discussion are tuning defaults, not user-approved immutable rules. Keep them configurable and document them.

Recommended stack: TypeScript, Vite, Phaser 3, Vitest and Playwright. Host as a static site on GitHub Pages. Initial saves are local to the browser; no backend or login is required.


---

# 01 — Game Design Document

## Vision
**The Last Company** is an original single-player fantasy roguelite auto-battler. The player assembles a mercenary company, develops heroes through levels, equipment and artifacts, chooses a dangerous route through a changing campaign, and fights automatic real-time battles. Runs target 40–60 minutes.

The game emphasizes meaningful recruitment, class synergies, build choices, positioning, enemy threat assessment and risk/reward route decisions. This is original IP: do not copy protected characters, names, settings, text, artwork or distinctive designs from other franchises.

## Run loop
1. Start a run; receive five completely random hero offers; choose three.
2. Choose a route node.
3. Prepare the company: choose up to six active heroes from up to ten, arrange positions, equip items and set target priorities.
4. Fight an automatic battle. Pause and adjust individual targeting priorities if desired.
5. Receive XP and a reward choice.
6. Resolve level-ups, recruitment, equipment, artifacts and injuries.
7. Continue until the third act boss is defeated or the entire company loses.
8. Award Renown and unlock content. A successful run unlocks the next difficulty.

No retry after total defeat. Losing still earns Renown.

## Campaign
There are six acts. Every run randomly selects three in coherent difficulty progression. Each act has 4–5 encounters including its boss, so a run has 12–15 encounters and exactly three bosses. Each act has a distinct environment, faction, enemy roster, boss, events and selected exclusive rewards.

Route nodes: normal battle, elite, boss, shop/special vendor, camp, event and treasure. The map branches and remains readable on a phone. After boss three, the normal run ends in victory. A rare optional secret challenge may exist but cannot block the normal ending.

## Acts and factions
1. **The Borderlands** — human mercenaries, deserters, bandits and disgraced knights.
2. **The Cursed Lands** — undead, wraiths and gravebound constructs.
3. **The Savage Marches** — orcs, goblins, trolls and war beasts.
4. **The Infernal Wastes** — demons, cultists and corrupted elementals.
5. **The Ancient Wilds** — ancient elves, druids, beasts and nature spirits; dangerous and alien, not uniformly evil.
6. **The Dragon Dominion** — dragon cultists, drakes and dragonkin.

All 16 hero classes can appear in all acts. Optional regional weighting may add flavour but never class-lock a region.

## Difficulty
Initial difficulty is **Challenging**. Success should require good decisions but not depend on a lucky Legendary. Successful runs unlock higher difficulty. Higher tiers add enemy variety, abilities, synergies, elite encounters and boss mechanics; do not rely only on HP/damage inflation.

Optional modifiers can alter strategy: stronger summons, more elites, improved rewards paired with risk, faster XP, increased injury risk. Describe modifiers before starting; they may grant extra Renown.

## Company and recruitment
- Company cap 10; active team cap 6; up to 4 on bench.
- Freely swap active/bench, formation, equipment and targeting before each encounter. Lock these when battle begins.
- If full, recruiting requires replacing/dismissing a hero. Dismissal affects only the current run.
- No duplicate merging.
- Start with five completely random offers and select three. Do not guarantee role balance, class diversity or protection against similar offers. Starting rarity is normally Common, occasionally Uncommon.
- Recruit later through shops, difficult encounter rewards and events. Shops usually show three random heroes. There is no gold currency; offers require explicit trade-offs, reward choices or special opportunities.

There are 16 classes and three distinct named heroes per class: 48 unique heroes. Each hero has a portrait, stat profile, passive, active ability and class. Three heroes of one class share its specialization tree but differ in stats, passive and active ability. No hero personality system.

## Rarity
Every hero can appear in Common, Uncommon, Rare, Epic or Legendary. Higher rarities are less common but may appear early. Rarity changes stats, trait strength and/or ability variations, not just cosmetics. Legendary has a gold visual treatment. A Common hero invested over a run can surpass a fresh Legendary.

## OVR and stats
OVR is a 1–99 quick comparison score based on class-weighted stats, equipment and injuries. Temporary battle buffs do not affect OVR. It must reflect meaningful upgrades, not be decorative.

Progression targets:
- Start: approximately 20–30 (typically 23–27).
- Mid-run: 50–70.
- Late-run: 75–90.
- Exceptional build: 90–99.

A fresh Legendary must not start at 90. Show OVR and four class-relevant stats on roster/recruitment cards; show all stats in hero detail.

Stats: Health, Attack, Armor, Attack speed, Movement speed, Attack range, Crit chance, Crit damage, Magic resistance, Dodge, derived Healing power, derived Cooldown reduction and Summon strength.

## Leveling
- Hero level cap 10. Player chooses every level-up.
- Three randomized upgrade choices per level-up: stat boosts, ability/passive improvements, cooldown reduction, secondary attributes or playstyle-changing effects.
- Active heroes get full XP; bench heroes reduced XP.
- XP after level 10 is discarded.
- Class specialization choices at key milestones; shared tree per class, with meaningful branches (e.g. Warrior: Warlord/Berserker; Mage: Pyromancer/Frostweaver).
- Choices are permanent for the run. No respec except a rare explicit opportunity.
- Progression should be steady across a 12–15 encounter run.

## Combat
- Portrait-first 7-column × 8-row grid. Allies occupy bottom half; enemies top half. Up to six heroes.
- Entire battlefield visible without scrolling or zooming.
- Top-down battlefield with hybrid grid movement and fluid animation. Units generally hold positions but move to attack, pursue or avoid abilities.
- No formation bonuses. Position matters through range, protection, target access, AoE and synergies.
- Automatic real-time combat. Player may pause/resume, change each hero's target priority during combat, and select 1×/2×/3× speed. No manual movement, attacks or ability casting.
- Target priorities: nearest, lowest HP, highest threat, backline, support/healer. Some may be invalid/less effective for certain classes; explain this in UI.
- Every hero has an automatic basic attack, passive and active ability. Abilities trigger automatically when appropriate and use cooldowns.
- No mana/resource management. Cooldown reduction is allowed but capped sensibly.
- AoE damages enemies only; friendly fire disabled.
- Crowd control: stun, slow, freeze, knockback, silence, taunt. Keep durations relatively short.
- Healing: multiple classes can heal/lifesteal; dedicated healers are substantially better. No class is mandatory; teams without Cleric can survive through shields, lifesteal, defense and positioning.
- Summons can be temporary or persist until killed/battle end; differentiate roles and enforce sensible caps.
- Selected heroes/effects may resurrect an ally; rare and limited (once per battle is a reasonable default).

Battle duration at 1×: normal 30–60 sec; elite 45–90 sec; boss 60–90 sec. Ordinary encounters should not exceed 90 sec. Avoid infinite fights; use deterministic timeout resolution.

Battle UI: health bars, significant damage numbers only, buff/debuff/cooldown indicators, readable special animations, death/kill notifications, boss phase changes, expandable battle log, speed and pause controls.

## Recovery and injuries
All surviving heroes return to full health after each encounter. Healing matters during battle, not as between-battle attrition. Camps focus on injuries and improvements, not normal health restoration.

Heroes downed in battle survive the encounter but may receive temporary injuries. Not every downed hero gets one; probability/severity depends on circumstances. Injuries reduce a stat or add a drawback for several encounters, show penalty and remaining duration, expire automatically and can be removed early by camps, healers, events, gear or artifacts. No permanent injury history.

If the entire company loses, the run ends immediately.

## Equipment and artifacts
Four equipment slots: Weapon, Armor, Accessory 1, Accessory 2. Gear transfers freely outside combat. Common gear is simple; higher rarities add mechanics/synergies; Legendary may define a build. Effects must be functional.

Artifacts and company upgrades are one unified Artifact system; do not create a separate company-upgrade track. Artifacts affect the whole company, an individual, a class or a combat mechanic. No hard artifact cap; target 6–8 in a successful run. Effects may be passive bonuses, new mechanics, synergies or trade-offs. Examples: stronger summons; every third ability triggers an extra effect; backline protection while Knight lives; heal after kill.

## Economy and rewards
No gold currency and no consumable inventory (no potions, bombs or scrolls). No gold income/discount upgrades.

- Normal: XP plus choose 1 of 3 randomized rewards; possible small bonus.
- Elite: more XP, choose 2 of 3, better Rare/Epic gear chance, special recruit/artifact chance.
- Boss: large XP, choose 1 major reward from 3, guaranteed special loot and unlock next act.
- Reward types: equipment, artifacts, recruitment, hero training/XP, special rewards.
- Shops/events offer 2–3 randomized options; some free, others require a trade-off (sacrifice gear, accept drawback, give up another reward or take a risk).
- Camps offer 2–3 options: remove/reduce injury, improve hero, upgrade item, gain artifact or recruit special character.
- Avoid inventory management overload.

## Events, story and Renown
Events are short text encounters with 2–3 choices, not long dialogue trees. There is overarching story and act lore; randomized act order changes context. No hero personality dialogue.

Renown is permanent progression, not spendable currency. Earn it for enemies/bosses, encounters/milestones, discoveries/events and victory. Losing still grants Renown. A fixed automatic track unlocks heroes, gear, artifacts, enemies, bosses, events, modifiers and difficulty. No permanent stat bonuses, starting gold or XP multipliers. Every run begins on equal mechanical footing.

## Visual direction and screens
Selected style: **Graphic fantasy** — mature/dark medieval fantasy, strong silhouettes, high contrast, bold shapes, dramatic effects, graphic-novel sensibility; not cartoonish mobile style.

Detailed illustrated hero portraits in menus/recruitment/roster; simplified animated battlefield sprites; act-specific backgrounds, lighting and effects. Fast regular attacks, impactful special abilities and unique boss animations/phases; avoid long animations.

Screens: main menu/run start; skippable contextual first-run tutorial; recruitment; route map; company preparation/roster/bench; hero detail/level-up/specialization; equipment/artifact management; battle; rewards; shop/camp/event; run summary/Renown/unlocks.

## Tutorial, save and non-goals
Tutorial appears only on first run, is skippable and contextual. Explain route, preparation, automation, targeting, rewards and meta-progression.

Autosave after every encounter and important state changes. Persist seed, acts, route/map, heroes, levels, XP, upgrades, specialization, equipment, artifacts, injuries, choices, unlocks, encounter history and Renown. Save locally in browser; cloud save is future optional work. If mid-battle save is unsupported, save at safe boundaries and say so.

Non-goals: multiplayer, app-store release requirement, gold economy, consumable inventory, hero personality system, direct manual battle controls, mandatory class composition, permanent stat power bonuses, long dialogue trees, fake screens/buttons.


---

# 02 — Content Bible

All content below is original working IP. The three heroes in a class share a specialization tree but have distinct stats, passive and active ability. Every hero can roll any rarity.

## 16 classes / 48 heroes

### 1. Warrior — adaptable melee
- **Aldren Voss:** balanced vanguard; *Measured Advance* rewards switching targets; *Crescent Sweep* short frontal cleave.
- **Mara Thorn:** quick duelist; *Battle Rhythm* builds attack speed through consecutive hits; *Riposte* timed counterstrike.
- **Dain Rook:** heavy weapon fighter; *Unyielding Grip* improves damage against armored foes; *Rending Blow* high-impact armor-weakening strike.
Specializations: Warlord (team tempo/rally) / Berserker (aggressive self-scaling damage).

### 2. Knight — protector/tank
- **Ser Caldus:** shield guardian; *Oathwall* reduces damage to nearby ally; *Shield Bastion* defensive barrier.
- **Brienne Vale:** mobile protector; *Interpose* redirects some attacks from vulnerable ally; *Vigilant Charge* gap-closing taunt.
- **Orsik Brand:** armored bruiser; *Iron Discipline* grants armor while holding position; *Bulwark Slam* area taunt/stagger.
Specializations: Sentinel (protection/mitigation) / Crusader (counterattacks/holy damage).

### 3. Berserker — low-health aggression
- **Korga Ashhand:** *Blood Heat* increases attack as health falls; *Whirl of Ruin* area spin.
- **Ysra Redwake:** *Pain into Fury* converts damage received into offensive surge; *Severing Rush* multi-target dash.
- **Hadrik Wolfscar:** *Last One Standing* gains power when outnumbered; *Headsman* bonus damage to low-health targets.
Specializations: Reaver (lifesteal/sustain) / Dreadnought (burst and critical-health resistance).

### 4. Rogue — assassin/disruption
- **Sable Venn:** *Exposed Nerve* bonus vs isolated targets; *Shadowstep* repositioning strike.
- **Nix Arclow:** *Quiet Wound* stacking bleed; *Needle Fan* rapid multi-target throws.
- **Tarin Quill:** *Predator's Patience* crit vs distracted foes; *Blackout* brief silence and heavy strike.
Specializations: Executioner (crit/finishers) / Saboteur (bleed/silence).

### 5. Ranger — ranged precision
- **Eira Fen:** *Far Sight* benefits from range; *Piercing Flight* line shot.
- **Tomas Reed:** *Marked Quarry* marks target for allies; *Hawk's Signal* coordinated focus-fire mark.
- **Vey Larkspur:** *Quickdraw* attack speed after kill; *Rain of Arrows* enemy-only area attack.
Specializations: Deadeye (single-target precision) / Warden (traps/marks/control).

### 6. Mage — elemental/area magic
- **Ilyra Sorn:** fire; *Kindling* builds burn; *Cinderfall* area fire.
- **Orren Vey:** frost; *Cold Logic* improves control on slowed enemies; *Rime Prison* brief freeze.
- **Maelis Dusk:** arcane; *Resonant Thread* empowers every third spell; *Star Lance* high-damage bolt.
Specializations: Pyromancer (burn/spread) / Frostweaver (slow/freeze/control).

### 7. Cleric — dedicated healer/protector
- **Sister Elowen:** *Merciful Light* improves healing on low-health allies; *Mending Word* strong single-target heal.
- **Brother Halvek:** *Votive Guard* grants shields after healing; *Sanctuary* protective zone.
- **Anja Solmere:** *Steadfast Hands* improves healing under pressure; *Dawn's Return* limited once-per-battle resurrection/emergency recovery.
Specializations: Lifebinder (healing) / Aegis Priest (shields/mitigation).

### 8. Necromancer — undead summons/control
- **Velis Morcant:** *Grave Tithe* gains power when enemies fall; *Raise Boneguard* temporary tank summon.
- **Nera Voss:** *Thin the Veil* improves summoned spirits; *Wraithbound* backline hunter summon.
- **Thane Hollow:** *Ashen Harvest* gains buff from fallen units; *Grave Bloom* area curse and undead emergence.
Specializations: Bone Regent (durable undead) / Soulweaver (wraiths/curses).

### 9. Druid — nature/healing/beasts
- **Awen Briar:** *Living Ground* strengthens while stationary; *Thornwake* roots/damages area.
- **Bram Mossward:** *Wild Kinship* improves nature summons; *Call the Stag* charging guardian.
- **Sylvi Rainroot:** *Green Renewal* healing over time; *Verdant Surge* heals allies and damages nearby foes.
Specializations: Thornkeeper (roots/control) / Wildheart (beasts/healing/transformation).

### 10. Spellblade — melee/magic hybrid
- **Kael Ardent:** *Runebound Edge* adds magic damage to attacks; *Flarecut* magical cleave.
- **Mira Veylan:** *Ward on Steel* shield after ability; *Prism Guard* absorbs/reflects damage.
- **Soren Kest:** *Spell Momentum* rewards alternating attacks/spells; *Blink Thrust* teleport strike.
Specializations: Runeblade (spell-enhanced attacks) / Spellguard (countermagic/defense).

### 11. Skywarden — wind/lightning/gravity
- **Aeris Vael:** *Storm Charge* builds charge through movement; *Forked Thunder* chain lightning.
- **Tovin Skyrend:** *Updraft* improves dodge after repositioning; *Gale Break* knockback cone.
- **Lysa Cloudmere:** *Weightless Step* reduces incoming ranged accuracy; *Falling Star* pull and area damage.
Specializations: Stormcaller (lightning/chains) / Tempest Dancer (mobility/control).

### 12. Illusionist — decoys/confusion
- **Veyra Nhal:** *False Image* periodically creates decoy; *Hall of Doubles* multiple decoys.
- **Corin Glass:** *Doubt* reduces enemy accuracy after being targeted; *Turnabout* brief group confusion.
- **Pell Ashwick:** *Phantom Opening* improves ally crit vs confused enemies; *Unseen Angle* redirects allies to vulnerable foe.
Specializations: Mirage (decoys/evasion) / Enchanter (confusion/target manipulation).

### 13. Aegisknight — barriers/absorption
- **Darius Sol:** *Aegis Field* periodic shields to adjacent allies; *Wall of Dawn* team barrier.
- **Iven Marr:** *Stored Force* stores absorbed damage; *Release the Ward* converts it to burst.
- **Kaia Vell:** *Spellbreak Mantle* reduces magic damage; *Null Bastion* suppresses enemy spells in area.
Specializations: Bulwark (team shields) / Spellbreaker (anti-magic/stored damage).

### 14. Metalscourge — metal-enhanced physical combat
- **Rovan Krail:** *Ironblood* armor/attack after hit; *Ferric Surge* offensive enhancement.
- **Tessa Bronzewake:** *Tempered Edge* improves nearby ally attack; *Steel Chorus* attack-speed/armor buff.
- **Garran Pike:** *Metal Fatigue* weakens armored enemies; *Crushplate* armor-breaking blow.
Specializations: Forgemaster (team enhancements) / Shatterer (armor break/burst).

### 15. Ironweaver — telekinetic metal weapons
- **Nym Orrel:** *Orbiting Steel* periodic extra strikes; *Blade Array* multi-target attack.
- **Edrik Sile:** *Vector Shift* improves angles/target access; *Impaling Line* piercing projectile.
- **Sera Korr:** *Iron Halo* intercepts projectiles; *Spiral Guard* spinning defensive/offensive field.
Specializations: Blade Conductor (multi-target weapons) / Iron Sentinel (interception/defense).

### 16. Edgedancer — agile skirmisher/friction
- **Liora Venn:** *Slipstream* improves dodge after movement; *Silken Cut* rapid repositioning strike.
- **Renn Tal:** *Frictionless Rhythm* attack speed while moving; *Glide Through* line pass-through attack.
- **Mirael Suth:** *Shared Momentum* boosts ally movement after dodge; *Unbound Step* reposition and team evasion.
Specializations: Flowblade (mobility/rapid attacks) / Slipguard (evasion/team support).

## Six act identities, enemy rosters and bosses

### Act I — The Borderlands
Rain-dark roads, ruined watchtowers, burned farms, muddy palisades. Human mercenaries, deserters, bandits and disgraced knights.
Enemies: Levy Guard (frontline), Crossbowman (ranged), Houndmaster (hound support), Cutpurse (backline flanker), Banner Sergeant (rally aura), Hedge Arcanist (disruption caster), Ironbound Veteran (elite armoured bruiser).
Boss: **The Black Marshal** — cycles between shielded formation, rally and aggressive charge. Banner support units reinforce his control; disrupting them weakens him.

### Act II — The Cursed Lands
Cold marsh, dead trees, broken crypts, pale fire. Undead, wraiths and gravebound constructs.
Enemies: Boneguard (tank), Grave Archer (ranged), Gravecaller (skeleton summon), Wraith (backline assassin), Rotbound (decay bruiser), Mourner (debuff support), Death Knight (elite aura bruiser).
Boss: **The Hollow King** — protected by grave guards; later raises fallen units and changes attack pattern. Manage guards and punish resurrection windows.

### Act III — The Savage Marches
Red cliffs, scorched camps, crude siege engines, storm-lit ravines. Orcs, goblins, trolls and war beasts.
Enemies: Goblin Skirmisher (fast), Orc Breaker (bruiser), Bonecrusher Troll (regenerating tank), War Drummer (tempo support), Boar Rider (line charge), Goblin Hexer (ranged debuffer), Ironjaw Champion (elite stagger bruiser).
Boss: **Ghorak the Chain-Breaker** — sweeping attacks, chained pulls and enrage. Support devices/guards can alter the fight.

### Act IV — The Infernal Wastes
Black volcanic glass, ember storms, ruined shrines, burning fissures. Demons, cultists and corrupted elementals.
Enemies: Cinderling (explosive), Ashbound (burn bruiser), Hellwing (mobile diver), Rift Adept (zone caster), Pit Warden (tank/taunt), Ember Priest (support), Doom Herald (elite aura caster).
Boss: **Varkhiel, the Furnace Regent** — armoured shell, infernal support cycle and overheat phase. Telegraph area attacks and respond to support.

### Act V — The Ancient Wilds
Enormous roots, luminous canopy, old stone circles, mist and bioluminescence. Ancient elves, druids, beasts and nature spirits.
Enemies: Thorn Sentinel (frontline), Briar Archer (ranged/root), Stagbound (charger), Moth Seer (support), Rootweaver (control caster), Mooncat (evasive assassin), Elder Treant (elite regenerating tank).
Boss: **The Verdant Oracle** — alternates mobile spirit and rooted ancient forms, changes arena with roots and calls guardians.

### Act VI — The Dragon Dominion
High volcanic citadels, ash-filled sky, colossal bones, molten gold. Dragon cultists, drakes and dragonkin.
Enemies: Scale Guard (armoured frontline), Drakebound (fast melee), Ashwing (flying ranged), Cult Seer (support), Broodkeeper (hatchling summoner), Flame Herald (burn caster), Elder Drake (elite flying bruiser).
Boss: **Vael Turog, the Crowned Wyrm** — ground assault, aerial breath patterns and exposed-core final phase. Cultists can alter attacks if left alive.

## Equipment content direction
Four slots per hero: weapon, armor and two accessories. Build a data-driven pool with enough variety to prevent repetitive drops; production target 8–12 items per slot family across rarities, plus selected act-exclusive variants. This is a target, not a fixed user-approved count.

Concepts:
- Bordersteel Longsword — attack and chance to pierce armor.
- Marshal's Standard — ally attack improves after wearer ability.
- Graveglass Bow — bonus against summons or weakened foes.
- Bonebound Cuirass — armor, slightly reduced movement.
- Ashen Heart — burn lasts longer and deals more damage.
- Rootwoven Mantle — healing and root resistance.
- Stormcoil Spear — periodic chain lightning after movement.
- Dragonbone Aegis — mitigates a large hit and grants barrier.
- Oathkeeper's Ring — stronger shield when ally critically wounded.
- The Last Edge (Legendary) — kill low-health enemy to empower next ability.

Item effects must be data-driven and actually implemented.

## Artifact content direction
Initial target: at least 30 distinct artifacts, across company, class, hero and combat-mechanic effects. Examples:
- Ashen Menagerie: summons gain health/damage.
- The Third Bell: every third allied ability triggers a secondary pulse.
- Oath of the Rearguard: backline allies take less damage while a Knight lives.
- Feast of Crows: allies recover a little health after a kill during battle.
- Broken Hourglass: cooldowns recover faster, but elites gain minor speed.
- Mirror Shard: first critical hit against each ally is partly reflected.
- Root-Crowned Idol: Druid/nature summons gain control duration.
- Wyrm's Tooth: increased boss damage, slightly reduced normal-enemy damage.

## Events and enemy rules
Create an initial pool of at least 18 events (three per act), each with 2–3 meaningful choices and distinct outcomes. Event seeds: wounded patrol trades intelligence for item; sealed crypt offers artifact at injury risk; travelling smith upgrades a weapon for another gear item; shrine removes injury but adds temporary drawback; deserter recruit requires sacrifice; storm empowers Skywarden effects while weakening another system.

Every enemy needs a role, target preferences, basic attack, passive/active ability, silhouette, threat/counterplay and faction tags. Encounters should combine frontline protection, backline threats, supports, summons and control. Do not use the same composition with scaled stats.


---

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


---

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


---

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
