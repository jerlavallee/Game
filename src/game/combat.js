import {ACTS} from '../data/campaign.js';
import {getHero,RARITY_FACTOR} from '../data/heroes.js';
import {RNG} from './rng.js';

const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
const dist=(a,b)=>Math.abs(a.row-b.row)+Math.abs(a.col-b.col);
function enemyStats(name,act,elite,boss,index){
 const base=360+act*16+(elite?75:0)+(boss?600:0);
 const ranged=/Archer|Crossbow|Seer|Adept|Priest|Herald|Hexer|Mourner|Arcanist|Houndmaster|Broodkeeper|Ashwing/.test(name);
 const tank=/Guard|Veteran|Troll|Warden|Treant|Knight|Marshal|King|Regent|Oracle|Wyrm|Breaker|Champion/.test(name);
 const support=/Sergeant|Drummer|Mourner|Caller|Priest|Seer|Keeper/.test(name);
 return {hp:base*(tank?1.35:1)*(boss?1:0.72),maxHp:base*(tank?1.35:1)*(boss?1:0.72),atk:(4+act*1+(boss?6:0))*(elite?1.2:1),armor:tank?3+act*.8:1,magicResistance:.04,dodge:ranged?.04:.01,range:ranged?3:1,cd:0,role:boss?'boss':support?'support':ranged?'ranged':tank?'tank':'fighter',threat:support?3:tank?1.5:2,abilityCd:2.2+index*.13};
}
export function createBattle(run){
 const rng=new RNG(`${run.seed}:battle:${run.history.length}:${run.node?.id}`);const act=ACTS[run.acts[run.actPos]];const type=run.node?.type||'battle';const boss=type==='boss',elite=type==='elite';
 const artifactNames=(run.artifacts||[]).map(x=>x.name),artifactHas=(id,name)=>run.artifacts?.some(x=>x.effects?.includes(id)||x.name===name);
 const allies=run.roster.filter(h=>h.active).slice(0,6).map((h,i)=>{const d=getHero(h.definitionId),rarity=RARITY_FACTOR[h.rarity]||1;const s=d.stats;const itemEffects=Object.values(h.equipment||{}).filter(Boolean).flatMap(g=>g.effects||[]);const rank=h.specRank||0,sp=h.specialization;const healthFactor=1+(artifactHas('company-health')?0.06:0);const attackFactor=1+(artifactHas('company-attack')?0.04:0)+(['Berserker','Reaver','Crusader','Runeblade','Forgemaster','Shatterer','Blade Conductor'].includes(sp)?rank*.035:0);return {id:h.id,name:d.name,side:'ally',classId:d.classId,role:d.role,row:clamp(h.row??6,4,7),col:clamp(h.col??i,0,6),hp:(s.health*rarity+(h.bonuses.health||0))*1.15*healthFactor,maxHp:(s.health*rarity+(h.bonuses.health||0))*1.15*healthFactor,atk:(s.attack*rarity+(h.bonuses.attack||0))*1.55*attackFactor,armor:s.armor*rarity+(h.bonuses.armor||0)+(artifactHas('company-armor')?1:0)+(['Sentinel','Aegis Priest','Bulwark','Spellguard','Iron Sentinel','Slipguard'].includes(sp)?rank:0),range:s.range,attackSpeed:s.speed*.55+(sp==='Warlord'?rank*.05:0)+(sp==='Flowblade'||sp==='Tempest Dancer'?rank*.04:0),crit:s.crit+(artifactHas('company-crit')?.04:0)+(['Deadeye','Executioner','Dreadnought','Stormcaller'].includes(sp)?rank*.03:0),specialization:sp,specRank:rank,summonFactor:sp==='Bone Regent'?1+rank*.12:1,healFactor:(artifactHas('company-healing')?1.12:1)*(sp==='Lifebinder'||sp==='Wildheart'?1+rank*.1:1),target:h.target||'nearest',cd:rng.next(),abilityCd:2.5+rng.next()*2,shield:itemEffects.includes('barrier')?Math.round(s.health*.18):0,status:[],threat:2+ (d.role==='tank'?2:0),definition:h,itemEffects,attackCount:0,alive:true};});
 for(const u of allies){const d=getHero(u.definition.definitionId),b=u.definition.bonuses||{};const gear=Object.values(u.definition.equipment||{}).filter(Boolean);const gAttack=gear.reduce((sum,x)=>sum+(x.attack||0),0),gArmor=gear.reduce((sum,x)=>sum+(x.armor||0),0),gHealth=gear.reduce((sum,x)=>sum+(x.health||0),0);u.atk+=gAttack*1.55;u.armor+=gArmor;u.hp+=gHealth*1.15;u.maxHp+=gHealth*1.15;u.attackSpeed+=b.speed||0;u.crit+=b.crit||0;u.critDamage=d.stats.critDamage+(b.critDamage||0);u.magicResistance=d.stats.magicResistance+(b.magicResistance||0);u.dodge=d.stats.dodge+(b.dodge||0);u.healingPower=d.stats.healingPower+(b.healingPower||0);u.healFactor=(u.healFactor||1)*(1+u.healingPower);u.cooldownReduction=Math.min(.35,d.stats.cooldownReduction+(b.cooldownReduction||0)+(u.specialization==='Frostweaver'?u.specRank*.04:0));u.summonFactor=(u.summonFactor||1)*(d.stats.summonStrength+(b.summonStrength||0));u.traitBonus=u.definition.traitBonus||0;if(u.specialization==='Warden'||u.specialization==='Thornkeeper')u.controlBonus=u.specRank*.25;}
 if(allies.some(x=>x.specialization==='Warlord'||x.specialization==='Forgemaster'))for(const unit of allies)unit.attackSpeed*=1.06;
 for(const u of allies){const d=getHero(u.definition.definitionId);u.critDamage=d.stats.critDamage;u.magicResistance=d.stats.magicResistance;u.dodge=d.stats.dodge;u.healingPower=d.stats.healingPower;u.cooldownReduction=Math.min(.35,d.stats.cooldownReduction+(u.specialization==='Frostweaver'?u.specRank*.04:0));u.traitBonus=u.definition.traitBonus||0;if(u.specialization==='Warden'||u.specialization==='Thornkeeper')u.controlBonus=u.specRank*.25;}
 const count=boss?5+run.acts[run.actPos]%2:elite?6:5+run.acts[run.actPos]%2;const enemies=[];
 for(let i=0;i<count;i++){const isBoss=boss&&i===0;const name=isBoss?act.boss:rng.pick(act.roster);const e=enemyStats(name,run.acts[run.actPos],elite,isBoss,i);enemies.push({id:`e${i}`,name,side:'enemy',row:Math.max(0,3-Math.floor(i/3)),col:(i*2+1)%7,...e,attackSpeed:.52,crit:.04,target:'nearest',shield:isBoss?20+run.acts[run.actPos]*5:0,status:[],abilityCd:2.5+rng.next()*2,cd:rng.next(),alive:true,isBoss,bossPhase:0});}
 const units=[...allies,...enemies];const log=[];
 const battle={seed:`${run.seed}:battle:${run.history.length}:${run.node?.id}`,type,actIndex:run.acts[run.actPos],elapsed:0,tick:0,units,allies,enemies,log,outcome:null,paused:false,speed:1,rngState:run.seed,abilityCount:0,artifactThirdBell:artifactHas('ability pulse','The Third Bell'),artifactSummons:artifactHas('summons','Ashen Menagerie'),artifactFeast:artifactHas('heal after kills','Feast of Crows'),artifactRearguard:artifactHas('backline guard','Oath of the Rearguard'),artifactClock:artifactHas('faster cooldowns, elite speed','Broken Hourglass'),artifactMirror:artifactHas('reflect first critical','Mirror Shard'),artifactWyrm:artifactHas('boss damage, normal damage penalty','Wyrm’s Tooth'),artifactRoot:artifactHas('nature summons','Root-Crowned Idol'),artifactNames};
 return battle;
}
const alive=(list)=>list.filter(u=>u.alive&&u.hp>0);
function selectTarget(unit,foes,priority,rng){const valid=alive(foes);if(!valid.length)return null;if(unit.status.some(x=>x.type==='confused'))return rng.pick(valid);
 const front=valid.filter(x=>x.row===(unit.side==='ally'?Math.min(...valid.map(y=>y.row)):Math.max(...valid.map(y=>y.row))));
 if(unit.tauntedBy){const forced=valid.find(x=>x.id===unit.tauntedBy);if(forced)return forced;unit.tauntedBy=null;}
 if(priority==='lowest')return valid.sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp||a.id.localeCompare(b.id))[0];
 if(priority==='threat')return valid.sort((a,b)=>b.threat-a.threat||a.hp-b.hp)[0];
 if(priority==='support'){const s=valid.filter(x=>x.role==='support');if(s.length&&!front.some(x=>x.role==='tank'))return rng.pick(s);}
 if(priority==='backline'){const b=valid.filter(x=>x.range>1||x.role==='support');if(b.length&&!front.some(x=>x.role==='tank'))return rng.pick(b);}
 if(front.length)return front.sort((a,b)=>dist(unit,a)-dist(unit,b))[0];
 return valid.sort((a,b)=>dist(unit,a)-dist(unit,b)||a.id.localeCompare(b.id))[0];}
