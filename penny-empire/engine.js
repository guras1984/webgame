/** 한푼제국 economy. Times are milliseconds, durations seconds. Mutations are synchronous. */
export const SAVE_VERSION = 1;
export const OFFLINE_CAP = 12 * 3600;
export const OFFLINE_FACTOR = .8;
export const PRESTIGE_TARGET = 100000000000;
export const SHOWTIME_DURATION = 15;
export const FEVER_DURATION = 20;
export const FEVER_MULTIPLIER = 3;
export const FEVER_TAPS = 60;
export const FEVER_TAP_INTERVAL = 80;
const FEVER_CHARGE_PER_TAP = 100 / FEVER_TAPS;
const LIMIT = 1e100, MAX_WORKER_LEVEL = 500, MAX_POWER_LEVEL = 500;
const define = values => Object.freeze(values.map(Object.freeze));

export const WORKERS = define([
  {id:'paper',name:'폐지장인 박접어',role:'박스 구조조정 전문가',description:'접는 건 박스뿐. 꿈은 안 접습니다.',quote:'이 박스, 내년에는 사옥입니다.',cost:100,rate:3,color:'#eba851',tag:'street',unlockDistrict:0},
  {id:'philosopher',name:'컵라면 철학자',role:'국물 기반 경제학자',description:'면은 불어도 통장은 불어나야죠.',quote:'나는 생각한다. 고로 배고프다.',cost:450,rate:11,color:'#68b9a6',tag:'street',unlockDistrict:0},
  {id:'pigeon',name:'비둘기 전무',role:'구구조정 본부장',description:'실적은 구구. 연봉은 비공개.',quote:'구구. 이건 회의가 아니라 모이입니다.',cost:1800,rate:38,color:'#8c9cbe',tag:'office',unlockDistrict:0},
  {id:'rapper',name:'반지하 래퍼',role:'낮은 곳의 높은 플로우',description:'보증금은 없지만 라임은 있습니다.',quote:'월세 밀린 비트에 내 통장을 드롭!',cost:6500,rate:120,color:'#b48ad5',tag:'artist',unlockDistrict:1},
  {id:'programmer',name:'404 개발자',role:'퇴근 페이지를 찾을 수 없음',description:'버그는 잡는데 지출은 못 잡아요.',quote:'제 월급이 undefined인데요?',cost:22000,rate:370,color:'#86b980',tag:'office',unlockDistrict:1},
  {id:'knight',name:'퇴사한 용사',role:'이직 중인 탱커',description:'마왕보다 무서운 건강보험 고지서.',quote:'최종 보스가 월요일이었습니다.',cost:80000,rate:1100,color:'#bc987d',tag:'artist',unlockDistrict:1},
  {id:'chef',name:'삼각김밥 셰프',role:'별 셋 편의점 출신',description:'유통기한 직전이 제철입니다.',quote:'오늘의 코스: 전자레인지 40초.',cost:320000,rate:3200,color:'#e8ca87',tag:'food',unlockDistrict:2},
  {id:'wizard',name:'보증금 마법사',role:'전세금을 소환하는 자',description:'지갑에 돈이 사라지는 마술 전문.',quote:'아브라카다브라. 잔고가 사라졌네.',cost:1200000,rate:10500,color:'#9272bd',tag:'magic',unlockDistrict:2},
  {id:'broker',name:'부동산 햄스터',role:'쳇바퀴 역세권 중개사',description:'해바라기씨로 계약금도 받습니다.',quote:'이 굴, 남향에 풀옵션입니다.',cost:5000000,rate:34000,color:'#d69d68',tag:'food',unlockDistrict:2},
  {id:'astronaut',name:'달나라 인턴',role:'왕복 교통비 미지급',description:'달까지 왔는데 정규직은 아직.',quote:'지구가 둥근데 제 통장은 평평해요.',cost:25000000,rate:110000,color:'#9bbecb',tag:'space',unlockDistrict:3},
  {id:'dragon',name:'용가리 회계사',role:'불타는 결산 담당',description:'영수증을 태워 회계를 마감합니다.',quote:'적자는 아닙니다. 장부가 탄 겁니다.',cost:150000000,rate:360000,color:'#7aa86a',tag:'magic',unlockDistrict:3},
  {id:'alien',name:'은하계 건물주',role:'보증금 3광년',description:'월세는 매달. 시차는 핑계 불가.',quote:'계약 기간은 우주가 멸망할 때까지.',cost:1000000000,rate:1200000,color:'#ce88ad',tag:'space',unlockDistrict:3},
]);
export const PROPERTIES = define([
  {id:'cart',name:'바퀴 세 개 리어카',cost:2000,rent:16,growthPerSec:.0008,maxGrowth:.4,unlockDistrict:0,description:'부동산인데 움직입니다. 일단 이름은 사옥.'},
  {id:'container',name:'컨테이너 본사',cost:18000,rent:105,growthPerSec:.0007,maxGrowth:.45,unlockDistrict:1,description:'오션뷰는 아니고 빗물뷰입니다.'},
  {id:'basement',name:'빛나는 반지하',cost:150000,rent:640,growthPerSec:.0006,maxGrowth:.5,unlockDistrict:1,description:'채광은 없지만 미래는 밝습니다.'},
  {id:'rooftop',name:'옥탑 스타트업',cost:1200000,rent:3800,growthPerSec:.0005,maxGrowth:.55,unlockDistrict:2,description:'엘리베이터 없는 초고층 마인드.'},
  {id:'building',name:'꼬마 아니고 왕빌딩',cost:15000000,rent:31000,growthPerSec:.0004,maxGrowth:.6,unlockDistrict:2,description:'건물주가 되니 비둘기가 세입자입니다.'},
  {id:'tower',name:'달 표면 원룸 타워',cost:250000000,rent:340000,growthPerSec:.0003,maxGrowth:.75,unlockDistrict:3,description:'층간소음은 없어요. 공기도 없어요.'},
]);
export const BUSINESSES = define([
  {id:'ramen',name:'국물 없는 라면집',cost:8000,rate:60,unlockDistrict:1,bonus:.025,description:'물은 셀프. 매출은 자동. 사업 레벨마다 전체 수익 +2.5%.'},
  {id:'laundry',name:'양심 세탁소',cost:70000,rate:330,unlockDistrict:1,bonus:.025,description:'찌든 후회도 추가 요금이면 세탁합니다. 전체 수익 +2.5%/레벨.'},
  {id:'studio',name:'반지하 레코드',cost:650000,rate:2100,unlockDistrict:2,bonus:.03,description:'층간소음을 음원으로 만듭니다. 전체 수익 +3%/레벨.'},
  {id:'delivery',name:'비둘기 익스프레스',cost:7000000,rate:17000,unlockDistrict:2,bonus:.03,description:'문 앞에 두고 구구. 전체 수익 +3%/레벨.'},
  {id:'moonmall',name:'달팽이 은하백화점',cost:150000000,rate:220000,unlockDistrict:3,bonus:.04,description:'우주 최저가. 배송 37광년. 전체 수익 +4%/레벨.'},
]);
export const DISTRICTS = define([
  {id:'alley',name:'한푼 골목',threshold:0,cost:0,multiplier:1,description:'박스 한 장에서 시작하는 대기업의 꿈.'},
  {id:'market',name:'와글와글 시장',threshold:5000,cost:2500,multiplier:1.35,description:'유동인구 증가! 새 알바와 사업이 열립니다.'},
  {id:'gangnam',name:'강남 건너편',threshold:100000,cost:50000,multiplier:1.9,description:'강남은 비싸서 일단 건너편. 전체 수익 ×1.9.'},
  {id:'moon',name:'월세 없는 달나라',threshold:3000000,cost:1000000,multiplier:2.8,description:'지구 밖 부동산 시대. 전체 수익 ×2.8.'},
]);
export const POLICIES = define([
  {id:'balanced',name:'적당히 살자',description:'클릭과 자동 수익을 균형 있게.',tap:1,production:1},
  {id:'hustle',name:'사장님이 뛴다',description:'클릭 수익 ×2 · 자동 수익 ×0.8',tap:2,production:.8},
  {id:'team',name:'전무님께 맡긴다',description:'자동 수익 ×1.35 · 클릭 수익 ×0.75',tap:.75,production:1.35},
]);
export const SKILLS = define([
  {id:'speech',name:'눈물의 사업설명회',description:'30초 동안 클릭 수익 ×3',duration:30,cooldown:90,unlockDistrict:0},
  {id:'rush',name:'전 직원 야근 아닌 자율출근',description:'20초 동안 자동 수익 ×2',duration:20,cooldown:90,unlockDistrict:0},
  {id:'shower',name:'회장님 비상금',description:'기본 자동 수익 20초분 또는 기본 클릭 12번분 중 큰 금액 즉시 획득. 피버·스킬 배수 제외.',duration:0,cooldown:180,unlockDistrict:0},
]);
export const RELICS = define([
  {id:'goldcan',name:'황금 깡통',cost:1,effect:'production',description:'전체 자동 수익 영구 ×1.25'},
  {id:'businesscard',name:'젖지 않는 명함',cost:2,effect:'tap',description:'클릭 수익 영구 ×1.5'},
  {id:'coupon',name:'채용 할인 쿠폰',cost:3,effect:'discount',description:'알바 고용·강화 비용 영구 15% 할인'},
  {id:'landlord',name:'건물주의 슬리퍼',cost:4,effect:'property',description:'부동산 가치 상승 속도 영구 ×1.5'},
  {id:'luckycap',name:'행운의 병뚜껑',cost:5,effect:'journey',description:'동네 탐방의 황금뚜껑 보상 +1'},
  {id:'sleepmask',name:'회장님의 수면안대',cost:8,effect:'offline',description:'오프라인 자동 수익 80% → 100%'},
]);
export const JOURNEYS = define([
  {id:'recycle',name:'고물상 원정',duration:60,incomeSeconds:65,cash:250,caps:1,unlockDistrict:0,description:'동네 고물상에서 사옥 후보를 찾아봅니다.'},
  {id:'festival',name:'시장 축제 영업',duration:180,incomeSeconds:210,cash:3000,caps:2,unlockDistrict:1,description:'정체불명 먹거리와 확실한 영업 기회.'},
  {id:'moontrip',name:'달나라 임장',duration:600,incomeSeconds:750,cash:200000,caps:4,unlockDistrict:3,description:'토끼 건물주와 우주 임대차 협상을 합니다.'},
]);
export const CAP_OFFERS = define([
  {id:'snack',name:'유통기한 아슬아슬 도시락',cost:3,description:'기본 자동 수익 60초분 또는 기본 클릭 30번분 중 큰 금액을 받습니다. 최소 400원. 피버·스킬 배수 제외.'},
  {id:'overtime',name:'수상한 에너지 음료',cost:6,description:'세 가지 사장님 스킬의 재사용 대기를 즉시 끝냅니다. 이미 켠 효과의 시간은 늘어나지 않습니다.'},
]);
export const SYNERGIES = define([
  {id:'boxeconomy',name:'박스 경제학',workers:['paper','philosopher'],multiplier:1.15,description:'폐지장인 + 컵라면 철학자: 자동 수익 ×1.15'},
  {id:'workplace',name:'구글구글 워크스페이스',workers:['pigeon','programmer'],multiplier:1.2,description:'비둘기 전무 + 404 개발자: 자동 수익 ×1.2'},
  {id:'resignband',name:'퇴사 밴드',workers:['rapper','knight'],multiplier:1.2,description:'반지하 래퍼 + 퇴사한 용사: 자동 수익 ×1.2'},
  {id:'sunflower',name:'삼각 해바라기 정식',workers:['chef','broker'],multiplier:1.25,description:'삼각김밥 셰프 + 부동산 햄스터: 자동 수익 ×1.25'},
  {id:'fireaudit',name:'화염 결산',workers:['wizard','dragon'],multiplier:1.3,description:'보증금 마법사 + 용가리 회계사: 자동 수익 ×1.3'},
  {id:'spacerent',name:'보증금 3광년',workers:['astronaut','alien'],multiplier:1.35,description:'달나라 인턴 + 은하계 건물주: 자동 수익 ×1.35'},
]);
export const ACHIEVEMENTS = define([
  {id:'first20',name:'손가락도 자산',description:'클릭 20번',type:'taps',target:20,reward:{cash:100,caps:1}},
  {id:'firsthire',name:'인사팀 출범',description:'첫 알바 고용',type:'workers',target:1,reward:{cash:100,caps:1}},
  {id:'staff3',name:'일단 조직도는 있음',description:'서로 다른 알바 3명 고용',type:'workers',target:3,reward:{cash:600,caps:2}},
  {id:'level10',name:'경력직 박스 장인',description:'알바 한 명 10레벨',type:'maxLevel',target:10,reward:{cash:800,caps:2}},
  {id:'power10',name:'그릇에도 품격',description:'그릇 10레벨',type:'power',target:10,reward:{cash:1000,caps:2}},
  {id:'cash5k',name:'소기업의 냄새',description:'누적 5천 원 벌기',type:'earned',target:5000,reward:{cash:500,caps:1}},
  {id:'firstproperty',name:'움직이는 건물주',description:'첫 부동산 매입',type:'propertyBought',target:1,reward:{cash:1000,caps:3}},
  {id:'firstsale',name:'이것이 시세 차익',description:'부동산 한 번 매각',type:'propertySold',target:1,reward:{cash:1800,caps:3}},
  {id:'market',name:'더 큰 물에서 구걸',description:'시장 진출',type:'district',target:1,reward:{cash:1500,caps:3}},
  {id:'firstbusiness',name:'대표님 소리 처음 들음',description:'첫 사업 인수',type:'businesses',target:1,reward:{cash:2000,caps:3}},
  {id:'firstjourney',name:'출장비는 셀프',description:'탐방 보상 한 번 받기',type:'journeys',target:1,reward:{cash:800,caps:2}},
  {id:'showtime',name:'길거리 슈퍼스타',description:'쇼타임에서 동전 8개 받기',type:'showtimeBest',target:8,reward:{cash:1500,caps:3}},
  {id:'staff6',name:'중견 거지 기업',description:'서로 다른 알바 6명 고용',type:'workers',target:6,reward:{cash:20000,caps:5}},
  {id:'cash100k',name:'잔고에 쉼표가 두 개',description:'누적 10만 원 벌기',type:'earned',target:100000,reward:{cash:8000,caps:3}},
  {id:'gangnam',name:'강남에 발만 담그기',description:'강남 건너편 진출',type:'district',target:2,reward:{cash:25000,caps:5}},
  {id:'moon',name:'월세가 싫어서 달까지',description:'달나라 진출',type:'district',target:3,reward:{cash:250000,caps:8}},
  {id:'firstprestige',name:'망한 게 아니라 시즌 2',description:'새 인생 한 번 시작',type:'prestiges',target:1,reward:{cash:300,caps:5}},
  {id:'allstaff',name:'지구 밖 인사팀',description:'서로 다른 알바 12명 수집',type:'workers',target:12,reward:{cash:5000000,caps:15}},
]);

