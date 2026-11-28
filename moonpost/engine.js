/**
 * Moonpost economy. All timestamps are milliseconds; durations are seconds.
 * Mutation functions modify the supplied state. No browser globals are used.
 * Call tick(state, elapsedSeconds, endTime), then persist lastSavedAt=endTime.
 */
export const SAVE_VERSION = 1;
export const OFFLINE_CAP = 8 * 60 * 60;
export const OFFLINE_FACTOR = 0.75;
export const BOOST_DURATION = 30;
export const BOOST_COOLDOWN = 90;
export const PRESTIGE_TARGET = 100000;
const LIMIT = 1e100;
const MAX_LEVEL = 1000;

export const ROUTES = Object.freeze([
  { id: 'courier', name: '달토끼 배달부', description: '작은 발걸음으로 첫 편지를 전해요.', baseCost: 25, baseRate: 1.5, color: '#f1c68d', icon: 'rabbit' },
  { id: 'bicycle', name: '별빛 자전거', description: '밤하늘 골목을 가볍게 달려요.', baseCost: 120, baseRate: 8, color: '#8fd7cf', icon: 'bike' },
  { id: 'balloon', name: '구름 열기구', description: '포근한 구름 너머로 마음을 실어요.', baseCost: 950, baseRate: 40, color: '#e9a6bb', icon: 'balloon' },
  { id: 'airship', name: '은하 비행선', description: '수많은 별 사이에 항로를 열어요.', baseCost: 6000, baseRate: 170, color: '#a9b5ed', icon: 'airship' },
  { id: 'comet', name: '혜성 특급열차', description: '반짝이는 꼬리를 따라 특급 배송!', baseCost: 45000, baseRate: 950, color: '#f3bc77', icon: 'comet' },
  { id: 'portal', name: '오로라 우편문', description: '가장 먼 우주까지 한 걸음이면 돼요.', baseCost: 350000, baseRate: 5800, color: '#9cddbc', icon: 'portal' },
]);

export const RESEARCH = Object.freeze([
  { id: 'sorting', name: '자동 분류기', description: '모든 배달 수익 ×1.5', cost: 350, currency: 'currency', icon: 'sort' },
  { id: 'ink', name: '반짝 잉크', description: '편지 보내기 보상 ×3', cost: 1600, currency: 'currency', icon: 'pen' },
  { id: 'compass', name: '달빛 나침반', description: '모든 배달 수익 ×2', cost: 6500, currency: 'currency', icon: 'compass' },
  { id: 'automation', name: '토끼의 우편 매뉴얼', description: '모든 배달 수익 ×1.5', cost: 8, currency: 'stamps', icon: 'book' },
  { id: 'sails', name: '은하 돛', description: '모든 배달 수익 ×2', cost: 35000, currency: 'currency', icon: 'sail' },
  { id: 'starmap', name: '오래된 별지도', description: '모든 배달 수익 ×2', cost: 25, currency: 'stamps', icon: 'map' },
]);

export const QUESTS = Object.freeze([
  { id: 'first-mail', name: '마음을 담은 열 통', description: '편지 10번 보내기', target: 10, reward: { currency: 120, stamps: 3 }, type: 'taps' },
  { id: 'little-team', name: '작은 우체국의 시작', description: '배달 항로 총 5레벨 달성', target: 5, reward: { currency: 350, stamps: 3 }, type: 'levels' },
  { id: 'starlight-cycle', name: '두 바퀴의 별빛', description: '별빛 자전거 개방', target: 1, reward: { currency: 600, stamps: 4 }, type: 'bicycle' },
  { id: 'specialist', name: '우리 동네 배달왕', description: '한 항로 10레벨 달성', target: 10, reward: { currency: 1500, stamps: 5 }, type: 'maxLevel' },
  { id: 'first-voyage', name: '구름 너머의 답장', description: '탐사 보상 1번 받기', target: 1, reward: { currency: 2500, stamps: 5 }, type: 'expeditions' },
  { id: 'researcher', name: '더 멀리, 더 다정하게', description: '연구 3개 완료', target: 3, reward: { currency: 6000, stamps: 8 }, type: 'research' },
  { id: 'night-sky', name: '밤하늘 가득한 편지', description: '누적 별빛 100,000 달성', target: 100000, reward: { currency: 15000, stamps: 10 }, type: 'earned' },
  { id: 'new-constellation', name: '나만의 별자리', description: '새로운 은하로 1번 출발', target: 1, reward: { currency: 1000, stamps: 15 }, type: 'prestiges' },
]);

