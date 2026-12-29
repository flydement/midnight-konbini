// 沙盒：直接改当前这份存档的规则与进度。这里只有纯数据逻辑，界面在 sandbox-ui.js
import {
  ACHIEVEMENTS,
  CAPSULE_CHARMS,
  COMBOS,
  CUSTOMERS,
  ITEMS,
  MAILBOX_LETTERS,
  SECRET_RECIPES,
  STORE_LEVELS,
  STORY_ARCS,
  UPGRADES
} from './data.js?v=40';
import { NIGHT_THEMES } from './night.js?v=40';
import { CAT_FINDS, CAT_LEVELS } from './cat.js?v=40';
import { LOST_ITEMS } from './lostfound.js?v=40';
import { SONGS } from './jukebox.js?v=40';

export const SANDBOX_RATES = [1, 2, 5, 10];
export const SANDBOX_MAX_COINS = 9999999;
export const SANDBOX_MAX_BUFF = 999;

export const SANDBOX_RULES = [
  { id: 'keepBuffs', label: '补给不消耗', desc: '立牌、高汤、礼袋、高峰等增益用不完' },
  { id: 'instant', label: '加工不用等', desc: '加热、加冰、打包瞬间完成，一键接待也更快' },
  { id: 'alwaysPerfect', label: '怎么搭都绝配', desc: '随便递什么，客人都正中下怀' }
];

export const SANDBOX_BUFFS = [
  { id: 'signboard', label: '🪧 招客立牌' },
  { id: 'dashi_pack', label: '🍲 秘制高汤' },
  { id: 'gift_bag', label: '🎁 暖光礼袋' },
  { id: 'lucky_bell', label: '🎐 祈愿风铃' },
  { id: 'event_tip_bonus', label: '✨ 街角口碑' },
  { id: 'event_double_tip', label: '🕯 奇遇双倍' },
  { id: 'viral_double', label: '📸 爆款双倍' }
];

export function createSandboxState() {
  return { rate: 1, keepBuffs: false, instant: false, alwaysPerfect: false };
}

export function normalizeSandboxState(raw) {
  const fresh = createSandboxState();
  if (!raw || typeof raw !== 'object') return fresh;
  if (SANDBOX_RATES.includes(raw.rate)) fresh.rate = raw.rate;
  SANDBOX_RULES.forEach((r) => {
    fresh[r.id] = raw[r.id] === true;
  });
  return fresh;
}

export const isSandboxActive = (sandbox) => sandbox.rate > 1 || SANDBOX_RULES.some((r) => sandbox[r.id]);

const clampInt = (v, max) => (Number.isFinite(v) ? Math.min(max, Math.max(0, Math.floor(v))) : 0);
const ids = (list) => list.map((x) => x.id);

// 普通「已拥有 id 列表」类收藏
const listOf = (id, label, all, key) => ({
  id,
  label,
  total: all.length,
  count: (d) => all.filter((x) => (d[key] || []).includes(x)).length,
  fill: (d) => { d[key] = [...new Set([...(d[key] || []), ...all])]; }
});

const RANK = { curious: 1, warm: 2, perfect: 3 };
function befriendAll(data) {
  CUSTOMERS.forEach((c) => {
    const prev = data.metCustomers[c.id] || { count: 0, bestMatch: 'curious', perfectCount: 0, favoriteItems: [] };
    data.metCustomers[c.id] = {
      ...prev,
      count: Math.max(3, prev.count || 0),
      bestMatch: RANK[prev.bestMatch] === 3 ? prev.bestMatch : 'perfect',
      perfectCount: Math.max(2, prev.perfectCount || 0),
      favoriteItems: [...new Set([...(prev.favoriteItems || []), ...c.perfectItems])]
    };
  });
}

