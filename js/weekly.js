// ============================================================================
// 📒 本周手账：每周从各玩法里挑 5 个目标，周一更换
// 进度 = 当前累计值 − 周初快照，因此不需要在各玩法里额外记数
// ============================================================================

const sum = (list) => list.reduce((n, v) => n + v, 0);

export const WEEKLY_GOALS = [
  { id: 'served', label: '接待客人', unit: '位', target: 25, read: (d) => d.servedCount || 0 },
  { id: 'perfect', label: '正中下怀', unit: '单', target: 12, read: (d) => sum(Object.values(d.metCustomers || {}).map((m) => m.perfectCount || 0)) },
  { id: 'night', label: '完成今夜营业', unit: '夜', target: 3, read: (d) => d.night?.runs || 0 },
  { id: 'delivery', label: '外送得星', unit: '颗', target: 15, read: (d) => d.delivery?.totalStars || 0 },
  { id: 'simmer', label: '看火煮汤', unit: '锅', target: 4, read: (d) => d.simmer?.runs || 0 },
  { id: 'patrol', label: '小满巡逻', unit: '趟', target: 5, read: (d) => d.cat?.patrols || 0 },
  { id: 'focus', label: '安静值班', unit: '分钟', target: 90, read: (d) => d.focusMinutes || 0 },
  { id: 'commission', label: '交付团单', unit: '笔', target: 4, read: (d) => d.commissionsCompleted || 0 },
  { id: 'lost', label: '失物结案', unit: '件', target: 6, read: (d) => d.lost?.solved || 0 },
  { id: 'song', label: '深夜点歌', unit: '首', target: 4, read: (d) => d.songs?.plays || 0 }
];
export const WEEKLY_PICK = 5;
export const WEEKLY_PAY = 20;
export const WEEKLY_CHEST = 60;

// 当周周一的日期
export function getWeekKey(dateKey) {
  const [y, m, d] = dateKey.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  date.setUTCDate(date.getUTCDate() - ((date.getUTCDay() + 6) % 7));
  return date.toISOString().slice(0, 10);
}

export function getWeeklyGoals(weekKey, pool = WEEKLY_GOALS) {
  const week = Math.floor(Date.parse(weekKey) / 604800000);
  // 起点每周后移 3 格，取连续 5 个，转一圈后重来
  const n = pool.length;
  return pool.filter((_, i) => (i - ((week * 3) % n) + n) % n < WEEKLY_PICK);
}

export function createWeeklyState() {
  return { week: '', pick: null, base: {}, claimed: [], chests: 0 };
}

export function normalizeWeeklyState(raw) {
  if (!raw || typeof raw !== 'object') return createWeeklyState();
  const base = {};
  const known = WEEKLY_GOALS.map((g) => g.id);
  known.forEach((id) => {
    if (Number.isFinite(raw.base?.[id]) && raw.base[id] >= 0) base[id] = raw.base[id];
  });
  return {
    week: /^\d{4}-\d{2}-\d{2}$/.test(raw.week) ? raw.week : '',
    pick: Array.isArray(raw.pick) && raw.pick.length === WEEKLY_PICK && raw.pick.every((id) => known.includes(id)) ? raw.pick : null,
    base,
    claimed: Array.isArray(raw.claimed) ? known.filter((id) => raw.claimed.includes(id)) : [],
    chests: Number.isFinite(raw.chests) && raw.chests > 0 ? Math.floor(raw.chests) : 0
  };
}

// 换周时重新拍快照；返回是否换了
export function rolloverWeekly(data, dateKey) {
  const week = getWeekKey(dateKey);
  const w = data.weekly;
  if (w.week === week) return false;
  w.week = week;
  w.pick = getWeeklyGoals(week).map((g) => g.id);
  w.claimed = [];
  w.base = Object.fromEntries(WEEKLY_GOALS.map((g) => [g.id, g.read(data)]));
  return true;
}

export function getWeeklyProgress(data) {
  const w = data.weekly;
  if (!w.week) return [];
  // 旧存档没记下本周选了哪些：那时只有前 8 个目标，照旧推算，免得一周过半换题
  const goals = w.pick ? WEEKLY_GOALS.filter((g) => w.pick.includes(g.id)) : getWeeklyGoals(w.week, WEEKLY_GOALS.slice(0, 8));
  return goals.map((g) => {
    const value = Math.min(g.target, Math.max(0, g.read(data) - (w.base[g.id] ?? g.read(data))));
    return { ...g, value, done: value >= g.target, claimed: w.claimed.includes(g.id) };
  });
}

export function claimWeekly(data, goalId) {
  const goal = getWeeklyProgress(data).find((g) => g.id === goalId);
  if (!goal || !goal.done || goal.claimed) return null;
  data.weekly.claimed.push(goalId);
  data.balance = (data.balance || 0) + WEEKLY_PAY;
  const chest = data.weekly.claimed.length === WEEKLY_PICK;
  if (chest) {
    data.weekly.chests += 1;
    data.balance += WEEKLY_CHEST;
    data.activeBuffs.lucky_bell = (data.activeBuffs.lucky_bell || 0) + 1;
    data.activeBuffs.gift_bag = (data.activeBuffs.gift_bag || 0) + 2;
  }
  return { goal, chest };
}
