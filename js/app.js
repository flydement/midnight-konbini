// ============================================================================
// 24H 街角微光便利店 · v4 Main Application Controller
// ============================================================================

import {
  PERIODS,
  WEATHERS,
  ITEMS,
  CUSTOMERS,
  UPGRADES,
  STORE_EVENTS,
  GUEST_NOTES,
  ACHIEVEMENTS,
  HEATABLE_IDS,
  COMBOS,
  REVISIT_STORIES,
  DAILY_TASKS
} from './data.js';
import { audioEngine } from './audio.js';
import { WindowScene } from './scene.js';
import {
  todayKey,
  loadStoreData,
  saveStoreData,
  hasUpgrade,
  getEffectiveItemPrice,
  getTodayRevenue,
  getTodayServed,
  getStoreLevelInfo,
  checkAndClaimDailyTasks,
  checkAndUnlockCurios,
  exportSaveJSON,
  importSaveJSON
} from './storage.js';
import { createReceiptRecord, renderReceiptHTML, downloadReceiptPNG } from './receipt.js';

const MAX_TRAY_ITEMS = 3;
let storeData = loadStoreData();

const state = {
  mode: 'counter',          // 'counter' | 'focus' | 'almanac'
  periodOverride: 'auto',   // 'auto' | 'dawn' | 'afternoon' | 'dusk' | 'night' | 'predawn'
  currentPeriod: 'night',
  weather: 'rain',
  activeShelf: 'hot',
  activeEventIndex: Math.floor(Math.random() * STORE_EVENTS.length),
  trayItemIds: [],          // Up to 3 item IDs
  trayHeated: false,
  isHeating: false,
  manekiPettedThisTurn: false,
  currentCustomer: null,
  isRevisitTurn: false,
  customerServed: false,
  currentReceipt: null,
  almanacTab: 'upgrades',

  // Focus timer
  focusPresetMinutes: 25,
  focusSecondsLeft: 25 * 60,
  focusRunning: false,
  focusIntervalId: null
};

// ---- DOM References ----
const dom = {
  appShell: document.getElementById('appShell'),
  storeTitleText: document.getElementById('storeTitleText'),
  storeLevelTag: document.getElementById('storeLevelTag'),
  statDays: document.getElementById('statDays'),
  almanacBadge: document.getElementById('almanacBadge'),
  liveClock: document.getElementById('liveClock'),
  periodLabel: document.getElementById('periodLabel'),
  clockChip: document.getElementById('clockChip'),
  periodSelect: document.getElementById('periodSelect'),
  weatherSelect: document.getElementById('weatherSelect'),
  soundToggle: document.getElementById('soundToggle'),
  soundToggleLabel: document.getElementById('soundToggleLabel'),

  modeTabs: document.querySelectorAll('.mode-tab'),
  windowStage: document.getElementById('windowStage'),
  counterStage: document.getElementById('counterStage'),
  focusStage: document.getElementById('focusStage'),
  counterWorkspace: document.getElementById('counterWorkspace'),
  almanacView: document.getElementById('almanacView'),

  // Storefront Unlockable Decorations
  decorLanterns: document.getElementById('decorLanterns'),
  decorManeki: document.getElementById('decorManeki'),

  // Ledger bar
  todayRevenueVal: document.getElementById('todayRevenueVal'),
  totalRevenueVal: document.getElementById('totalRevenueVal'),
  balanceVal: document.getElementById('balanceVal'),
  levelProgressText: document.getElementById('levelProgressText'),
  levelBarFill: document.getElementById('levelBarFill'),
  printDailyReportBtn: document.getElementById('printDailyReportBtn'),

  // Chalkboard Event & Daily Tasks
  eventTitle: document.getElementById('eventTitle'),
  eventDesc: document.getElementById('eventDesc'),
  openShopShortcutBtn: document.getElementById('openShopShortcutBtn'),
  dailyTasksStrip: document.getElementById('dailyTasksStrip'),

  // Counter
  idleCounter: document.getElementById('idleCounter'),
  ambientWhisper: document.getElementById('ambientWhisper'),
  ringBellBtn: document.getElementById('ringBellBtn'),
  customerStage: document.getElementById('customerStage'),
  customerPortraitWrap: document.getElementById('customerPortraitWrap'),
  customerName: document.getElementById('customerName'),
  customerRole: document.getElementById('customerRole'),
  customerVisitTag: document.getElementById('customerVisitTag'),
  dialogueText: document.getElementById('dialogueText'),
  dialogueHints: document.getElementById('dialogueHints'),
  afterCheckoutActions: document.getElementById('afterCheckoutActions'),
  nextCustomerBtn: document.getElementById('nextCustomerBtn'),

  // Shelves & Register
  shelfTabs: document.querySelectorAll('.shelf-tab'),
  shelfTip: document.getElementById('shelfTip'),
  goodsGrid: document.getElementById('goodsGrid'),
  trayCount: document.getElementById('trayCount'),
  trayPrice: document.getElementById('trayPrice'),
  revenuePop: document.getElementById('revenuePop'),
  comboPreviewBanner: document.getElementById('comboPreviewBanner'),
  traySlot: document.getElementById('traySlot'),
  checkoutBtn: document.getElementById('checkoutBtn'),
  heatTrayBtn: document.getElementById('heatTrayBtn'),
  clearTrayBtn: document.getElementById('clearTrayBtn'),

  // Receipt
  receiptPlaceholder: document.getElementById('receiptPlaceholder'),
  receiptPaperWrap: document.getElementById('receiptPaperWrap'),
  receiptPaper: document.getElementById('receiptPaper'),
  downloadReceiptBtn: document.getElementById('downloadReceiptBtn'),
  tearReceiptBtn: document.getElementById('tearReceiptBtn'),

  // Focus
  focusTotalLabel: document.getElementById('focusTotalLabel'),
  focusTimerDisplay: document.getElementById('focusTimerDisplay'),
  presetBtns: document.querySelectorAll('.preset-btn'),
  focusTaskInput: document.getElementById('focusTaskInput'),
  focusStartBtn: document.getElementById('focusStartBtn'),
  focusResetBtn: document.getElementById('focusResetBtn'),
  focusCompleteEarlyBtn: document.getElementById('focusCompleteEarlyBtn'),
  volRain: document.getElementById('volRain'),
  volFridge: document.getElementById('volFridge'),
  volWarm: document.getElementById('volWarm'),
  volMusic: document.getElementById('volMusic'),
  volMusicLabel: document.getElementById('volMusicLabel'),

  // Almanac
  almanacBalance: document.getElementById('almanacBalance'),
  almanacTotalRevenue: document.getElementById('almanacTotalRevenue'),
  almanacTodayRevenue: document.getElementById('almanacTodayRevenue'),
  almanacServed: document.getElementById('almanacServed'),
  almanacCustomers: document.getElementById('almanacCustomers'),
  almanacCombos: document.getElementById('almanacCombos'),
  almanacCurios: document.getElementById('almanacCurios'),
  almanacFocus: document.getElementById('almanacFocus'),
  subtabBtns: document.querySelectorAll('.subtab-btn'),
  almanacContent: document.getElementById('almanacContent'),

  toast: document.getElementById('toast')
};