function deal(source,target,amount,log,rng,type='steel',battle=null){
 if(!target||!target.alive)return 0;
 const dodge=(target.dodge||0)+(target.status.some(s=>s.type==='dodge')?.18:0);if(rng.next()<dodge)return 0;
 const critical=rng.next()<(source.crit||0);let mult=critical?(source.critDamage||1.65):1;if(source.traitBonus)mult*=1+source.traitBonus;if(source.specialization==='Deadeye'||source.specialization==='Executioner')mult*=1+(source.specRank||0)*.03;if(source.itemEffects?.includes('execute')&&target.hp/target.maxHp<.3)mult*=1.5;if(source.itemEffects?.includes('graveglass')&&target.summon)mult*=1.5;if(source.classId==='berserker'&&source.side==='ally')mult*=1+.32*(1-source.hp/source.maxHp);if(source.side==='ally'&&battle?.artifactWyrm)mult*=target.isBoss?1.2:.94;
 if(target.side==='ally'&&battle?.artifactRearguard&&target.row>=6&&battle.allies.some(x=>x.alive&&['knight','aegisknight'].includes(x.classId)))mult*=.8;
 let dmg=Math.max(1,(amount*mult-target.armor*.42)*(type==='arcane'?1-(target.magicResistance||0):1));
 if(critical&&target.side==='ally'&&battle?.artifactMirror&&!target.mirrorUsed){target.mirrorUsed=true;const reflection=Math.round(dmg*.25);source.hp=Math.max(0,source.hp-reflection);if(source.hp<=0)source.alive=false;log.push(`${target.name} reflects ${reflection} damage with the Mirror Shard.`);}
 if(target.shield>0){const blocked=Math.min(target.shield,dmg);target.shield-=blocked;dmg-=blocked;}
 target.hp=Math.max(0,target.hp-dmg);if(dmg>0&&source.itemEffects?.includes('burn')&&!target.status.some(x=>x.type==='burn'))target.status.push({type:'burn',ticks:10});if(target.hp<=0){target.alive=false;log.push(`${target.name} falls.`);if(battle?.artifactFeast&&source.side==='ally')for(const ally of battle.allies.filter(x=>x.alive))ally.hp=Math.min(ally.maxHp,ally.hp+Math.max(2,ally.maxHp*.025));}if(dmg>0)log.push(`${source.name} deals ${Math.round(dmg)}${critical?' critical':''} ${type} damage to ${target.name}.`);return dmg;
}
function ability(unit,target,friendlies,foes,battle,rng){
 const c=unit.classId;const group=foes.filter(x=>x.alive);const livingFriends=alive(friendlies);
 if(c==='cleric'&&unit.definition?.definitionId==='cleric-3'&&!battle.resurrectionUsed){const fallen=friendlies.find(x=>x.side==='ally'&&!x.alive&&!x.summon);if(fallen){fallen.alive=true;fallen.hp=fallen.maxHp*.28;fallen.row=6;fallen.shield+=fallen.maxHp*.12;battle.resurrectionUsed=true;battle.log.push(`${unit.name} calls ${fallen.name} back to the fight.`);return;}}
 if(['cleric','druid'].includes(c)&&livingFriends.some(x=>x.hp/x.maxHp<.68)){
  const healTarget=livingFriends.sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)[0];healTarget.hp=Math.min(healTarget.maxHp,healTarget.hp+unit.atk*2.15*(unit.healFactor||1)*(unit.itemEffects?.includes('healing')?1.2:1));battle.log.push(`${unit.name} heals ${healTarget.name}.`);return;}
  if(c==='ranger') {target.marked=true;target.status.push({type:'marked',ticks:14});deal(unit,target,unit.atk*1.25,battle.log,rng,'piercing',battle);battle.log.push(`${unit.name} marks ${target.name} for the company.`);return;}
 if(c==='warrior'||c==='berserker') {const victims=group.sort((a,b)=>dist(unit,a)-dist(unit,b)).slice(0,c==='berserker'?3:2);for(const foe of victims){deal(unit,foe,unit.atk*(c==='berserker'?1.75:1.45),battle.log,rng,'steel',battle);if(c==='berserker')foe.status.push({type:'bleed',ticks:8});}battle.log.push(`${unit.name} unleashes ${getHero(unit.definition?.definitionId)?.active||'a sweeping strike'}.`);return;}
 if(c==='illusionist') {for(const foe of group)foe.status.push({type:'confused',ticks:10});unit.status.push({type:'dodge',ticks:10});battle.log.push(`${unit.name} turns the enemy line against itself.`);return;}
 if(['knight','aegisknight'].includes(c)||unit.role==='tank'){
  const shield=Math.round(unit.maxHp*(.25+(unit.specialization==='Sentinel'||unit.specialization==='Bulwark'?unit.specRank*.035:0)));unit.shield+=shield;const mate=livingFriends.find(x=>x.id!==unit.id&&x.hp/x.maxHp<.72);if(mate){mate.shield+=Math.round(shield*.6);battle.log.push(`${unit.name} raises a ward around ${mate.name}.`);}else battle.log.push(`${unit.name} braces behind a ${shield} point barrier.`);if(c==='knight')for(const foe of group)foe.tauntedBy=unit.id;return;}
 if(c==='necromancer'||c==='druid'){
  if(friendlies.filter(x=>x.alive&&x.summon).length<3){const factor=(battle.artifactSummons?1.3:1)*(c==='druid'&&battle.artifactRoot?1.2:1)*(unit.summonFactor||1);const summon={...unit,id:`${unit.id}-s${battle.tick}`,name:c==='druid'?'Called Stag':'Boneguard',side:unit.side,row:unit.row,col:clamp(unit.col+(unit.col<3?1:-1),0,6),hp:unit.maxHp*.32*factor,maxHp:unit.maxHp*.32*factor,atk:unit.atk*.52*factor,armor:unit.armor,range:1,attackSpeed:.75,crit:0,target:'nearest',cd:0,abilityCd:99,shield:0,status:[],role:'fighter',threat:1,summon:true};friendlies.push(summon);battle.units.push(summon);battle.log.push(`${unit.name} calls a ${summon.name} to the field.`);return;}}
 if(['mage','skywarden','spellblade','ironweaver'].includes(c)||unit.isBoss){
  const victims=group.sort((a,b)=>dist(unit,a)-dist(unit,b)).slice(0,unit.isBoss?3:2);battle.log.push(`${unit.name} telegraphs a sweeping attack.`);for(const v of victims){const exposed=unit.isBoss&&unit.bossPhase===2?1.45:1;deal(unit,v,unit.atk*1.45*exposed,battle.log,rng,'arcane',battle);if(unit.specialization==='Pyromancer'||unit.isBoss&&battle.actIndex===3)v.status.push({type:'burn',ticks:12});if(unit.isBoss&&battle.actIndex===4)v.status.push({type:'root',ticks:8});if(unit.isBoss&&battle.actIndex===2)v.row=clamp(v.row+1,0,7);if(rng.next()<.38)v.status.push({type:'slow',ticks:Math.round(8*(1+(unit.controlBonus||0)))});if(unit.specialization==='Frostweaver'&&v.status.some(x=>x.type==='slow')&&rng.next()<.22)v.status.push({type:'freeze',ticks:4});}
  if(unit.isBoss&&battle.actIndex===1&&!unit.raisedOnce){const fallen=battle.enemies.find(x=>!x.alive&&!x.summon);if(fallen){fallen.alive=true;fallen.hp=fallen.maxHp*.2;unit.raisedOnce=true;battle.log.push(`${unit.name} raises a fallen guard.`);}}
  battle.log.push(`${unit.name} unleashes ${getHero(unit.definition?.definitionId)?.active||'a sweeping strike'}.`);return;}
 const dmg=unit.atk*(c==='rogue'||c==='edgedancer'?1.85:1.5);deal(unit,target,dmg,battle.log,rng,'steel',battle);if(rng.next()<.25||unit.specialization==='Saboteur'||unit.specialization==='Reaver')target.status.push({type:'bleed',ticks:8});if(unit.specialization==='Reaver'&&target.hp<=0)unit.hp=Math.min(unit.maxHp,unit.hp+unit.maxHp*.08);
}
export function stepBattle(battle,steps=1){
 for(let s=0;s<steps&&!battle.outcome;s++){
  const rng=new RNG(`${battle.seed}:${battle.tick+1}`);
  battle.tick++;battle.elapsed+=.1;
  for(const u of [...battle.units]){if(!u.alive)continue;u.status=u.status.filter(x=>x.ticks-->0);for(const st of u.status)if((st.type==='bleed'||st.type==='burn')&&battle.tick%5===0){u.hp=Math.max(0,u.hp-(st.type==='burn'?3:2));if(!u.hp)u.alive=false;}
   const friends=u.side==='ally'?battle.allies:battle.enemies,foes=u.side==='ally'?battle.enemies:battle.allies;const target=selectTarget(u,foes,u.target,rng);if(!target)continue;
   if(u.status.some(x=>x.type==='stun'||x.type==='freeze'))continue;
   const clockFactor=battle.artifactClock?(u.side==='ally'?1.18:(battle.type==='elite'?1.08:1)):1;const cdr=1+Math.min(.35,u.cooldownReduction||0);const slowFactor=u.status.some(x=>x.type==='slow')?.75:1;u.cd-=.1*clockFactor*slowFactor*cdr;u.abilityCd-=.1*clockFactor*slowFactor*cdr;
   if(dist(u,target)>u.range&&!u.status.some(x=>x.type==='root')){if(u.side==='ally'&&u.role==='ranged'&&target.row>=4){}else{const dr=Math.sign(target.row-u.row),dc=Math.sign(target.col-u.col);if(Math.abs(target.row-u.row)>=Math.abs(target.col-u.col))u.row=clamp(u.row+dr,u.side==='ally'?4:0,u.side==='ally'?7:3);else u.col=clamp(u.col+dc,0,6);}}
   if(dist(u,target)<=u.range){if(u.abilityCd<=0){ability(u,target,friends,foes,battle,rng);u.abilityCd=(u.isBoss?3.8:5.8)/Math.max(.7,1-(u.definition?.bonuses?.speed||0));battle.abilityCount++;}
    else if(u.cd<=0){const aura=battle.abilityCount%3===2&&battle.artifactThirdBell?1.5:1;u.attackCount++;deal(u,target,u.atk*aura,battle.log,rng,'steel',battle);if(u.classId==='ranger'&&target.marked)deal(u,target,u.atk*.35,battle.log,rng,'marked',battle);if(u.itemEffects?.includes('chain')&&u.attackCount%3===0){const other=alive(foes).find(x=>x.id!==target.id);if(other)deal(u,other,u.atk*.45,battle.log,rng,'storm',battle);}u.cd=1/Math.max(.45,u.attackSpeed||1);}
   }
   if(u.isBoss){const ratio=u.hp/u.maxHp;const phase=ratio<.33?2:ratio<.66?1:0;if(phase>u.bossPhase){u.bossPhase=phase;battle.log.push(`${u.name} shifts into phase ${phase+1}!`);u.atk*=1.18;u.threat+=1;}}
  }
  if(battle.tick%10===0){battle.log.push(`${Math.floor(battle.elapsed)}s — ${alive(battle.allies).length} allies, ${alive(battle.enemies).length} foes remain.`);battle.log=battle.log.slice(-50);}
  const a=alive(battle.allies),e=alive(battle.enemies);if(!e.length)battle.outcome='victory';else if(!a.length)battle.outcome='defeat';
  if(battle.elapsed>=100){const ah=a.reduce((x,y)=>x+y.hp/y.maxHp,0),eh=e.reduce((x,y)=>x+y.hp/y.maxHp,0);battle.outcome=ah>eh?'victory':ah<eh?'defeat':'draw';battle.log.push(`The field grows still. Remaining strength decides the battle: ${battle.outcome}.`);}
 }
 return battle;
}
export function setTargetPriority(battle,heroId,target){const choices=['nearest','lowest','threat','backline','support'];if(!choices.includes(target))return false;const u=battle.allies.find(x=>x.id===heroId);if(!u)return false;u.target=target;return true;}
