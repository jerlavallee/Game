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