// ---- Toast Helper ----
let toastTimer = null;
function showToast(message) {
  dom.toast.textContent = message;
  dom.toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    dom.toast.classList.remove('is-visible');
  }, 3400);
}

// ---- Time & Period Detection ----
function detectRealPeriod(hour) {
  if (hour >= 5 && hour < 10) return 'dawn';
  if (hour >= 10 && hour < 17) return 'afternoon';
  if (hour >= 17 && hour < 20) return 'dusk';
  if (hour >= 20 || hour < 2) return 'night';
  return 'predawn';
}

function updateClockAndPeriod(scene) {
  const now = new Date();
  const realHour = now.getHours();
  const realMin = String(now.getMinutes()).padStart(2, '0');
  const realTimeStr = `${String(realHour).padStart(2, '0')}:${realMin}`;

  const periodId = state.periodOverride === 'auto'
    ? detectRealPeriod(realHour)
    : state.periodOverride;

  state.currentPeriod = periodId;
  const periodInfo = PERIODS[periodId];

  dom.appShell.dataset.period = periodId;
  dom.liveClock.textContent = state.periodOverride === 'auto' ? realTimeStr : periodInfo.sampleTime;
  dom.periodLabel.textContent = periodInfo.label;
  dom.ambientWhisper.textContent = periodInfo.whisper;

  if (scene) {
    scene.setState({ period: periodId, weather: state.weather });
  }
}

// ---- Active Chalkboard Event & Daily Tasks ----
function getActiveEvent() {
  return STORE_EVENTS[state.activeEventIndex % STORE_EVENTS.length];
}

function renderChalkboardAndTasks() {
  const ev = getActiveEvent();
  dom.eventTitle.textContent = ev.title;
  dom.eventDesc.textContent = ev.desc;

  const daily = storeData.dailyTasksState || { claimedIds: [] };
  dom.dailyTasksStrip.innerHTML = DAILY_TASKS.map((task) => {
    const done = daily.claimedIds.includes(task.id);
    const prog = Math.min(task.target, task.progress(daily));
    return `
      <span class="task-pill ${done ? 'is-done' : ''}">
        <span>${done ? '✓' : '○'} ${task.label} (${prog}/${task.target})</span>
        <span class="task-reward">${done ? '已领' : `+¥${task.reward}`}</span>
      </span>
    `;
  }).join('');
}

function rotateStoreEvent() {
  state.activeEventIndex = (state.activeEventIndex + 1) % STORE_EVENTS.length;
  renderChalkboardAndTasks();
}

// ---- Sync Storefront Decorations & Custom Brand ----
function syncStoreDecorations() {
  const title = storeData.shopTitle || '街角微光便利店';
  dom.storeTitleText.textContent = title;
  document.title = `24H ${title} · Midnight Konbini`;

  dom.decorLanterns.classList.toggle('is-hidden', !hasUpgrade(storeData, 'lanterns'));
  dom.decorManeki.classList.toggle('is-hidden', !hasUpgrade(storeData, 'maneki_neko'));

  const hasJukebox = hasUpgrade(storeData, 'jukebox');
  dom.volMusic.disabled = !hasJukebox;
  dom.volMusicLabel.textContent = hasJukebox ? '深夜电台和弦' : '深夜电台 (需点唱机)';
  if (hasJukebox && Number(dom.volMusic.value) === 0) {
    dom.volMusic.value = '45';
    audioEngine.setVolume('music', 0.45);
  }
}

// ---- Header & Ledger Stats ----
function updateHeaderAndLedger() {
  const metCount = Object.keys(storeData.metCustomers).length;
  const todayRev = getTodayRevenue(storeData);
  const totalRev = storeData.totalRevenue || 0;
  const balance = storeData.balance || 0;
  const levelInfo = getStoreLevelInfo(totalRev);

  dom.storeLevelTag.textContent = `Lv.${levelInfo.current.level} ${levelInfo.current.title}`;
  dom.statDays.textContent = String(storeData.visitDays.length);
  dom.almanacBadge.textContent = `${metCount}/${CUSTOMERS.length}`;
  dom.focusTotalLabel.textContent = `累计值班 ${storeData.focusMinutes} 分钟`;

  dom.todayRevenueVal.textContent = `¥${todayRev}`;
  dom.totalRevenueVal.textContent = `¥${totalRev}`;
  dom.balanceVal.textContent = `¥${balance}`;
  dom.levelBarFill.style.width = `${levelInfo.progress}%`;

  if (levelInfo.next) {
    const remain = Math.max(0, levelInfo.next.minRevenue - totalRev);
    dom.levelProgressText.textContent = `距「${levelInfo.next.title}」还差 ¥${remain}`;
  } else {
    dom.levelProgressText.textContent = `已达最高等级 · ${levelInfo.current.perk}`;
  }

  syncStoreDecorations();
  renderChalkboardAndTasks();
}

function triggerRevenuePop(amount) {
  if (amount <= 0) return;
  dom.revenuePop.textContent = `+¥${amount}`;
  dom.revenuePop.classList.remove('is-popping');
  void dom.revenuePop.offsetWidth;
  dom.revenuePop.classList.add('is-popping');
}

// ---- Mode Switching ----
function switchMode(mode, optionalAlmanacTab) {
  state.mode = mode;
  if (optionalAlmanacTab) {
    state.almanacTab = optionalAlmanacTab;
  }

  dom.modeTabs.forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.mode === mode);
  });

  if (mode === 'almanac') {
    dom.windowStage.classList.add('is-hidden');
    dom.counterWorkspace.classList.add('is-hidden');
    dom.almanacView.classList.remove('is-hidden');
    renderAlmanac();
  } else {
    dom.windowStage.classList.remove('is-hidden');
    dom.counterWorkspace.classList.remove('is-hidden');
    dom.almanacView.classList.add('is-hidden');

    dom.counterStage.classList.toggle('is-hidden', mode !== 'counter');
    dom.focusStage.classList.toggle('is-hidden', mode !== 'focus');
    renderShelf();
    renderTray();
  }
}

// ---- Goods Shelves ----
function isItemUnlocked(item) {
  if (!item.isCurio) return true;
  return item.unlockedByDefault || storeData.unlockedCurios.includes(item.id);
}

function isDailySpecial(itemId) {
  return Array.isArray(storeData.dailySpecialIds) && storeData.dailySpecialIds.includes(itemId);
}

function isHeatable(itemId) {
  return HEATABLE_IDS.includes(itemId);
}

function detectActiveCombo(itemIds) {
  if (itemIds.length < 2) return null;
  return COMBOS.find((c) => c.match(itemIds)) || null;
}

