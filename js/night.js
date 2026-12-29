// ============================================================================
// 🌃 今夜营业：一晚 8 位客人的计分挑战（主题 × 小考题 × 店长灵感卡）
// 纯规则与数据，不接触 DOM，便于 scripts/check.mjs 直接验证
// ============================================================================

export const NIGHT_GUESTS = 8;
export const NIGHT_UNLOCK_SERVED = 3;
// 接待第 0 / 3 / 6 位客人后各抽一次灵感卡
const DRAFT_AFTER = [0, 3, 6];

const hasShelf = (o, shelf) => o.items.some((it) => it.shelf === shelf);
const shelfCount = (o) => new Set(o.items.map((it) => it.shelf)).size;

export const NIGHT_THEMES = [
  { id: 'hot_soup', icon: '🍢', name: '热汤夜', desc: '街上起风了，人人都想喝口热的。', rule: '含热食柜商品 +8 分', bonus: (o) => (hasShelf(o, 'hot') ? 8 : 0) },
  { id: 'cold_neon', icon: '🧋', name: '霓虹冷饮夜', desc: '散场的人群涌过路口，嗓子都快冒烟了。', rule: '含冷饮柜商品 +8 分', bonus: (o) => (hasShelf(o, 'cold') ? 8 : 0) },
  { id: 'butter_oven', icon: '🥐', name: '黄油香夜', desc: '烤箱刚响过一声，整条街都闻到了。', rule: '含甜点烘焙 +8 分', bonus: (o) => (hasShelf(o, 'bakery') ? 8 : 0) },
  { id: 'first_aid', icon: '🧦', name: '杂货救急夜', desc: '丢伞的、断鞋带的、忘带充电线的都来了。', rule: '含杂货架商品 +10 分', bonus: (o) => (hasShelf(o, 'sundries') ? 10 : 0) },
  { id: 'curio_moon', icon: '🔮', name: '奇物满月夜', desc: '月亮圆得不太寻常，奇物在架子上轻轻发光。', rule: '含神秘特调货架商品 +12 分', bonus: (o) => (hasShelf(o, 'special') ? 12 : 0) },
  { id: 'busy_hands', icon: '♨️', name: '手艺人之夜', desc: '今晚的客人都愿意多等一会儿。', rule: '加热、加冰、打包每项额外 +5 分', bonus: (o) => (o.heated ? 5 : 0) + (o.iced ? 5 : 0) + (o.bagged ? 5 : 0) }
];

export const NIGHT_CHALLENGES = [
  { id: 'solo', label: '只递 1 件', check: (o) => o.items.length === 1 },
  { id: 'duo', label: '恰好 2 件，来自不同货架', check: (o) => o.items.length === 2 && shelfCount(o) === 2 },
  { id: 'trio', label: '3 件来自 3 个货架', check: (o) => o.items.length === 3 && shelfCount(o) === 3 },
  { id: 'same_shelf', label: '至少 2 件，全在同一货架', check: (o) => o.items.length >= 2 && shelfCount(o) === 1 },
  { id: 'budget', label: '小计不超过 ¥16', check: (o) => o.subtotal <= 16 },
  { id: 'feast', label: '小计达到 ¥45', check: (o) => o.subtotal >= 45 },
  { id: 'round', label: '小计是 5 的倍数', check: (o) => o.subtotal > 0 && o.subtotal % 5 === 0 },
  { id: 'fire_ice', label: '热食柜与冷饮柜各有一件', check: (o) => hasShelf(o, 'hot') && hasShelf(o, 'cold') },
  { id: 'useful', label: '带上 1 件杂货架商品', check: (o) => hasShelf(o, 'sundries') },
  { id: 'curio', label: '带上 1 件神秘特调货架商品', check: (o) => hasShelf(o, 'special') }
];

