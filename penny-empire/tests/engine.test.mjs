import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../engine.js';
import { simulate } from './balance.mjs';

const NOW=1800000000000;
const rich=()=>{const s=E.createState(NOW);s.cash=1e15;s.totalEarned=1e15;s.runEarned=1e15;s.district=3;s.unlockedDistricts=E.DISTRICTS.map(d=>d.id);return s;};
const close=(a,b)=>assert.ok(Math.abs(a-b)<Math.max(1e-7,Math.abs(b)*1e-10),`${a} != ${b}`);

test('all definitions have unique IDs and complete economic data',()=>{
  assert.equal(E.WORKERS.length,12);assert.equal(E.PROPERTIES.length,6);assert.equal(E.BUSINESSES.length,5);assert.equal(E.DISTRICTS.length,4);assert.equal(E.ACHIEVEMENTS.length,18);
  for(const definitions of [E.WORKERS,E.PROPERTIES,E.BUSINESSES,E.DISTRICTS,E.ACHIEVEMENTS,E.RELICS,E.SKILLS,E.JOURNEYS])assert.equal(new Set(definitions.map(d=>d.id)).size,definitions.length);
  assert.ok(E.WORKERS.every(w=>w.name&&w.quote&&w.rate>0&&w.cost>0));
});
test('new game starts penniless, but active input opens first worker',()=>{
  const s=E.createState(NOW);assert.equal(s.cash,0);assert.equal(E.stats(s,NOW).tapValue,10);assert.equal(E.hireWorker(s,'paper'),0);
  for(let i=0;i<10;i++)E.tap(s,NOW+i*2000,()=>1);
  assert.equal(E.hireWorker(s,'paper'),1);assert.equal(s.workers.paper,1);assert.ok(s.cash>=0);assert.ok(E.stats(s,NOW).rate>0);
  assert.deepEqual(s.discoveredWorkers,['paper']);assert.ok(s.stories.includes('paper'));
});
test('combo follows input rhythm, expires, and deterministic critical is triple',()=>{
  const a=E.createState(NOW),b=E.createState(NOW);
  const normal=E.tap(a,NOW,()=>1),critical=E.tap(b,NOW,()=>0);
  close(critical.amount,normal.amount*3);assert.equal(critical.critical,true);
  for(let i=0;i<80;i++)E.tap(a,NOW+100+i*10,()=>1);
  assert.equal(a.combo,50);assert.equal(E.stats(a,NOW+5000).combo,0);
  assert.equal(E.tap(a,NOW+5000,()=>1).combo,1);
});
test('invalid random output never yields nonfinite currency',()=>{
  const s=E.createState(NOW);E.tap(s,NOW,()=>NaN);assert.ok(Number.isFinite(s.cash));assert.ok(s.cash>0);
});
test('power upgrades charge increasing prices and change actual click output',()=>{
  const s=rich(),price=E.powerCost(s),before=E.stats(s,NOW).tapValue,balance=s.cash;
  assert.ok(E.upgradePower(s));assert.equal(s.cash,balance-price);assert.ok(E.powerCost(s)>price);assert.ok(E.stats(s,NOW).tapValue>before);
  s.cash=0;assert.equal(E.upgradePower(s),false);
});
test('bulk worker quote matches exact charged amount and partial affordability',()=>{
  const s=E.createState(NOW);s.cash=400;const quote=E.workerQuote(s,'paper',10),before=s.cash;
  assert.equal(quote.quantity,3);assert.equal(E.hireWorker(s,'paper',10),3);assert.equal(s.cash,before-quote.cost);
  assert.equal(E.workerQuote(s,'missing').quantity,0);assert.equal(E.hireWorker(s,'missing'),0);
});
test('ten worker levels trigger visible production milestone',()=>{
  const s=rich();s.workers.paper=9;const before=E.workerRate(s,'paper');E.hireWorker(s,'paper');const after=E.workerRate(s,'paper');close(after/before,20/9);
});
test('district gates block premature worker, property, and business purchases',()=>{
  const s=rich();s.district=0;
  assert.equal(E.hireWorker(s,'rapper'),0);assert.equal(E.buyProperty(s,'tower',NOW),false);assert.equal(E.buyBusiness(s,'ramen'),false);
  assert.equal(s.businesses.ramen,0);assert.equal(s.properties.tower,undefined);
});
test('worker combinations create a real team production synergy',()=>{
  const s=E.createState(NOW);s.cash=10000;E.hireWorker(s,'paper');assert.equal(E.activeSynergies(s).length,0);E.hireWorker(s,'philosopher');
  assert.equal(E.activeSynergies(s)[0].id,'boxeconomy');close(E.stats(s,NOW).rate,(3+11)*1.15);
});
test('policies trade active income against idle production',()=>{
  const s=E.createState(NOW);s.workers.paper=1;const balanced=E.stats(s,NOW);
  E.setPolicy(s,'hustle');const active=E.stats(s,NOW);close(active.rate,balanced.rate*.8);close(active.tapValue,balanced.tapValue*2);
  E.setPolicy(s,'team');const idle=E.stats(s,NOW);close(idle.rate,balanced.rate*1.35);close(idle.tapValue,balanced.tapValue*.75);
  assert.equal(E.setPolicy(s,'unknown'),false);assert.equal(s.policy,'team');
});
test('property produces rent, appreciates over time, and counts only resale profit as earned',()=>{
  const s=rich();s.district=0;s.cash=5000;s.totalEarned=0;s.runEarned=0;assert.ok(E.buyProperty(s,'cart',NOW));
  close(E.stats(s,NOW).rate,16);assert.equal(E.propertyValue(s,'cart',NOW),2000);assert.equal(E.propertyValue(s,'cart',NOW+1e9),2800);
  const result=E.sellProperty(s,'cart',NOW+500000);assert.deepEqual(result,{cash:2800,profit:800});assert.equal(s.cash,5800);assert.equal(s.totalEarned,800);assert.equal(E.stats(s,NOW).rate,0);
  assert.equal(E.sellProperty(s,'cart',NOW),false);assert.equal(s.propertySold,1);
});
test('property renovation raises rent without instant cash-profit arbitrage',()=>{
  const s=rich();s.district=0;E.buyProperty(s,'cart',NOW);const rate=E.stats(s,NOW).rate;
  assert.ok(E.upgradeProperty(s,'cart'));assert.ok(E.stats(s,NOW).rate>rate);const invested=s.properties.cart.invested;const before=s.cash;
  const result=E.sellProperty(s,'cart',NOW);assert.equal(result.profit,0);assert.equal(s.cash,before+invested);
});
test('business ownership adds operating cash and a genuine network bonus',()=>{
  const s=rich();s.workers.paper=1;const rate=E.workerRate(s,'paper'),price=E.businessCost(s,'ramen');assert.ok(E.buyBusiness(s,'ramen'));
  assert.equal(s.businesses.ramen,1);assert.ok(E.workerRate(s,'paper')>rate);assert.ok(E.businessCost(s,'ramen')>price);assert.ok(E.stats(s,NOW).rate>E.workerRate(s,'paper'));
});
test('district opening requires the next threshold and cost, never skipping a district',()=>{
  const s=E.createState(NOW);s.cash=100000;assert.equal(E.openDistrict(s,'market'),false);s.totalEarned=5000;
  assert.equal(E.openDistrict(s,'moon'),false);assert.equal(E.openDistrict(s,'market'),true);assert.equal(s.district,1);assert.equal(s.cash,97500);
  assert.ok(s.discoveredDistricts.includes('market'));assert.equal(E.openDistrict(s),false);
});
test('production boost integrates exact expiration across coarse and fine ticks',()=>{
  const a=E.createState(NOW);a.workers.paper=1;E.activateSkill(a,'rush',NOW);const b=structuredClone(a);
  E.tick(a,30,NOW+30000);for(let i=1;i<=30;i++)E.tick(b,1,NOW+i*1000);close(a.cash,b.cash);close(a.cash,150);
  assert.equal(E.activateSkill(a,'rush',NOW+30000),false);assert.equal(E.activateSkill(a,'rush',NOW+90000),true);
});
test('speech and emergency cash have independent cooldowns and finite rewards',()=>{
  const s=E.createState(NOW),initial=E.stats(s,NOW).tapValue;assert.ok(E.activateSkill(s,'speech',NOW));close(E.stats(s,NOW).tapValue,initial*3);
  assert.equal(E.activateSkill(s,'speech',NOW+1000),false);const reward=E.activateSkill(s,'shower',NOW);assert.deepEqual(reward,{cash:120});assert.equal(E.activateSkill(s,'shower',NOW+1000),false);
  assert.equal(E.activateSkill(s,'fake',NOW),false);
});
test('journeys mature while closed, use start-time rewards, and cannot claim twice',()=>{
  const s=E.createState(NOW);s.workers.paper=1;assert.ok(E.startJourney(s,'recycle',NOW));const expected=structuredClone(s.journey.reward);
  assert.equal(E.startJourney(s,'recycle',NOW),false);assert.equal(E.claimJourney(s,NOW+59000),null);
  const {state}=E.loadState(E.serialize(s),NOW+61000);state.workers.paper=500;assert.deepEqual(E.claimJourney(state,NOW+61000),expected);assert.equal(E.claimJourney(state,NOW+62000),null);assert.equal(state.caps,1);
});
test('showtime rewards respect timer, bounded score, cooldown, and single claim',()=>{
  const s=E.createState(NOW);assert.ok(E.startShowtime(s,NOW));assert.equal(E.startShowtime(s,NOW),false);assert.equal(E.awardShowtime(s,100,NOW+5000),null);
  const reward=E.awardShowtime(s,100000,NOW+15000);assert.deepEqual(reward,{cash:2000,caps:3});assert.equal(s.showtimeBest,100);assert.equal(E.awardShowtime(s,100,NOW+15001),null);
  assert.equal(E.startShowtime(s,NOW+179999),false);assert.ok(E.startShowtime(s,NOW+180000));
});
test('closing showtime early pays zero, and reload cannot claim a forfeited round',()=>{
  const s=E.createState(NOW);E.startShowtime(s,NOW);assert.deepEqual(E.awardShowtime(s,0,NOW+100),{cash:0,caps:0});assert.equal(E.awardShowtime(s,100,NOW+15000),null);
  E.startShowtime(s,NOW+180000);const loaded=E.loadState(E.serialize(s),NOW+200000).state;assert.equal(E.awardShowtime(loaded,100,NOW+200000),null);
});
test('achievement claims require progress and pay only once',()=>{
  const s=E.createState(NOW);assert.equal(E.claimAchievement(s,'first20'),null);s.totalTaps=20;
  assert.deepEqual(E.claimAchievement(s,'first20'),{cash:100,caps:1});assert.equal(E.claimAchievement(s,'first20'),null);assert.equal(s.cash,100);assert.equal(s.caps,1);
});
test('offline rewards cap at12hours80percent, and temporary boosts expire correctly',()=>{
  const s=E.createState(NOW);s.workers.paper=1;E.activateSkill(s,'rush',NOW);const {state,offline}=E.loadState(E.serialize(s),NOW+86400000);
  assert.equal(offline.seconds,43200);close(offline.earned,3*(43200+20)*.8);close(state.cash,offline.earned);
  const second=E.loadState(E.serialize(state),NOW+86400000);assert.equal(second.offline,null);close(second.state.cash,state.cash);
});
test('short reload pays its earned income even without an offline popup',()=>{
  const s=E.createState(NOW);s.workers.paper=1;const {state,offline}=E.loadState(E.serialize(s),NOW+2000);assert.equal(offline,null);close(state.cash,4.8);
});
test('invalid saves reject and early v0 migrations retain supported progress',()=>{
  for(const value of ['broken','{}','[]','{"game":"moonpost","version":1}'])assert.throws(()=>E.loadState(value,NOW));
  const migrated=E.loadState({game:'penny-empire',version:0,coins:100},NOW).state;assert.equal(migrated.cash,100);assert.equal(migrated.version,1);
});
test('save boundary sanitizes nonfinite money, IDs, levels, and never trusts paid entitlements',()=>{
  const input=E.createState(NOW);input.cash=Infinity;input.caps=-99;input.powerLevel=1e9;input.workers.paper=4.9;input.workers.pigeon=Infinity;input.policy='fake';input.relics=['goldcan','goldcan','fake'];input.entitlements=['pretend_paid_sku'];input.inventory={'earned-cap':2.9};
  const s=E.loadState(input,NOW).state;assert.equal(s.cash,0);assert.equal(s.caps,0);assert.equal(s.powerLevel,500);assert.equal(s.workers.paper,4);assert.equal(s.workers.pigeon,0);assert.equal(s.policy,'balanced');assert.deepEqual(s.relics,['goldcan']);assert.deepEqual(s.entitlements,[]);assert.equal(s.inventory['earned-cap'],2);
});
test('clock rollback creates no income and bounds persistent cooldowns',()=>{
  const s=E.createState(NOW);s.workers.paper=1;s.lastSavedAt=NOW+86400000;s.boostUntil=NOW+1e10;s.boostReadyAt=NOW+1e10;s.speechReadyAt=NOW+1e10;s.showtimeReadyAt=NOW+1e10;const loaded=E.loadState(s,NOW);
  assert.equal(loaded.offline,null);assert.equal(loaded.state.cash,0);assert.ok(loaded.state.boostUntil<=NOW+20000);assert.ok(loaded.state.boostReadyAt<=NOW+90000);assert.ok(loaded.state.showtimeReadyAt<=NOW+180000);
});
test('prestige preserves collection, lifetime records, settings, and inventory but resets economy',()=>{
  const s=rich();s.fame=3;s.totalFame=3;s.caps=9;s.relics=['goldcan'];s.inventory={'earned-cap':1};s.settings.sound=true;E.hireWorker(s,'paper');E.buyProperty(s,'cart',NOW);E.buyBusiness(s,'ramen');s.runEarned=E.PRESTIGE_TARGET;
  const lifetime=s.totalEarned;assert.ok(E.prestige(s,NOW+1000));assert.equal(s.cash,100);assert.equal(s.fame,4);assert.equal(s.totalFame,4);assert.equal(s.caps,9);assert.equal(s.totalEarned,lifetime);assert.equal(s.district,0);assert.equal(s.workers.paper,0);assert.equal(Object.keys(s.properties).length,0);assert.equal(s.businesses.ramen,0);assert.equal(s.settings.sound,true);assert.equal(s.inventory['earned-cap'],1);assert.ok(s.discoveredWorkers.includes('paper'));assert.ok(E.achievementProgress(s,'firstprestige').complete);
  assert.equal(E.prestige(s,NOW+2000),false);
});
test('relic spending never reduces earned permanent fame multiplier',()=>{
  const s=E.createState(NOW);s.fame=10;s.totalFame=10;s.workers.paper=1;const before=E.stats(s,NOW).rate;
  assert.ok(E.buyRelic(s,'goldcan'));close(E.stats(s,NOW).rate,before*1.25);assert.equal(s.fame,9);assert.equal(s.totalFame,10);assert.equal(E.buyRelic(s,'goldcan'),false);
  s.relics.push('sleepmask');const loaded=E.loadState(s,NOW+10000);close(loaded.offline.earned,E.stats(s,NOW).rate*10);
});
test('worker collection progress survives across separate lives and later loads',()=>{
  const s=rich();E.hireWorker(s,'paper');s.runEarned=E.PRESTIGE_TARGET;E.prestige(s,NOW+1000);s.cash=1000;E.hireWorker(s,'philosopher');
  assert.equal(E.achievementProgress(s,'staff3').current,2);const loaded=E.loadState(E.serialize(s),NOW+2000).state;assert.deepEqual(loaded.discoveredWorkers,['paper','philosopher']);assert.equal(E.achievementProgress(loaded,'staff3').current,2);
});
test('maxed economy and every invalid purchase stay finite without charging',()=>{
  const s=rich();s.powerLevel=500;for(const w of E.WORKERS)s.workers[w.id]=500;for(const b of E.BUSINESSES)s.businesses[b.id]=20;
  const cash=s.cash;assert.equal(E.hireWorker(s,'paper','max'),0);assert.equal(E.upgradePower(s),false);assert.equal(E.buyBusiness(s,'ramen'),false);assert.equal(E.buyProperty(s,'missing',NOW),false);assert.equal(E.upgradeProperty(s,'missing'),false);assert.equal(s.cash,cash);E.tick(s,43200,NOW+43200000);assert.ok(Number.isFinite(s.cash));assert.ok(Number.isFinite(E.stats(s,NOW).rate));
});
test('earned caps buy cash supplies once and insufficient balance never charges',()=>{
  const s=E.createState(NOW);s.caps=3;assert.deepEqual(E.spendCaps(s,'snack',NOW),{cash:400,capsSpent:3});assert.equal(s.caps,0);assert.equal(s.cash,400);assert.equal(E.spendCaps(s,'snack',NOW),null);assert.equal(E.spendCaps(s,'fake',NOW),null);
});
test('energy supply resets only cooldowns, retaining current skill duration',()=>{
  const s=E.createState(NOW);s.caps=6;E.activateSkill(s,'speech',NOW);E.activateSkill(s,'rush',NOW);E.activateSkill(s,'shower',NOW);const speechUntil=s.speechUntil,boostUntil=s.boostUntil;
  const reward=E.spendCaps(s,'overtime',NOW+1000);assert.equal(reward.resetSkills,true);assert.equal(s.caps,0);assert.equal(s.speechReadyAt,NOW+1000);assert.equal(s.boostReadyAt,NOW+1000);assert.equal(s.showerReadyAt,NOW+1000);assert.equal(s.speechUntil,speechUntil);assert.equal(s.boostUntil,boostUntil);
});
test('daily reward changes at Korean midnight and survives load and prestige',()=>{
  const before=Date.parse('2026-11-28T14:59:59Z'),after=Date.parse('2026-11-28T15:00:00Z'),s=E.createState(before);
  assert.equal(E.kstDay(before),'2026-11-28');assert.equal(E.kstDay(after),'2026-11-29');assert.equal(E.stats(s,before).dailyAvailable,true);
  assert.deepEqual(E.claimDaily(s,before),{cash:100,caps:2,streak:1});assert.equal(E.claimDaily(s,before),null);assert.equal(E.stats(s,before).dailyAvailable,false);
  assert.equal(E.claimDaily(s,after).streak,2);assert.equal(s.caps,4);assert.equal(E.claimDaily(s,before),null);
  const loaded=E.loadState(E.serialize(s),after).state;assert.equal(E.claimDaily(loaded,after),null);loaded.runEarned=E.PRESTIGE_TARGET;E.prestige(loaded,after);assert.equal(loaded.dailyStreak,2);assert.equal(loaded.dailyClaimDay,'2026-11-29');assert.equal(E.claimDaily(loaded,after),null);
  assert.equal(E.claimDaily(loaded,after+2*86400000).streak,1);
});
test('ideal first-run strategy traverses all four districts and all twelve workers before prestige',()=>{
  const result=simulate({tapsPerSecond:1,seconds:1800});assert.ok(result.elapsed>=480&&result.elapsed<=1500);assert.equal(result.state.district,3);assert.equal(result.state.discoveredWorkers.length,12);assert.ok(E.stats(result.state,result.state.lastSavedAt).prestigeGain>=1);
});
