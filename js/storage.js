// ============================================================================
// LocalStorage Persistence, Story Arcs, Buffs & Unlocks for Midnight Konbini v7
// ============================================================================

import {
  CUSTOMERS,
  ITEMS,
  STORE_LEVELS,
  DAILY_TASKS,
  STORY_ARCS,
  ACHIEVEMENTS,
  MAILBOX_LETTERS,
  CAPSULE_CHARMS,
  DAILY_FORTUNES,
  STORE_THEMES,
  SECRET_RECIPES,
  STREET_COMMISSIONS
} from './data.js?v=40';
import { createNightState, normalizeNightState } from './night.js?v=40';
import { createDeliveryState, normalizeDeliveryState } from './delivery.js?v=40';
import { createSimmerState, normalizeSimmerState } from './simmer.js?v=40';
import { createWeeklyState, normalizeWeeklyState } from './weekly.js?v=40';
import { createLostState, normalizeLostState } from './lostfound.js?v=40';
import { createSongState, normalizeSongState } from './jukebox.js?v=40';
import { createDisplayState, normalizeDisplayState } from './display.js?v=40';
import { createSandboxState, normalizeSandboxState } from './sandbox.js?v=40';
import { createCatState, normalizeCatState } from './cat.js?v=40';

const STORAGE_KEY = 'midnight_konbini_save_v1';
const RARE_IDS = CUSTOMERS.filter((c) => c.isRare).map((c) => c.id);

export function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function pickDailySpecials() {
  const paidItems = ITEMS.filter((it) => it.price > 0 && !it.isSignature);
  const shuffled = [...paidItems].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 2).map((it) => it.id);
}

function defaultDailyState(today) {
  return {
    date: today,
    served: 0,
    perfects: 0,
    heated: 0,
    iced: 0,
    combos: 0,
    bagged: 0,
    crafted: 0,
    claimedIds: []
  };
}

function defaultBuffs() {
  return {
    signboard: 0,
    dashi_pack: 0,
    gift_bag: 0,
    lucky_bell: 0,
    viral_double: 0,
    event_tip_bonus: 0,
    event_double_tip: 0
  };
}

function createCommissionState(index = 0) {
  const spec = STREET_COMMISSIONS[index % STREET_COMMISSIONS.length];
  return {
    id: spec.id,
    progress: spec.goals.map(() => 0)
  };
}

function defaultState() {
  const today = todayKey();
  return {
    shopTitle: '街角微光便利店',
    ownerName: '值班店长',
    radioStation: 'rain_jazz',
    firstVisitDate: today,
    visitDays: [today],
    servedCount: 0,
    heatedCount: 0,
    icedCount: 0,
    baggedCount: 0,
    rushHoursTriggered: 0,
    invitedVisits: 0,
    fortuneDraws: 0,
    dailyFortune: null,
    storeTheme: 'classic',
    milestoneProgress: 0,
    milestonesClaimed: 0,
    bestSingleOrder: 0,
    bestStreak: 0,
    spotlightSold: 0,
    eventsResolved: 0,
    rushWins: 0,
    supplyUses: 0,
    totalRevenue: 0,
    balance: 0,
    totalTips: 0,
    dailyRevenue: {},
    dailyServed: {},
    dailySpecialDate: today,
    dailySpecialIds: pickDailySpecials(),
    dailyLuckyBagDate: '',
    dailyTasksState: defaultDailyState(today),
    activeBuffs: defaultBuffs(),
    ownedUpgrades: [],
    discoveredCombos: [],
    discoveredRecipes: [],
    craftCount: 0,
    craftedServedCount: 0,
    freeCraftDate: today,
    freeCraftUsedToday: 0,
    activeCraftDish: null,
    activeCommission: createCommissionState(0),
    commissionsCompleted: 0,
    freeCommissionRerollDate: today,
    freeCommissionRerollUsed: 0,
    unlockedSignatures: [],
    claimedStoryArcs: [],
    unlockedAchievements: [],
    repliedLetters: [],
    focusMinutes: 0,
    receiptCounter: 1001,
    metCustomers: {},
    unlockedCurios: ['courage_can', 'cloud_candy'],
    collectedCharms: [],
    gachaSpins: 0,
    freeGachaDate: today,
    freeGachaUsedToday: 0,
    magicBagsServed: 0,
    autoBell: false,
    compactDecor: false,
    hapticsEnabled: true,
    boardOpen: null, // null：按屏幕宽度决定今日手账是否展开
    night: createNightState(),
    cat: createCatState(),
    delivery: createDeliveryState(),
    simmer: createSimmerState(),
    weekly: createWeeklyState(),
    lost: createLostState(),
    songs: createSongState(),
    display: createDisplayState(),
    sandbox: createSandboxState(),
    mixerVolumes: { rain: 55, fridge: 35, warm: 25, music: 45 },
    receipts: []
  };
}

