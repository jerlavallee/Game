import {RARITY_FACTOR,getHero} from '../data/heroes.js';
export const LEVEL_XP=level=>100+(level-1)*55;
export function ovr(hero){
 const d=getHero(hero.definitionId); if(!d)return 1;
 const s={...d.stats}; const rarity=RARITY_FACTOR[hero.rarity]||1;
 const score=x=>x.health*.20+x.attack*3.3+x.armor*2.5+x.speed*10+x.range*2+x.crit*50+x.dodge*25+x.magicResistance*20+(x.critDamage-1.5)*10+x.healingPower*8+x.cooldownReduction*25+(x.summonStrength-1)*8;
 const base=score(d.stats);
 s.health*=rarity;s.attack*=rarity;s.armor*=rarity;
 s.health+=(hero.bonuses?.health||0);s.attack+=(hero.bonuses?.attack||0);s.armor+=(hero.bonuses?.armor||0);
 s.speed=d.stats.speed+(hero.bonuses?.speed||0);s.crit=d.stats.crit+(hero.bonuses?.crit||0);
 for(const key of ['dodge','magicResistance','critDamage','healingPower','cooldownReduction','summonStrength'])s[key]=d.stats[key]+(hero.bonuses?.[key]||0);
 for(const item of Object.values(hero.equipment||{})){if(item){s.attack+=item.attack||0;s.armor+=item.armor||0;s.health+=item.health||0;}}
 const power=score({...d.stats,...s});
 const injuryPenalty=(hero.injuries||[]).reduce((sum,x)=>sum+(x.penalty||0)*({health:5,attack:9,armor:6,speed:8,crit:5}[x.stat]||5),0);
 return Math.max(1,Math.min(99,Math.round(25+(power-base)*.22+(hero.level-1)*4.5-injuryPenalty)));
}
export function createHero(definition,rarity,id){return {id,definitionId:definition.id,rarity,level:1,xp:0,bonuses:{},upgrades:[],specialization:null,equipment:{weapon:null,armor:null,accessory1:null,accessory2:null},injuries:[],target:'nearest',active:true,row:6,col:1,ovr:0};}
export function rollLevelChoices(rng,hero){
 const d=getHero(hero.definitionId),chosen=hero.specialization?d.specs.indexOf(hero.specialization):-1;
 const pool=[
  {id:'vitality',title:'Hardened Vigor',text:'+18 maximum health',stat:'health',value:18},
  {id:'force',title:'Sharpened Edge',text:'+3 attack',stat:'attack',value:3},
  {id:'guard',title:'Reinforced Guard',text:'+2 armor',stat:'armor',value:2},
  {id:'tempo',title:'Quickened Tempo',text:'+8% attack speed',stat:'speed',value:.08},
  {id:'critical',title:'Keen Eye',text:'+5% critical chance',stat:'crit',value:.05},
  {id:'recovery',title:'Quickened Recovery',text:'+5% cooldown reduction',stat:'cooldownReduction',value:.05},
  {id:'healing',title:'Careful Practice',text:'+8% healing power',stat:'healingPower',value:.08},
  {id:'summoning',title:'Stronger Binding',text:'+10% summon strength',stat:'summonStrength',value:.1},
  {id:'ability',title:`Master ${hero.level%2?'Passive':'Ability'}`,text:'Your defining trait grows stronger',stat:'trait',value:.12},
  {id:'spec-a',title:`${d.specs[0]} discipline`,text:'Choose a permanent class specialization that changes combat effects.',stat:'spec',value:0},
  {id:'spec-b',title:`${d.specs[1]} discipline`,text:'Choose a permanent class specialization that changes combat effects.',stat:'spec',value:0}
 ];
 return rng.shuffle(pool.filter(c=>!c.id.startsWith('spec-')||chosen<0||c.id===(chosen===0?'spec-a':'spec-b'))).slice(0,3);
}
export function applyUpgrade(hero,choice){
 if(choice.stat==='spec'){const d=getHero(hero.definitionId);hero.specialization=d.specs[choice.id==='spec-a'?0:1];hero.specRank=(hero.specRank||0)+1;}
 else if(choice.stat==='trait')hero.traitBonus=(hero.traitBonus||0)+choice.value;
 else hero.bonuses[choice.stat]=(hero.bonuses[choice.stat]||0)+choice.value;
 hero.upgrades.push(choice.id);hero.level++;hero.xp=0;hero.ovr=ovr(hero);return hero;
}
export function grantXP(roster,amount){
 const pending=[];
 for(const h of roster){if(h.level>=10)continue;h.xp+=Math.floor(amount*(h.active?1:.5));while(h.level<10&&h.xp>=LEVEL_XP(h.level)){h.xp-=LEVEL_XP(h.level);pending.push(h.id);break;}}
 return pending;
}