function renderShelf() {
  const shelfItems = ITEMS.filter((it) => it.shelf === state.activeShelf);

  dom.goodsGrid.innerHTML = shelfItems.map((item) => {
    const unlocked = isItemUnlocked(item);
    const isSelected = state.trayItemIds.includes(item.id);
    const special = isDailySpecial(item.id);
    const heatable = isHeatable(item.id);
    const effPrice = getEffectiveItemPrice(item, storeData);
    const priceLabel = effPrice === 0 ? '故事交换' : `¥${effPrice}`;

    if (!unlocked) {
      return `
        <button class="item-card is-locked" type="button" disabled>
          <div class="item-top">
            <div class="item-icon" aria-hidden="true">
              <svg viewBox="0 0 40 40" fill="none"><rect x="11" y="18" width="18" height="13" rx="3" stroke="#8f8274" stroke-width="1.6"/><path d="M15 18v-4a5 5 0 0 1 10 0v4" stroke="#8f8274" stroke-width="1.6"/></svg>
            </div>
            <span class="item-price">未解锁</span>
          </div>
          <h3 class="item-name">神秘奇物</h3>
          <p class="item-desc">${item.unlockHint || '继续营业即可发现'}</p>
        </button>
      `;
    }

    return `
      <button class="item-card ${isSelected ? 'is-selected' : ''}" type="button" data-item-id="${item.id}">
        ${special ? '<span class="item-special-badge">今日推荐 +20%</span>' : ''}
        <div class="item-top">
          <div class="item-icon" aria-hidden="true">${item.icon}</div>
          <span class="item-price">${priceLabel}</span>
        </div>
        <h3 class="item-name">${item.name}</h3>
        <p class="item-desc">${item.desc}</p>
        <div class="item-tags">
          ${heatable ? '<span class="item-heat-tag">♨ 可加热</span>' : ''}
          ${item.tags.map((t) => `<span class="item-tag">${t}</span>`).join('')}
        </div>
      </button>
    `;
  }).join('');

  dom.goodsGrid.querySelectorAll('.item-card:not(.is-locked)').forEach((card) => {
    card.addEventListener('click', () => toggleTrayItem(card.dataset.itemId));
  });
}

function toggleTrayItem(itemId) {
  if (state.isHeating) return;
  const existingIdx = state.trayItemIds.indexOf(itemId);
  if (existingIdx !== -1) {
    state.trayItemIds.splice(existingIdx, 1);
  } else {
    if (state.trayItemIds.length >= MAX_TRAY_ITEMS) {
      showToast(`托盘最多放 ${MAX_TRAY_ITEMS} 件商品，可先移除一件`);
      return;
    }
    state.trayItemIds.push(itemId);
    audioEngine.playScanBeep();
  }

  if (!state.trayItemIds.some((id) => isHeatable(id))) {
    state.trayHeated = false;
  }

  renderShelf();
  renderTray();
}

function removeTrayItem(itemId) {
  if (state.isHeating) return;
  state.trayItemIds = state.trayItemIds.filter((id) => id !== itemId);
  if (!state.trayItemIds.some((id) => isHeatable(id))) {
    state.trayHeated = false;
  }
  renderShelf();
  renderTray();
}

function clearTray() {
  if (state.isHeating) return;
  state.trayItemIds = [];
  state.trayHeated = false;
  renderShelf();
  renderTray();
}

function getTrayItems() {
  return state.trayItemIds
    .map((id) => ITEMS.find((it) => it.id === id))
    .filter(Boolean);
}

// ---- Microwave Heating Interaction ----
function handleHeatTray() {
  if (state.isHeating || state.trayHeated) return;
  const hasHeatable = state.trayItemIds.some((id) => isHeatable(id));
  if (!hasHeatable) return;

  state.isHeating = true;
  audioEngine.playMicrowaveCycle();
  renderTray();

  setTimeout(() => {
    state.isHeating = false;
    state.trayHeated = true;
    renderTray();
    const isColdWeather = state.weather === 'rain' || state.weather === 'snow';
    showToast(isColdWeather ? '叮！热气腾腾的美味出炉（雨雪天加热加成 +¥3）' : '叮！微波加热完成，递给客人更暖心 (+¥2)');
  }, 1150);
}

function renderTray() {
  const items = getTrayItems();
  dom.trayCount.textContent = String(items.length);

  // Live Golden Combo Banner
  const combo = detectActiveCombo(state.trayItemIds);
  if (combo) {
    dom.comboPreviewBanner.classList.remove('is-hidden');
    dom.comboPreviewBanner.innerHTML = `
      <span>✨ 触发套餐：${combo.name}</span>
      <strong>+¥${combo.bonus}</strong>
    `;
  } else {
    dom.comboPreviewBanner.classList.add('is-hidden');
  }

  // Microwave button state
  const hasHeatable = state.trayItemIds.some((id) => isHeatable(id));
  const heatBonusPreview = state.weather === 'rain' || state.weather === 'snow' ? 3 : 2;
  dom.heatTrayBtn.classList.toggle('is-heating', state.isHeating);
  dom.heatTrayBtn.classList.toggle('is-heated', state.trayHeated);

  if (state.isHeating) {
    dom.heatTrayBtn.disabled = true;
    dom.heatTrayBtn.textContent = '♨ 加热中…';
  } else if (state.trayHeated) {
    dom.heatTrayBtn.disabled = true;
    dom.heatTrayBtn.textContent = `♨ 已加热 (+¥${heatBonusPreview})`;
  } else {
    dom.heatTrayBtn.disabled = !hasHeatable || state.customerServed;
    dom.heatTrayBtn.textContent = `♨ 微波加热 (+¥${heatBonusPreview})`;
  }

  if (items.length === 0) {
    dom.trayPrice.textContent = '¥0.00';
    dom.traySlot.innerHTML = `<p class="tray-empty">点击左侧货架商品放入托盘（最多 3 件组合）</p>`;
    dom.checkoutBtn.disabled = true;
    dom.checkoutBtn.textContent = state.currentCustomer
      ? (state.customerServed ? '本次已结账' : `请选择递给${state.currentCustomer.name}的小物`)
      : '请先摇响门铃迎接客人';
    dom.clearTrayBtn.disabled = true;
    return;
  }

  const subtotal = items.reduce((sum, it) => sum + getEffectiveItemPrice(it, storeData), 0);
  dom.trayPrice.textContent = `¥${subtotal.toFixed(2)}`;
  dom.traySlot.innerHTML = items.map((it) => {
    const effPrice = getEffectiveItemPrice(it, storeData);
    const heatedMark = state.trayHeated && isHeatable(it.id) ? ' ♨' : '';
    return `
      <div class="tray-item-row">
        <div class="item-icon">${it.icon}</div>
        <div class="tray-item-meta">
          <p class="tray-item-name">${it.name}${heatedMark}</p>
        </div>
        <span class="tray-item-price">${effPrice === 0 ? '奇物' : `¥${effPrice}`}</span>
        <button class="tray-remove-btn" type="button" data-remove-id="${it.id}" aria-label="移出托盘">×</button>
      </div>
    `;
  }).join('');

  dom.traySlot.querySelectorAll('.tray-remove-btn').forEach((btn) => {
    btn.addEventListener('click', () => removeTrayItem(btn.dataset.removeId));
  });

  const canCheckout = Boolean(
    state.currentCustomer && !state.customerServed && !state.isHeating && state.mode === 'counter'
  );
  dom.checkoutBtn.disabled = !canCheckout;
  dom.checkoutBtn.textContent = state.currentCustomer
    ? (state.customerServed ? '本次已结账' : `扫码结账 (${items.length}件) · 递给${state.currentCustomer.name}`)
    : '请先摇响门铃迎接客人';
  dom.clearTrayBtn.disabled = state.isHeating;
}