export function normalizeStoreData(parsed) {
  const merged = { ...defaultState(), ...(parsed || {}) };
  const today = todayKey();
  merged.night = normalizeNightState(parsed?.night);
  merged.cat = normalizeCatState(parsed?.cat);
  merged.delivery = normalizeDeliveryState(parsed?.delivery);
  merged.simmer = normalizeSimmerState(parsed?.simmer);
  merged.weekly = normalizeWeeklyState(parsed?.weekly);
  merged.lost = normalizeLostState(parsed?.lost);
  merged.songs = normalizeSongState(parsed?.songs);
  merged.display = normalizeDisplayState(parsed?.display);
  merged.sandbox = normalizeSandboxState(parsed?.sandbox);

  if (typeof parsed?.balance !== 'number' || !Number.isFinite(parsed.balance)) merged.balance = merged.totalRevenue || 0;
  const clampNonNeg = (v) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : 0);
  merged.balance = clampNonNeg(merged.balance);
  merged.totalRevenue = clampNonNeg(merged.totalRevenue);
  merged.servedCount = Math.floor(clampNonNeg(merged.servedCount));
  merged.baggedCount = Math.floor(clampNonNeg(merged.baggedCount));
  if (!STORE_THEMES.some((t) => t.id === merged.storeTheme)) merged.storeTheme = 'classic';
  if (!['rain_jazz', 'midnight_lofi', 'dawn_citypop'].includes(merged.radioStation)) merged.radioStation = 'rain_jazz';
  if (!Array.isArray(merged.ownedUpgrades)) merged.ownedUpgrades = [];
  if (!Array.isArray(merged.discoveredCombos)) merged.discoveredCombos = [];
  if (!Array.isArray(merged.discoveredRecipes)) merged.discoveredRecipes = [];
  if (!Array.isArray(merged.unlockedSignatures)) merged.unlockedSignatures = [];
  if (!Array.isArray(merged.claimedStoryArcs)) merged.claimedStoryArcs = [];
  if (!Array.isArray(parsed?.unlockedAchievements)) {
    merged.unlockedAchievements = ACHIEVEMENTS.filter((a) => a.check(merged)).map((a) => a.id);
  }
  if (!Array.isArray(merged.repliedLetters)) merged.repliedLetters = [];
  if (!Array.isArray(merged.collectedCharms)) merged.collectedCharms = [];
  if (!Array.isArray(merged.unlockedCurios)) merged.unlockedCurios = ['courage_can', 'cloud_candy'];
  if (!Array.isArray(merged.receipts)) merged.receipts = [];
  if (!merged.metCustomers || typeof merged.metCustomers !== 'object') merged.metCustomers = {};
  if (typeof merged.magicBagsServed !== 'number') merged.magicBagsServed = 0;
  if (typeof merged.hapticsEnabled !== 'boolean') merged.hapticsEnabled = true;
  const defaultMix = { rain: 55, fridge: 35, warm: 25, music: 45 };
  const rawMix = merged.mixerVolumes && typeof merged.mixerVolumes === 'object' ? merged.mixerVolumes : {};
  merged.mixerVolumes = {
    rain: typeof rawMix.rain === 'number' ? Math.max(0, Math.min(100, Math.round(rawMix.rain))) : defaultMix.rain,
    fridge: typeof rawMix.fridge === 'number' ? Math.max(0, Math.min(100, Math.round(rawMix.fridge))) : defaultMix.fridge,
    warm: typeof rawMix.warm === 'number' ? Math.max(0, Math.min(100, Math.round(rawMix.warm))) : defaultMix.warm,
    music: typeof rawMix.music === 'number' ? Math.max(0, Math.min(100, Math.round(rawMix.music))) : defaultMix.music
  };
  if (typeof merged.gachaSpins !== 'number') merged.gachaSpins = 0;
  if (merged.freeGachaDate !== today) {
    merged.freeGachaDate = today;
    merged.freeGachaUsedToday = 0;
  }
  if (typeof merged.craftCount !== 'number') merged.craftCount = 0;
  if (typeof merged.craftedServedCount !== 'number') merged.craftedServedCount = 0;
  if (typeof merged.commissionsCompleted !== 'number') merged.commissionsCompleted = 0;
  if (merged.freeCraftDate !== today) {
    merged.freeCraftDate = today;
    merged.freeCraftUsedToday = 0;
  }
  if (merged.freeCommissionRerollDate !== today) {
    merged.freeCommissionRerollDate = today;
    merged.freeCommissionRerollUsed = 0;
  }
  // Rebuild from the recipe table so imported saves cannot inject markup or bonuses
  const dishRecipe = SECRET_RECIPES.find((r) => r.id === merged.activeCraftDish?.recipeId);
  merged.activeCraftDish = dishRecipe
    ? { recipeId: dishRecipe.id, name: dishRecipe.name, icon: dishRecipe.icon, bonus: dishRecipe.bonus }
    : null;
  const commSpec = STREET_COMMISSIONS.find((c) => c.id === merged.activeCommission?.id);
  if (!commSpec) {
    merged.activeCommission = createCommissionState(merged.commissionsCompleted || 0);
  } else {
    const rawProg = Array.isArray(merged.activeCommission.progress) ? merged.activeCommission.progress : [];
    merged.activeCommission = {
      id: commSpec.id,
      progress: commSpec.goals.map((g, i) => Math.max(0, Math.min(g.target, Number(rawProg[i]) || 0)))
    };
  }
  if (typeof merged.autoBell !== 'boolean') merged.autoBell = false;
  if (typeof merged.compactDecor !== 'boolean') merged.compactDecor = false;
  if (typeof merged.heatedCount !== 'number') merged.heatedCount = 0;
  if (typeof merged.icedCount !== 'number') merged.icedCount = 0;
  if (typeof merged.baggedCount !== 'number') merged.baggedCount = 0;
  if (typeof merged.eventsResolved !== 'number') merged.eventsResolved = 0;
  if (typeof merged.rushWins !== 'number') merged.rushWins = 0;
  if (typeof merged.supplyUses !== 'number') merged.supplyUses = 0;
  if (!merged.shopTitle) merged.shopTitle = '街角微光便利店';
  if (!merged.ownerName) merged.ownerName = '值班店长';
  if (!merged.radioStation) merged.radioStation = 'rain_jazz';
  if (typeof merged.dailyLuckyBagDate !== 'string') merged.dailyLuckyBagDate = '';

  merged.activeBuffs = { ...defaultBuffs(), ...(parsed?.activeBuffs || {}) };

  if (!Array.isArray(merged.visitDays)) merged.visitDays = [today];
  if (!merged.visitDays.includes(today)) merged.visitDays.push(today);

  if (!merged.dailyRevenue || typeof merged.dailyRevenue !== 'object') merged.dailyRevenue = {};
  if (!merged.dailyServed || typeof merged.dailyServed !== 'object') merged.dailyServed = {};

  if (
    merged.dailySpecialDate !== today ||
    !Array.isArray(merged.dailySpecialIds) ||
    merged.dailySpecialIds.length < 2
  ) {
    merged.dailySpecialDate = today;
    merged.dailySpecialIds = pickDailySpecials();
  }

  if (!merged.dailyTasksState || merged.dailyTasksState.date !== today) {
    merged.dailyTasksState = defaultDailyState(today);
  } else {
    if (typeof merged.dailyTasksState.iced !== 'number') merged.dailyTasksState.iced = 0;
    if (typeof merged.dailyTasksState.bagged !== 'number') merged.dailyTasksState.bagged = 0;
    if (typeof merged.dailyTasksState.crafted !== 'number') merged.dailyTasksState.crafted = 0;
  }

  checkAndCompleteStoryArcs(merged);
  checkAndUnlockSpecials(merged);
  return merged;
}