const number = (value,fallback=0,max=LIMIT) => typeof value==='number'&&Number.isFinite(value)?Math.max(0,Math.min(max,value)):fallback;
const integer = (value,fallback=0,max=LIMIT) => Math.floor(number(value,fallback,max));
const time = (value,fallback=0) => number(value,fallback,8640000000000000);
const known = (values,definitions) => Array.isArray(values)?[...new Set(values.filter(id=>definitions.some(d=>d.id===id)))]:[];
const count = map => Object.values(map).filter(v=>v>0).length;
const owns = (state,id) => state.relics.includes(id);
const gain = (state,amount) => {const earned=number(amount);state.cash=Math.min(LIMIT,state.cash+earned);state.totalEarned=Math.min(LIMIT,state.totalEarned+earned);state.runEarned=Math.min(LIMIT,state.runEarned+earned);return earned;};
const addStory = (state,id) => {if(!state.stories.includes(id))state.stories.push(id);};
const bump = (state,key,value) => state.records[key]=Math.max(state.records[key]||0,value);

export function createState(now=Date.now()) {
  now=time(now,Date.now());
  return {game:'penny-empire',version:SAVE_VERSION,cash:0,caps:0,fame:0,totalFame:0,powerLevel:1,
    workers:Object.fromEntries(WORKERS.map(w=>[w.id,0])),properties:{},businesses:Object.fromEntries(BUSINESSES.map(b=>[b.id,0])),
    district:0,unlockedDistricts:['alley'],discoveredWorkers:[],discoveredDistricts:['alley'],policy:'balanced',relics:[],achievements:[],stories:[],
    totalEarned:0,runEarned:0,totalTaps:0,prestigeCount:0,propertyBought:0,propertySold:0,journeyCount:0,
    combo:0,comboLastAt:0,boostUntil:0,boostReadyAt:0,speechUntil:0,speechReadyAt:0,showerReadyAt:0,
    feverCharge:0,feverUntil:0,feverLastTapAt:null,
    journey:null,showtime:null,showtimeReadyAt:0,showtimeBest:0,createdAt:now,lastSavedAt:now,
    records:{workers:0,maxLevel:0,power:1,district:0,businesses:0},inventory:{},entitlements:[],dailyClaimDay:'',dailyStreak:0,
    settings:{sound:false,haptics:true,reducedMotion:false}};
}

