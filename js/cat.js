// ============================================================================
// 🐈 店猫小满：摸头、喂食、按真实时间外出巡逻，带回街角见闻
// 纯规则与数据，不接触 DOM，便于 scripts/check.mjs 直接验证
// ============================================================================

export const CAT_NAME = '小满';
export const CAT_PETS_PER_DAY = 5;
export const CAT_MEALS_PER_DAY = 3;

export const CAT_LEVELS = [
  { level: 1, min: 0, title: '门口观望', perk: '小满还在打量这家店' },
  { level: 2, min: 15, title: '常来蹭饭', perk: '每单小费 +¥1', tip: 1 },
  { level: 3, min: 40, title: '柜台常客', perk: '每单小费 +¥2', tip: 2 },
  { level: 4, min: 80, title: '夜巡搭档', perk: '每单小费 +¥2，巡逻时间缩短两成', tip: 2, haste: 0.8 },
  { level: 5, min: 140, title: '微光店猫', perk: '每单小费 +¥3，巡逻缩短两成且必有新见闻', tip: 3, haste: 0.8, sureFind: true }
];

export const CAT_TREATS = [
  { id: 'milk', icon: '🥛', name: '温鲜奶', price: 4, affection: 2, reply: '小满把脸埋进碗里，抬头时胡须上挂着一圈奶沫。' },
  { id: 'fish', icon: '🐟', name: '柴鱼小鱼干', price: 8, affection: 4, reply: '小满叼起鱼干跑去角落，又探头看你有没有跟来。' },
  { id: 'tamago', icon: '🍳', name: '无盐玉子烧', price: 15, affection: 7, reply: '小满吃完舔了三遍盘子，然后把下巴搁在你的手背上。' }
];

export const CAT_ROUTES = [
  { id: 'alley', icon: '🏮', name: '后巷一圈', minutes: 10, coins: [5, 9], findRate: 0.6, desc: '绕着居酒屋和自动贩卖机走一圈' },
  { id: 'bridge', icon: '🌉', name: '天桥夜景', minutes: 30, coins: [12, 18], findRate: 0.8, desc: '翻过栏杆，去看看车流' },
  { id: 'station', icon: '🚉', name: '末班车站', minutes: 60, coins: [22, 32], findRate: 1, desc: '等最后一班车进站再回来' }
];

export const CAT_FINDS = [
  { id: 'alley_lid', route: 'alley', icon: '🫙', name: '一枚汽水瓶盖', story: '居酒屋老板弹给它玩的。小满一路用爪子拨回来，停在你的脚边。' },
  { id: 'alley_leaf', route: 'alley', icon: '🍂', name: '形状完整的银杏叶', story: '后巷只有一棵银杏。它挑了很久，叼回来的这片没有一个缺口。' },
  { id: 'alley_note', route: 'alley', icon: '🗒️', name: '半张晾衣绳上的便条', story: '上面写着「面条在锅里」。你把它贴回了三楼的信箱。' },
  { id: 'alley_warm', route: 'alley', icon: '♨️', name: '贩卖机顶上的温度', story: '它回来时肚皮很暖。原来后巷那台贩卖机的顶盖，整晚都是热的。' },
  { id: 'bridge_bell', route: 'bridge', icon: '🔔', name: '自行车上掉落的铃铛', story: '骑车的学生第二天来买牛奶，看见柜台上的铃铛，愣了好一会儿。' },
  { id: 'bridge_light', route: 'bridge', icon: '🚗', name: '数到第一百盏的车灯', story: '小满在天桥上蹲了很久。你猜它在数车，因为它回来就睡着了。' },
  { id: 'bridge_glove', route: 'bridge', icon: '🧤', name: '左手的毛线手套', story: '挂在店门口三天后，有人留下另一只手套，说送给需要的人。' },
  { id: 'bridge_wind', route: 'bridge', icon: '🎐', name: '桥上的风', story: '什么也没带回来，只是毛被吹成了一个方向，看起来很得意。' },
  { id: 'station_ticket', route: 'station', icon: '🎫', name: '盖过章的旧月台票', story: '日期是十二年前的今天。站务员说，那天也下着一样的雨。' },
  { id: 'station_umbrella', route: 'station', icon: '🌂', name: '一把红伞的去向', story: '小满跟着红伞走了两条街，直到看见它平安拐进亮着灯的楼道。' },
  { id: 'station_song', route: 'station', icon: '🎸', name: '末班车前的半首歌', story: '弹吉他的人每晚只唱半首，剩下半首留给赶上车的人自己哼。' },
  { id: 'station_friend', route: 'station', icon: '🐾', name: '另一串脚印', story: '雪地里回来的脚印有两串。第二串在门口停了停，又走远了。' }
];

export function createCatState() {
  return { affection: 0, day: '', pets: 0, meals: 0, patrol: null, finds: [], patrols: 0 };
}

const count = (v) => (Number.isFinite(v) && v > 0 ? Math.floor(v) : 0);
const getRoute = (id) => CAT_ROUTES.find((r) => r.id === id) || null;

