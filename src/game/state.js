import {RNG} from './rng.js';
import {HEROES,getHero} from '../data/heroes.js';
import {ACTS,createRoute} from '../data/campaign.js';
import {createHero,ovr} from './progression.js';
export const SAVE_KEY='last-company-save-v1';
export function newRun(seed=String(Date.now()),difficulty=0){
 const rng=new RNG(seed);const starts=[0,1,2,3].map(()=>rng.int(6));starts.sort((a,b)=>a-b);
 const selected=[...new Set(starts)];while(selected.length<3){const n=rng.int(6);if(!selected.includes(n))selected.push(n);}selected.sort((a,b)=>a-b);
 const offers=Array.from({length:5},(_,i)=>{const def=rng.pick(HEROES);const rarity=rng.weighted([{value:'Common',weight:92},{value:'Uncommon',weight:8}]);return createHero(def,rarity,`h-${i}-${rng.int(1e9)}`);});
 return {schema:1,seed,difficulty,acts:selected,actPos:0,route:[],routePos:0,node:null,roster:[],offers,selectedOffers:[],artifacts:[],gear:[],history:[],status:'recruit',renown:0,runId:`run-${rng.int(1e9)}`,battle:null,modifiers:[]};
}
export function hydrateRun(run){
 if(!run||run.schema!==1||typeof run.seed!=='string'||!Array.isArray(run.acts)||run.acts.length!==3||run.acts.some(x=>!Number.isInteger(x)||x<0||x>=ACTS.length)||!Array.isArray(run.roster)||run.roster.length>10||!Array.isArray(run.offers)||!Array.isArray(run.history))throw new Error('Save format is invalid or unsupported.');
 for(const h of [...run.roster,...run.offers]){if(!getHero(h.definitionId)||typeof h.id!=='string'||!Number.isInteger(h.level)||h.level<1||h.level>10)throw new Error('Save contains an invalid hero.');h.bonuses||={};h.equipment||={weapon:null,armor:null,accessory1:null,accessory2:null};h.injuries||=[];h.upgrades||=[];}
 run.roster.forEach(h=>{h.ovr=ovr(h);});return run;
}
export function saveRun(run){try{localStorage.setItem(SAVE_KEY,JSON.stringify(run));return true;}catch{return false;}}
export function loadRun(){try{const raw=localStorage.getItem(SAVE_KEY);return raw?hydrateRun(JSON.parse(raw)):null;}catch{return null;}}
export function refreshHeroOVR(h){h.ovr=ovr(h);}
export function selectOpeningHero(run,offerIndex){if(run.selectedOffers.includes(offerIndex)||run.selectedOffers.length>=3)return;run.selectedOffers.push(offerIndex);}
export function finishRecruitment(run){
 if(run.selectedOffers.length!==3)return false;
 run.roster=run.selectedOffers.map((i,n)=>({...run.offers[i],active:true,row:6,col:n%7}));
 run.roster.forEach(refreshHeroOVR);run.status='route';prepareAct(run);saveRun(run);return true;
}
export function prepareAct(run){const act=ACTS[run.acts[run.actPos]];if(!act){run.status='victory';return;}const rng=new RNG(`${run.seed}:act:${run.actPos}`);run.route=createRoute(rng,run.actPos);run.routePos=0;}
export function chooseNode(run,nodeId){const row=run.route[run.routePos];const node=row?.nodes.find(x=>x.id===nodeId);if(!node||node.status!=='open')return false;run.node=node;run.status=['battle','elite','boss'].includes(node.type)?'prepare':node.type;saveRun(run);return true;}
export function addHero(run,hero){if(run.roster.length>=10)return false;hero.active=run.roster.filter(h=>h.active).length<6;hero.col=run.roster.length%7;run.roster.push(hero);refreshHeroOVR(hero);saveRun(run);return true;}
export function toggleActive(run,id){const h=run.roster.find(x=>x.id===id);if(!h)return false;if(h.active){if(run.roster.filter(x=>x.active).length<=1)return false;h.active=false;}else{if(run.roster.filter(x=>x.active).length>=6)return false;h.active=true;}saveRun(run);return true;}
