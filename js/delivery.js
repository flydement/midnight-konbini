// ============================================================================
// 🛵 末班外送：每天 3 张街区地图，用尽量少的步数把包裹送完
// 纯规则与数据，不接触 DOM，便于 scripts/check.mjs 直接验证
// ============================================================================

export const MAP_W = 7;
export const MAP_H = 6;
export const STAR_PAY = 5;

// 每一关多一条新规矩
export const DELIVERY_LEVELS = [
  { name: '楼下熟客', parcels: 3, walls: 11, puddles: 4, oneWays: 0, ice: false, par: [9, 16], rule: '踩进水洼要多花 1 步。' },
  { name: '单行小巷', parcels: 4, walls: 11, puddles: 5, oneWays: 5, ice: false, par: [12, 21], rule: '箭头小巷只能顺着箭头方向走进去。' },
  { name: '冰淇淋急件', parcels: 4, walls: 10, puddles: 6, oneWays: 4, ice: true, par: [13, 22], rule: '冰淇淋要在标出的步数内送到，化了少 1 颗星。' }
];

const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
const DIR_KEYS = Object.keys(DIRS);

// mulberry32：同一天所有人拿到同一张图
export function makeRng(seedText) {
  let a = 2166136261;
  for (const ch of seedText) a = Math.imul(a ^ ch.charCodeAt(0), 16777619);
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// 走一步的花费；走不通返回 0
export function stepCost(map, from, dir) {
  const [dx, dy] = DIRS[dir];
  const x = (from % MAP_W) + dx;
  const y = Math.floor(from / MAP_W) + dy;
  if (x < 0 || y < 0 || x >= MAP_W || y >= MAP_H) return 0;
  const cell = map.cells[y * MAP_W + x];
  if (cell === 'wall' || (DIRS[cell] && cell !== dir)) return 0;
  return cell === 'puddle' ? 2 : 1;
}
export const stepTo = (from, dir) => from + DIRS[dir][0] + DIRS[dir][1] * MAP_W;

// 最短总步数。useIce 时冰淇淋必须在 iceLimit 内送到；送不到返回 null
export function solveDelivery(map, useIce = true) {
  const full = (1 << map.parcels.length) - 1;
  const iceIdx = useIce && map.iceLimit ? map.parcels.indexOf(map.iceAt) : -1;
  const dist = new Map([[map.start << 5, 0]]);
  const buckets = [[map.start << 5]];
  for (let d = 0; d < buckets.length; d++) {
    for (const key of buckets[d] || []) {
      if (dist.get(key) !== d) continue;
      const pos = key >> 5;
      const mask = key & 31;
      if (mask === full) return d;
      for (const dir of DIR_KEYS) {
        const cost = stepCost(map, pos, dir);
        if (!cost) continue;
        const to = stepTo(pos, dir);
        const nd = d + cost;
        const i = map.parcels.indexOf(to);
        if (i >= 0 && i === iceIdx && !(mask & (1 << i)) && nd > map.iceLimit) continue;
        const nk = (to << 5) | (i >= 0 ? mask | (1 << i) : mask);
        if (nd < (dist.get(nk) ?? Infinity)) {
          dist.set(nk, nd);
          (buckets[nd] ||= []).push(nk);
        }
      }
    }
  }
  return null;
}

const distanceTo = (map, target) => solveDelivery({ ...map, parcels: [target] }, false);

// 「总是先送最近的」要走几步：比最优解多才有得想
function greedyCost(map) {
  let at = map.start;
  let left = [...map.parcels];
  let total = 0;
  while (left.length > 0) {
    const [best] = left.map((p) => [distanceTo({ ...map, start: at }, p), p]).sort((a, b) => a[0] - b[0]);
    if (best[0] === null) return Infinity;
    total += best[0];
    at = best[1];
    left = left.filter((p) => p !== at);
  }
  return total;
}

function rollMap(level, rng) {
  const cells = Array(MAP_W * MAP_H).fill('road');
  const spots = cells.map((_, i) => i);
  for (let i = spots.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [spots[i], spots[j]] = [spots[j], spots[i]];
  }
  const take = (n) => spots.splice(0, n);
  const [start] = take(1);
  const parcels = take(level.parcels);
  take(level.walls).forEach((i) => { cells[i] = 'wall'; });
  take(level.puddles).forEach((i) => { cells[i] = 'puddle'; });
  take(level.oneWays).forEach((i) => { cells[i] = DIR_KEYS[Math.floor(rng() * 4)]; });
  return { cells, start, parcels, iceAt: null, iceLimit: 0 };
}

export function createDeliveryMap(seedText, levelIdx) {
  const level = DELIVERY_LEVELS[levelIdx];
  const rng = makeRng(`${seedText}#${levelIdx}`);
  let fallback = null;
  for (let i = 0; i < 600; i++) {
    const map = rollMap(level, rng);
    map.level = levelIdx;
    let par = solveDelivery(map);
    if (par === null) continue;
    if (level.ice) {
      const free = par;
      const reach = map.parcels.map((p) => [distanceTo(map, p), p]).sort((a, b) => b[0] - a[0]);
      // 挑一户：限时后最优路线必须改道
      for (const [d, p] of reach) {
        const limited = { ...map, iceAt: p, iceLimit: d + 1 };
        const cost = solveDelivery(limited);
        if (cost !== null && cost > free) {
          map.iceAt = p;
          map.iceLimit = d + 1;
          par = cost;
          break;
        }
      }
      if (!map.iceAt && map.iceAt !== 0) continue;
    }
    map.par = par;
    if (par >= level.par[0] && par <= level.par[1]) {
      if (greedyCost(map) > par) return map;
      fallback ||= map;
    }
  }
  return fallback;
}

export function startRoute(map) {
  return { at: map.start, steps: 0, trail: [map.start], done: [], iceMelted: false };
}

export function moveRoute(map, route, dir) {
  const cost = stepCost(map, route.at, dir);
  if (!cost) return null;
  const at = stepTo(route.at, dir);
  const steps = route.steps + cost;
  const arrives = map.parcels.includes(at) && !route.done.includes(at);
  return {
    at,
    steps,
    trail: [...route.trail, at],
    done: arrives ? [...route.done, at] : route.done,
    iceMelted: route.iceMelted || (map.iceLimit > 0 && steps > map.iceLimit && !route.done.includes(map.iceAt))
  };
}

export const isRouteDone = (map, route) => route.done.length === map.parcels.length;

export function rateRoute(map, route) {
  if (!isRouteDone(map, route)) return 0;
  const over = route.steps - map.par;
  const stars = over <= 0 ? 3 : over <= 3 ? 2 : 1;
  return Math.max(1, stars - (route.iceMelted ? 1 : 0));
}

export function createDeliveryState() {
  return { day: '', stars: [0, 0, 0], totalStars: 0, perfectDays: 0 };
}

const count = (v, max = Infinity) => (Number.isFinite(v) && v > 0 ? Math.min(max, Math.floor(v)) : 0);

export function normalizeDeliveryState(raw) {
  if (!raw || typeof raw !== 'object') return createDeliveryState();
  return {
    day: typeof raw.day === 'string' ? raw.day : '',
    stars: [0, 1, 2].map((i) => count(raw.stars?.[i], 3)),
    totalStars: count(raw.totalStars),
    perfectDays: count(raw.perfectDays)
  };
}

export const getTodayStars = (delivery, dateKey) => (delivery.day === dateKey ? delivery.stars : [0, 0, 0]);

// 只为「比今天之前更好的星数」付钱；9 星全满再送一份高汤
export function settleDelivery(data, levelIdx, stars, dateKey) {
  const d = data.delivery;
  if (d.day !== dateKey) {
    d.day = dateKey;
    d.stars = [0, 0, 0];
  }
  const gained = Math.max(0, stars - d.stars[levelIdx]);
  const coins = gained * STAR_PAY;
  d.stars[levelIdx] += gained;
  d.totalStars += gained;
  data.balance = (data.balance || 0) + coins;
  const perfectDay = gained > 0 && d.stars.every((s) => s === 3);
  if (perfectDay) {
    d.perfectDays += 1;
    data.activeBuffs.dashi_pack = (data.activeBuffs.dashi_pack || 0) + 2;
  }
  return { gained, coins, perfectDay };
}