export function rolloverDailyStateIfNeeded(data) {
  if (!data) return false;
  const today = todayKey();
  let changed = false;

  if (!Array.isArray(data.visitDays)) {
    data.visitDays = [today];
    changed = true;
  } else if (!data.visitDays.includes(today)) {
    data.visitDays.push(today);
    changed = true;
  }

  if (
    data.dailySpecialDate !== today ||
    !Array.isArray(data.dailySpecialIds) ||
    data.dailySpecialIds.length < 2
  ) {
    data.dailySpecialDate = today;
    data.dailySpecialIds = pickDailySpecials();
    changed = true;
  }

  if (!data.dailyTasksState || data.dailyTasksState.date !== today) {
    data.dailyTasksState = defaultDailyState(today);
    changed = true;
  }

  if (data.freeGachaDate !== today) {
    data.freeGachaDate = today;
    data.freeGachaUsedToday = 0;
    changed = true;
  }

  if (data.freeCraftDate !== today) {
    data.freeCraftDate = today;
    data.freeCraftUsedToday = 0;
    changed = true;
  }

  if (data.freeCommissionRerollDate !== today) {
    data.freeCommissionRerollDate = today;
    data.freeCommissionRerollUsed = 0;
    changed = true;
  }

  if (data.dailyFortune && data.dailyFortune.date !== today) {
    data.dailyFortune = null;
    changed = true;
  }

  if (changed) {
    saveStoreData(data);
  }
  return changed;
}

export function loadStoreData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const fresh = defaultState();
      saveStoreData(fresh);
      return fresh;
    }
    const parsed = JSON.parse(raw);
    const merged = normalizeStoreData(parsed);
    saveStoreData(merged);
    return merged;
  } catch (_) {
    return defaultState();
  }
}

export function saveStoreData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (_) {
    // Ignore quota errors gracefully
  }
}

export function hasUpgrade(data, upgradeId) {
  return Array.isArray(data.ownedUpgrades) && data.ownedUpgrades.includes(upgradeId);
}

export function getEffectiveItemPrice(item, data) {
  if (item.price <= 0) return 0;
  let price = item.price;
  if (item.shelf === 'hot' && hasUpgrade(data, 'copper_pot')) price += 2;
  if (item.shelf === 'bakery' && hasUpgrade(data, 'pastry_case')) price += 2;
  if (item.shelf === 'cold' && hasUpgrade(data, 'ice_maker')) price += 2;
  return price;
}

