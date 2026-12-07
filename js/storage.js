// ============================================================================
// LocalStorage Persistence for Midnight Konbini
// ============================================================================

const STORAGE_KEY = 'midnight_konbini_save_v1';

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function defaultState() {
  return {
    firstVisitDate: todayKey(),
    visitDays: [todayKey()],
    servedCount: 0,
    focusMinutes: 0,
    receiptCounter: 1001,
    metCustomers: {},     // { [customerId]: { count, bestMatch } }
    unlockedCurios: ['courage_can', 'cloud_candy'],
    receipts: []          // Recent receipts (up to 30)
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
    if (!Array.isArray(merged.visitDays)) merged.visitDays = [today];
    if (!merged.visitDays.includes(today)) {
      merged.visitDays.push(today);
      saveStoreData(merged);
    }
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

export function checkAndUnlockCurios(data) {
  const newlyUnlocked = [];
  const rules = [
    { id: 'old_summer', threshold: 2, name: '微波30秒的旧夏天' },
    { id: 'pause_hourglass', threshold: 4, name: '暂停三分钟的沙漏' },
    { id: 'time_ticket', threshold: 6, name: '单程街角月台车票' }
  ];

  rules.forEach((rule) => {
    if (data.servedCount >= rule.threshold && !data.unlockedCurios.includes(rule.id)) {
      data.unlockedCurios.push(rule.id);
      newlyUnlocked.push(rule.name);
    }
  });

  return newlyUnlocked;
}
