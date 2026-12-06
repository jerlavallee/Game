import test from 'node:test';
import assert from 'node:assert/strict';
import {RNG} from '../src/game/rng.js';
import {HEROES,CLASSES,getHero} from '../src/data/heroes.js';
import {ACTS,ARTIFACT_NAMES,createRoute} from '../src/data/campaign.js';
import {newRun,finishRecruitment,chooseNode} from '../src/game/state.js';
import {createHero,ovr,applyUpgrade,rollLevelChoices} from '../src/game/progression.js';
import {createBattle,stepBattle,setTargetPriority} from '../src/game/combat.js';

test('seeded random stream is reproducible and shuffled offers stay randomized',()=>{
 const a=new RNG('seed-42'),b=new RNG('seed-42');assert.deepEqual(Array.from({length:12},()=>a.next()),Array.from({length:12},()=>b.next()));
 assert.deepEqual(newRun('seed-42').offers.map(x=>x.definitionId),newRun('seed-42').offers.map(x=>x.definitionId));
});
test('catalogue contains 48 distinct heroes across all 16 classes',()=>{
 assert.equal(HEROES.length,48);assert.equal(new Set(HEROES.map(x=>x.name)).size,48);assert.equal(CLASSES.length,16);
 assert.ok(HEROES.every(h=>h.passive&&h.active&&h.portrait&&h.stats.health>0));
});
test('starting OVR is calibrated; rarity, upgrades, gear and injuries move it',()=>{
 const d=HEROES[0],common=createHero(d,'Common','common'),legendary=createHero(d,'Legendary','legendary');
 assert.ok(ovr(common)>=20&&ovr(common)<=30);assert.ok(ovr(legendary)<40);assert.ok(ovr(legendary)>ovr(common));
 const before=ovr(common);common.equipment.weapon={attack:4};assert.ok(ovr(common)>before);common.injuries=[{stat:'attack',penalty:.2}];assert.ok(ovr(common)<before+5);
 let choices;for(let i=0;i<100;i++){choices=rollLevelChoices(new RNG(`upgrade-${i}`),common);if(choices.some(x=>x.stat==='attack'))break;}const attack=choices.find(x=>x.stat==='attack');assert.ok(attack);applyUpgrade(common,attack);assert.equal(common.level,2);assert.ok(ovr(common)>before);
 const invested=createHero(d,'Common','invested');invested.level=10;invested.bonuses={attack:18,armor:8,health:70};assert.ok(ovr(invested)>ovr(legendary));
});
test('recruitment selects three and route exposes meaningful branching',()=>{
 const run=newRun('recruit');assert.equal(run.offers.length,5);run.selectedOffers=[0,1,2];assert.equal(finishRecruitment(run),true);assert.equal(run.roster.length,3);assert.equal(run.route[0].nodes.length,2);assert.equal(run.route[4].nodes[0].type,'boss');
 assert.equal(chooseNode(run,run.route[0].nodes[0].id),true);assert.ok(['prepare','event'].includes(run.status));
});
test('battle simulation is deterministic; valid target priorities can change',()=>{
 const run=newRun('combat');run.selectedOffers=[0,1,2];finishRecruitment(run);run.node={id:'test',type:'battle'};
 const first=createBattle(run),second=createBattle(run);assert.equal(setTargetPriority(first,first.allies[0].id,'support'),true);assert.equal(first.allies[0].target,'support');
 first.allies[0].target='nearest';stepBattle(first,600);for(let i=0;i<600;i++)stepBattle(second,1);
 assert.equal(first.outcome,second.outcome);assert.equal(first.tick,second.tick);assert.deepEqual(first.units.map(x=>[x.id,Math.round(x.hp),x.alive]),second.units.map(x=>[x.id,Math.round(x.hp),x.alive]));
 assert.ok(first.elapsed<=100);
});
test('all class baselines calibrate to the start range; all difficulty acts and events exist',()=>{
 assert.ok(HEROES.every(d=>{const h=createHero(d,'Common','h');return ovr(h)>=20&&ovr(h)<=30;}));
 assert.equal(ACTS.length,6);assert.equal(ARTIFACT_NAMES.length,30);assert.equal(createRoute(new RNG('routes'),0).length,5);
});
test('boss encounters have one named boss plus act minions and finish deterministically',()=>{
 const run=newRun('bosses');run.selectedOffers=[0,1,2];finishRecruitment(run);run.node={id:'boss-test',type:'boss'};
 const a=createBattle(run),b=createBattle(run);assert.equal(a.enemies.filter(u=>u.isBoss).length,1);assert.equal(a.enemies[0].name,ACTS[run.acts[0]].boss);assert.ok(a.enemies.length>=5);
 stepBattle(a,1000);stepBattle(b,1000);assert.ok(a.outcome);assert.equal(a.outcome,b.outcome);assert.ok(a.elapsed<=100);
});
test('equipment, class specializations and unified artifacts alter combat stats',()=>{
 const run=newRun('effects');run.selectedOffers=[0,1,2];finishRecruitment(run);run.roster[0].equipment.weapon={id:'test-blade',attack:5,effects:['execute']};run.artifacts=[{name:'Ashen Menagerie',effects:['summons']},{name:'The Third Bell',effects:['ability pulse']},{name:'Wyrm’s Tooth',effects:['boss damage, normal damage penalty']}];
 const battle=createBattle(run);assert.ok(battle.allies[0].atk>0);assert.equal(battle.artifactSummons,true);assert.equal(battle.artifactThirdBell,true);assert.equal(battle.artifactWyrm,true);assert.ok(battle.allies[0].itemEffects.includes('execute'));
 const choices=rollLevelChoices(new RNG('spec'),run.roster[0]);const spec=choices.find(c=>c.stat==='spec');if(spec){applyUpgrade(run.roster[0],spec);const next=rollLevelChoices(new RNG('spec2'),run.roster[0]);assert.ok(next.some(c=>c.stat==='spec'));assert.ok(!next.some(c=>c.stat==='spec'&&c.id!==(spec.id==='spec-a'?'spec-b':'spec-a')));}
});