export const NIGHT_PERKS = [
  { id: 'warm_hands', icon: '♨️', name: '暖手诀', desc: '加热的订单 +8 分，小费 +¥3', apply: (o) => (o.heated ? { score: 8, tip: 3 } : null) },
  { id: 'ice_rhythm', icon: '🧊', name: '碎冰节拍', desc: '加冰的订单 +8 分，小费 +¥3', apply: (o) => (o.iced ? { score: 8, tip: 3 } : null) },
  { id: 'ribbon', icon: '🎀', name: '系带达人', desc: '打包魔法袋 +12 分，小费 +¥4', apply: (o) => (o.bagged ? { score: 12, tip: 4 } : null) },
  { id: 'set_menu', icon: '🍱', name: '套餐心得', desc: '凑成黄金套餐 +10 分，小费 +¥3', apply: (o) => (o.combo ? { score: 10, tip: 3 } : null) },
  { id: 'listener', icon: '💬', name: '好听众', desc: '聊过两句的订单 +6 分，小费 +¥2', apply: (o) => (o.chatted ? { score: 6, tip: 2 } : null) },
  { id: 'quiz_ace', icon: '📝', name: '考题王', desc: '答对小考题额外 +12 分', apply: (o) => (o.challengeMet ? { score: 12, tip: 0 } : null) },
  { id: 'momentum', icon: '🔥', name: '越战越勇', desc: '今夜每连续 1 单绝配 +4 分，最高 +20', apply: (o) => (o.streak >= 1 ? { score: Math.min(20, o.streak * 4), tip: 0 } : null) },
  { id: 'less_is_more', icon: '🍙', name: '少即是多', desc: '只递 1 件时 +14 分', apply: (o) => (o.items.length === 1 ? { score: 14, tip: 0 } : null) },
  { id: 'full_tray', icon: '🧺', name: '满满一盘', desc: '放满 3 件时 +8 分，小费 +¥3', apply: (o) => (o.items.length === 3 ? { score: 8, tip: 3 } : null) },
  { id: 'old_friend', icon: '🤝', name: '熟客名册', desc: '接待来过的客人 +8 分', apply: (o) => (o.returning ? { score: 8, tip: 0 } : null) },
  { id: 'first_meet', icon: '🌱', name: '初次见面', desc: '接待新客人 +8 分，小费 +¥2', apply: (o) => (o.returning ? null : { score: 8, tip: 2 }) },
  { id: 'soft_landing', icon: '🪶', name: '圆场', desc: '没猜中心意也有 +12 分，小费 +¥3', apply: (o) => (o.matchType === 'curious' ? { score: 12, tip: 3 } : null) }
];

export const NIGHT_RANKS = [
  { id: 'S', min: 620, reward: 70, supply: { gift_bag: 2, dashi_pack: 1 }, supplyText: '暖光礼袋×2、秘制高汤×1', line: '整条街都在打听，今晚是谁在当班。' },
  { id: 'A', min: 500, reward: 48, supply: { lucky_bell: 1 }, supplyText: '祈愿风铃×1', line: '客人推门出去时，脚步都轻了一点。' },
  { id: 'B', min: 300, reward: 30, supply: null, supplyText: '', line: '稳稳当当的一夜，灯一直亮着。' },
  { id: 'C', min: 0, reward: 15, supply: null, supplyText: '', line: '手忙脚乱也没关系，明晚还会开门。' }
];

const byId = (list, id) => list.find((x) => x.id === id) || null;
export const getNightTheme = (id) => byId(NIGHT_THEMES, id);
export const getNightPerk = (id) => byId(NIGHT_PERKS, id);
export const getNightChallenge = (id) => byId(NIGHT_CHALLENGES, id);
export const getNightRank = (score) => NIGHT_RANKS.find((r) => score >= r.min);
const isBetterRank = (a, b) => !b || NIGHT_RANKS.findIndex((r) => r.id === a) < NIGHT_RANKS.findIndex((r) => r.id === b);

// 主题每天轮换，同一天内固定
export function getTodayNightTheme(dateKey) {
  const [y, m, d] = dateKey.split('-').map(Number);
  const day = Math.floor(Date.UTC(y, m - 1, d) / 86400000);
  return NIGHT_THEMES[day % NIGHT_THEMES.length];
}

export function createNightState() {
  return { run: null, runs: 0, bestScore: 0, lastRewardDate: '', stamps: {} };
}

const count = (v) => (Number.isFinite(v) && v > 0 ? Math.floor(v) : 0);

export function normalizeNightState(raw) {
  const fresh = createNightState();
  if (!raw || typeof raw !== 'object') return fresh;
  const stamps = {};
  NIGHT_THEMES.forEach((t) => {
    const rank = raw.stamps?.[t.id];
    if (byId(NIGHT_RANKS, rank)) stamps[t.id] = rank;
  });
  const r = raw.run;
  let run = null;
  if (r && getNightTheme(r.themeId) && Array.isArray(r.log) && r.log.length <= NIGHT_GUESTS) {
    const known = (ids) => (Array.isArray(ids) ? ids.filter((id) => getNightPerk(id)) : []);
    run = {
      themeId: r.themeId,
      score: count(r.score),
      revenue: count(r.revenue),
      streak: count(r.streak),
      perks: known(r.perks),
      draft: known(r.draft),
      challengeId: null, // 客人不跨刷新保留，下一位重新出题
      log: r.log.map((e) => ({
        score: count(e?.score),
        match: ['perfect', 'warm', 'curious'].includes(e?.match) ? e.match : 'curious',
        quiz: Boolean(e?.quiz)
      }))
    };
  }
  return {
    run,
    runs: count(raw.runs),
    bestScore: count(raw.bestScore),
    lastRewardDate: typeof raw.lastRewardDate === 'string' ? raw.lastRewardDate : '',
    stamps
  };
}