const finite = (value, fallback = 0, max = LIMIT) => typeof value === 'number' && Number.isFinite(value) ? Math.max(0, Math.min(max, value)) : fallback;
const integer = (value, fallback = 0, max = LIMIT) => Math.floor(finite(value, fallback, max));
const timestamp = (value, fallback = 0) => finite(value, fallback, 8640000000000000);
const validNow = now => timestamp(now, Date.now());
const uniqueKnown = (values, definitions) => Array.isArray(values) ? [...new Set(values.filter(id => definitions.some(item => item.id === id)))] : [];
const totalLevels = state => ROUTES.reduce((sum, route) => sum + state.routes[route.id], 0);
const earn = (state, amount) => {
  const value = finite(amount);
  state.currency = Math.min(LIMIT, state.currency + value);
  state.totalEarned = Math.min(LIMIT, state.totalEarned + value);
  state.runEarned = Math.min(LIMIT, state.runEarned + value);
  return value;
};

export function createState(now = Date.now()) {
  return {
    game: 'moonpost', version: SAVE_VERSION,
    currency: 80, stamps: 0,
    routes: Object.fromEntries(ROUTES.map(route => [route.id, 0])),
    research: [], seals: 0, totalEarned: 0, runEarned: 0, taps: 0,
    claimedQuests: [], expeditionCount: 0, prestigeCount: 0,
    boostUntil: 0, boostReadyAt: 0, expedition: null,
    createdAt: validNow(now), lastSavedAt: validNow(now),
    settings: { sound: false, haptics: true, reducedMotion: false },
  };
}

/** Throws for non-Moonpost files; recognized fields are sanitized, never trusted. */
export function loadState(raw, now = Date.now()) {
  const currentTime = validNow(now);
  if (raw === null || raw === undefined || raw === '') return { state: createState(currentTime), offline: null };
  let input;
  try { input = typeof raw === 'string' ? JSON.parse(raw) : raw; }
  catch { throw new Error('저장 파일을 읽을 수 없어요. 올바른 JSON 파일인지 확인해 주세요.'); }
  if (!input || typeof input !== 'object' || Array.isArray(input) || input.game !== 'moonpost' || input.version !== SAVE_VERSION || !input.routes || typeof input.routes !== 'object') {
    throw new Error('달빛 우체국의 지원되는 저장 파일이 아니에요.');
  }
  const state = createState(currentTime);
  for (const key of ['currency', 'totalEarned', 'runEarned']) state[key] = finite(input[key], state[key]);
  for (const key of ['stamps', 'seals', 'taps', 'expeditionCount', 'prestigeCount']) state[key] = integer(input[key], 0, key === 'seals' ? 1e6 : 1e12);
  state.totalEarned = Math.max(state.totalEarned, state.runEarned);
  for (const route of ROUTES) state.routes[route.id] = integer(input.routes[route.id], 0, MAX_LEVEL);
  state.research = uniqueKnown(input.research, RESEARCH);
  state.claimedQuests = uniqueKnown(input.claimedQuests, QUESTS);
  state.createdAt = Math.min(currentTime, timestamp(input.createdAt, currentTime));
  const previousTime = timestamp(input.lastSavedAt, currentTime);
  const timerAnchor = Math.min(previousTime, currentTime);
  state.lastSavedAt = currentTime;
  // A boost can only last 30 seconds beyond the last persisted simulation time.
  // Also bound against currentTime, so a device clock rollback cannot strand a
  // cooldown or expedition years in the future.
  state.boostUntil = Math.min(timestamp(input.boostUntil), timerAnchor + BOOST_DURATION * 1000);
  state.boostReadyAt = Math.min(timestamp(input.boostReadyAt), timerAnchor + BOOST_COOLDOWN * 1000);
  if (input.settings && typeof input.settings === 'object') {
    for (const key of Object.keys(state.settings)) if (typeof input.settings[key] === 'boolean') state.settings[key] = input.settings[key];
  }
  const trip = input.expedition;
  if (trip && typeof trip === 'object' && trip.reward && typeof trip.reward === 'object') {
    const endsAt = Math.min(timestamp(trip.endsAt, currentTime), timerAnchor + 120000);
    state.expedition = {
      startedAt: Math.min(currentTime, endsAt, timestamp(trip.startedAt, Math.max(0, endsAt - 45000))),
      endsAt,
      reward: { currency: finite(trip.reward.currency), stamps: integer(trip.reward.stamps, 0, 20) },
    };
  }
  const seconds = Math.min(OFFLINE_CAP, Math.max(0, (currentTime - previousTime) / 1000));
  let offline = null;
  if (seconds >= 5) {
    // Simulate the beginning of the absence: boost expiration remains accurate
    // even when an absence exceeds the offline storage cap.
    const earned = integrateIncome(state, seconds, previousTime + seconds * 1000) * OFFLINE_FACTOR;
    earn(state, earned);
    offline = { seconds, earned };
  }
  return { state, offline };
}