// ---- Counter Customer Loop ----
function pickNextCustomer() {
  const currentId = state.currentCustomer ? state.currentCustomer.id : null;
  const pool = CUSTOMERS.filter((c) => c.id !== currentId);

  const periodMatches = pool.filter((c) => c.periods.includes(state.currentPeriod));
  const unmetInPeriod = periodMatches.filter((c) => !storeData.metCustomers[c.id]);
  const unmetAny = pool.filter((c) => !storeData.metCustomers[c.id]);

  let candidates = periodMatches;
  if (unmetInPeriod.length > 0) {
    candidates = unmetInPeriod;
  } else if (unmetAny.length > 0 && Math.random() < 0.6) {
    candidates = unmetAny;
  } else if (candidates.length === 0) {
    candidates = pool;
  }

  return candidates[Math.floor(Math.random() * candidates.length)];
}

function getFamiliarityLabel(count) {
  if (!count) return '初访客人';
  if (count === 1) return '熟客 · 二段故事';
  if (count < 4) return `熟客 · 第 ${count + 1} 次`;
  return `老朋友 · 第 ${count + 1} 次`;
}

function inviteCustomer() {
  const customer = pickNextCustomer();
  const visitInfo = storeData.metCustomers[customer.id];
  const isRevisit = Boolean(visitInfo && visitInfo.count >= 1 && REVISIT_STORIES[customer.id]);

  state.currentCustomer = customer;
  state.isRevisitTurn = isRevisit;
  state.customerServed = false;
  state.manekiPettedThisTurn = false;

  audioEngine.playDoorChime();

  dom.idleCounter.classList.add('is-hidden');
  dom.customerStage.classList.remove('is-hidden');
  dom.afterCheckoutActions.classList.add('is-hidden');

  dom.customerPortraitWrap.innerHTML = customer.portrait;
  dom.customerName.textContent = customer.name;
  dom.customerRole.textContent = customer.role;
  dom.customerVisitTag.textContent = getFamiliarityLabel(visitInfo ? visitInfo.count : 0);

  dom.dialogueText.textContent = isRevisit
    ? REVISIT_STORIES[customer.id].request
    : customer.request;

  dom.dialogueHints.innerHTML = customer.hints
    .map((h) => `<span class="hint-chip"># ${h}</span>`)
    .join('');

  renderTray();
}

function evaluateComboMatch(customer, items) {
  let perfectHits = 0;
  let warmHits = 0;
  items.forEach((it) => {
    if (customer.perfectItems.includes(it.id)) perfectHits++;
    else if (customer.warmItems.includes(it.id)) warmHits++;
  });

  if (perfectHits > 0) return { matchType: 'perfect', perfectHits, warmHits };
  if (warmHits > 0) return { matchType: 'warm', perfectHits, warmHits };
  return { matchType: 'curious', perfectHits, warmHits };
}