export function getCustomerBondInfo(record) {
  if (!record) {
    return { level: 0, label: '未邂逅', progress: 0, isBestFriend: false };
  }
  const count = record.count || 0;
  const perfectCount =
    typeof record.perfectCount === 'number'
      ? record.perfectCount
      : record.bestMatch === 'perfect'
        ? 1
        : 0;
  const score = count + perfectCount * 2;
  if (perfectCount >= 2 || score >= 7) {
    return { level: 3, label: '♥ 挚友', progress: 100, isBestFriend: true };
  }
  if (count >= 2 || perfectCount >= 1) {
    return { level: 2, label: '★ 熟客', progress: Math.min(92, Math.round((score / 7) * 100)), isBestFriend: false };
  }
  return { level: 1, label: '○ 初遇', progress: 28, isBestFriend: false };
}

export function getTodayRevenue(data) {
  return data.dailyRevenue?.[todayKey()] || 0;
}

export function getTodayServed(data) {
  return data.dailyServed?.[todayKey()] || 0;
}

export function getStoreLevelInfo(totalRevenue) {
  let current = STORE_LEVELS[0];
  let next = STORE_LEVELS[1] || null;
  for (let i = 0; i < STORE_LEVELS.length; i++) {
    if (totalRevenue >= STORE_LEVELS[i].minRevenue) {
      current = STORE_LEVELS[i];
      next = STORE_LEVELS[i + 1] || null;
    }
  }
  const progress = next
    ? Math.min(100, Math.round(((totalRevenue - current.minRevenue) / (next.minRevenue - current.minRevenue)) * 100))
    : 100;
  return { current, next, progress };
}

export function checkAndClaimDailyTasks(data) {
  const today = todayKey();
  if (!data.dailyTasksState || data.dailyTasksState.date !== today) {
    data.dailyTasksState = defaultDailyState(today);
  }
  const claimedNow = [];
  DAILY_TASKS.forEach((task) => {
    if (data.dailyTasksState.claimedIds.includes(task.id)) return;
    if (task.progress(data.dailyTasksState) >= task.target) {
      data.dailyTasksState.claimedIds.push(task.id);
      data.balance = (data.balance || 0) + task.reward;
      claimedNow.push(task);
    }
  });
  return claimedNow;
}

export function checkAndCompleteStoryArcs(data) {
  if (!Array.isArray(data.claimedStoryArcs)) data.claimedStoryArcs = [];
  const completedNow = [];
  STORY_ARCS.forEach((arc) => {
    if (data.claimedStoryArcs.includes(arc.id)) return;
    const allMet = arc.cast.every((cid) => Boolean(data.metCustomers?.[cid]));
    if (allMet) {
      data.claimedStoryArcs.push(arc.id);
      data.balance = (data.balance || 0) + arc.reward;
      completedNow.push(arc);
    }
  });
  return completedNow;
}