function rollDraft(run, rng) {
  const pool = NIGHT_PERKS.filter((p) => !run.perks.includes(p.id)).map((p) => p.id);
  const picks = [];
  while (picks.length < 3 && pool.length > 0) {
    picks.push(pool.splice(Math.floor(rng() * pool.length), 1)[0]);
  }
  return picks;
}

export function startNightRun(night, dateKey, rng = Math.random) {
  night.run = {
    themeId: getTodayNightTheme(dateKey).id,
    score: 0,
    revenue: 0,
    streak: 0,
    perks: [],
    draft: [],
    challengeId: null,
    log: []
  };
  night.run.draft = rollDraft(night.run, rng);
  return night.run;
}

export function pickNightPerk(night, perkId) {
  if (!night.run?.draft.includes(perkId)) return false;
  night.run.perks.push(perkId);
  night.run.draft = [];
  return true;
}

export const isNightOver = (night) => Boolean(night.run && night.run.log.length >= NIGHT_GUESTS);

// 出题：只出「至少有一种含绝配商品的托盘能答对」的题，避免无解
export function drawNightChallenge(run, perfectItems, unlockedItems, priceOf, rng = Math.random) {
  const pool = unlockedItems.length > 24
    ? Array.from({ length: 24 }, () => unlockedItems[Math.floor(rng() * unlockedItems.length)])
    : unlockedItems;
  const trays = [];
  perfectItems.forEach((p) => {
    trays.push([p]);
    pool.forEach((a, i) => {
      if (a.id === p.id) return;
      trays.push([p, a]);
      for (let j = i + 1; j < pool.length; j++) {
        if (pool[j].id !== p.id && pool[j].id !== a.id) trays.push([p, a, pool[j]]);
      }
    });
  });
  const orders = trays.map((items) => ({ items, subtotal: items.reduce((s, it) => s + priceOf(it), 0) }));
  const solvable = NIGHT_CHALLENGES.filter((c) => c.id !== run.challengeId && orders.some((o) => c.check(o)));
  const pick = solvable[Math.floor(rng() * solvable.length)] || NIGHT_CHALLENGES[0];
  run.challengeId = pick.id;
  return pick;
}

// order: { items, subtotal, matchType, combo, heated, iced, bagged, wish, crafted, chatted, returning }
export function scoreNightOrder(run, order) {
  const challenge = getNightChallenge(run.challengeId);
  const challengeMet = Boolean(challenge && order.items.length > 0 && challenge.check(order));
  const streak = order.matchType === 'perfect' ? run.streak + 1 : 0;
  const o = { ...order, challengeMet, streak };
  let score = { perfect: 30, warm: 18, curious: 6 }[order.matchType];
  if (challengeMet) score += 20;
  if (o.combo) score += 10;
  if (o.heated) score += 4;
  if (o.iced) score += 4;
  if (o.bagged) score += 6;
  if (o.wish) score += 8;
  if (o.crafted) score += 8;
  if (o.chatted) score += 3;
  score += getNightTheme(run.themeId).bonus(o);
  let tip = 0;
  run.perks.forEach((id) => {
    const gain = getNightPerk(id).apply(o);
    if (gain) {
      score += gain.score;
      tip += gain.tip;
    }
  });
  return { score, tip, challengeMet, streak };
}

export function recordNightOrder(night, order, result, orderTotal, rng = Math.random) {
  const run = night.run;
  run.score += result.score;
  run.streak = result.streak;
  run.revenue += orderTotal;
  run.log.push({ score: result.score, match: order.matchType, quiz: result.challengeMet });
  run.challengeId = null;
  if (run.log.length < NIGHT_GUESTS && DRAFT_AFTER.includes(run.log.length)) {
    run.draft = rollDraft(run, rng);
  }
}

// 当日第一次拿全额奖励，再玩只发三成零钱
export function finishNightRun(data, dateKey) {
  const night = data.night;
  if (!isNightOver(night)) return null;
  const run = night.run;
  const rank = getNightRank(run.score);
  const firstToday = night.lastRewardDate !== dateKey;
  const reward = firstToday ? rank.reward : Math.round(rank.reward * 0.3);
  data.balance = (data.balance || 0) + reward;
  if (firstToday && rank.supply) {
    Object.entries(rank.supply).forEach(([key, n]) => {
      data.activeBuffs[key] = (data.activeBuffs[key] || 0) + n;
    });
  }
  const isRecord = run.score > night.bestScore;
  const newStamp = isBetterRank(rank.id, night.stamps[run.themeId]);
  if (newStamp) night.stamps[run.themeId] = rank.id;
  night.bestScore = Math.max(night.bestScore, run.score);
  night.runs += 1;
  night.lastRewardDate = dateKey;
  night.run = null;
  return { run, rank, reward, firstToday, isRecord, newStamp, theme: getNightTheme(run.themeId) };
}