export const SANDBOX_COLLECTIONS = [
  {
    id: 'customers',
    label: '顾客挚友',
    total: CUSTOMERS.length,
    count: (d) => CUSTOMERS.filter((c) => (d.metCustomers[c.id]?.perfectCount || 0) >= 2).length,
    fill: befriendAll
  },
  listOf('curios', '奇物', ids(ITEMS.filter((it) => it.isCurio)), 'unlockedCurios'),
  listOf('signatures', '招牌商品', ids(ITEMS.filter((it) => it.isSignature)), 'unlockedSignatures'),
  listOf('upgrades', '永久装潢', ids(UPGRADES), 'ownedUpgrades'),
  listOf('combos', '黄金套餐', ids(COMBOS), 'discoveredCombos'),
  listOf('recipes', '研味食谱', ids(SECRET_RECIPES), 'discoveredRecipes'),
  listOf('charms', '扭蛋挂件', ids(CAPSULE_CHARMS), 'collectedCharms'),
  listOf('arcs', '街角连载', ids(STORY_ARCS), 'claimedStoryArcs'),
  listOf('letters', '信箱回信', ids(MAILBOX_LETTERS), 'repliedLetters'),
  {
    id: 'stamps',
    label: '今夜印章',
    total: NIGHT_THEMES.length,
    count: (d) => NIGHT_THEMES.filter((t) => d.night.stamps[t.id] === 'S').length,
    fill: (d) => NIGHT_THEMES.forEach((t) => { d.night.stamps[t.id] = 'S'; })
  },
  {
    id: 'finds',
    label: '街角见闻',
    total: CAT_FINDS.length,
    count: (d) => d.cat.finds.length,
    fill: (d) => { d.cat.finds = ids(CAT_FINDS); }
  },
  {
    id: 'stories',
    label: '失物故事',
    total: LOST_ITEMS.length,
    count: (d) => d.lost.stories.length,
    fill: (d) => { d.lost.stories = ids(LOST_ITEMS); }
  },
  {
    id: 'songs',
    label: '点歌三星',
    total: SONGS.length,
    count: (d) => SONGS.filter((s) => d.songs.stars[s.id] === 3).length,
    fill: (d) => SONGS.forEach((s) => { d.songs.stars[s.id] = 3; })
  },
  listOf('achievements', '成就徽章', ids(ACHIEVEMENTS), 'unlockedAchievements')
];

// id 为 'all' 时一次补齐全部
export function unlockCollection(data, id) {
  const targets = SANDBOX_COLLECTIONS.filter((c) => id === 'all' || c.id === id);
  targets.forEach((c) => c.fill(data));
  return targets;
}

export function setCoins(data, amount) {
  data.balance = clampInt(amount, SANDBOX_MAX_COINS);
  return data.balance;
}

// 店铺等级由累计营收决定，所以改等级就是把累计营收放到该级门槛
export function setStoreLevel(data, level) {
  const spec = STORE_LEVELS.find((l) => l.level === level);
  if (!spec) return null;
  data.totalRevenue = spec.minRevenue;
  return spec;
}

export function setBuff(data, id, amount) {
  if (!SANDBOX_BUFFS.some((b) => b.id === id)) return;
  data.activeBuffs[id] = clampInt(amount, SANDBOX_MAX_BUFF);
}

// 让「每天一次」的东西都能再来一遍；统计与收藏不动
export function resetToday(data) {
  data.dailyLuckyBagDate = '';
  data.dailyFortune = null;
  data.freeGachaUsedToday = 0;
  data.freeCraftUsedToday = 0;
  data.freeCommissionRerollUsed = 0;
  data.dailyTasksState = null; // 由 rolloverDailyStateIfNeeded 重建
  data.dailySpecialDate = '';
  data.night.lastRewardDate = '';
  data.delivery.day = '';
  data.simmer.day = '';
  data.cat.day = '';
  data.lost.day = '';
  data.songs.day = '';
}

export function maxOutCat(data) {
  data.cat.affection = Math.max(data.cat.affection, CAT_LEVELS[CAT_LEVELS.length - 1].min);
}

export function recallCat(data, now = Date.now()) {
  if (!data.cat.patrol || data.cat.patrol.endAt <= now) return false;
  data.cat.patrol.endAt = now;
  return true;
}
