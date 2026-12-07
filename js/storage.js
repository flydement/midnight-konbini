// ============================================================================
// LocalStorage Persistence, Revenue Ledger & Upgrades for Midnight Konbini v3
// ============================================================================

import { ITEMS, STORE_LEVELS } from './data.js';

const STORAGE_KEY = 'midnight_konbini_save_v1';

export function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function pickDailySpecials() {
  const paidItems = ITEMS.filter((it) => it.price > 0);
  const shuffled = [...paidItems].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 2).map((it) => it.id);
}

function defaultState() {
  const today = todayKey();
  return {
    firstVisitDate: today,
    visitDays: [today],
    servedCount: 0,
    totalRevenue: 0,
    balance: 0,           // Spendable store cash (does not lower totalRevenue)
    totalTips: 0,
    dailyRevenue: {},     // { [YYYY-MM-DD]: number }
    dailyServed: {},      // { [YYYY-MM-DD]: number }
    dailySpecialDate: today,
    dailySpecialIds: pickDailySpecials(),
    ownedUpgrades: [],    // e.g. ['lanterns', 'jukebox', ...]
    focusMinutes: 0,
    receiptCounter: 1001,
    metCustomers: {},     // { [customerId]: { count, bestMatch } }
    unlockedCurios: ['courage_can', 'cloud_candy'],
    receipts: []          // Recent receipts (up to 40)
  };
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
    const merged = { ...defaultState(), ...parsed };
    const today = todayKey();

    // Migrate older saves that didn't track spendable balance separately
    if (typeof parsed.balance !== 'number') {
      merged.balance = merged.totalRevenue || 0;
    }
    if (!Array.isArray(merged.ownedUpgrades)) {
      merged.ownedUpgrades = [];
    }
    if (!Array.isArray(merged.visitDays)) merged.visitDays = [today];
    if (!merged.visitDays.includes(today)) {
      merged.visitDays.push(today);
    }
    if (!merged.dailyRevenue || typeof merged.dailyRevenue !== 'object') {
      merged.dailyRevenue = {};
    }
    if (!merged.dailyServed || typeof merged.dailyServed !== 'object') {
      merged.dailyServed = {};
    }
    if (merged.dailySpecialDate !== today || !Array.isArray(merged.dailySpecialIds) || merged.dailySpecialIds.length < 2) {
      merged.dailySpecialDate = today;
      merged.dailySpecialIds = pickDailySpecials();
    }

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
  return price;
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

export function checkAndUnlockCurios(data) {
  const newlyUnlocked = [];
  const rules = [
    { id: 'old_summer', check: () => data.servedCount >= 2, name: '微波30秒的旧夏天' },
    { id: 'pause_hourglass', check: () => data.servedCount >= 4, name: '暂停三分钟的沙漏' },
    { id: 'time_ticket', check: () => data.servedCount >= 6, name: '单程街角月台车票' },
    { id: 'starlight_jar', check: () => data.totalRevenue >= 100, name: '一小瓶流星余温' },
    { id: 'lucky_coin', check: () => data.totalRevenue >= 220, name: '正面朝上的幸运硬币' }
  ];

  rules.forEach((rule) => {
    if (rule.check() && !data.unlockedCurios.includes(rule.id)) {
      data.unlockedCurios.push(rule.id);
      newlyUnlocked.push(rule.name);
    }
  });

  return newlyUnlocked;
}
