import * as E from '../engine.js';

export function simulate({tapsPerSecond=1,seconds=3600,buyInterval=5,prestigeTarget=E.PRESTIGE_TARGET}={}){
  const state=E.createState(1000000);const events=[];
  const stamp=label=>events.push({second:elapsed,label,cash:Math.round(state.cash),earned:Math.round(state.runEarned),rate:Math.round(E.stats(state,now).rate)});
  let elapsed=0,now=1000000;
  for(elapsed=1;elapsed<=seconds;elapsed++){
    now+=1000;E.tick(state,1,now);
    if(elapsed<=60||elapsed%3===0)for(let i=0;i<tapsPerSecond;i++)E.tap(state,now+i*100,()=>1);
    E.activateSkill(state,'rush',now);E.activateSkill(state,'speech',now);E.activateSkill(state,'shower',now);
    if(!state.journey)E.startJourney(state,'recycle',now);else E.claimJourney(state,now);
    for(const a of E.ACHIEVEMENTS)E.claimAchievement(state,a.id);
    const district=state.district;if(E.openDistrict(state))stamp('district'+state.district);
    if(elapsed%buyInterval===0){
      for(let buy=0;buy<8;buy++){
        const options=E.WORKERS.filter(w=>w.unlockDistrict<=state.district).map(w=>{const q=E.workerQuote(state,w.id);const before=E.stats(state,now).baseRate;const copy=structuredClone(state);if(!E.hireWorker(copy,w.id))return null;return {id:w.id,roi:q.cost/Math.max(.001,E.stats(copy,now).baseRate-before)};}).filter(Boolean).sort((a,b)=>a.roi-b.roi);
        if(options[0])E.hireWorker(state,options[0].id);else break;
      }
      if(state.powerLevel<15&&E.powerCost(state)<state.cash*.25)E.upgradePower(state);
    }
    if(state.runEarned>=prestigeTarget){stamp('prestige ready');return {events,state,elapsed};}
  }
  return {events,state,elapsed:seconds};
}
if(process.argv[1]?.endsWith('balance.mjs')){for(const tapsPerSecond of [0,1,3]){const result=simulate({tapsPerSecond});console.log(JSON.stringify({tapsPerSecond,elapsed:result.elapsed,events:result.events},null,2));}}