export function checkAndUnlockSpecials(data) {
  const newlyUnlocked = [];
  const metAnyRare = RARE_IDS.some((id) => Boolean(data.metCustomers?.[id]));
  const bestFriendCount = Object.values(data.metCustomers || {}).filter(
    (rec) => getCustomerBondInfo(rec).isBestFriend
  ).length;
  const perfectGuestCount = Object.values(data.metCustomers || {}).filter(
    (rec) => rec.bestMatch === 'perfect'
  ).length;

  const curioRules = [
    { id: 'old_summer', check: () => data.servedCount >= 2, name: '微波30秒的旧夏天' },
    { id: 'pause_hourglass', check: () => data.servedCount >= 4, name: '暂停三分钟的沙漏' },
    { id: 'time_ticket', check: () => data.servedCount >= 6, name: '单程街角月台车票' },
    { id: 'starlight_jar', check: () => (data.totalRevenue || 0) >= 100, name: '一小瓶流星余温' },
    { id: 'lucky_coin', check: () => (data.totalRevenue || 0) >= 220, name: '正面朝上的幸运硬币' },
    { id: 'rain_chime', check: () => metAnyRare, name: '装满雨声的玻璃风铃' },
    { id: 'wind_tape', check: () => (data.claimedStoryArcs || []).length >= 1, name: '留住晚风的磁带' },
    { id: 'paper_crane', check: () => bestFriendCount >= 3 || perfectGuestCount >= 8, name: '装满愿望的千纸鹤瓶' },
    { id: 'firefly_lamp', check: () => (data.repliedLetters || []).length >= 3, name: '萤火提灯玻璃瓶' },
    { id: 'moonlight_musicbox', check: () => (data.gachaSpins || 0) >= 5 || (data.collectedCharms || []).length >= 6, name: '月光街角八音盒' },
    { id: 'aurora_snowglobe', check: () => (data.servedCount || 0) >= 35 || (data.collectedCharms || []).length >= 8, name: '装满极光雪夜的水晶球' },
    { id: 'nebula_hourglass', check: () => (data.fortuneDraws || 0) >= 3 || Object.keys(data.metCustomers || {}).length >= 35, name: '盛满星云流沙的玻璃沙漏' },
    { id: 'prism_kaleidoscope', check: () => (data.milestonesClaimed || 0) >= 1 || Object.keys(data.metCustomers || {}).length >= 40, name: '装满街灯倒影的万花筒' },
    { id: 'moonstone_windbell', check: () => (data.milestonesClaimed || 0) >= 4 || (data.spotlightSold || 0) >= 3, name: '月光石星夜风铃坠' }
  ];

  curioRules.forEach((rule) => {
    if (rule.check() && !data.unlockedCurios.includes(rule.id)) {
      data.unlockedCurios.push(rule.id);
      newlyUnlocked.push(`奇物·${rule.name}`);
    }
  });

  const signatureRules = [
    { id: 'oden_rice', check: () => (data.heatedCount || 0) >= 2, name: '深夜溏心蛋关东煮拌饭' },
    { id: 'pudding_latte', check: () => (data.discoveredCombos || []).length >= 1, name: '冰火焦糖布丁拿铁' },
    { id: 'berry_sundae', check: () => (data.totalRevenue || 0) >= 80, name: '微光草莓巴斯克圣代' },
    { id: 'neon_bento', check: () => (data.eventsResolved || 0) >= 2, name: '霓虹夜宵关东煮寿喜锅' },
    { id: 'midnight_ramen_pot', check: () => (data.rushWins || 0) >= 1, name: '深夜暖心拉面小火锅' },
    { id: 'starry_tiramisu', check: () => (data.collectedCharms || []).length >= 4, name: '星夜海盐提拉米苏' },
    { id: 'sakura_bento', check: () => (data.totalRevenue || 0) >= 2200 || (data.ownedUpgrades || []).length >= 12, name: '星光鳗鱼玉子烧御膳' },
    { id: 'midnight_sukiyaki_set', check: () => (data.rushHoursTriggered || 0) >= 2 || (data.servedCount || 0) >= 50, name: '霜降和牛月见寿喜烧锅' },
    { id: 'aurora_ramen_banquet', check: () => (data.milestonesClaimed || 0) >= 2 || (data.totalRevenue || 0) >= 3500, name: '极光蟹黄溏心拉面御膳' },
    { id: 'starlight_sukiyaki_pot', check: () => (data.spotlightSold || 0) >= 5 || (data.totalRevenue || 0) >= 4200, name: '星夜和牛寿喜锅御膳' }
  ];

  signatureRules.forEach((rule) => {
    if (rule.check() && !data.unlockedSignatures.includes(rule.id)) {
      data.unlockedSignatures.push(rule.id);
      newlyUnlocked.push(`招牌限定·${rule.name}`);
    }
  });

  return newlyUnlocked;
}

export function getTodayFortune(data) {
  const today = todayKey();
  if (!data?.dailyFortune || data.dailyFortune.date !== today) return null;
  return DAILY_FORTUNES.find((f) => f.id === data.dailyFortune.id) || null;
}

export function drawDailyFortune(data) {
  const existing = getTodayFortune(data);
  if (existing) return { alreadyDrawn: true, fortune: existing };
  const pick = DAILY_FORTUNES[Math.floor(Math.random() * DAILY_FORTUNES.length)];
  data.dailyFortune = { date: todayKey(), id: pick.id };
  data.fortuneDraws = (data.fortuneDraws || 0) + 1;
  const newlyUnlocked = checkAndUnlockSpecials(data);
  saveStoreData(data);
  return { alreadyDrawn: false, fortune: pick, newlyUnlocked };
}


export function claimMilestoneGift(data) {
  if ((data.milestoneProgress || 0) < 5) {
    return { ok: false };
  }
  data.milestoneProgress -= 5;
  data.milestonesClaimed = (data.milestonesClaimed || 0) + 1;
  const roll = Math.random();
  let message = '';
  if (roll < 0.35) {
    const coins = 22 + Math.floor(Math.random() * 8);
    data.balance = (data.balance || 0) + coins;
    message = `🎁 拆开满5单营业礼盒：获得 ¥${coins} 街角分红零钱！`;
  } else if (roll < 0.68) {
    data.activeBuffs.signboard = (data.activeBuffs.signboard || 0) + 1;
    data.activeBuffs.dashi_pack = (data.activeBuffs.dashi_pack || 0) + 2;
    message = '🎁 拆开满5单营业礼盒：获得「🪧 招客立牌 ×1」与「🍲 秘制高汤 ×2」！';
  } else {
    data.balance = (data.balance || 0) + 16;
    data.activeBuffs.lucky_bell = (data.activeBuffs.lucky_bell || 0) + 2;
    data.activeBuffs.gift_bag = (data.activeBuffs.gift_bag || 0) + 1;
    message = '🎁 拆开满5单营业礼盒：获得 ¥16 零钱 +「🎐 祈愿风铃 ×2」+「🎁 暖光礼袋 ×1」！';
  }
  const newlyUnlocked = checkAndUnlockSpecials(data);
  saveStoreData(data);
  return { ok: true, message, newlyUnlocked };
}

