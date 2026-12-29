// ============================================================================
// 🍢 关东煮看火：六格汤锅同时在煮，在火候正好时捞起来
// 纯规则与数据，不接触 DOM，便于 scripts/check.mjs 直接验证
// ============================================================================

export const POT_SLOTS = 6;
export const POT_PIECES = 16;

// 火候 0 → 1.3：GOOD 之间是正好，两侧一小段算凑合，超过 1.3 就煮散了
export const COOK_GOOD = [0.8, 1];
export const COOK_OK = [0.66, 1.14];
export const COOK_MAX = 1.3;

const svg = (body) => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">${body}</svg>`;
// seconds：从下锅到火候 1.0 的时间
export const POT_FOODS = [
  { id: 'egg', name: '溏心蛋', seconds: 5.2, icon: svg('<ellipse cx="20" cy="21" rx="11" ry="13" fill="#e8c9a0"/><ellipse cx="17" cy="16" rx="4" ry="5" fill="#f7e3c4"/>') },
  { id: 'radish', name: '白萝卜', seconds: 8.6, icon: svg('<circle cx="20" cy="20" r="13" fill="#efe0b8"/><circle cx="20" cy="20" r="9.5" stroke="#d3b878" stroke-width="1.5"/><path d="M20 12v16M12 20h16" stroke="#d3b878" stroke-width="1.3"/>') },
  { id: 'chikuwa', name: '竹轮', seconds: 6.2, icon: svg('<rect x="5" y="13" width="30" height="14" rx="7" fill="#e2a866"/><path d="M12 13v14M19 13v14M26 13v14" stroke="#b9743a" stroke-width="2.4"/><ellipse cx="33" cy="20" rx="2.6" ry="4.4" fill="#8a5530"/>') },
  { id: 'konjac', name: '魔芋', seconds: 7.2, icon: svg('<path d="M20 7l14 24H6z" fill="#8f8a86" stroke="#6e6a67" stroke-width="1.5" stroke-linejoin="round"/><g fill="#5b5754"><circle cx="17" cy="24" r="1.2"/><circle cx="23" cy="21" r="1.2"/><circle cx="20" cy="27" r="1.2"/></g>') },
  { id: 'pouch', name: '年糕福袋', seconds: 9.6, icon: svg('<path d="M9 17c-3 9 1 16 11 16s14-7 11-16z" fill="#d99b52"/><path d="M12 9c5 3 11 3 16 0l-3 8H15z" fill="#e8b36c"/><path d="M13 17h14" stroke="#7d5a2c" stroke-width="2.6" stroke-linecap="round"/>') },
  { id: 'fishball', name: '鱼丸串', seconds: 4.6, icon: svg('<path d="M20 3v35" stroke="#b98b55" stroke-width="2"/><circle cx="20" cy="11" r="6" fill="#f4ead8"/><circle cx="20" cy="21" r="6" fill="#ecdcc2"/><circle cx="20" cy="31" r="6" fill="#f4ead8"/>') }
];
export const getPotFood = (id) => POT_FOODS.find((f) => f.id === id);

export const POT_RANKS = [
  { id: 'master', min: 40, name: '汤头师傅', reward: 26, dashi: 2, line: '捞起来的每一块都在微微发颤。' },
  { id: 'good', min: 22, name: '火候稳当', reward: 16, dashi: 1, line: '汤色清亮，客人端着碗不肯走。' },
  { id: 'learner', min: 0, name: '再练一锅', reward: 8, dashi: 0, line: '有几块煮过头了，留着自己当宵夜。' }
];
export const getPotRank = (score) => POT_RANKS.find((r) => score >= r.min);

export function gradeCook(cook) {
  if (cook >= COOK_GOOD[0] && cook <= COOK_GOOD[1]) return 'perfect';
  if (cook >= COOK_OK[0] && cook <= COOK_OK[1]) return 'fine';
  return cook < COOK_OK[0] ? 'raw' : 'mushy';
}