export function serialize(state) { return JSON.stringify(state); }

function productionMultiplier(state) {
  let multiplier = 1 + state.seals * 0.25;
  for (const [id, factor] of [['sorting', 1.5], ['compass', 2], ['automation', 1.5], ['sails', 2], ['starmap', 2]]) {
    if (state.research.includes(id)) multiplier *= factor;
  }
  return multiplier;
}

/** A route's rate includes research/prestige and excludes the temporary boost. */
export function routeRate(state, id) {
  const route = ROUTES.find(item => item.id === id);
  if (!route) return 0;
  const level = integer(state.routes[id], 0, MAX_LEVEL);
  return route.baseRate * level * 2 ** Math.floor(level / 10) * productionMultiplier(state);
}

function baseRate(state) { return ROUTES.reduce((sum, route) => sum + routeRate(state, route.id), 0); }

export function getStats(state, now = Date.now()) {
  const currentTime = validNow(now);
  const boosted = state.boostUntil > currentTime;
  const multiplier = productionMultiplier(state);
  const rate = baseRate(state) * (boosted ? 2 : 1);
  return {
    rate, baseRate: baseRate(state),
    tapValue: (5 + baseRate(state) * 0.04) * (state.research.includes('ink') ? 3 : 1) * (boosted ? 2 : 1),
    multiplier, prestigeGain: Math.floor(Math.sqrt(state.runEarned / PRESTIGE_TARGET)),
    boostRemaining: Math.max(0, (state.boostUntil - currentTime) / 1000),
    boostCooldown: Math.max(0, (state.boostReadyAt - currentTime) / 1000),
    expeditionRemaining: state.expedition ? Math.max(0, (state.expedition.endsAt - currentTime) / 1000) : 0,
    totalLevels: totalLevels(state),
  };
}

function integrateIncome(state, seconds, endTime) {
  const startTime = endTime - seconds * 1000;
  const boostedSeconds = Math.max(0, Math.min(seconds, (state.boostUntil - startTime) / 1000));
  return baseRate(state) * (seconds + boostedSeconds);
}

export function tick(state, seconds, now = Date.now()) {
  const elapsed = finite(seconds, 0, OFFLINE_CAP);
  const currentTime = validNow(now);
  const earned = earn(state, integrateIncome(state, elapsed, currentTime));
  state.lastSavedAt = currentTime;
  return { earned, expeditionReady: !!state.expedition && state.expedition.endsAt <= currentTime };
}

/** quantity: 1, 10, or 'max' (Infinity also supported). */
export function routeCost(state, id, quantity = 1) {
  const route = ROUTES.find(item => item.id === id);
  if (!route) return Infinity;
  const level = integer(state.routes[id], 0, MAX_LEVEL);
  const count = quantity === 'max' || quantity === Infinity ? MAX_LEVEL - level : Math.min(MAX_LEVEL - level, integer(quantity, 0, MAX_LEVEL));
  if (count === 0) return level >= MAX_LEVEL ? Infinity : 0;
  let cost = 0;
  for (let i = 0; i < count; i++) cost += Math.ceil(route.baseCost * 1.16 ** (level + i));
  return cost;
}

/**
 * Affordable bulk quote, matching buyRoute exactly. If nothing is affordable,
 * cost is the next level's price (and quantity is zero), useful for a disabled
 * purchase button. A full/unknown route has quantity 0 and cost Infinity.
 */