export function normalizeCatState(raw) {
  if (!raw || typeof raw !== 'object') return createCatState();
  const route = getRoute(raw.patrol?.routeId);
  return {
    affection: count(raw.affection),
    day: typeof raw.day === 'string' ? raw.day : '',
    pets: count(raw.pets),
    meals: count(raw.meals),
    patrol: route && Number.isFinite(raw.patrol.endAt) && Number.isFinite(raw.patrol.startAt)
      ? { routeId: route.id, startAt: raw.patrol.startAt, endAt: raw.patrol.endAt }
      : null,
    finds: CAT_FINDS.filter((f) => Array.isArray(raw.finds) && raw.finds.includes(f.id)).map((f) => f.id),
    patrols: count(raw.patrols)
  };
}

export function getCatLevel(cat) {
  const current = [...CAT_LEVELS].reverse().find((l) => cat.affection >= l.min);
  const next = CAT_LEVELS.find((l) => l.min > cat.affection) || null;
  const progress = next ? Math.round(((cat.affection - current.min) / (next.min - current.min)) * 100) : 100;
  return { current, next, progress };
}

export const getCatTip = (cat) => getCatLevel(cat).current.tip || 0;

function rollDay(cat, dateKey) {
  if (cat.day === dateKey) return;
  cat.day = dateKey;
  cat.pets = 0;
  cat.meals = 0;
}

export function getCatToday(cat, dateKey) {
  const same = cat.day === dateKey;
  return {
    petsLeft: Math.max(0, CAT_PETS_PER_DAY - (same ? cat.pets : 0)),
    mealsLeft: Math.max(0, CAT_MEALS_PER_DAY - (same ? cat.meals : 0))
  };
}

// 'home' 在店里 | 'away' 巡逻中 | 'back' 回来了，等你拆收获
export function getCatStatus(cat, now = Date.now()) {
  if (!cat.patrol) return { mode: 'home' };
  const route = getRoute(cat.patrol.routeId);
  const msLeft = cat.patrol.endAt - now;
  if (msLeft <= 0) return { mode: 'back', route };
  const total = Math.max(1, cat.patrol.endAt - cat.patrol.startAt);
  return { mode: 'away', route, msLeft, progress: Math.min(100, Math.max(0, Math.round((1 - msLeft / total) * 100))) };
}

export function petCat(cat, dateKey, now = Date.now()) {
  if (getCatStatus(cat, now).mode !== 'home') return { ok: false, reason: `${CAT_NAME}还在外面巡逻呢` };
  rollDay(cat, dateKey);
  if (cat.pets >= CAT_PETS_PER_DAY) return { ok: true, gained: 0 };
  cat.pets += 1;
  cat.affection += 1;
  return { ok: true, gained: 1 };
}

export function feedCat(data, treatId, dateKey, now = Date.now()) {
  const cat = data.cat;
  const treat = CAT_TREATS.find((t) => t.id === treatId);
  if (!treat) return { ok: false, reason: '没有这种零食' };
  if (getCatStatus(cat, now).mode !== 'home') return { ok: false, reason: `${CAT_NAME}还在外面巡逻呢` };
  rollDay(cat, dateKey);
  if (cat.meals >= CAT_MEALS_PER_DAY) return { ok: false, reason: `${CAT_NAME}今天吃饱了，明天再喂吧` };
  if ((data.balance || 0) < treat.price) return { ok: false, reason: `可用零钱不足 ¥${treat.price}` };
  data.balance -= treat.price;
  cat.meals += 1;
  cat.affection += treat.affection;
  return { ok: true, treat };
}

export function getPatrolMinutes(cat, route) {
  return Math.round(route.minutes * (getCatLevel(cat).current.haste || 1));
}

export function startPatrol(cat, routeId, now = Date.now()) {
  const route = getRoute(routeId);
  if (!route || cat.patrol) return { ok: false };
  const minutes = getPatrolMinutes(cat, route);
  cat.patrol = { routeId, startAt: now, endAt: now + minutes * 60000 };
  return { ok: true, route, minutes };
}

export function collectPatrol(data, now = Date.now(), rng = Math.random) {
  const cat = data.cat;
  const status = getCatStatus(cat, now);
  if (status.mode !== 'back') return null;
  const { route } = status;
  const [lo, hi] = route.coins;
  const coins = lo + Math.floor(rng() * (hi - lo + 1));
  const unseen = CAT_FINDS.filter((f) => f.route === route.id && !cat.finds.includes(f.id));
  let find = null;
  if (unseen.length > 0 && (getCatLevel(cat).current.sureFind || rng() < route.findRate)) {
    find = unseen[Math.floor(rng() * unseen.length)];
    cat.finds.push(find.id);
  }
  data.balance = (data.balance || 0) + coins;
  cat.patrol = null;
  cat.patrols += 1;
  cat.affection += 2;
  return { route, coins, find };
}