function dropPiece(game, rng) {
  if (game.dropped >= POT_PIECES) return null;
  const busy = game.slots.filter(Boolean).map((p) => p.food);
  const pool = POT_FOODS.filter((f) => !busy.includes(f.id));
  const food = (pool.length > 0 ? pool : POT_FOODS)[Math.floor(rng() * (pool.length || POT_FOODS.length))];
  game.dropped += 1;
  // 越往后火越旺
  const speed = 1 + (game.dropped / POT_PIECES) * 0.35;
  return { food: food.id, cook: 0, rate: speed / (food.seconds * (1.02 + rng() * 0.28)) };
}

export function createPotGame(rng = Math.random) {
  const game = { slots: Array(POT_SLOTS).fill(null), wait: [], dropped: 0, finished: 0, score: 0, combo: 0, bestCombo: 0, perfects: 0 };
  // 错开下锅，避免六格同时熟
  game.wait = Array.from({ length: POT_SLOTS }, (_, i) => i * 0.75);
  game.rng = rng;
  return game;
}

function finishPiece(game, slot, grade) {
  game.slots[slot] = null;
  game.wait[slot] = 0.55;
  game.finished += 1;
  game.combo = grade === 'perfect' ? game.combo + 1 : 0;
  game.bestCombo = Math.max(game.bestCombo, game.combo);
  if (grade === 'perfect') game.perfects += 1;
  // 正好 3 分，连着正好第 3 块起再 +1
  const points = grade === 'perfect' ? 3 + (game.combo >= 3 ? 1 : 0) : grade === 'fine' ? 1 : 0;
  game.score += points;
  return { slot, grade, points };
}

// 推进 dt 秒，返回这段时间里煮散的块
export function tickPot(game, dt) {
  const lost = [];
  for (let i = 0; i < POT_SLOTS; i++) {
    const piece = game.slots[i];
    if (piece) {
      piece.cook += piece.rate * dt;
      if (piece.cook >= COOK_MAX) lost.push(finishPiece(game, i, 'mushy'));
    } else if (game.dropped < POT_PIECES) {
      game.wait[i] -= dt;
      if (game.wait[i] <= 0) game.slots[i] = dropPiece(game, game.rng);
    }
  }
  return lost;
}

export function scoopPot(game, slot) {
  const piece = game.slots[slot];
  return piece ? finishPiece(game, slot, gradeCook(piece.cook)) : null;
}

export const isPotDone = (game) => game.finished >= POT_PIECES;

export function createSimmerState() {
  return { day: '', runs: 0, bestScore: 0, bestCombo: 0 };
}

const count = (v) => (Number.isFinite(v) && v > 0 ? Math.floor(v) : 0);

export function normalizeSimmerState(raw) {
  if (!raw || typeof raw !== 'object') return createSimmerState();
  return {
    day: typeof raw.day === 'string' ? raw.day : '',
    runs: count(raw.runs),
    bestScore: count(raw.bestScore),
    bestCombo: count(raw.bestCombo)
  };
}

// 每天第一锅拿全额与高汤，之后只有三成零钱
export function settlePot(data, game, dateKey) {
  const s = data.simmer;
  const rank = getPotRank(game.score);
  const firstToday = s.day !== dateKey;
  const reward = firstToday ? rank.reward : Math.round(rank.reward * 0.3);
  const dashi = firstToday ? rank.dashi : 0;
  data.balance = (data.balance || 0) + reward;
  if (dashi > 0) data.activeBuffs.dashi_pack = (data.activeBuffs.dashi_pack || 0) + dashi;
  const isRecord = game.score > s.bestScore;
  s.day = dateKey;
  s.runs += 1;
  s.bestScore = Math.max(s.bestScore, game.score);
  s.bestCombo = Math.max(s.bestCombo, game.bestCombo);
  return { rank, reward, dashi, firstToday, isRecord };
}