function handleCheckout() {
  const items = getTrayItems();
  if (!state.currentCustomer || state.customerServed || state.isHeating || items.length === 0) return;

  const customer = state.currentCustomer;
  const prevLevel = getStoreLevelInfo(storeData.totalRevenue || 0).current.level;
  const prevVisit = storeData.metCustomers[customer.id];
  const wasAlreadyPerfect = prevVisit?.bestMatch === 'perfect';

  const { matchType, perfectHits, warmHits } = evaluateComboMatch(customer, items);
  const matchLabels = {
    perfect: '★★★ 正中下怀',
    warm: '★★☆ 暖心合意',
    curious: '★☆☆ 意外惊喜'
  };

  const activeCombo = detectActiveCombo(state.trayItemIds);
  const wasHeated = state.trayHeated && items.some((it) => isHeatable(it.id));

  // Base subtotal with facility upgrades
  const baseSubtotal = items.reduce((sum, it) => sum + getEffectiveItemPrice(it, storeData), 0);
  let tipBonus = 0;
  const bonusReasons = [];

  if (matchType === 'perfect') {
    tipBonus += perfectHits >= 2 ? 6 : 4;
    bonusReasons.push(perfectHits >= 2 ? '双倍绝配小费' : '暖心小费');
  } else if (matchType === 'warm') {
    tipBonus += warmHits >= 2 ? 3 : 2;
    bonusReasons.push('合意小费');
  }

  // Microwave heating service bonus
  if (wasHeated) {
    const heatBonus = state.weather === 'rain' || state.weather === 'snow' ? 3 : 2;
    tipBonus += heatBonus;
    bonusReasons.push('微波加热♨');
  }

  // Golden Combo bonus
  let newlyDiscoveredCombo = null;
  if (activeCombo) {
    tipBonus += activeCombo.bonus;
    bonusReasons.push('黄金套餐');
    if (!storeData.discoveredCombos.includes(activeCombo.id)) {
      storeData.discoveredCombos.push(activeCombo.id);
      newlyDiscoveredCombo = activeCombo.name;
    }
  }

  // Daily special +20%
  if (items.some((it) => isDailySpecial(it.id)) && baseSubtotal > 0) {
    tipBonus += Math.max(2, Math.round(baseSubtotal * 0.2));
    bonusReasons.push('今日推荐');
  }

  // Active Chalkboard Store Event bonus
  const ev = getActiveEvent();
  const hitsEvent = items.some((it) => it.shelf === ev.bonusShelf || (ev.bonusItem && it.id === ev.bonusItem));
  if (hitsEvent) {
    tipBonus += ev.bonusAmount;
    bonusReasons.push('黑板报');
  }

  // Upgrade bonuses
  if (hasUpgrade(storeData, 'lanterns')) {
    tipBonus += 1;
    bonusReasons.push('红灯笼');
  }
  if (hasUpgrade(storeData, 'maneki_neko') && Math.random() < 0.3) {
    tipBonus += 5;
    bonusReasons.push('招财猫+¥5');
  }

  // Returning familiar customer bonus
  if (prevVisit && prevVisit.count >= 2 && matchType !== 'curious') {
    tipBonus += 2;
    bonusReasons.push('熟客回馈');
  }

  // Story curio gratitude
  if (baseSubtotal === 0 && matchType === 'perfect') {
    tipBonus = Math.max(tipBonus, 5);
  }

  const orderTotal = baseSubtotal + tipBonus;

  state.customerServed = true;
  const namesJoined = items.map((it) => it.name).join(' + ');
  const replyText =
    state.isRevisitTurn && matchType === 'perfect' && REVISIT_STORIES[customer.id]
      ? REVISIT_STORIES[customer.id].perfectReply
      : customer.responses[matchType];

  dom.dialogueText.textContent = replyText;
  dom.dialogueHints.innerHTML = `
    <span class="hint-chip">${matchLabels[matchType]}</span>
    <span class="hint-chip">实收 ¥${orderTotal}${tipBonus > 0 ? `（含 +¥${tipBonus} 加成）` : ''}</span>
    ${activeCombo ? `<span class="hint-chip">✨ ${activeCombo.name}</span>` : ''}
  `;
  dom.afterCheckoutActions.classList.remove('is-hidden');

  // Persist stats & ledger
  const today = todayKey();
  storeData.servedCount += 1;
  storeData.receiptCounter += 1;
  storeData.totalRevenue = (storeData.totalRevenue || 0) + orderTotal;
  storeData.balance = (storeData.balance || 0) + orderTotal;
  storeData.totalTips = (storeData.totalTips || 0) + tipBonus;
  storeData.dailyRevenue[today] = (storeData.dailyRevenue[today] || 0) + orderTotal;
  storeData.dailyServed[today] = (storeData.dailyServed[today] || 0) + 1;

  if (wasHeated) {
    storeData.heatedCount = (storeData.heatedCount || 0) + 1;
  }

  // Update Daily Shift Tasks
  const daily = storeData.dailyTasksState;
  daily.served += 1;
  if (matchType === 'perfect') daily.perfects += 1;
  if (wasHeated) daily.heated += 1;
  if (activeCombo) daily.combos += 1;
  const claimedTasks = checkAndClaimDailyTasks(storeData);

  const prev = storeData.metCustomers[customer.id] || { count: 0, bestMatch: 'curious' };
  const rank = { curious: 1, warm: 2, perfect: 3 };
  storeData.metCustomers[customer.id] = {
    count: prev.count + 1,
    bestMatch: rank[matchType] > rank[prev.bestMatch] ? matchType : prev.bestMatch
  };

  const newlyUnlocked = checkAndUnlockCurios(storeData);
  const newLevelInfo = getStoreLevelInfo(storeData.totalRevenue);

  // Build thermal receipt
  const receipt = createReceiptRecord({
    receiptNo: storeData.receiptCounter,
    type: 'sale',
    shopTitle: storeData.shopTitle,
    periodLabel: PERIODS[state.currentPeriod].label,
    weatherLabel: WEATHERS[state.weather].label,
    customerName: customer.name,
    itemName: namesJoined,
    lineItems: items.map((it) => {
      const p = getEffectiveItemPrice(it, storeData);
      return {
        name: it.name,
        priceText: p === 0 ? '故事交换' : `¥${p.toFixed(2)}`
      };
    }),
    comboName: activeCombo ? activeCombo.name : '',
    heated: wasHeated,
    bonusText: tipBonus > 0
      ? `+¥${tipBonus.toFixed(2)} (${bonusReasons[0]}${bonusReasons.length > 1 ? `等${bonusReasons.length}项` : ''})`
      : '',
    priceText: `¥${orderTotal.toFixed(2)}`,
    matchLabel: matchLabels[matchType],
    goldStamp: hasUpgrade(storeData, 'gold_stamp')
  });

  storeData.receipts.unshift(receipt);
  if (storeData.receipts.length > 40) storeData.receipts.pop();
  saveStoreData(storeData);

  audioEngine.playCashRegister();
  triggerRevenuePop(orderTotal);
  displayReceipt(receipt);
  updateHeaderAndLedger();
  clearTray();

  // Rotate chalkboard event every 3 orders
  if (storeData.servedCount % 3 === 0) {
    rotateStoreEvent();
  }

  // Priority celebration toasts
  if (newLevelInfo.current.level > prevLevel) {
    showToast(`恭喜升级为「Lv.${newLevelInfo.current.level} ${newLevelInfo.current.title}」！`);
  } else if (claimedTasks.length > 0) {
    const rewardSum = claimedTasks.reduce((s, t) => s + t.reward, 0);
    showToast(`达成今日目标「${claimedTasks[0].label}」，奖金 +¥${rewardSum} 已入账！`);
  } else if (newlyDiscoveredCombo) {
    showToast(`发现隐藏黄金套餐：「${newlyDiscoveredCombo}」(+¥5)`);
  } else if (newlyUnlocked.length > 0) {
    showToast(`神秘特调架解锁新奇物：${newlyUnlocked.join('、')}`);
  } else if (matchType === 'perfect' && !wasAlreadyPerfect) {
    showToast(`${customer.name} 在「留言便签墙」留下了手写便签！`);
  }
}

// ---- Print Daily Business Report Thermal Receipt ----
function printDailyReport() {
  const todayRev = getTodayRevenue(storeData);
  const todayCount = getTodayServed(storeData);
  const levelInfo = getStoreLevelInfo(storeData.totalRevenue || 0);
  storeData.receiptCounter += 1;

  const receipt = createReceiptRecord({
    receiptNo: storeData.receiptCounter,
    type: 'report',
    shopTitle: storeData.shopTitle,
    periodLabel: PERIODS[state.currentPeriod].label,
    weatherLabel: WEATHERS[state.weather].label,
    customerName: storeData.ownerName || '值班店长',
    itemName: '今日营业日报',
    lineItems: [
      { name: '今日接待人次', priceText: `${todayCount} 位` },
      { name: '累计总营业额', priceText: `¥${storeData.totalRevenue || 0}` },
      { name: '黄金套餐发现', priceText: `${storeData.discoveredCombos.length} / ${COMBOS.length}` },
      { name: '累计安静值班', priceText: `${storeData.focusMinutes} 分钟` }
    ],
    priceText: `¥${todayRev.toFixed(2)}`,
    matchLabel: `Lv.${levelInfo.current.level} ${levelInfo.current.title}`,
    goldStamp: hasUpgrade(storeData, 'gold_stamp')
  });

  storeData.receipts.unshift(receipt);
  if (storeData.receipts.length > 40) storeData.receipts.pop();
  saveStoreData(storeData);

  displayReceipt(receipt);
  showToast('已打印今日营业总结小票，可一键保存 PNG！');
}

// ---- Purchase Store Upgrade ----
function buyUpgrade(upgradeId) {
  const up = UPGRADES.find((u) => u.id === upgradeId);
  if (!up || hasUpgrade(storeData, upgradeId)) return;

  if ((storeData.balance || 0) < up.price) {
    showToast(`可用零钱不足（需要 ¥${up.price}，当前 ¥${storeData.balance || 0}）`);
    return;
  }

  storeData.balance -= up.price;
  storeData.ownedUpgrades.push(upgradeId);
  saveStoreData(storeData);

  audioEngine.playCashRegister();
  updateHeaderAndLedger();
  renderAlmanac();
  showToast(`已购置「${up.name}」！效果立即生效`);
}

// ---- Thermal Receipt Display ----
function displayReceipt(receipt) {
  state.currentReceipt = receipt;
  audioEngine.playPrinterSound();

  dom.receiptPlaceholder.classList.add('is-hidden');
  dom.receiptPaperWrap.classList.remove('is-hidden');

  dom.receiptPaper.style.animation = 'none';
  void dom.receiptPaper.offsetHeight;
  dom.receiptPaper.style.animation = '';
  dom.receiptPaper.innerHTML = renderReceiptHTML(receipt);
}

