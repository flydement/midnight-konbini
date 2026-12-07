// ============================================================================
// 24H 街角微光便利店 · Main Application Controller
// ============================================================================

import { PERIODS, WEATHERS, ITEMS, CUSTOMERS } from './data.js';
import { audioEngine } from './audio.js';
import { WindowScene } from './scene.js';
import { loadStoreData, saveStoreData, checkAndUnlockCurios } from './storage.js';
import { createReceiptRecord, renderReceiptHTML, downloadReceiptPNG } from './receipt.js';

// ---- Application State ----
const storeData = loadStoreData();

const state = {
  mode: 'counter',          // 'counter' | 'focus' | 'almanac'
  periodOverride: 'auto',   // 'auto' | 'dawn' | 'afternoon' | 'dusk' | 'night' | 'predawn'
  currentPeriod: 'night',
  weather: 'rain',
  activeShelf: 'hot',
  selectedItemId: null,
  currentCustomer: null,
  customerServed: false,
  currentReceipt: null,
  almanacTab: 'customers',

  // Focus timer
  focusPresetMinutes: 25,
  focusSecondsLeft: 25 * 60,
  focusRunning: false,
  focusIntervalId: null
};

// ---- DOM References ----
const dom = {
  appShell: document.getElementById('appShell'),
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
  trayPrice: document.getElementById('trayPrice'),
  traySlot: document.getElementById('traySlot'),
  checkoutBtn: document.getElementById('checkoutBtn'),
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

  // Almanac
  almanacServed: document.getElementById('almanacServed'),
  almanacCustomers: document.getElementById('almanacCustomers'),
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
  }, 2800);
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

// ---- Header Stats ----
function updateHeaderStats() {
  const metCount = Object.keys(storeData.metCustomers).length;
  dom.statDays.textContent = String(storeData.visitDays.length);
  dom.almanacBadge.textContent = `${metCount}/${CUSTOMERS.length}`;
  dom.focusTotalLabel.textContent = `累计值班 ${storeData.focusMinutes} 分钟`;
}

// ---- Mode Switching ----
function switchMode(mode) {
  state.mode = mode;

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
  }
}

// ---- Goods Shelves ----
function isItemUnlocked(item) {
  if (!item.isCurio) return true;
  return item.unlockedByDefault || storeData.unlockedCurios.includes(item.id);
}