export function routeQuote(state, id, quantity = 1) {
  const route = ROUTES.find(item => item.id === id);
  if (!route) return { quantity: 0, cost: Infinity };
  const level = integer(state.routes[id], 0, MAX_LEVEL);
  const requested = quantity === 'max' || quantity === Infinity ? MAX_LEVEL - level : Math.min(MAX_LEVEL - level, integer(quantity, 0, MAX_LEVEL));
  if (level >= MAX_LEVEL) return { quantity: 0, cost: Infinity };
  if (requested <= 0) return { quantity: 0, cost: 0 };
  let bought = 0, cost = 0;
  for (; bought < requested; bought++) {
    const nextCost = Math.ceil(route.baseCost * 1.16 ** (level + bought));
    if (state.currency + 1e-9 < cost + nextCost) break;
    cost += nextCost;
  }
  return { quantity: bought, cost: bought ? cost : Math.ceil(route.baseCost * 1.16 ** level) };
}

export function buyRoute(state, id, quantity = 1) {
  const quote = routeQuote(state, id, quantity);
  if (!quote.quantity) return 0;
  state.currency = Math.max(0, state.currency - quote.cost);
  state.routes[id] += quote.quantity;
  return quote.quantity;
}

export function buyResearch(state, id) {
  const item = RESEARCH.find(research => research.id === id);
  if (!item || state.research.includes(id) || state[item.currency] < item.cost) return false;
  state[item.currency] -= item.cost;
  state.research.push(id);
  return true;
}

export function tap(state, now = Date.now()) {
  const value = getStats(state, now).tapValue;
  state.taps = Math.min(1e12, state.taps + 1);
  earn(state, value);
  return value;
}

export function activateBoost(state, now = Date.now()) {
  const currentTime = validNow(now);
  if (state.boostReadyAt > currentTime) return false;
  state.boostUntil = currentTime + BOOST_DURATION * 1000;
  state.boostReadyAt = currentTime + BOOST_COOLDOWN * 1000;
  return true;
}

export function startExpedition(state, now = Date.now()) {
  if (state.expedition) return false;
  const currentTime = validNow(now);
  const duration = Math.min(120, 45 + Math.floor(totalLevels(state) / 10) * 5);
  state.expedition = {
    startedAt: currentTime, endsAt: currentTime + duration * 1000,
    reward: { currency: Math.max(200, Math.floor(baseRate(state) * 75)), stamps: Math.min(20, 2 + Math.floor(totalLevels(state) / 15)) },
  };
  return true;
}

export function claimExpedition(state, now = Date.now()) {
  if (!state.expedition || state.expedition.endsAt > validNow(now)) return null;
  const reward = { ...state.expedition.reward };
  earn(state, reward.currency);
  state.stamps = Math.min(1e12, state.stamps + reward.stamps);
  state.expeditionCount++;
  state.expedition = null;
  return reward;
}

export function questProgress(state, id) {
  const quest = QUESTS.find(item => item.id === id);
  if (!quest) return { current: 0, target: 1, complete: false, claimed: false };
  const current = {
    taps: state.taps, levels: totalLevels(state), bicycle: state.routes.bicycle,
    maxLevel: Math.max(...Object.values(state.routes)), expeditions: state.expeditionCount,
    research: state.research.length, earned: state.totalEarned, prestiges: state.prestigeCount,
  }[quest.type] || 0;
  return { current, target: quest.target, complete: current >= quest.target, claimed: state.claimedQuests.includes(id) };
}

export function claimQuest(state, id) {
  const quest = QUESTS.find(item => item.id === id);
  const progress = questProgress(state, id);
  if (!quest || !progress.complete || progress.claimed) return null;
  state.claimedQuests.push(id);
  earn(state, quest.reward.currency);
  state.stamps = Math.min(1e12, state.stamps + quest.reward.stamps);
  return { ...quest.reward };
}

export function prestige(state, now = Date.now()) {
  const gain = getStats(state, now).prestigeGain;
  if (gain < 1) return false;
  state.seals = Math.min(1e6, state.seals + gain);
  state.prestigeCount++;
  state.currency = 80;
  state.runEarned = 0;
  state.routes = Object.fromEntries(ROUTES.map(route => [route.id, 0]));
  state.research = [];
  state.boostUntil = 0;
  state.boostReadyAt = 0;
  state.expedition = null;
  state.lastSavedAt = validNow(now);
  return true;
}