function tearReceipt() {
  state.currentReceipt = null;
  dom.receiptPaperWrap.classList.add('is-hidden');
  dom.receiptPlaceholder.classList.remove('is-hidden');
  showToast('小票已收进「装潢与图鉴 · 历史小票夹」');
}

// ---- Focus Pomodoro Mode ----
function formatMMSS(totalSeconds) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function updateFocusDisplay() {
  dom.focusTimerDisplay.textContent = formatMMSS(state.focusSecondsLeft);
  dom.focusStartBtn.textContent = state.focusRunning ? '暂停值班' : '开始值班';
}

function setFocusPreset(minutes) {
  if (state.focusRunning) stopFocusTimer();
  state.focusPresetMinutes = minutes;
  state.focusSecondsLeft = minutes * 60;
  dom.presetBtns.forEach((b) => {
    b.classList.toggle('is-active', Number(b.dataset.minutes) === minutes);
  });
  updateFocusDisplay();
}

function stopFocusTimer() {
  state.focusRunning = false;
  if (state.focusIntervalId) {
    clearInterval(state.focusIntervalId);
    state.focusIntervalId = null;
  }
  updateFocusDisplay();
}

function toggleFocusTimer() {
  if (state.focusRunning) {
    stopFocusTimer();
    return;
  }

  state.focusRunning = true;
  updateFocusDisplay();

  state.focusIntervalId = setInterval(() => {
    state.focusSecondsLeft -= 1;
    if (state.focusSecondsLeft <= 0) {
      state.focusSecondsLeft = 0;
      stopFocusTimer();
      completeFocusSession(state.focusPresetMinutes);
    } else {
      updateFocusDisplay();
    }
  }, 1000);
}

function completeFocusSession(minutesCompleted) {
  const mins = Math.max(1, Math.round(minutesCompleted));
  const taskNote = dom.focusTaskInput.value.trim() || '安静值班 · 放空充电';

  audioEngine.playFocusComplete();

  storeData.focusMinutes += mins;
  storeData.receiptCounter += 1;

  const receipt = createReceiptRecord({
    receiptNo: storeData.receiptCounter,
    type: 'focus',
    shopTitle: storeData.shopTitle,
    periodLabel: PERIODS[state.currentPeriod].label,
    weatherLabel: WEATHERS[state.weather].label,
    customerName: storeData.ownerName || '值班店长',
    itemName: taskNote,
    priceText: `${mins} 分钟`,
    matchLabel: '★ 值班打卡完成',
    goldStamp: hasUpgrade(storeData, 'gold_stamp')
  });

  storeData.receipts.unshift(receipt);
  if (storeData.receipts.length > 40) storeData.receipts.pop();
  saveStoreData(storeData);

  displayReceipt(receipt);
  updateHeaderAndLedger();
  showToast(`完成 ${mins} 分钟专注值班，已打印打卡小票！`);

  state.focusSecondsLeft = state.focusPresetMinutes * 60;
  updateFocusDisplay();
}