export function serialize(state) { return JSON.stringify(state); }

/** Versioned data boundary. Only earned-gameplay state is accepted here; store receipts never are. */
export function loadState(raw,now=Date.now()) {
  now=time(now,Date.now());
  if(raw===null||raw===undefined||raw==='')return {state:createState(now),offline:null};
  let input;try{input=typeof raw==='string'?JSON.parse(raw):raw;}catch{throw Error('저장 코드를 읽을 수 없습니다.');}
  if(!input||typeof input!=='object'||Array.isArray(input)||input.game!=='penny-empire'||![0,SAVE_VERSION].includes(input.version))throw Error('한푼제국 저장 코드가 아닙니다.');
  // Reserved v0 migration lets early prototypes retain money without trusting arbitrary keys.
  if(input.version===0)input={...input,version:1,cash:input.cash??input.coins,powerLevel:input.powerLevel??1};
  const state=createState(now);
  for(const k of ['cash','totalEarned','runEarned'])state[k]=number(input[k]);
  for(const k of ['caps','fame','totalFame','totalTaps','prestigeCount','propertyBought','propertySold','journeyCount','showtimeBest'])state[k]=integer(input[k],0,k==='fame'||k==='totalFame'?1e9:1e12);
  state.totalFame=Math.max(state.totalFame,state.fame);
  state.dailyStreak=integer(input.dailyStreak,0,3650);
  if(typeof input.dailyClaimDay==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(input.dailyClaimDay)&&Number.isFinite(Date.parse(input.dailyClaimDay+'T00:00:00Z'))&&new Date(input.dailyClaimDay+'T00:00:00Z').toISOString().slice(0,10)===input.dailyClaimDay)state.dailyClaimDay=input.dailyClaimDay;
  state.totalEarned=Math.max(state.totalEarned,state.runEarned);
  state.powerLevel=integer(input.powerLevel,1,MAX_POWER_LEVEL)||1;
  state.district=integer(input.district,0,3);
  state.unlockedDistricts=DISTRICTS.slice(0,state.district+1).map(d=>d.id);
  state.policy=POLICIES.some(p=>p.id===input.policy)?input.policy:'balanced';
  state.relics=known(input.relics,RELICS);state.achievements=known(input.achievements,ACHIEVEMENTS);
  state.stories=known(input.stories,[...WORKERS,...DISTRICTS]);
  state.discoveredWorkers=known(input.discoveredWorkers,WORKERS);
  state.discoveredDistricts=known(input.discoveredDistricts,DISTRICTS);
  for(const id of state.unlockedDistricts)if(!state.discoveredDistricts.includes(id))state.discoveredDistricts.push(id);
  const previous=time(input.lastSavedAt,now),anchor=Math.min(previous,now);
  state.createdAt=Math.min(now,time(input.createdAt,now));state.lastSavedAt=now;
  for(const w of WORKERS)state.workers[w.id]=integer(input.workers?.[w.id],0,MAX_WORKER_LEVEL);
  for(const w of WORKERS)if((state.workers[w.id]>0||state.stories.includes(w.id))&&!state.discoveredWorkers.includes(w.id))state.discoveredWorkers.push(w.id);
  for(const b of BUSINESSES)state.businesses[b.id]=integer(input.businesses?.[b.id],0,20);
  for(const p of PROPERTIES){const saved=input.properties?.[p.id];if(saved&&typeof saved==='object')state.properties[p.id]={boughtAt:Math.min(now,time(saved.boughtAt,now)),baseCost:number(saved.baseCost,p.cost),invested:number(saved.invested,p.cost),level:integer(saved.level,1,5)||1};}
  for(const [k,max] of [['boostUntil',20000],['boostReadyAt',90000],['speechUntil',30000],['speechReadyAt',90000],['showerReadyAt',180000],['showtimeReadyAt',180000]])state[k]=Math.min(time(input[k]),anchor+max);
  // Combos are a live input rhythm, never an offline or import bonus.
  state.combo=0;state.comboLastAt=0;
  // Fever is a live-play burst: a reload/background return ends it rather than
  // replaying the same saved burst or granting its multiplier while closed.
  // A partial gauge is safe to retain; a full imported gauge never self-fires.
  state.feverCharge=number(input.feverCharge,0,100-FEVER_CHARGE_PER_TAP);
  state.feverUntil=0;state.feverLastTapAt=null;
  if(input.settings&&typeof input.settings==='object')for(const k of Object.keys(state.settings))if(typeof input.settings[k]==='boolean')state.settings[k]=input.settings[k];
  if(input.records&&typeof input.records==='object')for(const k of Object.keys(state.records))state.records[k]=integer(input.records[k],state.records[k],1e9);
  recordProgress(state);
  if(input.journey&&typeof input.journey==='object'){
    const definition=JOURNEYS.find(j=>j.id===input.journey.id);if(definition){const saved=input.journey;state.journey={id:definition.id,startedAt:Math.min(now,time(saved.startedAt,now)),endsAt:Math.min(time(saved.endsAt,now),anchor+definition.duration*1000),reward:{cash:number(saved.reward?.cash,definition.cash),caps:integer(saved.reward?.caps,definition.caps,20)}};}
  }
  // A reloaded showtime ends; the player can only claim its persisted elapsed score once.
  // Score itself lives in the active canvas and is never awarded by reload.
  if(input.showtime&&typeof input.showtime==='object')state.showtime={startedAt:Math.min(now,time(input.showtime.startedAt,now)),endsAt:Math.min(time(input.showtime.endsAt,now),anchor+SHOWTIME_DURATION*1000),claimed:true};
  // Inventory is versioned earned content. Paid ownership is fetched from a future trusted adapter.
  if(input.inventory&&typeof input.inventory==='object'&&!Array.isArray(input.inventory))for(const [key,value] of Object.entries(input.inventory).slice(0,100))if(/^[a-z0-9_-]{1,40}$/.test(key)&&!['__proto__','constructor','prototype'].includes(key))state.inventory[key]=integer(value,0,9999);
  const seconds=Math.min(OFFLINE_CAP,Math.max(0,(now-previous)/1000));
  const earned=gain(state,integratedIncome(state,seconds,previous+seconds*1000)*(owns(state,'sleepmask')?1:OFFLINE_FACTOR));
  return {state,offline:seconds>=10&&earned>0?{seconds,earned}:null};
}