export function getFreeGachaLeft(data) {
  const today = todayKey();
  const used = data.freeGachaDate === today ? (data.freeGachaUsedToday || 0) : 0;
  const dailyAllowance = hasUpgrade(data, 'retro_gacha') ? 2 : 1;
  return Math.max(0, dailyAllowance - used);
}

export function spinGachaCapsule(data) {
  const today = todayKey();
  if (data.freeGachaDate !== today) {
    data.freeGachaDate = today;
    data.freeGachaUsedToday = 0;
  }

  const freeLeft = getFreeGachaLeft(data);
  const usedFree = freeLeft > 0;
  const spinCost = usedFree ? 0 : 25;
  if (!usedFree && (data.balance || 0) < spinCost) {
    return { ok: false, reason: '可用零钱不足 ¥25，接待客人或安静值班攒点零钱再来吧！' };
  }

  if (usedFree) {
    data.freeGachaUsedToday = (data.freeGachaUsedToday || 0) + 1;
  } else {
    data.balance -= spinCost;
  }

  data.gachaSpins = (data.gachaSpins || 0) + 1;
  if (!Array.isArray(data.collectedCharms)) data.collectedCharms = [];

  const charm = CAPSULE_CHARMS[Math.floor(Math.random() * CAPSULE_CHARMS.length)];
  const isDuplicate = data.collectedCharms.includes(charm.id);
  let dupRewardText = '';

  if (!isDuplicate) {
    data.collectedCharms.push(charm.id);
  } else {
    if (Math.random() < 0.65) {
      data.balance = (data.balance || 0) + 12;
      dupRewardText = '重复挂件已折换为 ¥12 幸运零钱';
    } else {
      const buffs = [
        { key: 'signboard', label: '🪧 招客立牌 ×1' },
        { key: 'dashi_pack', label: '🍲 秘制高汤 ×1' },
        { key: 'gift_bag', label: '🎁 暖光礼袋 ×1' },
        { key: 'lucky_bell', label: '🎐 祈愿风铃 ×1' }
      ];
      const pick = buffs[Math.floor(Math.random() * buffs.length)];
      data.activeBuffs[pick.key] = (data.activeBuffs[pick.key] || 0) + 1;
      dupRewardText = `重复挂件已兑换为「${pick.label}」`;
    }
  }

  let cashback = 0;
  if (hasUpgrade(data, 'retro_gacha')) {
    cashback = 3;
    data.balance = (data.balance || 0) + cashback;
  }

  const newlyUnlocked = checkAndUnlockSpecials(data);
  saveStoreData(data);

  return {
    ok: true,
    charm,
    isDuplicate,
    usedFree,
    spinCost,
    cashback,
    dupRewardText,
    newlyUnlocked
  };
}

export function getUnlockedLetters(data) {
  return MAILBOX_LETTERS.filter((l) => l.check(data));
}

export function getUnreadLetterCount(data) {
  const replied = Array.isArray(data.repliedLetters) ? data.repliedLetters : [];
  return getUnlockedLetters(data).filter((l) => !replied.includes(l.id)).length;
}

export function checkAndClaimAchievements(data) {
  if (!Array.isArray(data.unlockedAchievements)) data.unlockedAchievements = [];
  const newlyEarned = [];
  ACHIEVEMENTS.forEach((ach) => {
    if (data.unlockedAchievements.includes(ach.id)) return;
    if (ach.check(data)) {
      data.unlockedAchievements.push(ach.id);
      data.balance = (data.balance || 0) + 15;
      newlyEarned.push(ach);
    }
  });
  return newlyEarned;
}

export function canClaimDailyLuckyBag(data) {
  return data.dailyLuckyBagDate !== todayKey();
}

export function claimDailyLuckyBag(data) {
  if (!canClaimDailyLuckyBag(data)) return null;
  data.dailyLuckyBagDate = todayKey();
  const pool = [
    () => {
      data.balance = (data.balance || 0) + 18;
      return '🎁 今日街角福袋：开出 ¥18 开门红零钱！';
    },
    () => {
      data.activeBuffs.signboard = (data.activeBuffs.signboard || 0) + 1;
      data.activeBuffs.gift_bag = (data.activeBuffs.gift_bag || 0) + 1;
      return '🎁 今日街角福袋：获得「🪧 招客立牌 ×1」与「🎁 暖光礼袋 ×1」！';
    },
    () => {
      data.activeBuffs.dashi_pack = (data.activeBuffs.dashi_pack || 0) + 2;
      return '🎁 今日街角福袋：获得「🍲 秘制高汤 ×2」（接下来 2 单 +30%）！';
    },
    () => {
      data.activeBuffs.lucky_bell = (data.activeBuffs.lucky_bell || 0) + 2;
      return '🎁 今日街角福袋：获得「🎐 祈愿铜风铃 ×2」（心愿奖金翻倍）！';
    },
    () => {
      data.balance = (data.balance || 0) + 10;
      data.activeBuffs.event_double_tip = (data.activeBuffs.event_double_tip || 0) + 1;
      return '🎁 今日街角福袋：获得 ¥10 零钱 +「🕯 奇遇双倍小费 ×1」！';
    }
  ];
  const message = pool[Math.floor(Math.random() * pool.length)]();
  saveStoreData(data);
  return message;
}