function renderShelf() {
  const shelfItems = ITEMS.filter((it) => it.shelf === state.activeShelf);

  dom.goodsGrid.innerHTML = shelfItems.map((item) => {
    const unlocked = isItemUnlocked(item);
    const isSelected = state.selectedItemId === item.id;
    const priceLabel = item.price === 0 ? '故事交换' : `¥${item.price}`;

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
          <p class="item-desc">${item.unlockHint || '继续招待客人即可发现'}</p>
        </button>
      `;
    }

    return `
      <button class="item-card ${isSelected ? 'is-selected' : ''}" type="button" data-item-id="${item.id}">
        <div class="item-top">
          <div class="item-icon" aria-hidden="true">${item.icon}</div>
          <span class="item-price">${priceLabel}</span>
        </div>
        <h3 class="item-name">${item.name}</h3>
        <p class="item-desc">${item.desc}</p>
        <div class="item-tags">
          ${item.tags.map((t) => `<span class="item-tag">${t}</span>`).join('')}
        </div>
      </button>
    `;
  }).join('');

  dom.goodsGrid.querySelectorAll('.item-card:not(.is-locked)').forEach((card) => {
    card.addEventListener('click', () => selectItem(card.dataset.itemId));
  });
}

function selectItem(itemId) {
  state.selectedItemId = itemId;
  audioEngine.playScanBeep();
  renderShelf();
  renderTray();
}

function clearTray() {
  state.selectedItemId = null;
  renderShelf();
  renderTray();
}

function renderTray() {
  const item = ITEMS.find((it) => it.id === state.selectedItemId);
  if (!item) {
    dom.trayPrice.textContent = '¥0.00';
    dom.traySlot.innerHTML = `<p class="tray-empty">点击左侧货架商品，放入结账托盘</p>`;
    dom.checkoutBtn.disabled = true;
    dom.clearTrayBtn.disabled = true;
    return;
  }

  dom.trayPrice.textContent = item.price === 0 ? '¥0.00' : `¥${item.price.toFixed(2)}`;
  dom.traySlot.innerHTML = `
    <div class="tray-item-preview">
      <div class="item-icon">${item.icon}</div>
      <div class="tray-item-meta">
        <p class="tray-item-name">${item.name}</p>
        <p class="tray-item-sub">${item.desc}</p>
      </div>
    </div>
  `;

  const canCheckout = Boolean(state.currentCustomer && !state.customerServed && state.mode === 'counter');
  dom.checkoutBtn.disabled = !canCheckout;
  dom.checkoutBtn.textContent = state.currentCustomer
    ? (state.customerServed ? '本次已结账' : `扫码结账 · 递给${state.currentCustomer.name}`)
    : '请先摇响门铃迎接客人';
  dom.clearTrayBtn.disabled = false;
}

// ---- Counter Customer Loop ----
function pickNextCustomer() {
  const currentId = state.currentCustomer ? state.currentCustomer.id : null;
  const pool = CUSTOMERS.filter((c) => c.id !== currentId);

  // Prefer customers matching current period, and prioritize unmet ones
  const periodMatches = pool.filter((c) => c.periods.includes(state.currentPeriod));
  const unmetInPeriod = periodMatches.filter((c) => !storeData.metCustomers[c.id]);
  const unmetAny = pool.filter((c) => !storeData.metCustomers[c.id]);

  let candidates = periodMatches;
  if (unmetInPeriod.length > 0) {
    candidates = unmetInPeriod;
  } else if (unmetAny.length > 0 && Math.random() < 0.55) {
    candidates = unmetAny;
  } else if (candidates.length === 0) {
    candidates = pool;
  }

  return candidates[Math.floor(Math.random() * candidates.length)];
}

function inviteCustomer() {
  const customer = pickNextCustomer();
  state.currentCustomer = customer;
  state.customerServed = false;

  audioEngine.playDoorChime();

  dom.idleCounter.classList.add('is-hidden');
  dom.customerStage.classList.remove('is-hidden');
  dom.afterCheckoutActions.classList.add('is-hidden');

  const visitInfo = storeData.metCustomers[customer.id];
  dom.customerPortraitWrap.innerHTML = customer.portrait;
  dom.customerName.textContent = customer.name;
  dom.customerRole.textContent = customer.role;
  dom.customerVisitTag.textContent = visitInfo ? `第 ${visitInfo.count + 1} 次光顾` : '初访客人';

  dom.dialogueText.textContent = customer.request;
  dom.dialogueHints.innerHTML = customer.hints
    .map((h) => `<span class="hint-chip"># ${h}</span>`)
    .join('');

  renderTray();
}

function evaluateMatch(customer, itemId) {
  if (customer.perfectItems.includes(itemId)) return 'perfect';
  if (customer.warmItems.includes(itemId)) return 'warm';
  return 'curious';
}

function handleCheckout() {
  if (!state.currentCustomer || state.customerServed || !state.selectedItemId) return;

  const customer = state.currentCustomer;
  const item = ITEMS.find((it) => it.id === state.selectedItemId);
  if (!item) return;

  const matchType = evaluateMatch(customer, item.id);
  const matchLabels = {
    perfect: '★★★ 正中下怀',
    warm: '★★☆ 暖心合意',
    curious: '★☆☆ 意外惊喜'
  };

  state.customerServed = true;
  dom.dialogueText.textContent = customer.responses[matchType];
  dom.dialogueHints.innerHTML = `<span class="hint-chip">${matchLabels[matchType]} · 递出「${item.name}」</span>`;
  dom.afterCheckoutActions.classList.remove('is-hidden');

  // Update persistent stats
  storeData.servedCount += 1;
  storeData.receiptCounter += 1;
  const prev = storeData.metCustomers[customer.id] || { count: 0, bestMatch: 'curious' };
  const rank = { curious: 1, warm: 2, perfect: 3 };
  storeData.metCustomers[customer.id] = {
    count: prev.count + 1,
    bestMatch: rank[matchType] > rank[prev.bestMatch] ? matchType : prev.bestMatch
  };

  const newlyUnlocked = checkAndUnlockCurios(storeData);

  // Create & print receipt
  const receipt = createReceiptRecord({
    receiptNo: storeData.receiptCounter,
    type: 'sale',
    periodLabel: PERIODS[state.currentPeriod].label,
    weatherLabel: WEATHERS[state.weather].label,
    customerName: customer.name,
    itemName: item.name,
    priceText: item.price === 0 ? '¥0.00 (故事交换)' : `¥${item.price.toFixed(2)}`,
    matchLabel: matchLabels[matchType]
  });

  storeData.receipts.unshift(receipt);
  if (storeData.receipts.length > 30) storeData.receipts.pop();
  saveStoreData(storeData);

  displayReceipt(receipt);
  updateHeaderStats();
  clearTray();

  if (newlyUnlocked.length > 0) {
    showToast(`神秘特调架解锁新奇物：${newlyUnlocked.join('、')}`);
  }
}

// ---- Thermal Receipt Display ----
function displayReceipt(receipt) {
  state.currentReceipt = receipt;
  audioEngine.playPrinterSound();

  dom.receiptPlaceholder.classList.add('is-hidden');
  dom.receiptPaperWrap.classList.remove('is-hidden');

  // Re-trigger print animation
  dom.receiptPaper.style.animation = 'none';
  void dom.receiptPaper.offsetHeight;
  dom.receiptPaper.style.animation = '';
  dom.receiptPaper.innerHTML = renderReceiptHTML(receipt);
}

function tearReceipt() {
  state.currentReceipt = null;
  dom.receiptPaperWrap.classList.add('is-hidden');
  dom.receiptPlaceholder.classList.remove('is-hidden');
  showToast('小票已收进「奇物图鉴 · 历史小票夹」');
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
  if (state.focusRunning) {
    stopFocusTimer();
  }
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
    periodLabel: PERIODS[state.currentPeriod].label,
    weatherLabel: WEATHERS[state.weather].label,
    customerName: '店长本人',
    itemName: taskNote,
    priceText: `${mins} 分钟`,
    matchLabel: '★ 值班打卡完成'
  });

  storeData.receipts.unshift(receipt);
  if (storeData.receipts.length > 30) storeData.receipts.pop();
  saveStoreData(storeData);

  displayReceipt(receipt);
  updateHeaderStats();
  showToast(`完成 ${mins} 分钟专注值班，已打印打卡小票！`);

  // Reset clock to preset for next round
  state.focusSecondsLeft = state.focusPresetMinutes * 60;
  updateFocusDisplay();
}