function recordProgress(state){
  bump(state,'workers',Math.max(count(state.workers),state.discoveredWorkers.length));bump(state,'maxLevel',Math.max(0,...Object.values(state.workers)));
  bump(state,'power',state.powerLevel);bump(state,'district',state.district);bump(state,'businesses',count(state.businesses));
}
export function activeSynergies(state){return SYNERGIES.filter(s=>s.workers.every(id=>state.workers[id]>0));}
function multiplier(state){
  const district=DISTRICTS[state.district].multiplier;
  const synergy=activeSynergies(state).reduce((m,s)=>m*s.multiplier,1);
  const company=1+BUSINESSES.reduce((sum,b)=>sum+state.businesses[b.id]*b.bonus,0);
  return district*synergy*company*(1+state.totalFame*.25)*(owns(state,'goldcan')?1.25:1);
}
function policy(state){return POLICIES.find(p=>p.id===state.policy)||POLICIES[0];}
export function workerRate(state,id){const w=WORKERS.find(w=>w.id===id);if(!w)return 0;const level=state.workers[id]||0;return w.rate*level*2**Math.floor(level/10)*multiplier(state)*policy(state).production;}
function baseRate(state){return WORKERS.reduce((sum,w)=>sum+workerRate(state,w.id),0)+
  (PROPERTIES.reduce((sum,p)=>sum+(state.properties[p.id]?p.rent*1.7**(state.properties[p.id].level-1):0),0)+BUSINESSES.reduce((sum,b)=>sum+b.rate*state.businesses[b.id]**1.25,0))*multiplier(state)*policy(state).production;}