export function getFreeCraftLeft(data) {
  const today = todayKey();
  const used = data.freeCraftDate === today ? (data.freeCraftUsedToday || 0) : 0;
  return Math.max(0, 1 - used);
}

export function brewSecretRecipe(data, itemIdA, itemIdB, methodId) {
  if (!itemIdA || !itemIdB || itemIdA === itemIdB || !methodId) {
    return { ok: false, reason: '请先选择 2 件不同的便利店食材和 1 种调制技法！' };
  }
  const today = todayKey();
  if (data.freeCraftDate !== today) {
    data.freeCraftDate = today;
    data.freeCraftUsedToday = 0;
  }
  if (!Array.isArray(data.discoveredRecipes)) data.discoveredRecipes = [];

  const pairMatch = (recipe) =>
    recipe.ingredients.includes(itemIdA) && recipe.ingredients.includes(itemIdB);

  const exact = SECRET_RECIPES.find((r) => pairMatch(r) && r.method === methodId);
  if (!exact) {
    const nearMatch = SECRET_RECIPES.find((r) => pairMatch(r));
    if (nearMatch) {
      return {
        ok: true,
        matched: false,
        nearMatch: true,
        tastingNote: '这两种食材组合绝佳！但收尾技法还差一点火候，换另一种技法再试一次（不消耗免费次数或零钱）～',
        hintText: ''
      };
    }
    const undiscovered = SECRET_RECIPES.filter((r) => !data.discoveredRecipes.includes(r.id));
    const pool = undiscovered.length > 0 ? undiscovered : SECRET_RECIPES;
    const clueRecipe = pool[Math.floor(Math.random() * pool.length)];
    return {
      ok: true,
      matched: false,
      nearMatch: false,
      tastingNote: '调出了一杯颇有创意的实验夜宵，这次不算研发消耗～',
      hintText: `💡 灵感线索：${clueRecipe.hint}`
    };
  }

  const freeLeft = getFreeCraftLeft(data);
  const usedFree = freeLeft > 0;
  const cost = usedFree ? 0 : 10;
  if (!usedFree && (data.balance || 0) < cost) {
    return {
      ok: false,
      reason: '今日免费研味已用完，再次调配需 ¥10 食材费；接待客人攒点零钱再来吧！'
    };
  }

  if (usedFree) {
    data.freeCraftUsedToday = (data.freeCraftUsedToday || 0) + 1;
  } else {
    data.balance -= cost;
  }

  data.craftCount = (data.craftCount || 0) + 1;
  const isNewDiscovery = !data.discoveredRecipes.includes(exact.id);
  let discoveryBonus = 0;
  if (isNewDiscovery) {
    data.discoveredRecipes.push(exact.id);
    discoveryBonus = 25;
    data.balance = (data.balance || 0) + discoveryBonus;
  }

  const replacedPrev = Boolean(data.activeCraftDish);
  data.activeCraftDish = {
    recipeId: exact.id,
    name: exact.name,
    icon: exact.icon,
    bonus: exact.bonus
  };

  if (!data.dailyTasksState || data.dailyTasksState.date !== today) {
    data.dailyTasksState = defaultDailyState(today);
  }
  data.dailyTasksState.crafted = (data.dailyTasksState.crafted || 0) + 1;
  const claimedDailyTasks = checkAndClaimDailyTasks(data);
  const commRes = advanceCommission(data, { type: 'craft' });
  const newlyUnlocked = checkAndUnlockSpecials(data);
  saveStoreData(data);

  return {
    ok: true,
    matched: true,
    recipe: exact,
    isNewDiscovery,
    discoveryBonus,
    usedFree,
    cost,
    replacedPrev,
    claimedDailyTasks,
    commissionCompleted: commRes.justCompleted,
    newlyUnlocked
  };
}

export function getActiveCommissionInfo(data) {
  let spec = STREET_COMMISSIONS.find((c) => c.id === data?.activeCommission?.id);
  if (!spec) {
    spec = STREET_COMMISSIONS[(data?.commissionsCompleted || 0) % STREET_COMMISSIONS.length];
    if (data) {
      data.activeCommission = {
        id: spec.id,
        progress: spec.goals.map(() => 0)
      };
    }
  }
  const rawProg = Array.isArray(data?.activeCommission?.progress) ? data.activeCommission.progress : [];
  const goals = spec.goals.map((g, idx) => {
    const current = Math.max(0, Math.min(g.target, Number(rawProg[idx]) || 0));
    return {
      label: g.label,
      target: g.target,
      current,
      done: current >= g.target
    };
  });
  return {
    spec,
    goals,
    allDone: goals.every((g) => g.done)
  };
}

