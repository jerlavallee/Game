# Open Tuning Decisions

These are provisional configurable defaults because the design marks unspecified numerical values as tuning decisions.

- Fixed combat step: 100 ms; safety timeout: 100 seconds normal, 120 elite/boss. A timeout compares remaining health fraction, then surviving unit count, then seed-stable tie break.
- Base rarity weights: Common 70%, Uncommon 22%, Rare 6%, Epic 1.7%, Legendary 0.3%; opening recruit offers use Common 92%, Uncommon 8%.
- Rarity stat factors: Common 1.00, Uncommon 1.08, Rare 1.17, Epic 1.28, Legendary 1.40; apply a smaller trait-strength bonus too. Fresh Legendary OVR remains well below 90.
- OVR formula: `clamp(round(25 + (weightedCurrentPower - weightedBasePower) × 0.22 + (level - 1) × 4.5 - injuryPenalty), 1, 99)`, where weighted power is `health × .20 + attack × 3.3 + armor × 2.5 + attackSpeed × 10 + range × 2 + critChance × 50`; equipped item stats are included, and an injury costs `penalty ×` 5/9/6/8/5 points for health/attack/armor/speed/crit respectively. Temporary combat effects are excluded.
- Hero level cap 10; active heroes receive full encounter XP, bench heroes 50%; level curve starts at 100 XP and increases by 55 XP per level.
- Company limit 10; active limit 6; summon cap 3 per side; crowd control duration cap 4 seconds; cooldown reduction cap 35%.
- Each act has four nodes before a boss; route alternatives branch between encounters and collectively expose normal, elite, shop, camp, event and treasure nodes across a run.
- Injury chance begins at 35% for a downed hero and increases with repeated downs; default duration is 2 encounters.
- Provisional battle tuning: 100 ms fixed step; normal/elite enemy HP base `360 + 16 × actIndex` (+75 elite); boss adds 600 HP; enemy base attack `4 + actIndex` (+6 boss; ×1.2 elite); allies use 1.55× base attack and 0.55× base attack-speed stat. Current bounded scenarios confirm balanced and summon-focused trios in/near intended windows, but a melee-only trio still fails normal/elite scenarios. These numbers need revision after broader encounter testing.
- Static local save stores safe-boundary state; battle is resolved before the next save. Mid-battle reload resumes from pre-battle preparation, not from an in-flight tick.

Tune after real full-run playtests; none of these defaults are immutable product rules.