function baseTap(state){return 10*1.19**(state.powerLevel-1)*policy(state).tap*(1+state.totalFame*.25)*(owns(state,'businesscard')?1.5:1)*DISTRICTS[state.district].multiplier;}
export function stats(state,now=Date.now()){
  const rate=baseRate(state),liveCombo=now-state.comboLastAt<=1800?state.combo:0;
  const feverRemaining=Math.max(0,Math.min(FEVER_DURATION,((state.feverUntil||0)-now)/1000));
  const feverMultiplier=feverRemaining>0?FEVER_MULTIPLIER:1;
  const temporaryProductionMultiplier=(state.boostUntil>now?2:1)*feverMultiplier;
  const temporaryTapMultiplier=(state.speechUntil>now?3:1)*feverMultiplier;
  const propertyTotal=PROPERTIES.reduce((sum,p)=>sum+propertyValue(state,p.id,now),0);
  const businessTotal=BUSINESSES.reduce((sum,b)=>sum+b.cost*(1.85**state.businesses[b.id]-1)/.85,0);
  return {rate:rate*temporaryProductionMultiplier,baseRate:rate,tapValue:baseTap(state)*(1+liveCombo*.01)*temporaryTapMultiplier,multiplier:multiplier(state),prestigeGain:Math.floor(Math.sqrt(state.runEarned/PRESTIGE_TARGET)),
    feverCharge:feverRemaining>0?100:number(state.feverCharge,0,100-FEVER_CHARGE_PER_TAP),feverRemaining,feverMultiplier,temporaryProductionMultiplier,temporaryTapMultiplier,
    combo:liveCombo,critChance:.05,critMultiplier:3,boostRemaining:Math.max(0,(state.boostUntil-now)/1000),boostCooldown:Math.max(0,(state.boostReadyAt-now)/1000),speechRemaining:Math.max(0,(state.speechUntil-now)/1000),
    skillCooldowns:{speech:Math.max(0,(state.speechReadyAt-now)/1000),rush:Math.max(0,(state.boostReadyAt-now)/1000),shower:Math.max(0,(state.showerReadyAt-now)/1000)},
    totalWorkerLevels:Object.values(state.workers).reduce((s,n)=>s+n,0),uniqueWorkers:count(state.workers),netWorth:state.cash+propertyTotal+businessTotal,propertyValue:propertyTotal,
    activeSynergies:activeSynergies(state),showtimeCooldown:Math.max(0,(state.showtimeReadyAt-now)/1000),journeyRemaining:state.journey?Math.max(0,(state.journey.endsAt-now)/1000):0,
    rank:state.district===3?'은하계 구걸회장':state.district===2?'강남 건너편 회장':state.district===1?'시장 명예사장':count(state.workers)>=3?'골목 벤처대표':'예비 재벌',dailyAvailable:!state.dailyClaimDay||kstDay(now)>state.dailyClaimDay,
    districtAvailable:state.district<3&&state.totalEarned>=DISTRICTS[state.district+1].threshold&&state.cash>=DISTRICTS[state.district+1].cost};
}
function integratedIncome(state,seconds,endTime){
  const start=endTime-seconds*1000;
  const boosted=Math.max(0,Math.min(seconds,(state.boostUntil-start)/1000));
  const fever=Math.max(0,Math.min(seconds,((state.feverUntil||0)-start)/1000));
  // x2 rush and x3 fever multiply to x6 only for their actual overlap.
  // Both timers were activated before this settled interval began.
  return baseRate(state)*(seconds+boosted+(FEVER_MULTIPLIER-1)*fever+(FEVER_MULTIPLIER-1)*Math.min(boosted,fever));
}
function expireFever(state,now){if(state.feverUntil>0&&state.feverUntil<=now){state.feverUntil=0;state.feverCharge=0;}}
export function tick(state,seconds,now=Date.now()) {now=time(now,Date.now());const elapsed=number(seconds,0,OFFLINE_CAP);const earned=gain(state,integratedIncome(state,elapsed,now));state.lastSavedAt=now;if(now-state.comboLastAt>1800)state.combo=0;expireFever(state,now);return {earned,journeyReady:!!state.journey&&state.journey.endsAt<=now};}
export function tap(state,now=Date.now(),rng=Math.random){
  now=time(now,Date.now());expireFever(state,now);
  state.combo=now-state.comboLastAt<=1800?Math.min(50,state.combo+1):1;state.comboLastAt=now;state.totalTaps=Math.min(1e12,state.totalTaps+1);
  let feverStarted=false;
  const lastFeverTap=typeof state.feverLastTapAt==='number'?state.feverLastTapAt:-Infinity;
  if(!(state.feverUntil>now)&&now-lastFeverTap>=FEVER_TAP_INTERVAL){
    state.feverLastTapAt=now;
    state.feverCharge=number(state.feverCharge)+FEVER_CHARGE_PER_TAP;
    if(state.feverCharge>=100-1e-7){state.feverCharge=0;state.feverUntil=now+FEVER_DURATION*1000;feverStarted=true;}
  }
  const roll=number(rng(),1,1),critical=roll<.05;
  const amount=gain(state,stats(state,now).tapValue*(critical?3:1));
  return {amount,critical,combo:state.combo,feverStarted};
}
export function powerCost(state){return state.powerLevel>=MAX_POWER_LEVEL?Infinity:Math.ceil(40*1.22**(state.powerLevel-1));}
export function upgradePower(state){const price=powerCost(state);if(state.cash<price)return false;state.cash-=price;state.powerLevel++;recordProgress(state);return true;}
export function workerQuote(state,id,qty=1){const w=WORKERS.find(w=>w.id===id);if(!w)return {quantity:0,cost:Infinity};const level=state.workers[id]||0;if(level>=MAX_WORKER_LEVEL)return {quantity:0,cost:Infinity};const discount=owns(state,'coupon') ? .85 : 1;const unit=l=>Math.ceil(w.cost*1.175**l*discount);if(state.district<w.unlockDistrict)return {quantity:0,cost:unit(level)};const requested=qty==='max'?MAX_WORKER_LEVEL-level:Math.min(MAX_WORKER_LEVEL-level,integer(qty,0,MAX_WORKER_LEVEL));let quantity=0,cost=0;for(;quantity<requested;quantity++){const next=unit(level+quantity);if(cost+next>state.cash+1e-9)break;cost+=next;}return {quantity,cost:quantity?cost:unit(level)};}
export function hireWorker(state,id,qty=1){const quote=workerQuote(state,id,qty);if(!quote.quantity)return 0;state.cash=Math.max(0,state.cash-quote.cost);state.workers[id]+=quote.quantity;addStory(state,id);if(!state.discoveredWorkers.includes(id))state.discoveredWorkers.push(id);recordProgress(state);return quote.quantity;}
export function buyProperty(state,id,now=Date.now()){const p=PROPERTIES.find(p=>p.id===id);if(!p||state.properties[id]||state.district<p.unlockDistrict||state.cash<p.cost)return false;state.cash-=p.cost;state.properties[id]={boughtAt:time(now,Date.now()),baseCost:p.cost,invested:p.cost,level:1};state.propertyBought++;return true;}
export function propertyValue(state,id,now=Date.now()){const p=PROPERTIES.find(p=>p.id===id),owned=state.properties[id];if(!p||!owned)return 0;const elapsed=Math.max(0,(time(now,Date.now())-owned.boughtAt)/1000);const growth=Math.min(p.maxGrowth,elapsed*p.growthPerSec*(owns(state,'landlord')?1.5:1));return Math.floor(owned.invested+owned.baseCost*growth);}
export function sellProperty(state,id,now=Date.now()){const value=propertyValue(state,id,now),owned=state.properties[id];if(!owned)return false;const profit=Math.max(0,value-owned.invested);state.cash=Math.min(LIMIT,state.cash+owned.invested);gain(state,profit);delete state.properties[id];state.propertySold++;return {cash:value,profit};}
export function propertyUpgradeCost(state,id){const p=PROPERTIES.find(p=>p.id===id),owned=state.properties[id];return !p||!owned||owned.level>=5?Infinity:Math.ceil(p.cost*.7*1.9**(owned.level-1));}
export function upgradeProperty(state,id){const price=propertyUpgradeCost(state,id);if(state.cash<price)return false;state.cash-=price;state.properties[id].invested+=price;state.properties[id].level++;return true;}
export function businessCost(state,id){const b=BUSINESSES.find(b=>b.id===id);return !b||state.businesses[id]>=20?Infinity:Math.ceil(b.cost*1.85**state.businesses[id]);}
export function buyBusiness(state,id){const b=BUSINESSES.find(b=>b.id===id),price=businessCost(state,id);if(!b||state.district<b.unlockDistrict||state.cash<price)return false;state.cash-=price;state.businesses[id]++;recordProgress(state);return true;}
export function openDistrict(state,id){const next=DISTRICTS[state.district+1];if(!next||(id!==undefined&&id!==next.id&&id!==state.district+1)||state.totalEarned<next.threshold||state.cash<next.cost)return false;state.cash-=next.cost;state.district++;state.unlockedDistricts=DISTRICTS.slice(0,state.district+1).map(d=>d.id);if(!state.discoveredDistricts.includes(next.id))state.discoveredDistricts.push(next.id);addStory(state,next.id);recordProgress(state);return true;}
export function setPolicy(state,id){if(!POLICIES.some(p=>p.id===id))return false;state.policy=id;return true;}
export function activateSkill(state,id,now=Date.now()){now=time(now,Date.now());if(id==='speech'){if(state.speechReadyAt>now)return false;state.speechUntil=now+30000;state.speechReadyAt=now+90000;return true;}if(id==='rush'){if(state.boostReadyAt>now)return false;state.boostUntil=now+20000;state.boostReadyAt=now+90000;return true;}if(id==='shower'){if(state.showerReadyAt>now)return false;state.showerReadyAt=now+180000;return {cash:gain(state,Math.max(120,baseRate(state)*20,baseTap(state)*12))};}return false;}
export function startJourney(state,id,now=Date.now()){const j=JOURNEYS.find(j=>j.id===id);if(!j||state.journey||state.district<j.unlockDistrict)return false;now=time(now,Date.now());state.journey={id,startedAt:now,endsAt:now+j.duration*1000,reward:{cash:Math.max(j.cash,Math.floor(baseRate(state)*j.incomeSeconds)),caps:j.caps+(owns(state,'luckycap')?1:0)}};return true;}
export function claimJourney(state,now=Date.now()){if(!state.journey||state.journey.endsAt>now)return null;const reward={...state.journey.reward};gain(state,reward.cash);state.caps=Math.min(1e12,state.caps+reward.caps);state.journeyCount++;state.journey=null;return reward;}
export function achievementProgress(state,id){const a=ACHIEVEMENTS.find(a=>a.id===id);if(!a)return {current:0,target:1,complete:false,claimed:false};recordProgress(state);const current={taps:state.totalTaps,workers:state.records.workers,maxLevel:state.records.maxLevel,power:state.records.power,earned:state.totalEarned,propertyBought:state.propertyBought,propertySold:state.propertySold,district:state.records.district,businesses:state.records.businesses,journeys:state.journeyCount,showtimeBest:state.showtimeBest,prestiges:state.prestigeCount}[a.type]||0;return {current,target:a.target,complete:current>=a.target,claimed:state.achievements.includes(id)};}
export function claimAchievement(state,id){const a=ACHIEVEMENTS.find(a=>a.id===id),progress=achievementProgress(state,id);if(!a||!progress.complete||progress.claimed)return null;state.achievements.push(id);gain(state,a.reward.cash);state.caps=Math.min(1e12,state.caps+a.reward.caps);return {...a.reward};}
export function buyRelic(state,id){const relic=RELICS.find(r=>r.id===id);if(!relic||owns(state,id)||state.fame<relic.cost)return false;state.fame-=relic.cost;state.relics.push(id);return true;}
export function prestige(state,now=Date.now()){const amount=stats(state,now).prestigeGain;if(amount<1)return false;recordProgress(state);const fresh=createState(now);for(const key of ['caps','fame','totalFame','totalEarned','totalTaps','prestigeCount','propertyBought','propertySold','journeyCount','showtimeBest','createdAt','records','inventory','settings','relics','achievements','stories','discoveredWorkers','discoveredDistricts','entitlements','dailyClaimDay','dailyStreak'])fresh[key]=state[key];fresh.fame=Math.min(1e9,fresh.fame+amount);fresh.totalFame=Math.min(1e9,fresh.totalFame+amount);fresh.prestigeCount++;fresh.cash=100;Object.assign(state,fresh);return true;}
export function startShowtime(state,now=Date.now()){now=time(now,Date.now());if(state.showtimeReadyAt>now)return false;state.showtime={startedAt:now,endsAt:now+SHOWTIME_DURATION*1000,claimed:false};state.showtimeReadyAt=now+180000;return true;}
export function awardShowtime(state,score,now=Date.now()){if(!state.showtime||state.showtime.claimed||now>state.showtime.endsAt+60000)return null;score=integer(score,0,100);if(score>0&&now<state.showtime.endsAt-1000)return null;state.showtime.claimed=true;state.showtimeBest=Math.max(state.showtimeBest,score);const reward={cash:Math.floor(Math.max(baseTap(state)*2,baseRate(state)*.8)*score),caps:score>=60?3:score>=40?2:score>=20?1:0};gain(state,reward.cash);state.caps=Math.min(1e12,state.caps+reward.caps);return reward;}
export function spendCaps(state,id,now=Date.now()){
  const offer=CAP_OFFERS.find(o=>o.id===id);if(!offer||state.caps<offer.cost)return null;
  now=time(now,Date.now());
  if(id==='overtime'&&[state.speechReadyAt,state.boostReadyAt,state.showerReadyAt].every(until=>until<=now))return null;
  state.caps-=offer.cost;
  if(id==='snack')return {cash:gain(state,Math.floor(Math.max(400,baseRate(state)*60,baseTap(state)*30))),capsSpent:offer.cost};
  state.speechReadyAt=now;state.boostReadyAt=now;state.showerReadyAt=now;return {cash:0,capsSpent:offer.cost,resetSkills:true};
}
export function kstDay(now=Date.now()){return new Date(Math.min(time(now,Date.now())+32400000,8640000000000000)).toISOString().slice(0,10);}
export function claimDaily(state,now=Date.now()){
  const today=kstDay(now);if(state.dailyClaimDay&&today<=state.dailyClaimDay)return null;
  const currentOrdinal=Math.floor(Date.parse(today+'T00:00:00Z')/86400000),previousOrdinal=Math.floor(Date.parse(state.dailyClaimDay+'T00:00:00Z')/86400000);
  state.dailyStreak=previousOrdinal===currentOrdinal-1?Math.min(3650,state.dailyStreak+1):1;state.dailyClaimDay=today;
  const reward={cash:gain(state,Math.floor(Math.max(100,baseRate(state)*30))),caps:2,streak:state.dailyStreak};state.caps=Math.min(1e12,state.caps+reward.caps);return reward;
}