export function advanceCommission(data, eventPayload) {
  const info = getActiveCommissionInfo(data);
  const wasAllDone = info.allDone;
  let progressed = false;

  info.spec.goals.forEach((g, idx) => {
    const curr = data.activeCommission.progress[idx] || 0;
    if (curr < g.target && g.check(eventPayload)) {
      data.activeCommission.progress[idx] = curr + 1;
      progressed = true;
    }
  });

  const nowInfo = getActiveCommissionInfo(data);
  return {
    progressed,
    justCompleted: !wasAllDone && nowInfo.allDone,
    spec: nowInfo.spec
  };
}

export function claimActiveCommission(data) {
  const info = getActiveCommissionInfo(data);
  if (!info.allDone) {
    return { ok: false };
  }
  const spec = info.spec;
  const stampBonus = Array.isArray(data.collectedCharms) && data.collectedCharms.includes('charm_delivery_stamp') ? 10 : 0;
  data.balance = (data.balance || 0) + spec.reward + stampBonus;
  let rushOrders = 0;
  if (spec.rewardSupply) {
    if (spec.rewardSupply.key && spec.rewardSupply.count) {
      data.activeBuffs[spec.rewardSupply.key] = (data.activeBuffs[spec.rewardSupply.key] || 0) + spec.rewardSupply.count;
    } else {
      Object.entries(spec.rewardSupply).forEach(([k, v]) => {
        if (k === 'rushOrders') return;
        if (typeof v === 'number' && v > 0) {
          data.activeBuffs[k] = (data.activeBuffs[k] || 0) + v;
        }
      });
    }
    if (spec.rewardSupply.rushOrders) {
      rushOrders = spec.rewardSupply.rushOrders;
    }
  }

  data.commissionsCompleted = (data.commissionsCompleted || 0) + 1;
  const currIdx = STREET_COMMISSIONS.findIndex((c) => c.id === spec.id);
  const nextIdx = ((currIdx >= 0 ? currIdx : 0) + 1) % STREET_COMMISSIONS.length;
  data.activeCommission = createCommissionState(nextIdx);
  const nextSpec = STREET_COMMISSIONS[nextIdx];
  const newlyUnlocked = checkAndUnlockSpecials(data);
  saveStoreData(data);

  return {
    ok: true,
    claimedSpec: spec,
    nextSpec,
    rushOrders,
    stampBonus,
    newlyUnlocked
  };
}

export function getFreeCommissionRerollLeft(data) {
  const today = todayKey();
  const used = data.freeCommissionRerollDate === today ? (data.freeCommissionRerollUsed || 0) : 0;
  return Math.max(0, 1 - used);
}

export function rerollActiveCommission(data) {
  const today = todayKey();
  if (data.freeCommissionRerollDate !== today) {
    data.freeCommissionRerollDate = today;
    data.freeCommissionRerollUsed = 0;
  }
  const freeLeft = getFreeCommissionRerollLeft(data);
  const usedFree = freeLeft > 0;
  const cost = usedFree ? 0 : 8;
  if (!usedFree && (data.balance || 0) < cost) {
    return { ok: false, reason: '今日免费换单已用完，换单需 ¥8 调度费，先接待客人攒点零钱再来吧！' };
  }
  const info = getActiveCommissionInfo(data);
  if (info.allDone) {
    return { ok: false, reason: '当前团单已经达成，直接领取赏金就会自动刷新下一笔团单啦！' };
  }
  if (usedFree) {
    data.freeCommissionRerollUsed = (data.freeCommissionRerollUsed || 0) + 1;
  } else {
    data.balance -= cost;
  }
  const currIdx = STREET_COMMISSIONS.findIndex((c) => c.id === info.spec.id);
  const nextIdx = ((currIdx >= 0 ? currIdx : 0) + 1) % STREET_COMMISSIONS.length;
  data.activeCommission = createCommissionState(nextIdx);
  const nextSpec = STREET_COMMISSIONS[nextIdx];
  saveStoreData(data);
  return { ok: true, usedFree, cost, nextSpec };
}

export function resetStoreData() {
  const fresh = defaultState();
  saveStoreData(fresh);
  return fresh;
}

export function exportSaveJSON(data) {
  const payload = JSON.stringify(data, null, 2);
  const blob = new Blob([payload], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `midnight-konbini-save-${todayKey()}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function importSaveJSON(rawText) {
  const parsed = JSON.parse(rawText);
  const hasKnownSaveField =
    parsed &&
    typeof parsed === 'object' &&
    !Array.isArray(parsed) &&
    (typeof parsed.servedCount === 'number' ||
      typeof parsed.totalRevenue === 'number' ||
      typeof parsed.balance === 'number' ||
      typeof parsed.shopTitle === 'string' ||
      (parsed.metCustomers && typeof parsed.metCustomers === 'object'));
  if (!hasKnownSaveField) {
    throw new Error('无效的便利店存档文件');
  }
  const merged = normalizeStoreData(parsed);
  saveStoreData(merged);
  return merged;
}