// ---- Almanac, Upgrades, Combos, Notes, Achievements & Settings ----
function renderAlmanac() {
  const metCount = Object.keys(storeData.metCustomers).length;
  const totalCurios = ITEMS.filter((it) => it.isCurio).length;

  dom.almanacBalance.textContent = `¥${storeData.balance || 0}`;
  dom.almanacTotalRevenue.textContent = `¥${storeData.totalRevenue || 0}`;
  dom.almanacTodayRevenue.textContent = `¥${getTodayRevenue(storeData)}`;
  dom.almanacServed.textContent = String(storeData.servedCount);
  dom.almanacCustomers.textContent = `${metCount} / ${CUSTOMERS.length}`;
  dom.almanacCombos.textContent = `${storeData.discoveredCombos.length}/${COMBOS.length}`;
  dom.almanacCurios.textContent = `${storeData.unlockedCurios.length} / ${totalCurios}`;
  dom.almanacFocus.textContent = `${storeData.focusMinutes} min`;

  dom.subtabBtns.forEach((b) => {
    b.classList.toggle('is-active', b.dataset.almanacTab === state.almanacTab);
  });

  if (state.almanacTab === 'upgrades') {
    dom.almanacContent.innerHTML = UPGRADES.map((up) => {
      const owned = hasUpgrade(storeData, up.id);
      const canAfford = (storeData.balance || 0) >= up.price;
      return `
        <article class="almanac-card ${owned ? 'is-owned' : ''}">
          <div class="almanac-card-head">
            <div class="almanac-avatar">${up.icon}</div>
            <div>
              <h3 class="almanac-title">${up.name}</h3>
              <p class="almanac-sub">${up.effect}</p>
            </div>
          </div>
          <p class="almanac-story">${up.desc}</p>
          <div class="almanac-meta-row">
            <span>${owned ? '已安装生效' : `装潢费用 ¥${up.price}`}</span>
            ${owned
              ? '<span class="badge-pill-owned">✓ 已拥有</span>'
              : `<button class="btn-primary btn-sm" data-buy-upgrade="${up.id}" ${canAfford ? '' : 'disabled'}>${canAfford ? `购买 ¥${up.price}` : `还差 ¥${up.price - (storeData.balance || 0)}`}</button>`}
          </div>
        </article>
      `;
    }).join('');

    dom.almanacContent.querySelectorAll('[data-buy-upgrade]').forEach((btn) => {
      btn.addEventListener('click', () => buyUpgrade(btn.dataset.buyUpgrade));
    });
  } else if (state.almanacTab === 'combos') {
    dom.almanacContent.innerHTML = COMBOS.map((combo) => {
      const found = storeData.discoveredCombos.includes(combo.id);
      return `
        <article class="almanac-card ${found ? 'is-owned' : 'is-undiscovered'}">
          <div class="almanac-card-head">
            <div class="almanac-avatar">${found ? '✨' : '?'}</div>
            <div>
              <h3 class="almanac-title">${found ? combo.name : '未发现的黄金套餐'}</h3>
              <p class="almanac-sub">${found ? `组合触发加成 +¥${combo.bonus}` : `搭配线索：${combo.hint}`}</p>
            </div>
          </div>
          <p class="almanac-story">${found ? combo.desc : '试着按线索把两件商品同时放入收银托盘，即可触发隐藏套餐！'}</p>
          <div class="almanac-meta-row">
            <span>${found ? '已收录进套餐菜单' : '待发现'}</span>
            <span>+¥${combo.bonus} 奖金</span>
          </div>
        </article>
      `;
    }).join('');
  } else if (state.almanacTab === 'customers') {
    dom.almanacContent.innerHTML = CUSTOMERS.map((c) => {
      const record = storeData.metCustomers[c.id];
      const periodNames = c.periods.map((p) => PERIODS[p].label).join(' / ');
      if (!record) {
        return `
          <article class="almanac-card is-undiscovered">
            <div class="almanac-card-head">
              <div class="almanac-avatar" aria-hidden="true">?</div>
              <div>
                <h3 class="almanac-title">未邂逅的客人</h3>
                <p class="almanac-sub">常出没时段：${periodNames}</p>
              </div>
            </div>
            <p class="almanac-story">在「${periodNames}」切换窗外天色并摇响门铃，也许就会遇见 TA。</p>
          </article>
        `;
      }

      const matchMap = { perfect: '★★★ 绝配默契', warm: '★★☆ 暖心相熟', curious: '★☆☆ 奇妙初遇' };
      const ch2Unlocked = record.count >= 2 ? ' · 二段故事已解锁' : '';
      return `
        <article class="almanac-card">
          <div class="almanac-card-head">
            <div class="almanac-avatar">${c.portrait}</div>
            <div>
              <h3 class="almanac-title">${c.name}</h3>
              <p class="almanac-sub">${c.role}</p>
            </div>
          </div>
          <p class="almanac-story">${c.bio}</p>
          <div class="almanac-meta-row">
            <span>光顾 ${record.count} 次${ch2Unlocked}</span>
            <span>${matchMap[record.bestMatch]}</span>
          </div>
        </article>
      `;
    }).join('');
  } else if (state.almanacTab === 'items') {
    dom.almanacContent.innerHTML = ITEMS.map((it) => {
      const unlocked = isItemUnlocked(it);
      if (!unlocked) {
        return `
          <article class="almanac-card is-undiscovered">
            <div class="almanac-card-head">
              <div class="almanac-avatar">?</div>
              <div>
                <h3 class="almanac-title">未解锁奇物</h3>
                <p class="almanac-sub">${it.unlockHint}</p>
              </div>
            </div>
          </article>
        `;
      }
      const effPrice = getEffectiveItemPrice(it, storeData);
      return `
        <article class="almanac-card">
          <div class="almanac-card-head">
            <div class="almanac-avatar">${it.icon}</div>
            <div>
              <h3 class="almanac-title">${it.name}</h3>
              <p class="almanac-sub">${effPrice === 0 ? '神秘奇物 · 故事交换' : `当前售价 ¥${effPrice}`}${isDailySpecial(it.id) ? ' · 今日推荐' : ''}${isHeatable(it.id) ? ' · ♨可加热' : ''}</p>
            </div>
          </div>
          <p class="almanac-story">${it.desc}</p>
          <div class="almanac-meta-row">
            <span>${it.tags.map((t) => `#${t}`).join(' ')}</span>
          </div>
        </article>
      `;
    }).join('');
  } else if (state.almanacTab === 'notes') {
    const perfectCustomers = CUSTOMERS.filter((c) => storeData.metCustomers[c.id]?.bestMatch === 'perfect');
    if (perfectCustomers.length === 0) {
      dom.almanacContent.innerHTML = `
        <article class="almanac-card">
          <h3 class="almanac-title">便签墙还在等待第一张留言</h3>
          <p class="almanac-story">在柜台接待客人并达成「★★★ 正中下怀」后，对方会在柜台旁留下一张手写便签。</p>
        </article>
      `;
      return;
    }

    dom.almanacContent.innerHTML = perfectCustomers.map((c) => `
      <article class="sticky-note-card">
        <p class="sticky-note-text">${GUEST_NOTES[c.id] || ''}</p>
        <div class="sticky-note-footer">
          <span>${c.role}</span>
          <span>★★★ 珍藏便签</span>
        </div>
      </article>
    `).join('');
  } else if (state.almanacTab === 'achievements') {
    dom.almanacContent.innerHTML = ACHIEVEMENTS.map((ach) => {
      const done = ach.check(storeData);
      return `
        <article class="almanac-card ${done ? 'is-owned' : 'is-undiscovered'}">
          <div class="almanac-card-head">
            <div class="almanac-avatar">${done ? '★' : '☆'}</div>
            <div>
              <h3 class="almanac-title">${ach.name}</h3>
              <p class="almanac-sub">${done ? '已达成徽章' : '尚未达成'}</p>
            </div>
          </div>
          <p class="almanac-story">${ach.desc}</p>
        </article>
      `;
    }).join('');
  } else if (state.almanacTab === 'settings') {
    dom.almanacContent.innerHTML = `
      <article class="almanac-card">
        <h3 class="almanac-title">自定义门店招牌</h3>
        <p class="almanac-story">修改后将同步显示在页面顶部及每一张打印出的热敏纸小票上。</p>
        <div class="settings-field">
          <label for="inputShopTitle">便利店名称（前缀自带 24H）</label>
          <input type="text" id="inputShopTitle" class="settings-input" maxlength="16" value="${storeData.shopTitle || '街角微光便利店'}" />
        </div>
        <div class="settings-field">
          <label for="inputOwnerName">值班店长昵称</label>
          <input type="text" id="inputOwnerName" class="settings-input" maxlength="12" value="${storeData.ownerName || '值班店长'}" />
        </div>
        <div class="settings-actions">
          <button class="btn-primary btn-sm" id="saveBrandBtn" type="button">保存招牌设置</button>
        </div>
      </article>

      <article class="almanac-card">
        <h3 class="almanac-title">营业存档备份与恢复</h3>
        <p class="almanac-story">所有营业额、装潢、图鉴和小票都保存在本地浏览器。你可以随时导出 JSON 文件备份，或在其他设备导入继续经营。</p>
        <div class="settings-actions">
          <button class="btn-secondary btn-sm" id="exportSaveBtn" type="button">导出存档 JSON</button>
          <button class="btn-ghost btn-sm" id="importSaveBtn" type="button">导入存档 JSON</button>
          <input type="file" id="importSaveFile" accept="application/json" class="sr-only" />
        </div>
      </article>
    `;

    document.getElementById('saveBrandBtn').addEventListener('click', () => {
      const nextTitle = document.getElementById('inputShopTitle').value.trim() || '街角微光便利店';
      const nextOwner = document.getElementById('inputOwnerName').value.trim() || '值班店长';
      storeData.shopTitle = nextTitle;
      storeData.ownerName = nextOwner;
      saveStoreData(storeData);
      syncStoreDecorations();
      showToast(`招牌已更新为「24H ${nextTitle}」`);
    });

    document.getElementById('exportSaveBtn').addEventListener('click', () => {
      exportSaveJSON(storeData);
      showToast('已导出便利店营业存档 JSON');
    });

    const fileInput = document.getElementById('importSaveFile');
    document.getElementById('importSaveBtn').addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          storeData = importSaveJSON(String(reader.result));
          updateHeaderAndLedger();
          renderAlmanac();
          showToast('存档已成功恢复！欢迎回到你的便利店');
        } catch (err) {
          showToast(err.message || '导入失败，请检查文件格式');
        }
      };
      reader.readAsText(file);
    });
  } else {
    if (storeData.receipts.length === 0) {
      dom.almanacContent.innerHTML = `
        <article class="almanac-card">
          <h3 class="almanac-title">小票夹还是空的</h3>
          <p class="almanac-story">招待一位客人、完成专注值班或打印今日营业日报后，热敏纸小票都会收藏在这里。</p>
        </article>
      `;
      return;
    }

    dom.almanacContent.innerHTML = storeData.receipts.map((r, idx) => `
      <article class="almanac-card">
        <div class="almanac-card-head">
          <div>
            <h3 class="almanac-title">${r.type === 'report' ? '今日营业日报' : r.type === 'focus' ? '值班打卡' : r.customerName} · ${r.itemName}</h3>
            <p class="almanac-sub">NO.${r.receiptNo} · ${r.timestamp} · ${r.periodLabel}/${r.weatherLabel}</p>
          </div>
        </div>
        <p class="almanac-story">${r.quote}</p>
        <div class="almanac-meta-row">
          <span>${r.priceText}</span>
          <button class="btn-secondary btn-sm" data-download-idx="${idx}">保存 PNG</button>
        </div>
      </article>
    `).join('');

    dom.almanacContent.querySelectorAll('[data-download-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.downloadIdx);
        const rec = storeData.receipts[idx];
        if (rec) downloadReceiptPNG(rec);
      });
    });
  }
}

// ---- Sound Controls ----
function syncSoundToggleUI() {
  const on = audioEngine.ambientEnabled;
  dom.soundToggle.classList.toggle('is-on', on);
  dom.soundToggle.setAttribute('aria-pressed', String(on));
  dom.soundToggleLabel.textContent = on ? '声音：开' : '声音：关';
}

function toggleAmbientSound() {
  audioEngine.setAmbientEnabled(!audioEngine.ambientEnabled);
  syncSoundToggleUI();
  showToast(audioEngine.ambientEnabled ? '已开启便利店环境音' : '已关闭环境音');
}

// ---- Initialize App ----
function init() {
  const scene = new WindowScene(document.getElementById('sceneCanvas'));
  scene.start();

  updateClockAndPeriod(scene);
  setInterval(() => updateClockAndPeriod(scene), 15000);

  updateHeaderAndLedger();
  renderShelf();
  renderTray();
  updateFocusDisplay();
  syncSoundToggleUI();

  // Interactive storefront glass ripple on tap
  dom.windowStage.addEventListener('click', (e) => {
    if (e.target.closest('button, input, select, .dialogue-box, .idle-card, .focus-panel')) return;
    const rect = dom.windowStage.getBoundingClientRect();
    scene.addRipple(e.clientX - rect.left, e.clientY - rect.top);
  });

  // Maneki-Neko lucky cat Easter egg
  dom.decorManeki.addEventListener('click', () => {
    audioEngine.playLuckyCatChime();
    if (!state.manekiPettedThisTurn) {
      state.manekiPettedThisTurn = true;
      storeData.balance = (storeData.balance || 0) + 1;
      saveStoreData(storeData);
      updateHeaderAndLedger();
      showToast('招财胖橘猫开心晃了晃爪子，零钱盒里多出一枚 ¥1 幸运币！');
    } else {
      showToast('招财胖橘猫正在舒服地打盹～');
    }
  });

  // Mode tabs
  dom.modeTabs.forEach((btn) => {
    btn.addEventListener('click', () => switchMode(btn.dataset.mode));
  });

  dom.openShopShortcutBtn.addEventListener('click', () => switchMode('almanac', 'upgrades'));
  dom.printDailyReportBtn.addEventListener('click', printDailyReport);

  // Environment controls
  dom.periodSelect.addEventListener('change', (e) => {
    state.periodOverride = e.target.value;
    updateClockAndPeriod(scene);
    showToast(`窗外切换为：${PERIODS[state.currentPeriod].label}`);
  });

  dom.clockChip.addEventListener('click', () => {
    const order = ['auto', 'dawn', 'afternoon', 'dusk', 'night', 'predawn'];
    const nextIdx = (order.indexOf(state.periodOverride) + 1) % order.length;
    state.periodOverride = order[nextIdx];
    dom.periodSelect.value = state.periodOverride;
    updateClockAndPeriod(scene);
  });

  dom.weatherSelect.addEventListener('change', (e) => {
    state.weather = e.target.value;
    scene.setState({ weather: state.weather });
    renderTray();
    showToast(`天气切换为：${WEATHERS[state.weather].label}`);
  });

  dom.soundToggle.addEventListener('click', toggleAmbientSound);

  // Counter controls
  dom.ringBellBtn.addEventListener('click', inviteCustomer);
  dom.nextCustomerBtn.addEventListener('click', inviteCustomer);
  dom.checkoutBtn.addEventListener('click', handleCheckout);
  dom.heatTrayBtn.addEventListener('click', handleHeatTray);
  dom.clearTrayBtn.addEventListener('click', clearTray);

  // Shelf tabs
  dom.shelfTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      state.activeShelf = tab.dataset.shelf;
      dom.shelfTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderShelf();
    });
  });

  // Receipt actions
  dom.downloadReceiptBtn.addEventListener('click', () => {
    if (state.currentReceipt) {
      downloadReceiptPNG(state.currentReceipt);
      showToast('已生成高清热敏纸小票 PNG');
    }
  });
  dom.tearReceiptBtn.addEventListener('click', tearReceipt);

  // Focus controls
  dom.presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => setFocusPreset(Number(btn.dataset.minutes)));
  });

  dom.focusStartBtn.addEventListener('click', toggleFocusTimer);
  dom.focusResetBtn.addEventListener('click', () => {
    stopFocusTimer();
    state.focusSecondsLeft = state.focusPresetMinutes * 60;
    updateFocusDisplay();
  });
  dom.focusCompleteEarlyBtn.addEventListener('click', () => {
    const elapsedSeconds = state.focusPresetMinutes * 60 - state.focusSecondsLeft;
    const mins = elapsedSeconds >= 60 ? Math.round(elapsedSeconds / 60) : state.focusPresetMinutes;
    stopFocusTimer();
    completeFocusSession(mins);
  });

  // Ambient volume sliders
  const bindSlider = (el, channel) => {
    el.addEventListener('input', () => {
      if (!audioEngine.ambientEnabled) {
        audioEngine.setAmbientEnabled(true);
        syncSoundToggleUI();
      }
      audioEngine.setVolume(channel, Number(el.value) / 100);
    });
  };
  bindSlider(dom.volRain, 'rain');
  bindSlider(dom.volFridge, 'fridge');
  bindSlider(dom.volWarm, 'warm');
  bindSlider(dom.volMusic, 'music');

  // Almanac subtabs
  dom.subtabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.almanacTab = btn.dataset.almanacTab;
      renderAlmanac();
    });
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (state.mode !== 'counter') return;

    if (e.code === 'Space' && (!state.currentCustomer || state.customerServed)) {
      e.preventDefault();
      inviteCustomer();
    } else if (e.code === 'Enter' && state.currentCustomer && !state.customerServed && state.trayItemIds.length > 0) {
      e.preventDefault();
      handleCheckout();
    }
  });
}

init();
