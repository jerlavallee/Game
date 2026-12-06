const rows = [
 ['warrior','Warrior','Warlord','Berserker',[['Aldren Voss','Measured Advance','Crescent Sweep'],['Mara Thorn','Battle Rhythm','Riposte'],['Dain Rook','Unyielding Grip','Rending Blow']]],
 ['knight','Knight','Sentinel','Crusader',[['Ser Caldus','Oathwall','Shield Bastion'],['Brienne Vale','Interpose','Vigilant Charge'],['Orsik Brand','Iron Discipline','Bulwark Slam']]],
 ['berserker','Berserker','Reaver','Dreadnought',[['Korga Ashhand','Blood Heat','Whirl of Ruin'],['Ysra Redwake','Pain into Fury','Severing Rush'],['Hadrik Wolfscar','Last One Standing','Headsman']]],
 ['rogue','Rogue','Executioner','Saboteur',[['Sable Venn','Exposed Nerve','Shadowstep'],['Nix Arclow','Quiet Wound','Needle Fan'],['Tarin Quill',"Predator’s Patience",'Blackout']]],
 ['ranger','Ranger','Deadeye','Warden',[['Eira Fen','Far Sight','Piercing Flight'],['Tomas Reed','Marked Quarry',"Hawk’s Signal"],['Vey Larkspur','Quickdraw','Rain of Arrows']]],
 ['mage','Mage','Pyromancer','Frostweaver',[['Ilyra Sorn','Kindling','Cinderfall'],['Orren Vey','Cold Logic','Rime Prison'],['Maelis Dusk','Resonant Thread','Star Lance']]],
 ['cleric','Cleric','Lifebinder','Aegis Priest',[['Sister Elowen','Merciful Light','Mending Word'],['Brother Halvek','Votive Guard','Sanctuary'],['Anja Solmere','Steadfast Hands',"Dawn’s Return"]]],
 ['necromancer','Necromancer','Bone Regent','Soulweaver',[['Velis Morcant','Grave Tithe','Raise Boneguard'],['Nera Voss','Thin the Veil','Wraithbound'],['Thane Hollow','Ashen Harvest','Grave Bloom']]],
 ['druid','Druid','Thornkeeper','Wildheart',[['Awen Briar','Living Ground','Thornwake'],['Bram Mossward','Wild Kinship','Call the Stag'],['Sylvi Rainroot','Green Renewal','Verdant Surge']]],
 ['spellblade','Spellblade','Runeblade','Spellguard',[['Kael Ardent','Runebound Edge','Flarecut'],['Mira Veylan','Ward on Steel','Prism Guard'],['Soren Kest','Spell Momentum','Blink Thrust']]],
 ['skywarden','Skywarden','Stormcaller','Tempest Dancer',[['Aeris Vael','Storm Charge','Forked Thunder'],['Tovin Skyrend','Updraft','Gale Break'],['Lysa Cloudmere','Weightless Step','Falling Star']]],
 ['illusionist','Illusionist','Mirage','Enchanter',[['Veyra Nhal','False Image','Hall of Doubles'],['Corin Glass','Doubt','Turnabout'],['Pell Ashwick','Phantom Opening','Unseen Angle']]],
 ['aegisknight','Aegisknight','Bulwark','Spellbreaker',[['Darius Sol','Aegis Field','Wall of Dawn'],['Iven Marr','Stored Force','Release the Ward'],['Kaia Vell','Spellbreak Mantle','Null Bastion']]],
 ['metalscourge','Metalscourge','Forgemaster','Shatterer',[['Rovan Krail','Ironblood','Ferric Surge'],['Tessa Bronzewake','Tempered Edge','Steel Chorus'],['Garran Pike','Metal Fatigue','Crushplate']]],
 ['ironweaver','Ironweaver','Blade Conductor','Iron Sentinel',[['Nym Orrel','Orbiting Steel','Blade Array'],['Edrik Sile','Vector Shift','Impaling Line'],['Sera Korr','Iron Halo','Spiral Guard']]],
 ['edgedancer','Edgedancer','Flowblade','Slipguard',[['Liora Venn','Slipstream','Silken Cut'],['Renn Tal','Frictionless Rhythm','Glide Through'],['Mirael Suth','Shared Momentum','Unbound Step']]],
];

export const CLASSES = rows.map(([id,name,specA,specB,heroes])=>({id,name,specializations:[specA,specB],heroes}));
export const HEROES = rows.flatMap(([classId,className,specA,specB,heroes],ci)=>heroes.map(([name,passive,active],hi)=>({
 id:`${classId}-${hi+1}`,name,classId,className,specs:[specA,specB],passive,active,portrait:`portrait-${classId}-${hi+1}`,
 role:['knight','aegisknight'].includes(classId)?'tank':['cleric','druid'].includes(classId)?'support':['ranger','mage','necromancer','ironweaver'].includes(classId)?'ranged':'fighter',
 statsFocus:['knight','aegisknight'].includes(classId)?['health','armor','attack','magicResistance']:['cleric','druid'].includes(classId)?['health','healingPower','cooldownReduction','armor']:['ranger','mage','necromancer','ironweaver'].includes(classId)?['attack','range','crit','speed']:['health','attack','speed','crit'],
 stats:{health:86+(ci%4)*5+(hi===0?7:hi===2?-5:0),attack:11+(ci%5)*1.5+hi*1.3,armor:3+(ci%4)*1.2+(hi===1?1:0),speed:1.05+(ci%3)*.08+hi*.04,range:['ranger','mage','cleric','necromancer','druid','skywarden','illusionist','ironweaver'].includes(classId)?4:1,crit:0.05+(ci%4)*.01,critDamage:1.5,magicResistance:['cleric','knight','aegisknight'].includes(classId)? .08:.03,dodge:['rogue','edgedancer','illusionist'].includes(classId)? .1:.03,healingPower:['cleric','druid'].includes(classId)? .25:.05,cooldownReduction:0,summonStrength:['necromancer','druid'].includes(classId)?1.15:1}
})));
export const RARITIES=['Common','Uncommon','Rare','Epic','Legendary'];
export const RARITY_FACTOR={Common:1,Uncommon:1.08,Rare:1.17,Epic:1.28,Legendary:1.4};
export function getHero(id){return HEROES.find(h=>h.id===id);}