// ---- Almanac View ----
function renderAlmanac() {
  const metCount = Object.keys(storeData.metCustomers).length;
  dom.almanacServed.textContent = String(storeData.servedCount);
  dom.almanacCustomers.textContent = `${metCount} / ${CUSTOMERS.length}`;
  dom.almanacCurios.textContent = `${storeData.unlockedCurios.length} / 5`;
  dom.almanacFocus.textContent = `${storeData.focusMinutes} min`;

  dom.subtabBtns.forEach((b) => {
    b.classList.toggle('is-active', b.dataset.almanacTab === state.almanacTab);
  });

  if (state.almanacTab === 'customers') {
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
            <span>光顾 ${record.count} 次 · ${periodNames}</span>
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
      return `
        <article class="almanac-card">
          <div class="almanac-card-head">
            <div class="almanac-avatar">${it.icon}</div>
            <div>
              <h3 class="almanac-title">${it.name}</h3>
              <p class="almanac-sub">${it.price === 0 ? '神秘奇物 · 故事交换' : `定价 ¥${it.price}`}</p>
            </div>
          </div>
          <p class="almanac-story">${it.desc}</p>
          <div class="almanac-meta-row">
            <span>${it.tags.map((t) => `#${t}`).join(' ')}</span>
          </div>
        </article>
      `;
    }).join('');
  } else {
    // Receipt archive
    if (storeData.receipts.length === 0) {
      dom.almanacContent.innerHTML = `
        <article class="almanac-card">
          <h3 class="almanac-title">小票夹还是空的</h3>
          <p class="almanac-story">招待一位客人，或完成一次安静值班后，打印出的热敏纸小票都会收藏在这里。</p>
        </article>
      `;
      return;
    }

    dom.almanacContent.innerHTML = storeData.receipts.map((r, idx) => `
      <article class="almanac-card">
        <div class="almanac-card-head">
          <div>
            <h3 class="almanac-title">${r.type === 'focus' ? '值班打卡' : r.customerName} · ${r.itemName}</h3>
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

  updateHeaderStats();
  renderShelf();
  renderTray();
  updateFocusDisplay();
  syncSoundToggleUI();

  // Mode tabs
  dom.modeTabs.forEach((btn) => {
    btn.addEventListener('click', () => switchMode(btn.dataset.mode));
  });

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
    showToast(`天气切换为：${WEATHERS[state.weather].label}`);
  });

  dom.soundToggle.addEventListener('click', toggleAmbientSound);

  // Counter controls
  dom.ringBellBtn.addEventListener('click', inviteCustomer);
  dom.nextCustomerBtn.addEventListener('click', inviteCustomer);
  dom.checkoutBtn.addEventListener('click', handleCheckout);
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

  // Almanac subtabs
  dom.subtabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.almanacTab = btn.dataset.almanacTab;
      renderAlmanac();
    });
  });
}

init();
