// ============================================================================
// 24H 街角微光便利店 · v12 Main Application Controller (Gacha, Auto-Bell & Rich Stories)
// ============================================================================

import {
  PERIODS,
  WEATHERS,
  ITEMS,
  CUSTOMERS,
  UPGRADES,
  SHOP_SUPPLIES,
  STORE_EVENTS,
  COUNTER_EVENTS,
  GUEST_NOTES,
  ACHIEVEMENTS,
  HEATABLE_IDS,
  ICEABLE_IDS,
  COMBOS,
  REVISIT_STORIES,
  CHAPTER3_STORIES,
  CUSTOMER_CHATTER,
  STORY_ARCS,
  SPECIAL_WISHES,
  DAILY_TASKS,
  MAILBOX_LETTERS,
  CAPSULE_CHARMS,
  STORE_THEMES,
  CRAFT_METHODS,
  SECRET_RECIPES,
  CRAFT_POOL_IDS,
  SHELVES
} from './data.js?v=40';
import { audioEngine } from './audio.js?v=40';
import { WindowScene } from './scene.js?v=40';
import {
  todayKey,
  loadStoreData,
  saveStoreData,
  rolloverDailyStateIfNeeded,
  hasUpgrade,
  getEffectiveItemPrice,
  getCustomerBondInfo,
  getTodayRevenue,
  getTodayServed,
  getStoreLevelInfo,
  checkAndClaimDailyTasks,
  checkAndCompleteStoryArcs,
  checkAndUnlockSpecials,
  checkAndClaimAchievements,
  getUnlockedLetters,
  getUnreadLetterCount,
  canClaimDailyLuckyBag,
  claimDailyLuckyBag,
  getFreeGachaLeft,
  spinGachaCapsule,
  getFreeCraftLeft,
  brewSecretRecipe,
  getActiveCommissionInfo,
  advanceCommission,
  claimActiveCommission,
  getFreeCommissionRerollLeft,
  rerollActiveCommission,
  getTodayFortune,
  drawDailyFortune,
  resetStoreData,
  exportSaveJSON,
  importSaveJSON,
  claimMilestoneGift
} from './storage.js?v=40';
import { createExtras } from './extras-ui.js?v=40';
import { createActivities, setTile } from './activities-ui.js?v=40';
import { getWeeklyProgress } from './weekly.js?v=40';
import { NIGHT_THEMES } from './night.js?v=40';
import { CAT_FINDS, getCatTip } from './cat.js?v=40';
import { buyPlannedUpgrades, claimEverything, countClaimables, planUpgrades } from './oneclick.js?v=40';
import { SANDBOX_RULES, isSandboxActive } from './sandbox.js?v=40';
import { LOST_ITEMS } from './lostfound.js?v=40';
import { SONGS } from './jukebox.js?v=40';
import { getDisplayTip } from './display.js?v=40';
import { createPastimes } from './pastimes-ui.js?v=40';
import { createSandbox } from './sandbox-ui.js?v=40';
import { createReceiptRecord, renderReceiptHTML, formatReceiptText, downloadReceiptPNG } from './receipt.js?v=40';

const PET_CUSTOMER_IDS = new Set(['tuanzi', 'huajuan', 'momo', 'bingtang', 'naicha', 'doubao', 'yoyo', 'tangyuan', 'zhima']);

const MAX_TRAY_ITEMS = 3;
let storeData = loadStoreData();
let sceneInstance = null;
let activities = null; // 末班外送、关东煮看火、本周手账
let pastimes = null; // 失物招领、深夜点歌、橱窗陈列
let sandbox = null; // 图鉴里的「沙盒」页
let extras = null; // 今夜营业 + 店猫小满的界面控制器，init() 中创建

const state = {
  mode: 'counter',          // 'counter' | 'focus' | 'almanac'
  periodOverride: 'auto',   // 'auto' | 'dawn' | 'afternoon' | 'dusk' | 'night' | 'predawn'
  currentPeriod: 'night',
  weather: 'rain',
  activeShelf: 'hot',
  shelfFilter: 'all',       // 'all' | 'special' | 'heatable' | 'iceable' | 'rare'
  shelfSearch: '',
  activeEventIndex: Math.floor(Math.random() * STORE_EVENTS.length),
  spotlightItemId: null,
  spotlightOrdersLeft: 3,
  trayItemIds: [],          // Up to 3 item IDs
  trayHeated: false,
  isHeating: false,
  trayIced: false,
  isIcing: false,
  trayBagged: false,
  isBagging: false,
  recentCustomerIds: [],
  invitedCustomerId: null,
  currentCustomerWasInvited: false,
  rushHourLeft: 0,
  guestsSinceRushHour: 0,
  perfectStreak: 0,
  manekiPettedThisTurn: false,
  chattedThisTurn: false,
  currentCustomer: null,
  currentWish: null,
  wishBoosted: false,
  activeCounterEvent: null,
  guestsSinceLastEvent: 0,
  storyChapter: 1,          // 1 | 2 | 3
  customerServed: false,
  currentReceipt: null,
  modalReceipt: null,
  lastDateKey: todayKey(),
  almanacTab: 'overview',
  almanacSearchQuery: '',
  storyAlmanacFilter: 'all',
  comboAlmanacFilter: 'all',
  recipeAlmanacFilter: 'all',
  customerAlmanacFilter: 'all',
  itemAlmanacFilter: 'all',
  achievementAlmanacFilter: 'all',
  receiptFilter: 'all',
  confirmResetPending: false,
  rushActive: false,
  rushStep: 0,
  rushPerfects: 0,
  autoBellTimer: null,
  reactionTimer: null,
  craftSelectedIds: [],
  craftMethodId: 'bake',
  craftLastResult: null,
  craftIngQuery: '',

  // Typewriter timer
  typeTimer: null,
  fullDialogueText: '',

  // Focus timer
  focusPresetMinutes: 25,
  focusMsLeft: 25 * 60000,
  focusRunning: false,
  focusEndAt: null,
  focusIntervalId: null
};

// ---- DOM References ----
const dom = {
  appShell: document.getElementById('appShell'),
  storeTitleText: document.getElementById('storeTitleText'),
  storeLevelTag: document.getElementById('storeLevelTag'),
  statDays: document.getElementById('statDays'),
  almanacBadge: document.getElementById('almanacBadge'),
  upgradeReadyDot: document.getElementById('upgradeReadyDot'),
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
  decorNeonSign: document.getElementById('decorNeonSign'),
  decorManeki: document.getElementById('decorManeki'),
  decorAwningLights: document.getElementById('decorAwningLights'),
  decorWindChime: document.getElementById('decorWindChime'),
  decorMailbox: document.getElementById('decorMailbox'),
  decorGachaMachine: document.getElementById('decorGachaMachine'),
  decorJukebox: document.getElementById('decorJukebox'),
  decorSucculents: document.getElementById('decorSucculents'),
  decorStainedGlassLamp: document.getElementById('decorStainedGlassLamp'),
  decorAuroraCurtain: document.getElementById('decorAuroraCurtain'),
  decorShojiScreen: document.getElementById('decorShojiScreen'),
  decorOmikujiBox: document.getElementById('decorOmikujiBox'),
  decorNorenCurtain: document.getElementById('decorNorenCurtain'),
  decorVinylWall: document.getElementById('decorVinylWall'),
  decorNeonOpen: document.getElementById('decorNeonOpen'),
  decorCatCushion: document.getElementById('decorCatCushion'),
  themeToggleBtn: document.getElementById('themeToggleBtn'),
  compactDecorBtn: document.getElementById('compactDecorBtn'),
  milestoneGiftBtn: document.getElementById('milestoneGiftBtn'),
  spotlightBtn: document.getElementById('spotlightBtn'),
  checkoutFloatLayer: document.getElementById('checkoutFloatLayer'),
  counterLiveStrip: document.getElementById('counterLiveStrip'),
  rushHourBadge: document.getElementById('rushHourBadge'),
  inviteQueueBadge: document.getElementById('inviteQueueBadge'),
  inviteQueueText: document.getElementById('inviteQueueText'),
  cancelInviteBtn: document.getElementById('cancelInviteBtn'),

  // Ledger bar
  todayRevenueVal: document.getElementById('todayRevenueVal'),
  totalRevenueVal: document.getElementById('totalRevenueVal'),
  balanceVal: document.getElementById('balanceVal'),
  levelProgressText: document.getElementById('levelProgressText'),
  levelBarFill: document.getElementById('levelBarFill'),
  printDailyReportBtn: document.getElementById('printDailyReportBtn'),

  // Chalkboard Event, Active Buffs & Daily Tasks
  eventTitle: document.getElementById('eventTitle'),
  eventDesc: document.getElementById('eventDesc'),
  craftLabBtn: document.getElementById('craftLabBtn'),
  gachaOpenBtn: document.getElementById('gachaOpenBtn'),
  fortuneBtn: document.getElementById('fortuneBtn'),
  dailyLuckyBagBtn: document.getElementById('dailyLuckyBagBtn'),
  rushChallengeBtn: document.getElementById('rushChallengeBtn'),
  openShopShortcutBtn: document.getElementById('openShopShortcutBtn'),
  activeBuffsStrip: document.getElementById('activeBuffsStrip'),
  commissionBar: document.getElementById('commissionBar'),
  dailyTasksStrip: document.getElementById('dailyTasksStrip'),

  // Counter & Random Micro-Events
  idleCounter: document.getElementById('idleCounter'),
  ambientWhisper: document.getElementById('ambientWhisper'),
  ringBellBtn: document.getElementById('ringBellBtn'),
  eventStage: document.getElementById('eventStage'),
  counterEventKicker: document.getElementById('counterEventKicker'),
  counterEventTitle: document.getElementById('counterEventTitle'),
  counterEventDesc: document.getElementById('counterEventDesc'),
  counterEventChoices: document.getElementById('counterEventChoices'),
  counterEventOutcome: document.getElementById('counterEventOutcome'),
  counterEventOutcomeText: document.getElementById('counterEventOutcomeText'),
  eventContinueBtn: document.getElementById('eventContinueBtn'),
  customerStage: document.getElementById('customerStage'),
  customerReactionBubble: document.getElementById('customerReactionBubble'),
  customerPortraitWrap: document.getElementById('customerPortraitWrap'),
  customerName: document.getElementById('customerName'),
  customerRole: document.getElementById('customerRole'),
  customerBondTag: document.getElementById('customerBondTag'),
  streakBadge: document.getElementById('streakBadge'),
  customerVisitTag: document.getElementById('customerVisitTag'),
  dialogueBox: document.querySelector('.dialogue-box'),
  dialogueText: document.getElementById('dialogueText'),
  chatterNote: document.getElementById('chatterNote'),
  chatterBtn: document.getElementById('chatterBtn'),
  dialogueHints: document.getElementById('dialogueHints'),
  afterCheckoutActions: document.getElementById('afterCheckoutActions'),
  autoBellToggleBtn: document.getElementById('autoBellToggleBtn'),
  nextCustomerBtn: document.getElementById('nextCustomerBtn'),

  // Shelves & Register
  shelfTabs: document.querySelectorAll('.shelf-tab'),
  filterChips: document.querySelectorAll('.filter-chip'),
  shelfSearchInput: document.getElementById('shelfSearchInput'),
  goodsGrid: document.getElementById('goodsGrid'),
  trayCount: document.getElementById('trayCount'),
  trayPrice: document.getElementById('trayPrice'),
  revenuePop: document.getElementById('revenuePop'),
  smartMatchBtn: document.getElementById('smartMatchBtn'),
  quickComboBtn: document.getElementById('quickComboBtn'),
  quickComboPanel: document.getElementById('quickComboPanel'),
  comboPreviewBanner: document.getElementById('comboPreviewBanner'),
  registerBonusHints: document.getElementById('registerBonusHints'),
  traySlot: document.getElementById('traySlot'),
  checkoutBtn: document.getElementById('checkoutBtn'),
  heatTrayBtn: document.getElementById('heatTrayBtn'),
  iceTrayBtn: document.getElementById('iceTrayBtn'),
  bagTrayBtn: document.getElementById('bagTrayBtn'),
  clearTrayBtn: document.getElementById('clearTrayBtn'),

  // Receipt Printer
  receiptPlaceholder: document.getElementById('receiptPlaceholder'),
  receiptPaperWrap: document.getElementById('receiptPaperWrap'),
  receiptPaper: document.getElementById('receiptPaper'),
  downloadReceiptBtn: document.getElementById('downloadReceiptBtn'),
  copyReceiptBtn: document.getElementById('copyReceiptBtn'),
  tearReceiptBtn: document.getElementById('tearReceiptBtn'),
  registerScreen: document.querySelector('.register-screen'),
  printerStampBadge: document.getElementById('printerStampBadge'),

  // Mobile Dock & Receipt Modal
  mobileDock: document.getElementById('mobileDock'),
  mobileDockTray: document.getElementById('mobileDockTray'),
  mobileDockCount: document.getElementById('mobileDockCount'),
  mobileDockPrice: document.getElementById('mobileDockPrice'),
  mobileDockSub: document.getElementById('mobileDockSub'),
  mobileSmartMatchBtn: document.getElementById('mobileSmartMatchBtn'),
  mobileComboBtn: document.getElementById('mobileComboBtn'),
  mobileHeatBtn: document.getElementById('mobileHeatBtn'),
  mobileIceBtn: document.getElementById('mobileIceBtn'),
  mobileBagBtn: document.getElementById('mobileBagBtn'),
  mobileReceiptBtn: document.getElementById('mobileReceiptBtn'),
  mobileMainBtn: document.getElementById('mobileMainBtn'),
  mobileScrollTopBtn: document.getElementById('mobileScrollTopBtn'),

  receiptModal: document.getElementById('receiptModal'),
  receiptModalBackdrop: document.getElementById('receiptModalBackdrop'),
  closeReceiptModalBtn: document.getElementById('closeReceiptModalBtn'),
  modalReceiptPaper: document.getElementById('modalReceiptPaper'),
  modalDownloadReceiptBtn: document.getElementById('modalDownloadReceiptBtn'),
  modalCopyReceiptBtn: document.getElementById('modalCopyReceiptBtn'),

  gachaModal: document.getElementById('gachaModal'),
  gachaModalBackdrop: document.getElementById('gachaModalBackdrop'),
  closeGachaModalBtn: document.getElementById('closeGachaModalBtn'),
  gachaFreeInfo: document.getElementById('gachaFreeInfo'),
  gachaResultBox: document.getElementById('gachaResultBox'),
  spinGachaBtn: document.getElementById('spinGachaBtn'),
  gachaCollectionCount: document.getElementById('gachaCollectionCount'),
  gachaCharmGrid: document.getElementById('gachaCharmGrid'),
  comboModal: document.getElementById('comboModal'),
  comboModalBackdrop: document.getElementById('comboModalBackdrop'),
  closeComboModalBtn: document.getElementById('closeComboModalBtn'),
  comboModalBody: document.getElementById('comboModalBody'),

  nightModal: document.getElementById('nightModal'),
  catModal: document.getElementById('catModal'),
  claimModal: document.getElementById('claimModal'),
  claimModalBody: document.getElementById('claimModalBody'),
  claimAllBtn: document.getElementById('claimAllBtn'),
  openSandboxBtn: document.getElementById('openSandboxBtn'),
  updateBar: document.getElementById('updateBar'),
  oneServeBtn: document.getElementById('oneServeBtn'),
  tenServeBtn: document.getElementById('tenServeBtn'),
  mobileServeBtn: document.getElementById('mobileServeBtn'),
  deliveryModal: document.getElementById('deliveryModal'),
  simmerModal: document.getElementById('simmerModal'),
  almanacOverview: document.getElementById('almanacOverview'),
  playRecords: document.getElementById('playRecords'),
  mobileDockInfo: document.getElementById('mobileDockInfo'),
  boardToggle: document.getElementById('boardToggle'),
  boardDetails: document.getElementById('boardDetails'),

  craftModal: document.getElementById('craftModal'),
  craftModalBackdrop: document.getElementById('craftModalBackdrop'),
  closeCraftModalBtn: document.getElementById('closeCraftModalBtn'),
  craftFreeInfo: document.getElementById('craftFreeInfo'),
  craftActiveDishBanner: document.getElementById('craftActiveDishBanner'),
  craftSlotA: document.getElementById('craftSlotA'),
  craftSlotB: document.getElementById('craftSlotB'),
  craftMethodRow: document.getElementById('craftMethodRow'),
  craftBrewBtn: document.getElementById('craftBrewBtn'),
  craftHintBtn: document.getElementById('craftHintBtn'),
  craftPoolTip: document.getElementById('craftPoolTip'),
  craftIngSearch: document.getElementById('craftIngSearch'),
  craftResultBox: document.getElementById('craftResultBox'),
  craftIngGrid: document.getElementById('craftIngGrid'),
  craftRecipeCount: document.getElementById('craftRecipeCount'),
  craftRecipeGrid: document.getElementById('craftRecipeGrid'),

  // Focus
  focusStatus: document.getElementById('focusStatus'),
  focusProgress: document.getElementById('focusProgress'),
  focusDetail: document.getElementById('focusDetail'),
  focusViewBtn: document.getElementById('focusViewBtn'),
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
  radioStationRow: document.getElementById('radioStationRow'),
  radioPills: document.querySelectorAll('.radio-pill'),

  // Almanac
  almanacBalance: document.getElementById('almanacBalance'),
  almanacTotalRevenue: document.getElementById('almanacTotalRevenue'),
  almanacTodayRevenue: document.getElementById('almanacTodayRevenue'),
  almanacServed: document.getElementById('almanacServed'),
  almanacCustomers: document.getElementById('almanacCustomers'),
  almanacCombos: document.getElementById('almanacCombos'),
  almanacCurios: document.getElementById('almanacCurios'),
  almanacFocus: document.getElementById('almanacFocus'),
  almanacCompletionCard: document.getElementById('almanacCompletionCard'),
  revenueChartCard: document.getElementById('revenueChartCard'),
  subtabBtns: document.querySelectorAll('.subtab-btn'),
  mailboxBadge: document.getElementById('mailboxBadge'),
  almanacSearchBar: document.getElementById('almanacSearchBar'),
  almanacSearchInput: document.getElementById('almanacSearchInput'),
  almanacSearchClear: document.getElementById('almanacSearchClear'),
  almanacContent: document.getElementById('almanacContent'),

  toast: document.getElementById('toast')
};

function isMobileViewport() {
  return window.innerWidth <= 960;
}

function triggerHaptic(pattern = 10) {
  if (storeData?.hapticsEnabled === false) return;
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try { navigator.vibrate(pattern); } catch {}
  }
}

function syncMixerFromStore() {
  const savedMix = storeData.mixerVolumes || { rain: 55, fridge: 35, warm: 25, music: 45 };
  const apply = (el, channel, val) => {
    if (!el) return;
    if (channel !== 'music' || hasUpgrade(storeData, 'jukebox')) {
      el.value = String(val);
      audioEngine.setVolume(channel, val / 100);
    }
  };
  apply(dom.volRain, 'rain', savedMix.rain);
  apply(dom.volFridge, 'fridge', savedMix.fridge);
  apply(dom.volWarm, 'warm', savedMix.warm);
  apply(dom.volMusic, 'music', savedMix.music);
}

// ---- Toast Helper ----
let toastTimer = null;
function showToast(message) {
  dom.toast.textContent = message;
  dom.toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    dom.toast.classList.remove('is-visible');
  }, 3300);
}

// ---- Gentle Dialogue Typewriter ----
function finishTypewriter() {
  if (state.typeTimer) {
    clearInterval(state.typeTimer);
    state.typeTimer = null;
    dom.dialogueText.textContent = state.fullDialogueText;
  }
}

function setDialogueTextAnimated(text) {
  if (state.typeTimer) {
    clearInterval(state.typeTimer);
    state.typeTimer = null;
  }
  state.fullDialogueText = text;
  const chars = Array.from(text);
  if (chars.length <= 8) {
    dom.dialogueText.textContent = text;
    return;
  }
  let idx = 0;
  dom.dialogueText.textContent = '';
  state.typeTimer = setInterval(() => {
    idx += 2;
    if (idx >= chars.length) {
      dom.dialogueText.textContent = text;
      clearInterval(state.typeTimer);
      state.typeTimer = null;
    } else {
      dom.dialogueText.textContent = chars.slice(0, idx).join('');
    }
  }, 24);
}

// ---- Unified Modal Scroll Lock & Receipt Modal Sheet ----
let modalOpener = null;
function getOpenModal() {
  return [dom.receiptModal, dom.gachaModal, dom.comboModal, dom.craftModal, dom.nightModal, dom.catModal, dom.deliveryModal, dom.simmerModal, dom.claimModal, ...(pastimes?.modals || [])].find(
    (el) => el && !el.classList.contains('is-hidden')
  );
}

function closeModal(modal) {
  if (modal === dom.receiptModal) closeReceiptModal();
  else if (modal === dom.gachaModal) closeGachaModal();
  else if (modal === dom.craftModal) closeCraftModal();
  else if (modal === dom.comboModal) closeComboModal();
  else if (modal === dom.nightModal) extras.closeNight();
  else if (modal === dom.catModal) extras.closeCat();
  else if (modal === dom.claimModal) closeClaimModal();
  else if (pastimes.modals.includes(modal)) pastimes.close(modal);
  else activities.close(modal);
}

function syncModalScrollLock() {
  const wasOpen = document.body.classList.contains('modal-open');
  const modal = getOpenModal();
  document.body.classList.toggle('modal-open', Boolean(modal));
  if (modal && !wasOpen) {
    // Move focus into the sheet; only keyboard users get it handed back on close
    const active = document.activeElement;
    modalOpener = active?.matches?.(':focus-visible') ? active : null;
    const sheet = modal.querySelector('.receipt-modal-sheet');
    sheet.tabIndex = -1;
    sheet.focus({ preventScroll: true });
  } else if (!modal && wasOpen) {
    document.activeElement?.blur?.();
    if (modalOpener?.isConnected) modalOpener.focus({ preventScroll: true });
    modalOpener = null;
  }
}

function openReceiptModal(receipt) {
  if (!receipt) return;
  state.modalReceipt = receipt;
  dom.modalReceiptPaper.innerHTML = renderReceiptHTML(receipt);
  dom.receiptModal.classList.remove('is-hidden');
  syncModalScrollLock();
}

function closeReceiptModal() {
  dom.receiptModal.classList.add('is-hidden');
  syncModalScrollLock();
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

  extras?.syncCat();

  const today = todayKey();
  if (today !== state.lastDateKey) {
    state.lastDateKey = today;
    if (rolloverDailyStateIfNeeded(storeData)) {
      syncFortuneUI();
      syncCraftButton();
      renderCommissionBar();
      updateHeaderAndLedger();
      renderShelf();
      renderTray();
      if (state.mode === 'almanac') renderAlmanac();
      showToast('🌙 午夜钟声响起，新的一天营业目标、今日推荐、免费研味与街角福袋已刷新！');
    }
  }
}

// ---- Active Chalkboard Event, Supply Buffs & Daily Tasks ----
function getActiveEvent() {
  return STORE_EVENTS[state.activeEventIndex % STORE_EVENTS.length];
}

function escapeAttr(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderActiveBuffs() {
  const b = storeData.activeBuffs || {};
  const pills = [];
  if (storeData.activeCraftDish) {
    pills.push(`🧪 店长手作特调：${storeData.activeCraftDish.icon} ${storeData.activeCraftDish.name} (+¥${storeData.activeCraftDish.bonus})`);
  }
  const rules = [
    storeData.sandbox.rate > 1 ? `实收 ×${storeData.sandbox.rate}` : '',
    ...SANDBOX_RULES.filter((r) => storeData.sandbox[r.id]).map((r) => r.label)
  ].filter(Boolean);
  if (rules.length > 0) pills.push(`🧰 沙盒：${rules.join(' · ')}`);
  if (b.signboard > 0) pills.push(`🪧 招客立牌 · 剩余 ${b.signboard} 位`);
  if (b.dashi_pack > 0) pills.push(`🍲 秘制高汤 +30% · 剩余 ${b.dashi_pack} 单`);
  if (b.gift_bag > 0) pills.push(`🎁 暖光礼袋 +¥4 · 剩余 ${b.gift_bag} 单`);
  if (b.lucky_bell > 0) pills.push(`🎐 祈愿风铃(心愿×2) · 剩余 ${b.lucky_bell} 位`);
  if (b.event_tip_bonus > 0) pills.push(`✨ 街角口碑 +¥4 · 剩余 ${b.event_tip_bonus} 单`);
  if (b.event_double_tip > 0) pills.push(`🕯 奇遇双倍小费 ×${b.event_double_tip}`);
  if (b.viral_double > 0) pills.push(`📸 姜糖爆款推荐：双倍小费 ×${b.viral_double}`);

  if (pills.length === 0) {
    dom.activeBuffsStrip.classList.add('is-hidden');
    dom.activeBuffsStrip.innerHTML = '';
  } else {
    dom.activeBuffsStrip.classList.remove('is-hidden');
    dom.activeBuffsStrip.innerHTML = pills.map((p) => `<span class="buff-pill">${p}</span>`).join('');
  }
}

// 消耗一份补给；沙盒开了「补给不消耗」就只生效不扣
function spendBuff(key) {
  if (!storeData.sandbox.keepBuffs) storeData.activeBuffs[key] -= 1;
}

const prepDelay = (ms) => (storeData.sandbox.instant ? 0 : ms);

function hideCustomerReaction() {
  if (state.reactionTimer) {
    clearTimeout(state.reactionTimer);
    state.reactionTimer = null;
  }
  if (dom.customerReactionBubble) {
    dom.customerReactionBubble.classList.add('is-hidden');
  }
}

function showCustomerReaction(text, durationMs = 2600) {
  if (!dom.customerReactionBubble || !state.currentCustomer) return;
  if (state.reactionTimer) {
    clearTimeout(state.reactionTimer);
    state.reactionTimer = null;
  }
  dom.customerReactionBubble.textContent = text;
  dom.customerReactionBubble.classList.remove('is-hidden');
  state.reactionTimer = setTimeout(() => {
    state.reactionTimer = null;
    if (dom.customerReactionBubble) {
      dom.customerReactionBubble.classList.add('is-hidden');
    }
  }, durationMs);
}

function renderCommissionBar() {
  if (!dom.commissionBar) return;
  const info = getActiveCommissionInfo(storeData);
  const { spec, goals, allDone } = info;
  const freeReroll = getFreeCommissionRerollLeft(storeData);
  dom.commissionBar.classList.toggle('is-ready', allDone);
  dom.commissionBar.innerHTML = `
    <div class="commission-left">
      <span class="commission-title">${spec.icon} 街角团单 · ${spec.title}</span>
      <div class="commission-goals">
        ${goals.map((g) => `
          <span class="commission-goal-pill ${g.done ? 'is-done' : ''}">
            ${g.done ? '✓' : '○'} ${g.label} (${g.current}/${g.target})
          </span>
        `).join('')}
      </div>
    </div>
    <div class="commission-right">
      ${allDone
        ? `<button class="commission-claim-btn" type="button" data-claim-commission="1">🎁 领团单奖金 (${spec.rewardLabel})</button>`
        : `<span class="commission-reward-tag">赏金 ${spec.rewardLabel}</span>
           <button class="commission-reroll-btn" type="button" data-reroll-commission="1" title="切换下一笔街角团单（每日免费 1 次，之后 ¥8）">↻ ${freeReroll > 0 ? '免费换单' : '换单 ¥8'}</button>`}
    </div>
  `;
}

function handleRerollCommission() {
  const res = rerollActiveCommission(storeData);
  if (!res.ok) {
    showToast(res.reason || '当前无法换单');
    return;
  }
  audioEngine.playScanBeep();
  updateHeaderAndLedger();
  showToast(`↻ 已切换新团单：「${res.nextSpec.icon} ${res.nextSpec.title}」(${res.nextSpec.rewardLabel})${res.usedFree ? '（使用今日免费换单）' : '（-¥8）'}`);
}

function handleClaimCommission() {
  const res = claimActiveCommission(storeData);
  if (!res.ok) return;
  if (res.rushOrders > 0) {
    state.rushHourLeft = (state.rushHourLeft || 0) + res.rushOrders;
    syncCounterLiveStrip();
  }
  const earnedAch = checkNewAchievements(false);
  saveStoreData(storeData);
  audioEngine.playCraftChime();
  updateHeaderAndLedger();
  renderShelf();
  renderTray();
  if (state.mode === 'almanac') renderAlmanac();

  const stampExtra = res.stampBonus > 0 ? ` +¥${res.stampBonus} 火漆印章谢礼` : '';
  if (earnedAch.length > 0) {
    showToast(`📋 团单「${res.claimedSpec.title}」已交付 (${res.claimedSpec.rewardLabel}${stampExtra})，并解锁成就「${earnedAch[0].name}」+¥15！`);
  } else {
    showToast(`📋 团单「${res.claimedSpec.title}」交付成功！获得 ${res.claimedSpec.rewardLabel}${stampExtra}，新团单「${res.nextSpec.title}」已接单！`);
  }
}

function renderChalkboardAndTasks() {
  const ev = getActiveEvent();
  dom.eventTitle.textContent = ev.title;
  dom.eventDesc.textContent = ev.desc;
  if (dom.dailyLuckyBagBtn) {
    dom.dailyLuckyBagBtn.classList.toggle('is-hidden', !canClaimDailyLuckyBag(storeData));
  }
  renderActiveBuffs();
  renderCommissionBar();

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
  syncBoardToggle();
  syncClaimAllButton();
}

// 今日手账：小目标与团单的折叠面板。手机默认收起，把货架让到首屏
function isBoardOpen() {
  return typeof storeData.boardOpen === 'boolean' ? storeData.boardOpen : !isMobileViewport();
}

function syncBoardToggle() {
  const open = isBoardOpen();
  const { goals, allDone } = getActiveCommissionInfo(storeData);
  const claimed = storeData.dailyTasksState?.claimedIds?.length || 0;
  const weekly = getWeeklyProgress(storeData);
  const weeklyReady = weekly.some((g) => g.done && !g.claimed);
  dom.boardDetails.classList.toggle('is-hidden', !open);
  dom.boardToggle.setAttribute('aria-expanded', String(open));
  dom.boardToggle.classList.toggle('is-ready', allDone || weeklyReady);
  dom.boardToggle.textContent = allDone
    ? '团单完成，可领奖'
    : weeklyReady ? '本周手账可领奖' : `今日手账 ${claimed}/${DAILY_TASKS.length} · 团单 ${goals.filter((g) => g.done).length}/${goals.length}`;
}

function toggleBoard() {
  storeData.boardOpen = !isBoardOpen();
  saveStoreData(storeData);
  syncBoardToggle();
}

function handleClaimLuckyBag() {
  const msg = claimDailyLuckyBag(storeData);
  if (!msg) return;
  audioEngine.playLuckyBagChime();
  updateHeaderAndLedger();
  renderTray();
  showToast(msg);
}

function checkNewAchievements(showOwnToast = true) {
  const earned = checkAndClaimAchievements(storeData);
  if (earned.length === 0) return earned;
  saveStoreData(storeData);
  audioEngine.playAchievementChime();
  if (showOwnToast) {
    const bonusTotal = earned.length * 15;
    showToast(`🏆 解锁成就「${earned[0].name}」${earned.length > 1 ? `等 ${earned.length} 枚` : ''}，奖金 +¥${bonusTotal}！`);
  }
  return earned;
}

function rotateStoreEvent() {
  state.activeEventIndex = (state.activeEventIndex + 1) % STORE_EVENTS.length;
  renderChalkboardAndTasks();
}

// ---- Mobile Compact Decor Mode ----
function syncCompactDecorUI() {
  const compact = Boolean(storeData.compactDecor);
  if (dom.windowStage) {
    dom.windowStage.classList.toggle('is-compact-decor', compact);
  }
  if (dom.compactDecorBtn) {
    dom.compactDecorBtn.textContent = compact ? '✨ 简约橱窗' : '🏮 完整装潢';
    dom.compactDecorBtn.setAttribute('aria-pressed', String(compact));
    dom.compactDecorBtn.classList.toggle('is-on', compact);
  }
}

function toggleCompactDecor() {
  storeData.compactDecor = !storeData.compactDecor;
  saveStoreData(storeData);
  syncCompactDecorUI();
  showToast(storeData.compactDecor ? '✨ 已开启移动端简约橱窗（隐藏角落装饰，保留全部增益）' : '🏮 已恢复完整橱窗装潢');
}

// ---- Sync Storefront Decorations & Custom Brand ----
function syncStoreDecorations() {
  const title = storeData.shopTitle || '街角微光便利店';
  dom.storeTitleText.textContent = title;
  updateFocusTitle();

  const hasLanterns = hasUpgrade(storeData, 'lanterns');
  const hasManeki = hasUpgrade(storeData, 'maneki_neko');
  const hasNeon = hasUpgrade(storeData, 'neon_cat_sign');
  const hasCopperPot = hasUpgrade(storeData, 'copper_pot');
  const hasPastryCase = hasUpgrade(storeData, 'pastry_case');
  const hasIceMaker = hasUpgrade(storeData, 'ice_maker');
  const hasGoldStamp = hasUpgrade(storeData, 'gold_stamp');
  const hasStarProjector = hasUpgrade(storeData, 'star_projector');
  const hasAwningLights = hasUpgrade(storeData, 'warm_awning_lights');
  const hasWindowPlants = hasUpgrade(storeData, 'window_succulents');
  const hasWindChime = hasUpgrade(storeData, 'hanging_windchime');
  const hasGachaMachine = hasUpgrade(storeData, 'retro_gacha');
  const hasBrassMailbox = hasUpgrade(storeData, 'brass_mailbox');
  const hasStainedLamp = hasUpgrade(storeData, 'stained_glass_lamp');
  const hasAuroraCurtain = hasUpgrade(storeData, 'aurora_curtain');
  const hasShojiScreen = hasUpgrade(storeData, 'shoji_screen');
  const hasOmikujiBox = hasUpgrade(storeData, 'lucky_omikuji_box');
  const hasNorenCurtain = hasUpgrade(storeData, 'noren_curtain');
  const hasVinylWall = hasUpgrade(storeData, 'music_vinyl_wall');
  const hasNeonOpen = hasUpgrade(storeData, 'neon_open_sign');
  const hasCatCushion = hasUpgrade(storeData, 'cat_bed_cushion');

  dom.decorLanterns.classList.toggle('is-hidden', !hasLanterns);
  dom.decorManeki.classList.toggle('is-hidden', !hasManeki);
  dom.decorNeonSign.classList.toggle('is-hidden', !hasNeon);
  if (dom.decorAwningLights) dom.decorAwningLights.classList.toggle('is-hidden', !hasAwningLights);
  if (dom.decorWindChime) dom.decorWindChime.classList.toggle('is-hidden', !hasWindChime);
  if (dom.decorMailbox) dom.decorMailbox.classList.toggle('is-hidden', !hasBrassMailbox);
  if (dom.decorGachaMachine) dom.decorGachaMachine.classList.toggle('is-hidden', !hasGachaMachine);
  if (dom.decorSucculents) dom.decorSucculents.classList.toggle('is-hidden', !hasWindowPlants);
  if (dom.decorStainedGlassLamp) dom.decorStainedGlassLamp.classList.toggle('is-hidden', !hasStainedLamp);
  if (dom.decorAuroraCurtain) dom.decorAuroraCurtain.classList.toggle('is-hidden', !hasAuroraCurtain);
  if (dom.decorShojiScreen) dom.decorShojiScreen.classList.toggle('is-hidden', !hasShojiScreen);
  if (dom.decorOmikujiBox) dom.decorOmikujiBox.classList.toggle('is-hidden', !hasOmikujiBox);
  if (dom.decorNorenCurtain) dom.decorNorenCurtain.classList.toggle('is-hidden', !hasNorenCurtain);
  if (dom.decorVinylWall) dom.decorVinylWall.classList.toggle('is-hidden', !hasVinylWall);
  if (dom.decorNeonOpen) dom.decorNeonOpen.classList.toggle('is-hidden', !hasNeonOpen);
  if (dom.decorCatCushion) dom.decorCatCushion.classList.toggle('is-hidden', !hasCatCushion);
  if (dom.printerStampBadge) dom.printerStampBadge.classList.toggle('is-hidden', !hasGoldStamp);
  if (dom.shelfTabs) {
    const shelfUpgradeMap = { hot: hasCopperPot, bakery: hasPastryCase, cold: hasIceMaker };
    dom.shelfTabs.forEach((tab) => {
      const key = tab.dataset.shelf;
      if (key in shelfUpgradeMap) {
        tab.classList.toggle('is-upgraded', Boolean(shelfUpgradeMap[key]));
      }
    });
  }
  // Reserve clean top sky clearance on mobile when top decorations are active
  dom.windowStage.classList.toggle('has-top-decor', hasLanterns || hasManeki || hasNeon || hasWindChime || hasAwningLights || hasGachaMachine || hasBrassMailbox || hasStainedLamp || hasAuroraCurtain || hasShojiScreen || hasOmikujiBox || hasNorenCurtain || hasVinylWall || hasNeonOpen || hasCatCushion || hasUpgrade(storeData, 'jukebox'));
  syncCompactDecorUI();
  syncStoreTheme();

  if (sceneInstance) {
    sceneInstance.setState({
      hasNeonSign: hasNeon,
      hasCopperPot,
      hasStarProjector,
      hasAwningLights
    });
  }

  const canBuyUpgrade = UPGRADES.some(
    (u) => !hasUpgrade(storeData, u.id) && (storeData.balance || 0) >= u.price
  );
  const unreadLetters = getUnreadLetterCount(storeData);
  dom.upgradeReadyDot.classList.toggle('is-hidden', !canBuyUpgrade && unreadLetters === 0);

  const hasJukebox = hasUpgrade(storeData, 'jukebox');
  if (dom.decorJukebox) {
    dom.decorJukebox.classList.toggle('is-hidden', !hasJukebox);
    dom.decorJukebox.classList.toggle('is-playing', hasJukebox && audioEngine.ambientEnabled);
  }
  dom.volMusic.disabled = !hasJukebox;
  dom.volMusicLabel.textContent = hasJukebox ? '深夜电台和弦' : '深夜电台 (需点唱机)';
  if (dom.radioStationRow) {
    dom.radioStationRow.classList.toggle('is-hidden', !hasJukebox);
  }
  const currentStation = storeData.radioStation || 'rain_jazz';
  audioEngine.setRadioStation(currentStation);
  dom.radioPills.forEach((pill) => {
    pill.classList.toggle('is-active', pill.dataset.station === currentStation);
  });
  const savedMusic = storeData.mixerVolumes?.music ?? 45;
  if (hasJukebox) {
    dom.volMusic.value = String(savedMusic);
    audioEngine.setVolume('music', savedMusic / 100);
  } else {
    dom.volMusic.value = '0';
    audioEngine.setVolume('music', 0);
  }
}

function syncStreakBadge() {
  if (state.perfectStreak >= 2) {
    dom.streakBadge.textContent = `🔥 ${state.perfectStreak}连绝配`;
    dom.streakBadge.classList.remove('is-hidden');
  } else {
    dom.streakBadge.classList.add('is-hidden');
  }
}

// ---- Header & Ledger Stats ----
function syncRushButton() {
  if (!dom.rushChallengeBtn) return;
  if (state.rushActive) {
    dom.rushChallengeBtn.classList.add('is-active');
    dom.rushChallengeBtn.textContent = `⚡ 三连单进行中 (${state.rushStep}/3)`;
  } else {
    dom.rushChallengeBtn.classList.remove('is-active');
    dom.rushChallengeBtn.textContent = '⚡ 三连单挑战';
  }
}

function startRushChallenge() {
  if (state.rushActive) {
    showToast(`⚡ 三连单挑战进行中（已完成 ${state.rushStep}/3 单），连续达成合意/绝配即可赢取丰厚奖金！`);
    return;
  }
  state.rushActive = true;
  state.rushStep = 0;
  state.rushPerfects = 0;
  audioEngine.playEventChime();
  syncRushButton();
  showToast('⚡ 三连单高峰挑战开启！连续 3 单达成「暖心合意」或「★★★ 正中下怀」即可赢取奖金！');
  if (!state.activeCounterEvent && (!state.currentCustomer || state.customerServed)) {
    inviteCustomer(true);
  }
}

function updateHeaderAndLedger() {
  activities.rollover();
  dom.appShell.classList.toggle('is-newcomer', !storeData.servedCount);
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

  if (dom.mailboxBadge) {
    const unread = getUnreadLetterCount(storeData);
    dom.mailboxBadge.textContent = String(unread);
    dom.mailboxBadge.classList.toggle('is-hidden', unread === 0);
  }

  syncStoreDecorations();
  syncStreakBadge();
  syncRushButton();
  syncGachaButton();
  syncCraftButton();
  syncFortuneUI();
  syncMilestoneGiftUI();
  syncSpotlightUI();
  syncAutoBellButton();
  renderChalkboardAndTasks();
  extras.sync();
  activities.sync();
  pastimes.sync();
  setTile(dom.openSandboxBtn, '沙盒', isSandboxActive(storeData.sandbox) ? '规则已开' : '想怎么改都行', { active: isSandboxActive(storeData.sandbox) });
}

function hasCharm(charmId) {
  return Array.isArray(storeData.collectedCharms) && storeData.collectedCharms.includes(charmId);
}

function cancelAutoBell() {
  if (state.autoBellTimer) {
    clearTimeout(state.autoBellTimer);
    state.autoBellTimer = null;
  }
}

function syncAutoBellButton() {
  if (!dom.autoBellToggleBtn) return;
  const on = Boolean(storeData.autoBell);
  dom.autoBellToggleBtn.classList.toggle('is-on', on);
  dom.autoBellToggleBtn.setAttribute('aria-pressed', String(on));
  dom.autoBellToggleBtn.textContent = on ? '🔔 自动迎客：开' : '🔔 自动迎客：关';
}

function toggleAutoBell() {
  storeData.autoBell = !storeData.autoBell;
  saveStoreData(storeData);
  syncAutoBellButton();
  if (!storeData.autoBell) {
    cancelAutoBell();
    showToast('已关闭自动迎客，结账后手动摇铃迎接下一位');
  } else {
    showToast('🔔 已开启自动迎客！结账后 2 秒自动迎接下一位客人');
    if (state.mode === 'counter' && state.customerServed && !state.activeCounterEvent) {
      cancelAutoBell();
      state.autoBellTimer = setTimeout(() => {
        state.autoBellTimer = null;
        if (state.mode === 'counter' && state.customerServed && !state.activeCounterEvent) {
          inviteCustomer(false);
        }
      }, 1600);
    }
  }
}

function syncGachaButton() {
  if (!dom.gachaOpenBtn) return;
  const freeLeft = getFreeGachaLeft(storeData);
  dom.gachaOpenBtn.classList.toggle('has-free', freeLeft > 0);
  dom.gachaOpenBtn.textContent = freeLeft > 0 ? `🎴 扭蛋 (免费×${freeLeft})` : '🎴 街角扭蛋';
}

function renderGachaModal(lastResult = null) {
  const freeLeft = getFreeGachaLeft(storeData);
  const collected = new Set(storeData.collectedCharms || []);
  const hasMachine = hasUpgrade(storeData, 'retro_gacha');
  const maxFree = hasMachine ? 2 : 1;

  dom.gachaFreeInfo.textContent = `今日免费扭蛋剩余 ${freeLeft}/${maxFree} 次，之后每次 ¥25${hasMachine ? '（复古扭蛋机已安装：每次返现 +¥3）' : ''}；重复挂件返还零钱或赠送补给。`;
  dom.gachaCollectionCount.textContent = `${collected.size} / ${CAPSULE_CHARMS.length}`;

  if (freeLeft > 0) {
    dom.spinGachaBtn.disabled = false;
    dom.spinGachaBtn.textContent = `免费扭一颗扭蛋 (剩 ${freeLeft} 次)`;
  } else {
    const canAfford = (storeData.balance || 0) >= 25;
    dom.spinGachaBtn.disabled = !canAfford;
    dom.spinGachaBtn.textContent = canAfford ? '投币 ¥25 扭一颗扭蛋' : `零钱不足（需 ¥25，当前 ¥${storeData.balance || 0}）`;
  }

  if (lastResult && lastResult.ok) {
    const isNewCharm = !lastResult.isDuplicate;
    const dupText = lastResult.dupRewardText || '已折算零钱补偿';
    dom.gachaResultBox.classList.add('is-pop');
    dom.gachaResultBox.innerHTML = `
      <div class="gacha-result-card">
        <div class="gacha-result-icon">${lastResult.charm.icon}</div>
        <div class="gacha-result-meta">
          <h4>${isNewCharm ? '✨ 新收集：' : '重复挂件：'}${lastResult.charm.name}</h4>
          <p>${isNewCharm ? `永久效果：${lastResult.charm.perk}` : dupText}${lastResult.cashback > 0 ? ` · 扭蛋机返现 +¥${lastResult.cashback}` : ''}</p>
        </div>
      </div>
    `;
  } else if (!lastResult) {
    dom.gachaResultBox.classList.remove('is-pop');
    dom.gachaResultBox.innerHTML = `<p class="gacha-result-placeholder">点击下方旋钮，看看今天会滚出一枚怎样的街角纪念挂件。</p>`;
  }

  dom.gachaCharmGrid.innerHTML = CAPSULE_CHARMS.map((c) => {
    const owned = collected.has(c.id);
    return `
      <div class="charm-card ${owned ? '' : 'is-locked'}">
        <span class="charm-icon">${owned ? c.icon : '❓'}</span>
        <div class="charm-info">
          <p class="charm-name">${owned ? c.name : '未收集挂件'}</p>
          <p class="charm-perk">${owned ? c.perk : '扭出后激活永久被动加成'}</p>
        </div>
      </div>
    `;
  }).join('');
}

function openGachaModal() {
  renderGachaModal(null);
  dom.gachaModal.classList.remove('is-hidden');
  syncModalScrollLock();
}

function closeGachaModal() {
  dom.gachaModal.classList.add('is-hidden');
  syncModalScrollLock();
}

function handleSpinGacha() {
  const res = spinGachaCapsule(storeData);
  if (!res.ok) {
    showToast(res.reason || '零钱不足');
    return;
  }
  const newlyUnlocked = [...(res.newlyUnlocked || []), ...checkAndUnlockSpecials(storeData)];
  const uniqueUnlocked = [...new Set(newlyUnlocked)];
  const earnedAch = checkNewAchievements(false);
  saveStoreData(storeData);

  audioEngine.playLuckyBagChime();
  updateHeaderAndLedger();
  renderShelf();
  renderGachaModal(res);

  if (uniqueUnlocked.length > 0) {
    showToast(`✨ 解锁新藏品：${uniqueUnlocked.join('、')}`);
  } else if (earnedAch.length > 0) {
    showToast(`🏆 解锁成就「${earnedAch[0].name}」奖金 +¥${earnedAch.length * 15}！`);
  } else if (!res.isDuplicate) {
    showToast(`🎴 扭出全新挂件「${res.charm.name}」：${res.charm.perk}`);
  } else {
    showToast(`🎴 扭出重复挂件「${res.charm.name}」：${res.dupRewardText || '已折算零钱补偿'}`);
  }
}

// ---- v29 Midnight Craft Lab (深夜研味工坊) ----
function syncCraftButton() {
  if (!dom.craftLabBtn) return;
  const freeLeft = getFreeCraftLeft(storeData);
  const readyDish = storeData.activeCraftDish;
  dom.craftLabBtn.classList.toggle('has-ready', Boolean(readyDish));
  dom.craftLabBtn.classList.toggle('has-free', !readyDish && freeLeft > 0);
  if (readyDish) {
    dom.craftLabBtn.textContent = `🧪 待上桌 · ${readyDish.icon}`;
  } else if (freeLeft > 0) {
    dom.craftLabBtn.textContent = '🧪 深夜研味 (免费)';
  } else {
    dom.craftLabBtn.textContent = '🧪 深夜研味';
  }
}

function renderCraftModal(lastResult = state.craftLastResult) {
  if (!dom.craftModal) return;
  const freeLeft = getFreeCraftLeft(storeData);
  const discovered = new Set(storeData.discoveredRecipes || []);
  const itemMap = new Map(ITEMS.map((it) => [it.id, it]));
  const methodMap = new Map(CRAFT_METHODS.map((m) => [m.id, m]));

  dom.craftFreeInfo.textContent =
    freeLeft > 0
      ? '今日免费研味剩余 1/1 次（之后调制仅需 ¥10）；首创发现隐藏吃法奖 +¥25，试错完全不扣费！'
      : `今日免费研味已用完，再次调制/复刻需 ¥10 食材费（当前零钱 ¥${storeData.balance || 0}）；首创发现奖 +¥25，试错不扣费。`;

  if (storeData.activeCraftDish) {
    const d = storeData.activeCraftDish;
    dom.craftActiveDishBanner.classList.remove('is-hidden');
    dom.craftActiveDishBanner.innerHTML = `
      <span>🍽️ 柜台已备好特调：<strong>${d.icon} ${d.name}</strong></span>
      <span>下笔结账自动招待 <strong>+¥${d.bonus}</strong> &amp; 羁绊+1</span>
    `;
  } else {
    dom.craftActiveDishBanner.classList.add('is-hidden');
    dom.craftActiveDishBanner.innerHTML = '';
  }

  const slotItemA = state.craftSelectedIds[0] ? itemMap.get(state.craftSelectedIds[0]) : null;
  const slotItemB = state.craftSelectedIds[1] ? itemMap.get(state.craftSelectedIds[1]) : null;
  dom.craftSlotA.classList.toggle('is-filled', Boolean(slotItemA));
  dom.craftSlotA.innerHTML = `
    <span class="craft-slot-tag">食材 1${slotItemA ? '（点此清空）' : ''}</span>
    <span class="craft-slot-val">${slotItemA ? slotItemA.name : '点击下方挑选'}</span>
  `;
  dom.craftSlotB.classList.toggle('is-filled', Boolean(slotItemB));
  dom.craftSlotB.innerHTML = `
    <span class="craft-slot-tag">食材 2${slotItemB ? '（点此清空）' : ''}</span>
    <span class="craft-slot-val">${slotItemB ? slotItemB.name : '点击下方挑选'}</span>
  `;

  dom.craftMethodRow.innerHTML = CRAFT_METHODS.map((m) => {
    const selected = state.craftMethodId === m.id;
    return `
      <button class="craft-method-btn ${selected ? 'is-selected' : ''}" type="button" data-craft-method="${m.id}">
        <span class="craft-method-name">${m.icon} ${m.label}</span>
        <span class="craft-method-desc">${m.desc}</span>
      </button>
    `;
  }).join('');

  const readyToBrew = Boolean(slotItemA && slotItemB && state.craftMethodId);
  dom.craftBrewBtn.disabled = !readyToBrew;
  if (!readyToBrew) {
    dom.craftBrewBtn.textContent = '✨ 请先挑选 2 件便利店食材';
  } else if (freeLeft > 0) {
    dom.craftBrewBtn.textContent = '✨ 开始深夜调制（今日免费）';
  } else {
    dom.craftBrewBtn.textContent = '✨ 开始深夜调制（成功收 ¥10 · 试错免费）';
  }

  if (lastResult && lastResult.ok && lastResult.matched) {
    dom.craftResultBox.classList.add('is-pop');
    dom.craftResultBox.innerHTML = `
      <div class="gacha-result-card">
        <div class="gacha-result-icon">${lastResult.recipe.icon}</div>
        <div class="gacha-result-meta">
          <h4>${lastResult.isNewDiscovery ? '✨ 首创发现：' : '🍽️ 复刻成功：'}${lastResult.recipe.name}</h4>
          <p>${lastResult.recipe.desc}${lastResult.discoveryBonus > 0 ? ` <strong>（首创奖金 +¥${lastResult.discoveryBonus}！）</strong>` : ''} 已摆上柜台，下笔结账自动赠送客人并额外 +¥${lastResult.recipe.bonus}！</p>
        </div>
      </div>
    `;
  } else if (lastResult && lastResult.ok && !lastResult.matched) {
    dom.craftResultBox.classList.remove('is-pop');
    dom.craftResultBox.innerHTML = `
      <div class="gacha-result-card">
        <div class="gacha-result-icon">${lastResult.nearMatch ? '🔥' : '🧪'}</div>
        <div class="gacha-result-meta">
          <h4>${lastResult.nearMatch ? '只差临门一脚！' : '深夜实验小试味'}</h4>
          <p>${lastResult.tastingNote}${lastResult.hintText ? `<br/>${lastResult.hintText}` : ''}</p>
        </div>
      </div>
    `;
  } else {
    dom.craftResultBox.classList.remove('is-pop');
    dom.craftResultBox.innerHTML = `<p class="gacha-result-placeholder">挑选 2 件合拍食材与收尾技法，调制成功即可摆上柜台招待下一位客人！</p>`;
  }

  const uniquePoolIds = [...new Set(CRAFT_POOL_IDS)];
  if (dom.craftPoolTip) {
    dom.craftPoolTip.textContent = `${uniquePoolIds.length} 款基础食材`;
  }
  const craftQuery = (state.craftIngQuery || '').trim().toLowerCase();
  const shelfLabelMap = new Map(SHELVES.map((s) => [s.id, s.label]));
  const filteredPoolIds = uniquePoolIds.filter((id) => {
    const it = itemMap.get(id);
    if (!it) return false;
    if (!craftQuery) return true;
    const shelfLabel = shelfLabelMap.get(it.shelf) || '';
    return `${it.name} ${shelfLabel}`.toLowerCase().includes(craftQuery);
  });
  dom.craftIngGrid.innerHTML = filteredPoolIds.length > 0
    ? filteredPoolIds.map((id) => {
        const it = itemMap.get(id);
        const picked = state.craftSelectedIds.includes(id);
        return `
          <button class="craft-ing-btn ${picked ? 'is-picked' : ''}" type="button" data-craft-ing="${id}">
            <span class="craft-ing-icon">${it.icon}</span>
            <span class="craft-ing-name">${it.name}</span>
          </button>
        `;
      }).join('')
    : `<p class="craft-ing-empty">没有找到匹配「${escapeAttr(craftQuery)}」的研味食材，试试换个关键词吧～</p>`;

  dom.craftRecipeCount.textContent = `${discovered.size} / ${SECRET_RECIPES.length}`;
  dom.craftRecipeGrid.innerHTML = SECRET_RECIPES.map((r) => {
    const owned = discovered.has(r.id);
    const m = methodMap.get(r.method);
    const ingNames = r.ingredients.map((id) => itemMap.get(id)?.name || id).join(' + ');
    if (owned) {
      return `
        <div class="craft-recipe-card">
          <div class="craft-recipe-top">
            <p class="craft-recipe-title">${r.icon} ${r.name}</p>
            <span class="craft-recipe-bonus">+¥${r.bonus}</span>
          </div>
          <p class="craft-recipe-meta">${ingNames} · ${m ? `${m.icon}${m.label}` : r.method}</p>
          <button class="craft-rebrew-btn" type="button" data-rebrew-recipe="${r.id}">立即复刻上桌</button>
        </div>
      `;
    }
    return `
      <div class="craft-recipe-card is-locked">
        <div class="craft-recipe-top">
          <p class="craft-recipe-title">❓ 未发现隐藏神仙吃法</p>
          <span class="craft-recipe-bonus">+¥${r.bonus}</span>
        </div>
        <p class="craft-recipe-meta">💡 ${r.hint}</p>
      </div>
    `;
  }).join('');
}

function openCraftModal() {
  state.craftLastResult = null;
  state.craftIngQuery = '';
  if (dom.craftIngSearch) dom.craftIngSearch.value = '';
  renderCraftModal(null);
  dom.craftModal.classList.remove('is-hidden');
  syncModalScrollLock();
}

function closeCraftModal() {
  dom.craftModal.classList.add('is-hidden');
  syncModalScrollLock();
}

function toggleCraftIngredient(itemId) {
  const idx = state.craftSelectedIds.indexOf(itemId);
  if (idx >= 0) {
    state.craftSelectedIds.splice(idx, 1);
  } else if (state.craftSelectedIds.length < 2) {
    state.craftSelectedIds.push(itemId);
  } else {
    state.craftSelectedIds[1] = itemId;
  }
  renderCraftModal(state.craftLastResult);
}

function handleBrewCraft() {
  const [a, b] = state.craftSelectedIds;
  const res = brewSecretRecipe(storeData, a, b, state.craftMethodId);
  if (!res.ok) {
    showToast(res.reason || '请先挑选 2 件食材');
    return;
  }
  state.craftLastResult = res;

  if (res.matched) {
    const earnedAch = checkNewAchievements(false);
    saveStoreData(storeData);
    audioEngine.playCraftChime();
    updateHeaderAndLedger();
    renderTray();
    renderCraftModal(res);

    const taskSuffix = res.claimedDailyTasks?.length > 0 ? ` · 每日任务「${res.claimedDailyTasks[0].label}」+¥${res.claimedDailyTasks[0].reward}` : '';
    if (earnedAch.length > 0) {
      showToast(`🧪 研发成功「${res.recipe.name}」并解锁成就「${earnedAch[0].name}」+¥15！${taskSuffix}`);
    } else if (res.isNewDiscovery) {
      showToast(`🧪 首创隐藏吃法「${res.recipe.name}」！获 +¥${res.discoveryBonus} 研发奖，下笔结账额外 +¥${res.recipe.bonus}！${taskSuffix}`);
    } else if (res.commissionCompleted) {
      showToast(`📋 街角团单目标已完成！回到黑板报即可领取丰厚团单奖金！${taskSuffix}`);
    } else {
      showToast(`🍽️ 特调「${res.recipe.name}」已摆上柜台，下笔结账自动招待客人 (+¥${res.recipe.bonus})！${taskSuffix}`);
    }
  } else {
    audioEngine.playEventChime();
    renderCraftModal(res);
  }
}

function handleCraftHint() {
  const discovered = new Set(storeData.discoveredRecipes || []);
  const undiscovered = SECRET_RECIPES.filter((r) => !discovered.has(r.id));
  if (undiscovered.length === 0) {
    showToast(`🎉 全部 ${SECRET_RECIPES.length} 道隐藏神仙吃法已集齐！点击下方已发现食谱即可一键复刻～`);
    return;
  }
  const pick = undiscovered[Math.floor(Math.random() * undiscovered.length)];
  const firstIng = pick.ingredients[0];
  state.craftSelectedIds = [firstIng];
  state.craftMethodId = pick.method;
  state.craftLastResult = null;
  state.craftIngQuery = '';
  if (dom.craftIngSearch) dom.craftIngSearch.value = '';
  try {
    audioEngine.playScanBeep();
  } catch {
    // Ignore audio errors
  }
  renderCraftModal(null);
  const itemMap = new Map(ITEMS.map((it) => [it.id, it]));
  const methodObj = CRAFT_METHODS.find((m) => m.id === pick.method);
  dom.craftResultBox.classList.add('is-pop');
  dom.craftResultBox.innerHTML = `
    <div class="gacha-result-card">
      <div class="gacha-result-icon">🎲</div>
      <div class="gacha-result-meta">
        <h4>灵感试味提示：已为你备好「${itemMap.get(firstIng)?.name || firstIng}」+ ${methodObj ? `${methodObj.icon}${methodObj.label}` : pick.method}</h4>
        <p>💡 ${pick.hint}（再从下方食材架挑 1 件合拍搭档即可调制！）</p>
      </div>
    </div>
  `;
}

function handleRebrewRecipe(recipeId) {
  const recipe = SECRET_RECIPES.find((r) => r.id === recipeId);
  if (!recipe) return;
  state.craftSelectedIds = [...recipe.ingredients];
  state.craftMethodId = recipe.method;
  handleBrewCraft();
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
  cancelAutoBell();
  if (mode !== 'counter') stopServeRun();
  state.mode = mode;
  dom.windowStage.classList.toggle('is-focus', mode === 'focus');
  if (optionalAlmanacTab) {
    state.almanacTab = optionalAlmanacTab;
  }

  dom.modeTabs.forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.mode === mode);
  });

  dom.mobileDock.classList.toggle('is-hidden', mode !== 'counter');

  if (mode === 'almanac') {
    dom.windowStage.classList.add('is-hidden');
    dom.counterWorkspace.classList.add('is-hidden');
    dom.almanacView.classList.remove('is-hidden');
    renderAlmanac();
  } else {
    dom.windowStage.classList.remove('is-hidden');
    dom.counterWorkspace.classList.toggle('is-hidden', mode === 'focus');
    dom.almanacView.classList.add('is-hidden');

    dom.counterStage.classList.toggle('is-hidden', mode !== 'counter');
    dom.focusStage.classList.toggle('is-hidden', mode !== 'focus');
    renderShelf();
    renderTray();
  }
}

// ---- Goods Shelves ----
function isItemUnlocked(item) {
  if (item.isCurio) {
    return item.unlockedByDefault || storeData.unlockedCurios.includes(item.id);
  }
  if (item.isSignature) {
    return (storeData.unlockedSignatures || []).includes(item.id);
  }
  return true;
}

function isDailySpecial(itemId) {
  return Array.isArray(storeData.dailySpecialIds) && storeData.dailySpecialIds.includes(itemId);
}

function isHeatable(itemId) {
  return HEATABLE_IDS.includes(itemId);
}

function isIceable(itemId) {
  return ICEABLE_IDS.includes(itemId);
}

function getHeatBonusAmount() {
  const base = state.weather === 'rain' || state.weather === 'snow' ? 3 : 2;
  return base + (hasCharm('charm_microwave_magnet') ? 1 : 0);
}

function getIceBonusAmount() {
  const base = state.weather === 'clear' || state.currentPeriod === 'afternoon' ? 3 : 2;
  return base + (hasUpgrade(storeData, 'ice_maker') ? 1 : 0) + (hasCharm('charm_ice_cube') ? 1 : 0);
}

function detectMatchingCombos(itemIds) {
  if (itemIds.length < 2) return [];
  const discoveredSet = new Set(storeData.discoveredCombos || []);
  return COMBOS
    .filter((c) => c.match(itemIds))
    .sort((a, b) => {
      const aNew = discoveredSet.has(a.id) ? 0 : 1;
      const bNew = discoveredSet.has(b.id) ? 0 : 1;
      if (bNew !== aNew) return bNew - aNew;
      return b.bonus - a.bonus;
    });
}

function detectActiveCombo(itemIds) {
  return detectMatchingCombos(itemIds)[0] || null;
}

function updateShelfCountBadges() {
  const counts = {};
  state.trayItemIds.forEach((id) => {
    const it = ITEMS.find((x) => x.id === id);
    if (it) counts[it.shelf] = (counts[it.shelf] || 0) + 1;
  });

  document.querySelectorAll('[data-shelf-count]').forEach((el) => {
    const shelf = el.dataset.shelfCount;
    el.textContent = counts[shelf] ? `·${counts[shelf]}` : '';
  });
}

function renderShelf() {
  const query = (state.shelfSearch || '').trim().toLowerCase();
  let shelfItems = [];

  if (query) {
    shelfItems = ITEMS.filter((it) => {
      if (!isItemUnlocked(it)) return false;
      const haystack = `${it.name} ${it.desc} ${it.tags.join(' ')}`.toLowerCase();
      return haystack.includes(query);
    });
  } else if (state.shelfFilter === 'guest') {
    if (state.currentCustomer && !state.customerServed) {
      const perfSet = new Set(state.currentCustomer.perfectItems || []);
      const targetIds = new Set([
        ...(state.currentCustomer.perfectItems || []),
        ...(state.currentCustomer.warmItems || [])
      ]);
      const favList = storeData.metCustomers?.[state.currentCustomer.id]?.favoriteItems || [];
      shelfItems = ITEMS.filter((it) => targetIds.has(it.id) && isItemUnlocked(it)).sort((a, b) => {
        const aFav = favList.includes(a.id) ? 2 : perfSet.has(a.id) ? 1 : 0;
        const bFav = favList.includes(b.id) ? 2 : perfSet.has(b.id) ? 1 : 0;
        return bFav - aFav;
      });
    } else {
      shelfItems = ITEMS.filter((it) => (it.id === state.spotlightItemId || isDailySpecial(it.id)) && isItemUnlocked(it));
    }
  } else if (state.shelfFilter === 'special') {
    shelfItems = ITEMS.filter((it) => isDailySpecial(it.id) && isItemUnlocked(it));
  } else if (state.shelfFilter === 'heatable') {
    shelfItems = ITEMS.filter((it) => isHeatable(it.id) && isItemUnlocked(it));
  } else if (state.shelfFilter === 'iceable') {
    shelfItems = ITEMS.filter((it) => isIceable(it.id) && isItemUnlocked(it));
  } else if (state.shelfFilter === 'rare') {
    shelfItems = ITEMS.filter((it) => (it.isSignature || it.isCurio) && isItemUnlocked(it));
  } else {
    shelfItems = ITEMS.filter((it) => it.shelf === state.activeShelf);
  }

  dom.filterChips.forEach((chip) => {
    chip.classList.toggle('is-active', !query && chip.dataset.filter === state.shelfFilter);
  });

  const activeGuestFavs =
    state.currentCustomer && !state.customerServed
      ? storeData.metCustomers?.[state.currentCustomer.id]?.favoriteItems || []
      : [];

  if (activeGuestFavs.length > 0 && shelfItems.length > 1 && state.shelfFilter !== 'guest') {
    shelfItems = [...shelfItems].sort(
      (a, b) => Number(activeGuestFavs.includes(b.id)) - Number(activeGuestFavs.includes(a.id))
    );
  }

  if (shelfItems.length === 0) {
    dom.goodsGrid.innerHTML = `<div class="goods-empty-state">货架里没找到匹配的商品，换个关键词或筛选试试吧～</div>`;
    updateShelfCountBadges();
    return;
  }

  // Re-rendering drops focus; remember the card a keyboard user is on
  const focusedCard = document.activeElement?.closest?.('.item-card:focus-visible');
  const focusedItemId = focusedCard && dom.goodsGrid.contains(focusedCard) ? focusedCard.dataset.itemId : null;

  dom.goodsGrid.innerHTML = shelfItems.map((item) => {
    const unlocked = isItemUnlocked(item);
    const isSelected = state.trayItemIds.includes(item.id);
    const special = isDailySpecial(item.id);
    const heatable = isHeatable(item.id);
    const iceable = isIceable(item.id);
    const isGuestFav = activeGuestFavs.includes(item.id);
    const isSpotlight = item.id === state.spotlightItemId;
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
          <h3 class="item-name">${item.isSignature ? '隐藏招牌新品' : '神秘奇物'}</h3>
          <p class="item-desc">${item.unlockHint || '继续营业即可发现'}</p>
        </button>
      `;
    }

    return `
      <button class="item-card shelf-${item.shelf} ${isSelected ? 'is-selected' : ''} ${isSpotlight ? 'is-spotlight' : ''}" type="button" data-item-id="${item.id}">
        ${isSelected ? '<span class="item-selected-check" aria-hidden="true">✓</span>' : ''}
        <div class="item-top">
          <div class="item-icon" aria-hidden="true">${item.icon}</div>
          <div class="item-side">
            <span class="item-price">${priceLabel}</span>
            ${isSpotlight ? '<span class="item-spotlight-badge">特推 +¥4</span>' : ''}
            ${special ? '<span class="item-special-badge">推荐 +20%</span>' : ''}
            ${item.isSignature ? '<span class="item-signature-badge">★ 招牌</span>' : ''}
            ${isGuestFav ? '<span class="item-fav-badge" title="你曾用这件小物与TA达成绝配">♥ 常点</span>' : ''}
          </div>
        </div>
        <h3 class="item-name">${item.name}</h3>
        <p class="item-desc">${item.desc}</p>
        <div class="item-tags">
          ${heatable ? '<span class="item-heat-tag">♨ 可加热</span>' : ''}
          ${iceable ? '<span class="item-ice-tag">🧊 可加冰</span>' : ''}
          ${item.tags.map((t) => `<span class="item-tag">${t}</span>`).join('')}
        </div>
      </button>
    `;
  }).join('');

  if (focusedItemId) {
    dom.goodsGrid.querySelector(`[data-item-id="${focusedItemId}"]`)?.focus({ preventScroll: true });
  }
  updateShelfCountBadges();
}

function canPackMagicBag(items = getTrayItems()) {
  if (!Array.isArray(items) || items.length < MAX_TRAY_ITEMS) {
    return { eligible: false, distinctShelves: 0, bonus: 8, label: '深夜微光魔法袋' };
  }
  const shelves = new Set(items.map((it) => it.shelf));
  const eligible = shelves.size >= 2;
  return {
    eligible,
    distinctShelves: shelves.size,
    bonus: shelves.size >= 3 ? 10 : 8,
    label: shelves.size >= 3 ? '三栖豪华魔法袋' : '深夜微光魔法袋'
  };
}

function toggleTrayItem(itemId) {
  if (state.isHeating || state.isIcing || state.isBagging) return;
  const existingIdx = state.trayItemIds.indexOf(itemId);
  let added = false;
  if (existingIdx !== -1) {
    state.trayItemIds.splice(existingIdx, 1);
  } else {
    if (state.trayItemIds.length >= MAX_TRAY_ITEMS) {
      showToast(`托盘最多放 ${MAX_TRAY_ITEMS} 件商品，可先移除一件`);
      return;
    }
    state.trayItemIds.push(itemId);
    added = true;
    audioEngine.playScanBeep();
  }

  state.trayBagged = false;
  if (!state.trayItemIds.some((id) => isHeatable(id))) {
    state.trayHeated = false;
  }
  if (!state.trayItemIds.some((id) => isIceable(id))) {
    state.trayIced = false;
  }

  if (added && state.currentCustomer && !state.customerServed) {
    const combo = detectActiveCombo(state.trayItemIds);
    const cust = state.currentCustomer;
    const knownGuest = Boolean(storeData.metCustomers?.[cust.id]);
    if (combo) {
      showCustomerReaction(`🍱 哇，${combo.name}！`);
    } else if ((state.chattedThisTurn || knownGuest) && cust.perfectItems.includes(itemId)) {
      showCustomerReaction('✨ 眼睛一亮，正合心意！');
    }
  }

  renderShelf();
  renderTray();
}

function removeTrayItem(itemId) {
  if (state.isHeating || state.isIcing || state.isBagging) return;
  state.trayItemIds = state.trayItemIds.filter((id) => id !== itemId);
  state.trayBagged = false;
  if (!state.trayItemIds.some((id) => isHeatable(id))) {
    state.trayHeated = false;
  }
  if (!state.trayItemIds.some((id) => isIceable(id))) {
    state.trayIced = false;
  }
  renderShelf();
  renderTray();
}

function clearTray() {
  if (state.isHeating || state.isIcing || state.isBagging) return;
  state.trayItemIds = [];
  state.trayHeated = false;
  state.trayIced = false;
  state.trayBagged = false;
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
  if (state.isHeating || state.isIcing || state.isBagging || state.trayHeated) return;
  const hasHeatable = state.trayItemIds.some((id) => isHeatable(id));
  if (!hasHeatable) return;

  state.isHeating = true;
  audioEngine.playMicrowaveCycle();
  renderTray();

  setTimeout(() => {
    state.isHeating = false;
    state.trayHeated = true;
    renderTray();
    if (state.currentCustomer && !state.customerServed) {
      showCustomerReaction('♨️ 好香的热气飘过来了！');
    }
    const bonus = getHeatBonusAmount();
    showToast(bonus >= 3 ? '叮！热气腾腾的美味出炉（雨雪天加热加成 +¥3）' : '叮！微波加热完成，递给客人更暖心 (+¥2)');
  }, prepDelay(1150));
}

// ---- Cold Drink Ice Shake Interaction ----
function handleIceTray() {
  if (state.isIcing || state.isHeating || state.isBagging || state.trayIced) return;
  const hasIceable = state.trayItemIds.some((id) => isIceable(id));
  if (!hasIceable) return;

  state.isIcing = true;
  audioEngine.playIceClink();
  renderTray();

  setTimeout(() => {
    state.isIcing = false;
    state.trayIced = true;
    renderTray();
    if (state.currentCustomer && !state.customerServed) {
      showCustomerReaction('🧊 咔啦冰块听着就好清爽！');
    }
    const bonus = getIceBonusAmount();
    showToast(`咔哒！现调加冰摇匀完成，沁爽升级 (+¥${bonus})`);
  }, prepDelay(780));
}

// ---- v30 Midnight Magic Bag Packing Interaction ----
function handleBagTray() {
  if (state.isBagging || state.isHeating || state.isIcing || state.trayBagged) return;
  const bagInfo = canPackMagicBag(getTrayItems());
  if (!bagInfo.eligible) {
    showToast('托盘放满 3 件（至少跨 2 个货架）即可打包成「🛍️ 深夜魔法袋」！');
    return;
  }

  state.isBagging = true;
  audioEngine.playBagPackChime();
  renderTray();

  setTimeout(() => {
    state.isBagging = false;
    state.trayBagged = true;
    renderTray();
    if (state.currentCustomer && !state.customerServed) {
      showCustomerReaction('🛍️ 哇，沉甸甸的深夜魔法袋！');
    }
    showToast(`🛍️ 已系好牛皮纸「${bagInfo.label}」，结账额外 +¥${bagInfo.bonus}！`);
  }, prepDelay(680));
}

// ---- Sync Mobile Floating Checkout Dock ----
function syncCounterLiveStrip() {
  const rushActive = state.rushHourLeft > 0;
  if (dom.windowStage) {
    dom.windowStage.classList.toggle('is-rush-hour', rushActive);
  }
  if (dom.rushHourBadge) {
    dom.rushHourBadge.classList.toggle('is-hidden', !rushActive);
    if (rushActive) {
      dom.rushHourBadge.textContent = `🔥 深夜微光高峰 +50% · 剩 ${state.rushHourLeft} 单`;
    }
  }
  const invited = state.invitedCustomerId ? CUSTOMERS.find((c) => c.id === state.invitedCustomerId) : null;
  if (dom.inviteQueueBadge && dom.inviteQueueText) {
    dom.inviteQueueBadge.classList.toggle('is-hidden', !invited);
    if (invited) {
      dom.inviteQueueText.textContent = `🔔 已预约下一位：${invited.name}`;
    }
  }
  if (dom.counterLiveStrip) {
    dom.counterLiveStrip.classList.toggle('is-hidden', !rushActive && !invited);
  }
}


function syncFortuneUI() {
  const fortune = getTodayFortune(storeData);
  if (dom.fortuneBtn) {
    dom.fortuneBtn.classList.toggle('is-drawn', Boolean(fortune));
    dom.fortuneBtn.textContent = fortune ? `🎋 ${fortune.rank}·${fortune.title}` : '🎋 今日运势';
    dom.fortuneBtn.title = fortune
      ? `${fortune.poem}（${fortune.buffText}）`
      : '每日免费摇一次街角御神签，获得全天营业好运加成';
  }
  if (dom.decorOmikujiBox) {
    dom.decorOmikujiBox.classList.toggle('is-drawn', Boolean(fortune));
  }
}

function handleDrawFortune() {
  const res = drawDailyFortune(storeData);
  const { fortune, alreadyDrawn, newlyUnlocked } = res;
  if (!fortune) return;
  if (alreadyDrawn) {
    showToast(`🎋 今日运势【${fortune.rank}·${fortune.title}】：${fortune.buffText}`);
    return;
  }
  audioEngine.playLuckyBagChime();
  const earnedAch = checkNewAchievements(false);
  saveStoreData(storeData);
  syncFortuneUI();
  updateHeaderAndLedger();
  renderShelf();
  showToast(`🎋 摇出【${fortune.rank}·${fortune.title}】${fortune.poem} ${fortune.buffText}`);
  if (newlyUnlocked && newlyUnlocked.length > 0) {
    setTimeout(() => showToast(`✨ 解锁新珍藏：${newlyUnlocked.join('、')}！`), 1600);
  } else if (earnedAch.length > 0) {
    setTimeout(() => showToast(`🏆 解锁成就「${earnedAch[0].name}」奖金 +¥${earnedAch.length * 15}！`), 1600);
  }
}

function spawnCheckoutFloat(amountText, isHighlight = false) {
  if (!dom.checkoutFloatLayer) return;
  const el = document.createElement('span');
  el.className = `checkout-float-pop${isHighlight ? ' is-highlight' : ''}`;
  el.textContent = amountText;
  dom.checkoutFloatLayer.appendChild(el);
  setTimeout(() => el.remove(), 1150);
}

function syncStoreTheme() {
  const currentId = storeData.storeTheme || 'classic';
  const theme = STORE_THEMES.find((t) => t.id === currentId) || STORE_THEMES[0];
  if (dom.appShell) {
    dom.appShell.dataset.theme = theme.id;
  }
  if (dom.themeToggleBtn) {
    dom.themeToggleBtn.textContent = `${theme.icon} ${theme.label}`;
    dom.themeToggleBtn.title = `当前氛围主题：${theme.label}（点击切换）`;
  }
}

function cycleStoreTheme() {
  const currentId = storeData.storeTheme || 'classic';
  const idx = STORE_THEMES.findIndex((t) => t.id === currentId);
  const next = STORE_THEMES[(idx + 1) % STORE_THEMES.length];
  storeData.storeTheme = next.id;
  saveStoreData(storeData);
  syncStoreTheme();
  audioEngine.playScanBeep();
  showToast(`已切换店铺氛围主题：${next.icon} ${next.label}`);
}

function syncMilestoneGiftUI() {
  if (!dom.milestoneGiftBtn) return;
  const prog = storeData.milestoneProgress || 0;
  const isReady = prog >= 5;
  dom.milestoneGiftBtn.classList.toggle('is-ready', isReady);
  dom.milestoneGiftBtn.textContent = isReady ? '🎁 拆开满5单礼盒！' : `🎁 礼盒 ${prog}/5`;
  dom.milestoneGiftBtn.title = isReady
    ? '满 5 单营业分红礼盒已就绪，点击立即拆开！'
    : `每接待 5 位客人可拆开一次营业分红礼盒（当前 ${prog}/5）`;
}

function handleClaimMilestoneGift() {
  const res = claimMilestoneGift(storeData);
  if (!res.ok) {
    const left = Math.max(1, 5 - (storeData.milestoneProgress || 0));
    showToast(`再接待 ${left} 位客人即可拆开满 5 单营业分红礼盒！`);
    return;
  }
  audioEngine.playLuckyBagChime();
  const newAch = checkNewAchievements(false);
  saveStoreData(storeData);
  updateHeaderAndLedger();
  renderShelf();
  syncMilestoneGiftUI();
  let msg = res.message;
  if (res.newlyUnlocked && res.newlyUnlocked.length > 0) {
    msg += ` 同时解锁隐藏商品：${res.newlyUnlocked.join('、')}！`;
  } else if (newAch && newAch.length > 0) {
    msg += ` 解锁新成就「${newAch[0].name}」+¥${newAch.length * 15}！`;
  }
  showToast(msg);
}

function pickNextSpotlightItem() {
  const candidates = ITEMS.filter(
    (it) => it.price > 0 && isItemUnlocked(it) && it.id !== state.spotlightItemId
  );
  if (candidates.length === 0) return;
  const pick = candidates[Math.floor(Math.random() * candidates.length)];
  state.spotlightItemId = pick.id;
  state.spotlightOrdersLeft = 3;
  syncSpotlightUI();
}

function syncSpotlightUI() {
  if (!dom.spotlightBtn) return;
  if (!state.spotlightItemId) {
    pickNextSpotlightItem();
    return;
  }
  const item = ITEMS.find((it) => it.id === state.spotlightItemId);
  if (!item) return;
  const inTray = state.trayItemIds.includes(item.id);
  dom.spotlightBtn.classList.toggle('is-in-tray', inTray);
  const shortName = item.name.length > 7 ? `${item.name.slice(0, 7)}…` : item.name;
  dom.spotlightBtn.textContent = inTray ? `✨ 已装特推` : `✨ 特推：${shortName}`;
  dom.spotlightBtn.title = `当前店长特推「${item.name}」（结账 +¥4，剩 ${state.spotlightOrdersLeft} 单轮换），点击一键加入托盘`;
}

function handleQuickAddSpotlight() {
  if (!state.spotlightItemId) pickNextSpotlightItem();
  const item = ITEMS.find((it) => it.id === state.spotlightItemId);
  if (!item) return;
  if (state.trayItemIds.includes(item.id)) {
    showToast(`「${item.name}」已在托盘中，结账即可享 +¥4 店长特推溢价！`);
    return;
  }
  if (state.trayItemIds.length >= MAX_TRAY_ITEMS) {
    showToast(`托盘已满 ${MAX_TRAY_ITEMS} 件，请先移除一件再加入特推「${item.name}」`);
    return;
  }
  state.activeShelf = item.shelf;
  state.shelfFilter = 'all';
  state.shelfSearch = '';
  if (dom.shelfSearchInput) dom.shelfSearchInput.value = '';
  dom.shelfTabs.forEach((tab) => {
    const active = tab.dataset.shelf === state.activeShelf;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
  });
  toggleTrayItem(item.id);
  syncSpotlightUI();
  showToast(`✨ 已将今日特推「${item.name}」加入托盘（结账额外 +¥4）！`);
}

function syncMobileDock(items, subtotal, combo, hasHeatable, hasIceable, bagInfo, estimatedTotal = subtotal) {
  if (dom.mobileDockTray) {
    if (items.length > 0 && !state.customerServed && !state.activeCounterEvent) {
      dom.mobileDockTray.innerHTML = `
        ${items.map((it) => `<button type="button" class="dock-tray-chip" data-dock-remove="${it.id}" title="轻点移出托盘">${it.icon} ${it.name} <span class="dock-chip-x" aria-hidden="true">×</span></button>`).join('')}
        <button type="button" class="dock-tray-clear" data-dock-clear="1">清空</button>
      `;
      dom.mobileDockTray.classList.remove('is-hidden');
    } else {
      dom.mobileDockTray.innerHTML = '';
      dom.mobileDockTray.classList.add('is-hidden');
    }
  }
  dom.mobileDockCount.textContent = `托盘 ${items.length}/${MAX_TRAY_ITEMS}`;
  dom.mobileDockPrice.textContent = items.length > 0 && estimatedTotal > subtotal
    ? `¥${subtotal.toFixed(0)} ≈ ¥${estimatedTotal}`
    : `¥${subtotal.toFixed(2)}`;
  const rushPrefix = state.rushHourLeft > 0 ? `🔥高峰(${state.rushHourLeft}) · ` : '';
  const craftPrefix = storeData.activeCraftDish ? `🧪特调+¥${storeData.activeCraftDish.bonus} · ` : '';
  const livePrefix = rushPrefix + craftPrefix;

  if (state.activeCounterEvent) {
    dom.mobileDockSub.textContent = '请先在上方橱窗处理「街角小插曲」';
  } else if (state.trayBagged && bagInfo?.eligible) {
    dom.mobileDockSub.textContent = `${livePrefix}🛍️ ${bagInfo.label} (+¥${bagInfo.bonus})`;
  } else if (combo) {
    dom.mobileDockSub.textContent = `${livePrefix}✨ ${combo.name} (+¥${combo.bonus})`;
  } else if (state.customerServed && state.currentCustomer) {
    dom.mobileDockSub.textContent = `${livePrefix}已接待 ${state.currentCustomer.name} · 可看小票或迎下一位`;
  } else if (state.currentCustomer) {
    // 滚到货架时已经看不到橱窗，把客人的线索带到底栏
    dom.mobileDockSub.textContent = `${livePrefix}${state.currentCustomer.name}：${state.currentCustomer.hints.join('、')}`;
  } else {
    dom.mobileDockSub.textContent = `${livePrefix}轻点右侧「迎接客人」开始营业`;
  }

  const showReceiptShortcut = Boolean(state.currentReceipt && (!state.currentCustomer || state.customerServed));
  const isBusy = state.isHeating || state.isIcing || state.isBagging;

  if (dom.mobileSmartMatchBtn) {
    const showMobileMatch = Boolean(state.currentCustomer && !state.customerServed && !state.activeCounterEvent && items.length < 2);
    dom.mobileSmartMatchBtn.classList.toggle('is-hidden', !showMobileMatch);
    dom.mobileSmartMatchBtn.disabled = isBusy;
  }

  if (dom.mobileComboBtn) {
    const showMobileCombo = Boolean(
      !state.activeCounterEvent &&
      ((!state.currentCustomer && !showReceiptShortcut) ||
        (state.currentCustomer && !state.customerServed && items.length === 0))
    );
    dom.mobileComboBtn.classList.toggle('is-hidden', !showMobileCombo);
    dom.mobileComboBtn.disabled = isBusy;
  }

  const needHeatWish = Boolean(state.currentCustomer && !state.customerServed && state.currentWish?.id === 'wish_heat' && hasHeatable && !state.trayHeated);
  const needIceWish = Boolean(state.currentCustomer && !state.customerServed && state.currentWish?.id === 'wish_ice' && hasIceable && !state.trayIced);
  const needBagWish = Boolean(state.currentCustomer && !state.customerServed && state.currentWish?.id === 'wish_bag' && bagInfo?.eligible && !state.trayBagged);
  dom.mobileHeatBtn.classList.toggle('is-heating', state.isHeating);
  dom.mobileHeatBtn.classList.toggle('is-heated', state.trayHeated);
  dom.mobileHeatBtn.classList.toggle('is-wish-pulse', needHeatWish);
  dom.mobileHeatBtn.classList.toggle('is-hidden', !state.currentCustomer || state.customerServed || !hasHeatable);
  dom.mobileIceBtn.classList.toggle('is-wish-pulse', needIceWish);

  if (state.isHeating) {
    dom.mobileHeatBtn.disabled = true;
    dom.mobileHeatBtn.textContent = '♨ 加热中';
  } else if (state.trayHeated) {
    dom.mobileHeatBtn.disabled = true;
    dom.mobileHeatBtn.textContent = '♨ 已热';
  } else {
    dom.mobileHeatBtn.disabled = !hasHeatable || state.isIcing || state.isBagging;
    dom.mobileHeatBtn.textContent = '♨ 加热';
  }

  dom.mobileIceBtn.classList.toggle('is-icing', state.isIcing);
  dom.mobileIceBtn.classList.toggle('is-iced', state.trayIced);
  dom.mobileIceBtn.classList.toggle('is-hidden', !state.currentCustomer || state.customerServed || !hasIceable);

  if (state.isIcing) {
    dom.mobileIceBtn.disabled = true;
    dom.mobileIceBtn.textContent = '🧊 加冰中';
  } else if (state.trayIced) {
    dom.mobileIceBtn.disabled = true;
    dom.mobileIceBtn.textContent = '🧊 已冰';
  } else {
    dom.mobileIceBtn.disabled = !hasIceable || state.isHeating || state.isBagging;
    dom.mobileIceBtn.textContent = '🧊 加冰';
  }

  if (dom.mobileBagBtn) {
    const showBag = Boolean(state.currentCustomer && !state.customerServed && bagInfo?.eligible);
    dom.mobileBagBtn.classList.toggle('is-hidden', !showBag);
    dom.mobileBagBtn.classList.toggle('is-bagging', state.isBagging);
    dom.mobileBagBtn.classList.toggle('is-bagged', state.trayBagged);
    dom.mobileBagBtn.classList.toggle('is-wish-pulse', needBagWish);
    if (state.isBagging) {
      dom.mobileBagBtn.disabled = true;
      dom.mobileBagBtn.textContent = '🛍️ 打包中';
    } else if (state.trayBagged) {
      dom.mobileBagBtn.disabled = true;
      dom.mobileBagBtn.textContent = '🛍️ 已打包';
    } else {
      dom.mobileBagBtn.disabled = !showBag || state.isHeating || state.isIcing;
      dom.mobileBagBtn.textContent = `🛍️ 打包`;
    }
  }

  dom.mobileReceiptBtn.classList.toggle('is-hidden', !showReceiptShortcut);

  if (state.activeCounterEvent) {
    dom.mobileMainBtn.disabled = true;
    dom.mobileMainBtn.textContent = '小插曲中';
  } else if (!state.currentCustomer) {
    dom.mobileMainBtn.disabled = false;
    dom.mobileMainBtn.textContent = '迎接客人';
  } else if (state.customerServed) {
    dom.mobileMainBtn.disabled = false;
    dom.mobileMainBtn.textContent = extras.nextLabel() || '下一位客人';
  } else {
    dom.mobileMainBtn.disabled = items.length === 0 || isBusy;
    dom.mobileMainBtn.textContent = items.length > 0 ? `结账 (${items.length}件)` : '请选择商品';
  }
}

function renderTray() {
  syncSpotlightUI();
  const items = getTrayItems();
  extras.renderHud(buildNightOrder(items));
  syncServeButtons();
  dom.appShell.classList.toggle('is-serving', Boolean(state.currentCustomer) && !state.customerServed && !state.activeCounterEvent);
  dom.nextCustomerBtn.textContent = extras.nextLabel() || '目送离开 · 迎接下一位';
  dom.trayCount.textContent = String(items.length);

  const combo = detectActiveCombo(state.trayItemIds);
  if (dom.registerScreen) {
    dom.registerScreen.classList.toggle('has-combo', Boolean(combo));
  }
  dom.comboPreviewBanner.dataset.addPartnerId = '';
  if (combo) {
    dom.comboPreviewBanner.classList.remove('is-hidden', 'is-hint');
    dom.comboPreviewBanner.innerHTML = `
      <span>✨ 触发套餐：${combo.name}</span>
      <strong>+¥${combo.bonus}</strong>
    `;
  } else if (state.trayItemIds.length === 1) {
    const heldId = state.trayItemIds[0];
    const discoveredSet = new Set(storeData.discoveredCombos || []);
    const activeCust = state.currentCustomer && !state.customerServed ? state.currentCustomer : null;
    const unlockedItems = ITEMS.filter(isItemUnlocked);
    const partnerCandidates = [];

    COMBOS.forEach((c) => {
      let bestPartner = null;
      let bestPartnerScore = -1;
      unlockedItems.forEach((cand) => {
        if (cand.id === heldId) return;
        if (!c.match([heldId, cand.id])) return;
        const custScore = activeCust ? getCustomerItemPreferenceScore(activeCust, cand.id) : 0;
        const quickPref = Array.isArray(c.quickItems) && c.quickItems.includes(cand.id) ? 1 : 0;
        const score = custScore * 20 + quickPref;
        if (score > bestPartnerScore) {
          bestPartnerScore = score;
          bestPartner = cand;
        }
      });
      if (bestPartner) {
        const custFit = activeCust ? getCustomerItemPreferenceScore(activeCust, bestPartner.id) : 0;
        partnerCandidates.push({
          combo: c,
          partner: bestPartner,
          custFit,
          isUndiscovered: discoveredSet.has(c.id) ? 0 : 1
        });
      }
    });

    partnerCandidates.sort((a, b) => {
      if (b.custFit !== a.custFit) return b.custFit - a.custFit;
      if (b.isUndiscovered !== a.isUndiscovered) return b.isUndiscovered - a.isUndiscovered;
      return b.combo.bonus - a.combo.bonus;
    });

    const bestPick = partnerCandidates[0] || null;
    if (bestPick) {
      const { combo: hintCombo, partner: partnerItem } = bestPick;
      dom.comboPreviewBanner.classList.remove('is-hidden');
      dom.comboPreviewBanner.classList.add('is-hint');
      dom.comboPreviewBanner.dataset.addPartnerId = partnerItem.id;
      dom.comboPreviewBanner.title = `点击一键加入「${partnerItem.name}」凑齐套餐`;
      dom.comboPreviewBanner.innerHTML = `
        <span>💡 点此加「${partnerItem.name}」凑齐「${discoveredSet.has(hintCombo.id) ? hintCombo.name : '隐藏黄金套餐'}」</span>
        <strong>+¥${hintCombo.bonus}</strong>
      `;
    } else {
      dom.comboPreviewBanner.classList.add('is-hidden');
      dom.comboPreviewBanner.classList.remove('is-hint');
    }
  } else {
    dom.comboPreviewBanner.classList.add('is-hidden');
    dom.comboPreviewBanner.classList.remove('is-hint');
  }
  if (dom.quickComboPanel && !dom.quickComboPanel.classList.contains('is-hidden')) {
    renderQuickComboPanel();
  }

  const hasHeatable = state.trayItemIds.some((id) => isHeatable(id));
  const hasIceable = state.trayItemIds.some((id) => isIceable(id));
  const bagInfo = canPackMagicBag(items);
  const heatBonusPreview = getHeatBonusAmount();
  const iceBonusPreview = getIceBonusAmount();

  const needHeatWish = Boolean(state.currentCustomer && !state.customerServed && state.currentWish?.id === 'wish_heat' && hasHeatable && !state.trayHeated);
  const needIceWish = Boolean(state.currentCustomer && !state.customerServed && state.currentWish?.id === 'wish_ice' && hasIceable && !state.trayIced);
  const needBagWish = Boolean(state.currentCustomer && !state.customerServed && state.currentWish?.id === 'wish_bag' && bagInfo.eligible && !state.trayBagged);
  dom.heatTrayBtn.classList.toggle('is-heating', state.isHeating);
  dom.heatTrayBtn.classList.toggle('is-heated', state.trayHeated);
  dom.heatTrayBtn.classList.toggle('is-wish-pulse', needHeatWish);
  dom.iceTrayBtn.classList.toggle('is-wish-pulse', needIceWish);
  if (state.isHeating) {
    dom.heatTrayBtn.disabled = true;
    dom.heatTrayBtn.textContent = '♨ 加热中…';
  } else if (state.trayHeated) {
    dom.heatTrayBtn.disabled = true;
    dom.heatTrayBtn.textContent = `♨ 已热 +¥${heatBonusPreview}`;
  } else {
    dom.heatTrayBtn.disabled = !hasHeatable || state.customerServed || state.isIcing || state.isBagging;
    dom.heatTrayBtn.textContent = `♨ 加热 (+¥${heatBonusPreview})`;
  }

  dom.iceTrayBtn.classList.toggle('is-icing', state.isIcing);
  dom.iceTrayBtn.classList.toggle('is-iced', state.trayIced);
  if (state.isIcing) {
    dom.iceTrayBtn.disabled = true;
    dom.iceTrayBtn.textContent = '🧊 加冰中…';
  } else if (state.trayIced) {
    dom.iceTrayBtn.disabled = true;
    dom.iceTrayBtn.textContent = `🧊 已冰 +¥${iceBonusPreview}`;
  } else {
    dom.iceTrayBtn.disabled = !hasIceable || state.customerServed || state.isHeating || state.isBagging;
    dom.iceTrayBtn.textContent = `🧊 加冰 (+¥${iceBonusPreview})`;
  }

  if (dom.bagTrayBtn) {
    dom.bagTrayBtn.classList.toggle('is-bagging', state.isBagging);
    dom.bagTrayBtn.classList.toggle('is-bagged', state.trayBagged && bagInfo.eligible);
    dom.bagTrayBtn.classList.toggle('is-wish-pulse', needBagWish);
    if (state.isBagging) {
      dom.bagTrayBtn.disabled = true;
      dom.bagTrayBtn.textContent = '🛍️ 打包中…';
    } else if (state.trayBagged && bagInfo.eligible) {
      dom.bagTrayBtn.disabled = true;
      dom.bagTrayBtn.textContent = `🛍️ 已打包 +¥${bagInfo.bonus}`;
    } else {
      dom.bagTrayBtn.disabled = !bagInfo.eligible || state.customerServed || state.isHeating || state.isIcing;
      dom.bagTrayBtn.textContent = bagInfo.eligible ? `🛍️ 魔法袋 (+¥${bagInfo.bonus})` : items.length >= MAX_TRAY_ITEMS ? '🛍️ 需跨 2 个货架' : '🛍️ 满 3 件可打包';
    }
  }

  // Live bonus preview chips on cash register
  const ev = getActiveEvent();
  const bonusPreviews = [];
  if (storeData.activeCraftDish && items.length > 0) {
    bonusPreviews.push(`🧪 手作特调 +¥${storeData.activeCraftDish.bonus}`);
  }
  if (state.trayBagged && bagInfo.eligible) {
    bonusPreviews.push(`🛍️ ${bagInfo.label} +¥${bagInfo.bonus}`);
  }
  if (state.rushHourLeft > 0 && items.length > 0) {
    bonusPreviews.push(`🔥 深夜高峰 +50% (剩${state.rushHourLeft}单)`);
  }
  if (items.some((it) => it.shelf === ev.bonusShelf || (ev.bonusItem && it.id === ev.bonusItem))) {
    bonusPreviews.push(`黑板报 +¥${ev.bonusAmount}`);
  }
  if (items.some((it) => isDailySpecial(it.id))) {
    bonusPreviews.push('今日推荐 +20%');
  }
  if (state.trayHeated && hasHeatable) {
    bonusPreviews.push(`♨ 已加热 +¥${heatBonusPreview}`);
  }
  if (state.trayIced && hasIceable) {
    bonusPreviews.push(`🧊 已加冰 +¥${iceBonusPreview}`);
  }
  if ((storeData.activeBuffs?.dashi_pack || 0) > 0 && items.length > 0) {
    bonusPreviews.push('🍲 高汤 +30%');
  }
  if (bonusPreviews.length > 0) {
    dom.registerBonusHints.classList.remove('is-hidden');
    dom.registerBonusHints.innerHTML = bonusPreviews.map((b) => `<span class="bonus-preview-chip">${b}</span>`).join('');
  } else {
    dom.registerBonusHints.classList.add('is-hidden');
    dom.registerBonusHints.innerHTML = '';
  }

  const subtotal = items.reduce((sum, it) => sum + getEffectiveItemPrice(it, storeData), 0);
  let estBonus = 0;
  if (items.length > 0) {
    if (combo) estBonus += combo.bonus;
    if (state.trayHeated && hasHeatable) estBonus += heatBonusPreview;
    if (state.trayIced && hasIceable) estBonus += iceBonusPreview;
    if (state.trayBagged && bagInfo.eligible) estBonus += bagInfo.bonus;
    if (storeData.activeCraftDish) estBonus += storeData.activeCraftDish.bonus;
    if (items.some((it) => it.shelf === ev.bonusShelf || (ev.bonusItem && it.id === ev.bonusItem))) estBonus += ev.bonusAmount;
    if (items.some((it) => isDailySpecial(it.id))) estBonus += Math.max(2, Math.round(subtotal * 0.2));
    if (state.rushHourLeft > 0 && estBonus > 0) estBonus += Math.max(2, Math.round(estBonus * 0.5));
  }
  let estimatedTotal = subtotal + estBonus;
  if (items.length > 0 && (storeData.activeBuffs?.dashi_pack || 0) > 0) {
    estimatedTotal += Math.max(3, Math.round(estimatedTotal * 0.3));
  }
  syncMobileDock(items, subtotal, combo, hasHeatable, hasIceable, bagInfo, estimatedTotal);

  if (items.length === 0) {
    dom.trayPrice.textContent = '¥0.00';
    dom.traySlot.innerHTML = `<p class="tray-empty">从货架挑商品放进托盘（最多 3 件）</p>`;
    dom.checkoutBtn.disabled = true;
    dom.checkoutBtn.textContent = state.activeCounterEvent
      ? '请先处理街角小插曲'
      : state.currentCustomer
        ? (state.customerServed ? '本次已结账' : `请选择递给${state.currentCustomer.name}的小物`)
        : '请先摇响门铃迎接客人';
    dom.clearTrayBtn.disabled = true;
    return;
  }

  dom.trayPrice.innerHTML = estimatedTotal > subtotal
    ? `¥${subtotal.toFixed(2)} <span class="tray-est-pill">≈ ¥${estimatedTotal}</span>`
    : `¥${subtotal.toFixed(2)}`;
  dom.traySlot.innerHTML = items.map((it) => {
    const effPrice = getEffectiveItemPrice(it, storeData);
    const marks = `${state.trayHeated && isHeatable(it.id) ? ' ♨' : ''}${state.trayIced && isIceable(it.id) ? ' 🧊' : ''}${state.trayBagged && bagInfo.eligible ? ' 🛍️' : ''}`;
    return `
      <div class="tray-item-row">
        <div class="item-icon">${it.icon}</div>
        <div class="tray-item-meta">
          <p class="tray-item-name">${it.name}${marks}</p>
        </div>
        <span class="tray-item-price">${effPrice === 0 ? '奇物' : `¥${effPrice}`}</span>
        <button class="tray-remove-btn" type="button" data-remove-id="${it.id}" aria-label="移出托盘">×</button>
      </div>
    `;
  }).join('');


  const canCheckout = Boolean(
    state.currentCustomer && !state.customerServed && !state.isHeating && !state.isIcing && !state.isBagging && !state.activeCounterEvent && state.mode === 'counter'
  );
  dom.checkoutBtn.disabled = !canCheckout;
  dom.checkoutBtn.textContent = state.currentCustomer
    ? (state.customerServed ? '本次已结账' : `扫码结账 (${items.length}件) · 递给${state.currentCustomer.name}`)
    : '请先摇响门铃迎接客人';
  dom.clearTrayBtn.disabled = state.isHeating || state.isIcing || state.isBagging;
}

// ---- Counter Customer Loop (with Rare VIP Visitors & Signboard Supply) ----
function pickWeightedCustomer(candidates) {
  if (!candidates || candidates.length === 0) return CUSTOMERS[0];
  const recentSet = new Set(state.recentCustomerIds || []);
  const nonRecent = candidates.filter((c) => !recentSet.has(c.id));
  const activePool = nonRecent.length > 0 ? nonRecent : candidates;

  const weighted = activePool.map((c) => {
    const count = storeData.metCustomers[c.id]?.count || 0;
    // Strongly favor 1-visit guests so they return for chapter 2/3 stories instead of vanishing
    const weight = count === 0 ? 3.5 : count === 1 ? 3.2 : count === 2 ? 2.0 : 1.0;
    return { c, weight };
  });
  const totalWeight = weighted.reduce((sum, entry) => sum + entry.weight, 0);
  let roll = Math.random() * totalWeight;
  for (const entry of weighted) {
    roll -= entry.weight;
    if (roll <= 0) return entry.c;
  }
  return weighted[weighted.length - 1].c;
}

function pickNextCustomer() {
  // Priority 0: Player-invited regular guest from Customer Almanac
  if (state.invitedCustomerId) {
    const invited = CUSTOMERS.find((c) => c.id === state.invitedCustomerId);
    state.invitedCustomerId = null;
    syncCounterLiveStrip();
    if (invited) {
      state.currentCustomerWasInvited = true;
      return invited;
    }
  }
  state.currentCustomerWasInvited = false;

  const currentId = state.currentCustomer ? state.currentCustomer.id : null;
  const pool = CUSTOMERS.filter((c) => c.id !== currentId);
  const rarePool = pool.filter((c) => c.isRare);
  const regularPool = pool.filter((c) => !c.isRare);

  // Supply buff: Signboard guarantees unmet customer or Rare VIP!
  if ((storeData.activeBuffs?.signboard || 0) > 0) {
    spendBuff('signboard');
    saveStoreData(storeData);
    const unmetRare = rarePool.filter((c) => !storeData.metCustomers[c.id]);
    const unmetAll = pool.filter((c) => !storeData.metCustomers[c.id]);
    if (unmetRare.length > 0) {
      return pickWeightedCustomer(unmetRare);
    }
    if (unmetAll.length > 0) {
      return pickWeightedCustomer(unmetAll);
    }
    if (rarePool.length > 0) {
      return pickWeightedCustomer(rarePool);
    }
  }

  // Natural ~24% (+8% Star Compass charm, +8% Aurora Curtain) Rare VIP surprise after 2 served guests
  const rareRate = 0.24 + (hasCharm('charm_star_compass') ? 0.08 : 0) + (hasUpgrade(storeData, 'aurora_curtain') ? 0.08 : 0) + (getTodayFortune(storeData)?.rareBonusRate || 0);
  if (storeData.servedCount >= 2 && rarePool.length > 0 && Math.random() < rareRate) {
    const unmetRare = rarePool.filter((c) => !storeData.metCustomers[c.id]);
    const metRare = rarePool.filter((c) => Boolean(storeData.metCustomers[c.id]));
    // Allow already-met rare guests a 30% chance to revisit even before all rare guests are met
    const pickPool = unmetRare.length > 0 && (metRare.length === 0 || Math.random() < 0.7)
      ? unmetRare
      : rarePool;
    return pickWeightedCustomer(pickPool);
  }

  const periodMatches = regularPool.filter((c) => c.periods.includes(state.currentPeriod));
  const offPeriodPool = regularPool.filter((c) => !c.periods.includes(state.currentPeriod));
  const unmetInPeriod = periodMatches.filter((c) => !storeData.metCustomers[c.id]);
  const unmetAny = regularPool.filter((c) => !storeData.metCustomers[c.id]);

  let candidates = periodMatches;
  if (unmetInPeriod.length > 0) {
    candidates = unmetInPeriod;
  } else if (unmetAny.length > 0 && Math.random() < 0.55) {
    candidates = unmetAny;
  } else if (offPeriodPool.length > 0 && Math.random() < 0.35) {
    // Let cross-period guests revisit instead of disappearing after their 1st visit
    candidates = offPeriodPool;
  } else if (candidates.length === 0) {
    candidates = regularPool;
  }

  return pickWeightedCustomer(candidates);
}

function getFamiliarityLabel(customer, count) {
  if (customer.isRare) {
    return count ? `✨ 稀有熟客 · 第 ${count + 1} 次` : '✨ 稀有访客';
  }
  if (!count) return '初访客人';
  if (count === 1) return '熟客 · 二段故事';
  if (count < 4) return `熟客 · 第 ${count + 1} 次`;
  return `老朋友 · 第 ${count + 1} 次`;
}

function scrollStageIntoViewIfMobile() {
  if (!isMobileViewport()) return;
  const rect = dom.windowStage.getBoundingClientRect();
  if (rect.top < 0 || rect.bottom < 120) {
    dom.windowStage.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// ---- Random Street-Corner Micro-Event System ----
function shouldTriggerCounterEvent() {
  if (storeData.servedCount < 2 || state.activeCounterEvent || storeData.night.run) return false;
  if (state.guestsSinceLastEvent >= 5) return true;
  if (state.guestsSinceLastEvent >= 3 && Math.random() < 0.45) return true;
  return false;
}

function showCounterEvent(eventId) {
  const ev = COUNTER_EVENTS.find((e) => e.id === eventId) || COUNTER_EVENTS[Math.floor(Math.random() * COUNTER_EVENTS.length)];
  state.activeCounterEvent = ev;
  state.currentCustomer = null;
  state.customerServed = false;

  audioEngine.playEventChime();
  dom.idleCounter.classList.add('is-hidden');
  dom.customerStage.classList.add('is-hidden');
  dom.eventStage.classList.remove('is-hidden');
  dom.counterEventOutcome.classList.add('is-hidden');
  dom.counterEventChoices.classList.remove('is-hidden');

  dom.counterEventKicker.textContent = ev.kicker || '✨ 街角突发事件';
  dom.counterEventTitle.textContent = ev.title;
  dom.counterEventDesc.textContent = ev.desc;

  dom.counterEventChoices.innerHTML = ev.choices
    .map((ch, idx) => {
      const canAfford = (storeData.balance || 0) >= (ch.cost || 0);
      return `
        <button class="event-choice-btn" type="button" data-event-choice="${idx}" ${canAfford ? '' : 'disabled'}>
          <span class="event-choice-title">${ch.label}</span>
          <span class="event-choice-sub">${canAfford ? ch.sub : `零钱不足（需 ¥${ch.cost}）`}</span>
        </button>
      `;
    })
    .join('');

  dom.counterEventChoices.querySelectorAll('[data-event-choice]').forEach((btn) => {
    btn.addEventListener('click', () => resolveCounterEvent(Number(btn.dataset.eventChoice)));
  });

  renderTray();
  scrollStageIntoViewIfMobile();
}

function resolveCounterEvent(choiceIndex) {
  const ev = state.activeCounterEvent;
  if (!ev) return;
  const choice = ev.choices[choiceIndex];
  if (!choice) return;
  if ((choice.cost || 0) > (storeData.balance || 0)) {
    showToast(`可用零钱不足（需要 ¥${choice.cost}）`);
    return;
  }

  if (choice.cost > 0) {
    storeData.balance -= choice.cost;
  }

  const outcomeMsg = choice.apply(storeData);
  storeData.eventsResolved = (storeData.eventsResolved || 0) + 1;
  const newlyUnlocked = checkAndUnlockSpecials(storeData);
  const earnedAch = checkNewAchievements(false);
  saveStoreData(storeData);

  audioEngine.playCashRegister();
  dom.counterEventChoices.classList.add('is-hidden');
  dom.counterEventOutcome.classList.remove('is-hidden');
  dom.counterEventOutcomeText.textContent = outcomeMsg;

  updateHeaderAndLedger();
  renderShelf();
  renderTray();

  if (newlyUnlocked.length > 0) {
    showToast(`✨ 解锁新藏品：${newlyUnlocked.join('、')}`);
  } else if (earnedAch.length > 0) {
    showToast(`🏆 解锁成就「${earnedAch[0].name}」奖金 +¥${earnedAch.length * 15}！`);
  }
}

function continueFromEvent() {
  state.activeCounterEvent = null;
  state.guestsSinceLastEvent = 0;
  dom.eventStage.classList.add('is-hidden');
  inviteCustomer(true);
}

function inviteCustomer(skipEvent = false) {
  cancelAutoBell();
  if (extras.nightGate()) return;
  if (!skipEvent && shouldTriggerCounterEvent()) {
    showCounterEvent();
    return;
  }

  state.activeCounterEvent = null;
  state.guestsSinceLastEvent += 1;
  dom.eventStage.classList.add('is-hidden');

  const customer = pickNextCustomer();
  state.recentCustomerIds = [...(state.recentCustomerIds || []).filter((id) => id !== customer.id), customer.id].slice(-6);
  const visitInfo = storeData.metCustomers[customer.id];
  const visitCount = visitInfo ? visitInfo.count : 0;
  const bondInfo = getCustomerBondInfo(visitInfo);

  let storyChapter = 1;
  let requestCopy = customer.request;
  if (visitCount >= 2 && CHAPTER3_STORIES[customer.id]) {
    storyChapter = 3;
    requestCopy = CHAPTER3_STORIES[customer.id].request;
  } else if (visitCount >= 1 && REVISIT_STORIES[customer.id]) {
    storyChapter = 2;
    requestCopy = REVISIT_STORIES[customer.id].request;
  }

  // Lucky Bell supply guarantees a boosted (+¥8) Special Wish; otherwise 35% chance after 2 served guests
  let wish = null;
  let wishBoosted = false;
  if ((storeData.activeBuffs?.lucky_bell || 0) > 0) {
    spendBuff('lucky_bell');
    wish = SPECIAL_WISHES[Math.floor(Math.random() * SPECIAL_WISHES.length)];
    wishBoosted = true;
    saveStoreData(storeData);
  } else if (storeData.servedCount >= 2 && Math.random() < 0.35) {
    wish = SPECIAL_WISHES[Math.floor(Math.random() * SPECIAL_WISHES.length)];
  }

  state.currentCustomer = customer;
  state.storyChapter = storyChapter;
  state.currentWish = wish;
  state.wishBoosted = wishBoosted;
  state.customerServed = false;
  state.manekiPettedThisTurn = false;
  state.chattedThisTurn = false;
  drawNightChallengeFor(customer);

  if (customer.isRare) {
    audioEngine.playFocusComplete();
    showToast(`✨ 稀有访客「${customer.name}」推门光临了！`);
  } else {
    audioEngine.playDoorChime();
  }

  dom.idleCounter.classList.add('is-hidden');
  dom.customerStage.classList.remove('is-hidden');
  dom.afterCheckoutActions.classList.add('is-hidden');
  dom.dialogueBox.classList.toggle('is-rare', Boolean(customer.isRare));

  dom.chatterNote.classList.add('is-hidden');
  dom.chatterNote.textContent = '';
  dom.chatterBtn.classList.remove('is-hidden');
  dom.chatterBtn.disabled = false;
  dom.chatterBtn.textContent = '💬 聊两句';

  dom.customerPortraitWrap.innerHTML = customer.portrait;
  dom.customerName.textContent = customer.name;
  dom.customerRole.textContent = customer.role;

  if (bondInfo.level >= 2) {
    dom.customerBondTag.textContent = bondInfo.label;
    dom.customerBondTag.classList.toggle('is-best', bondInfo.isBestFriend);
    dom.customerBondTag.classList.remove('is-hidden');
  } else {
    dom.customerBondTag.classList.add('is-hidden');
  }

  dom.customerVisitTag.textContent =
    storyChapter === 3
      ? `老朋友 · 联动终章`
      : visitCount === 0
        ? `${getFamiliarityLabel(customer, visitCount)} · 再光顾解锁第二幕`
        : visitCount === 1 && CHAPTER3_STORIES[customer.id]
          ? `${getFamiliarityLabel(customer, visitCount)} · 再来解锁终章`
          : getFamiliarityLabel(customer, visitCount);

  setDialogueTextAnimated(requestCopy);

  const hintHtml = customer.hints
    .map((h) => `<span class="hint-chip"># ${h}</span>`)
    .join('');
  const rememberedFavs = (Array.isArray(visitInfo?.favoriteItems) ? visitInfo.favoriteItems : [])
    .slice(0, 2)
    .map((fid) => ITEMS.find((it) => it.id === fid))
    .filter((it) => it && isItemUnlocked(it));
  hideCustomerReaction();
  const favHtml = rememberedFavs
    .map((it) => `<button class="fav-hint-chip" type="button" data-quick-add-item="${it.id}" title="点击一键将TA常点的「${escapeAttr(it.name)}」加入托盘">♥ 常点：${it.name}</button>`)
    .join('');
  const wishLabel = wish
    ? (wishBoosted ? wish.label.replace(/\+¥(\d+)/, (_, n) => `+¥${Number(n) * 2} 🎐`) : wish.label)
    : '';
  const wishHtml = wish ? `<span class="wish-chip">${wishLabel}</span>` : '';
  dom.dialogueHints.innerHTML = hintHtml + favHtml + wishHtml;

  updateHeaderAndLedger();
  renderShelf();
  renderTray();
  scrollStageIntoViewIfMobile();
}

// ---- Customer Chatter ("聊两句") Interaction ----
// ---- 一键接待：迎客 → 寒暄 → 搭配 → 加工 → 结账 ----
const wait = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });
const guestWaiting = () => Boolean(state.currentCustomer) && !state.customerServed;

function syncServeButtons() {
  const run = state.serveRun;
  const label = run ? `■ 停下（${run.done}/${run.total}）` : '⚡ 一键接待';
  dom.oneServeBtn.textContent = label;
  dom.tenServeBtn.classList.toggle('is-hidden', Boolean(run));
  dom.mobileServeBtn.textContent = run ? `■ ${run.done}/${run.total}` : '⚡ 一键';
  [dom.oneServeBtn, dom.mobileServeBtn].forEach((btn) => btn.classList.toggle('is-running', Boolean(run)));
  // 今夜营业要靠自己判断；小插曲得先选
  const blocked = Boolean(storeData.night.run || state.activeCounterEvent);
  [dom.oneServeBtn, dom.tenServeBtn, dom.mobileServeBtn].forEach((btn) => { btn.disabled = blocked && !run; });
}

function stopServeRun() {
  if (!state.serveRun) return;
  const { done, earned } = state.serveRun;
  state.serveRun = null;
  syncServeButtons();
  if (done > 1) showToast(`⚡ 连续接待 ${done} 位客人，进账 ¥${earned}`);
}

async function startServeRun(total) {
  if (state.serveRun) {
    stopServeRun();
    return;
  }
  if (storeData.night.run) {
    showToast('🌃 今夜营业要靠店长自己判断，一键接待先歇一晚');
    return;
  }
  if (state.activeCounterEvent) {
    showToast('先处理完柜台上的小插曲吧');
    return;
  }
  const run = { total, done: 0, earned: 0 };
  state.serveRun = run;
  syncServeButtons();
  const alive = () => state.serveRun === run && !storeData.night.run && !state.activeCounterEvent;
  // 等一小会儿；弹窗开着或正在加工时一直等。返回是否还该继续
  const pause = async (ms) => {
    await wait(storeData.sandbox.instant ? 60 : ms);
    while (alive() && (getOpenModal() || state.isHeating || state.isIcing || state.isBagging)) await wait(60);
    return alive();
  };

  while (alive() && run.done < total) {
    cancelAutoBell();
    if (!guestWaiting()) {
      inviteCustomer(true); // 小插曲不会丢，留到下次手动摇铃
      if (!(await pause(600)) || !guestWaiting()) break;
    }
    const guest = state.currentCustomer;
    const steps = [
      () => handleChatter(),
      () => { if (state.trayItemIds.length === 0) handleSmartMatch(); }, // 已经挑好的不动
      () => handleHeatTray(),
      () => handleIceTray(),
      () => { if (canPackMagicBag().eligible) handleBagTray(); }
    ];
    for (const step of steps) {
      if (guestWaiting() && state.currentCustomer === guest) step();
      if (!(await pause(220))) break;
    }
    if (!alive()) break;
    // 玩家中途自己结了账，或换了客人：重新来
    if (state.currentCustomer !== guest || state.customerServed) continue;
    const before = storeData.totalRevenue;
    handleCheckout();
    if (!state.customerServed) break;
    run.done += 1;
    run.earned += storeData.totalRevenue - before;
    syncServeButtons();
    if (run.done < total && !(await pause(1300))) break;
  }
  if (state.serveRun === run) stopServeRun();
}

// ---- 一键领取 ----
function syncClaimAllButton() {
  const n = countClaimables(storeData);
  dom.claimAllBtn.classList.toggle('is-hidden', n < 2);
  dom.claimAllBtn.textContent = `🎀 一键领取 ${n} 份`;
}

function closeClaimModal() {
  dom.claimModal.classList.add('is-hidden');
  syncModalScrollLock();
}

function handleClaimAll() {
  const haul = claimEverything(storeData);
  if (haul.lines.length === 0) return;
  state.rushHourLeft += haul.rushOrders;
  const unlocked = checkAndUnlockSpecials(storeData);
  const earnedAch = checkNewAchievements(false);
  if (unlocked.length > 0) haul.lines.push({ icon: '✨', name: '新藏品', text: unlocked.join('、') });
  if (earnedAch.length > 0) haul.lines.push({ icon: '🏆', name: '新成就', text: `${earnedAch.map((a) => a.name).join('、')}，奖金 ¥${earnedAch.length * 15}` });
  saveStoreData(storeData);
  audioEngine.playLuckyBagChime();
  updateHeaderAndLedger();
  syncCounterLiveStrip();
  renderShelf();
  renderTray();
  dom.claimModalBody.innerHTML = `
    <p class="claim-total">零钱 <b>+¥${haul.coins + earnedAch.length * 15}</b></p>
    <ul class="claim-list">${haul.lines.map((l) => `<li><span aria-hidden="true">${l.icon}</span><div><b>${l.name}</b><p>${l.text}</p></div></li>`).join('')}</ul>
    <button class="btn-primary btn-full" type="button" data-close-sheet="1">收好了</button>
  `;
  dom.claimModal.classList.remove('is-hidden');
  syncModalScrollLock();
}

function handleBuyAllUpgrades() {
  const { picks, cost } = buyPlannedUpgrades(storeData);
  if (picks.length === 0) return;
  const earnedAch = checkNewAchievements(false);
  saveStoreData(storeData);
  audioEngine.playCashRegister();
  updateHeaderAndLedger();
  renderAlmanac();
  showToast(`🔨 一次购入 ${picks.length} 件装潢，共 ¥${cost}${earnedAch.length > 0 ? `，并解锁 ${earnedAch.length} 枚成就 +¥${earnedAch.length * 15}` : ''}`);
}

function handleChatter(e) {
  if (e) e.stopPropagation();
  if (!state.currentCustomer || state.customerServed || state.chattedThisTurn) return;
  state.chattedThisTurn = true;
  finishTypewriter();

  const clue = CUSTOMER_CHATTER[state.currentCustomer.id] || '“能在这家亮着暖灯的小店歇一会儿，已经很开心啦。”';
  dom.chatterNote.textContent = clue;
  dom.chatterNote.classList.remove('is-hidden');
  dom.chatterBtn.disabled = true;
  dom.chatterBtn.textContent = hasCharm('charm_chatter_mug') ? '💬 已寒暄 (+¥2)' : '💬 已寒暄 (+¥1)';
  showCustomerReaction('💬 聊天好放松～');

  try {
    audioEngine.playScanBeep();
  } catch {
    // Ignore audio context autoplay errors on strict mobile browsers
  }
}

function evaluateComboMatch(customer, items) {
  let perfectHits = 0;
  let warmHits = 0;
  items.forEach((it) => {
    if (customer.perfectItems.includes(it.id)) perfectHits++;
    else if (customer.warmItems.includes(it.id)) warmHits++;
  });

  if (perfectHits > 0) return { matchType: 'perfect', perfectHits, warmHits };
  if (storeData.sandbox.alwaysPerfect && items.length > 0) return { matchType: 'perfect', perfectHits: 1, warmHits };
  if (warmHits > 0) return { matchType: 'warm', perfectHits, warmHits };
  return { matchType: 'curious', perfectHits, warmHits };
}

function drawNightChallengeFor(customer) {
  extras.drawChallenge(
    ITEMS.filter((it) => customer.perfectItems.includes(it.id) && isItemUnlocked(it)),
    ITEMS.filter(isItemUnlocked),
    (it) => getEffectiveItemPrice(it, storeData)
  );
}

// 「今夜营业」计分用的订单快照
function buildNightOrder(items, extra = {}) {
  const customer = state.currentCustomer;
  if (!customer || state.customerServed) return null;
  return {
    items,
    subtotal: items.reduce((sum, it) => sum + getEffectiveItemPrice(it, storeData), 0),
    matchType: evaluateComboMatch(customer, items).matchType,
    combo: Boolean(detectActiveCombo(items.map((it) => it.id))),
    heated: state.trayHeated && items.some((it) => isHeatable(it.id)),
    iced: state.trayIced && items.some((it) => isIceable(it.id)),
    bagged: state.trayBagged && canPackMagicBag(items).eligible,
    wish: false,
    crafted: Boolean(storeData.activeCraftDish),
    chatted: state.chattedThisTurn,
    returning: Boolean(storeData.metCustomers[customer.id]),
    ...extra
  };
}

function handleCheckout() {
  const items = getTrayItems();
  if (!state.currentCustomer || state.customerServed || state.isHeating || state.isIcing || state.isBagging || items.length === 0) return;

  finishTypewriter();

  const customer = state.currentCustomer;
  const prevLevel = getStoreLevelInfo(storeData.totalRevenue || 0).current.level;
  const prevVisit = storeData.metCustomers[customer.id];
  const wasAlreadyPerfect = prevVisit?.bestMatch === 'perfect';
  const prevBond = getCustomerBondInfo(prevVisit);

  const { matchType, perfectHits, warmHits } = evaluateComboMatch(customer, items);
  const matchLabels = {
    perfect: '★★★ 正中下怀',
    warm: '★★☆ 暖心合意',
    curious: '★☆☆ 意外惊喜'
  };

  if (matchType === 'perfect') {
    state.perfectStreak += 1;
  } else {
    state.perfectStreak = 0;
  }

  const activeCombo = detectActiveCombo(state.trayItemIds);
  const wasHeated = state.trayHeated && items.some((it) => isHeatable(it.id));
  const wasIced = state.trayIced && items.some((it) => isIceable(it.id));
  const bagInfo = canPackMagicBag(items);
  const wasBagged = state.trayBagged && bagInfo.eligible;

  const baseSubtotal = items.reduce((sum, it) => sum + getEffectiveItemPrice(it, storeData), 0);
  let tipBonus = 0;
  const bonusReasons = [];

  if (matchType === 'perfect') {
    tipBonus += perfectHits >= 2 ? 6 : 4;
    bonusReasons.push(perfectHits >= 2 ? '双倍绝配' : '暖心小费');
  } else if (matchType === 'warm') {
    tipBonus += warmHits >= 2 ? 3 : 2;
    bonusReasons.push('合意小费');
  }

  // Rare VIP Visitor generous bonus
  if (customer.isRare) {
    const rareAmt = matchType === 'perfect' ? customer.rareBonus : matchType === 'warm' ? Math.round(customer.rareBonus / 2) : 4;
    tipBonus += rareAmt;
    bonusReasons.push('稀有厚礼');
  }

  // Jiangtang food-blogger special challenge (heated, iced, bagged OR golden combo => viral boost!)
  let triggeredViral = false;
  if (customer.specialTask === 'craft' && (wasHeated || wasIced || wasBagged || activeCombo)) {
    tipBonus += 15;
    bonusReasons.push('探店爆款');
    storeData.activeBuffs.viral_double = (storeData.activeBuffs.viral_double || 0) + 1;
    triggeredViral = true;
  }

  // Chatter hospitality warmth
  if (state.chattedThisTurn) {
    tipBonus += hasCharm('charm_chatter_mug') ? 2 : 1;
    bonusReasons.push('亲切寒暄');
  }

  if (state.perfectStreak >= 2) {
    tipBonus += Math.min(5, state.perfectStreak);
    bonusReasons.push(`${state.perfectStreak}连绝配`);
  }

  if (wasHeated) {
    tipBonus += getHeatBonusAmount();
    bonusReasons.push('微波加热');
  }

  if (wasIced) {
    tipBonus += getIceBonusAmount();
    bonusReasons.push('现调加冰');
  }

  if (wasBagged) {
    tipBonus += bagInfo.bonus;
    bonusReasons.push(`🛍️${bagInfo.label}`);
  }

  let newlyDiscoveredCombo = null;
  const allMatchedCombos = detectMatchingCombos(state.trayItemIds);
  if (activeCombo) {
    tipBonus += activeCombo.bonus;
    bonusReasons.push('黄金套餐');
    if (hasCharm('charm_golden_ticket')) {
      tipBonus += 2;
      bonusReasons.push('黄金券');
    }
    allMatchedCombos.forEach((c) => {
      if (!storeData.discoveredCombos.includes(c.id)) {
        storeData.discoveredCombos.push(c.id);
        if (!newlyDiscoveredCombo) newlyDiscoveredCombo = c.name;
      }
    });
  }

  if (items.some((it) => isDailySpecial(it.id)) && baseSubtotal > 0) {
    tipBonus += Math.max(2, Math.round(baseSubtotal * 0.2));
    bonusReasons.push('今日推荐');
  }

  const ev = getActiveEvent();
  if (items.some((it) => it.shelf === ev.bonusShelf || (ev.bonusItem && it.id === ev.bonusItem))) {
    tipBonus += ev.bonusAmount;
    bonusReasons.push('黑板报');
  }

  if (hasUpgrade(storeData, 'lanterns')) {
    tipBonus += 1;
    bonusReasons.push('红灯笼');
  }
  if (hasUpgrade(storeData, 'neon_cat_sign')) {
    tipBonus += 2;
    bonusReasons.push('霓虹灯牌');
  }
  if (hasUpgrade(storeData, 'brass_mailbox')) {
    tipBonus += 1;
    bonusReasons.push('黄铜信箱');
  }
  if (hasUpgrade(storeData, 'warm_awning_lights')) {
    tipBonus += 2;
    bonusReasons.push('暖光灯串');
  }
  if (hasUpgrade(storeData, 'window_succulents') && items.some((it) => it.shelf === 'sundries' || it.shelf === 'special')) {
    tipBonus += 2;
    bonusReasons.push('窗台多肉');
  }
  if (hasUpgrade(storeData, 'hanging_windchime')) {
    tipBonus += 2;
    bonusReasons.push('玻璃风铃');
  }
  if (hasUpgrade(storeData, 'stained_glass_lamp')) {
    tipBonus += 2;
    bonusReasons.push('彩绘吊灯');
  }
  if (hasUpgrade(storeData, 'shoji_screen')) {
    tipBonus += 2;
    bonusReasons.push('格子窗棂');
  }
  if (hasUpgrade(storeData, 'maneki_neko') && Math.random() < 0.3) {
    tipBonus += 5;
    bonusReasons.push('招财猫');
  }

  // Capsule Charm Passive Perks
  if (hasCharm('charm_oden_pin') && items.some((it) => it.shelf === 'hot')) {
    tipBonus += 1;
    bonusReasons.push('热食徽章');
  }
  if (hasCharm('charm_croissant_key') && items.some((it) => it.shelf === 'bakery')) {
    tipBonus += 1;
    bonusReasons.push('烘焙挂件');
  }
  if (hasCharm('charm_soda_cap') && items.some((it) => it.shelf === 'cold')) {
    tipBonus += 1;
    bonusReasons.push('冷饮瓶盖');
  }
  if (hasCharm('charm_bandaid_clip') && items.some((it) => it.shelf === 'sundries')) {
    tipBonus += 1;
    bonusReasons.push('杂货发夹');
  }
  if (hasCharm('charm_tuanzi_bell') && PET_CUSTOMER_IDS.has(customer.id)) {
    tipBonus += 3;
    bonusReasons.push('团子铃铛');
  }
  if (hasCharm('charm_star_compass') && customer.isRare) {
    tipBonus += 4;
    bonusReasons.push('星海罗盘');
  }
  if (hasCharm('charm_konbini_crown')) {
    tipBonus += 2;
    bonusReasons.push('街角皇冠');
  }
  if (hasCharm('charm_rush_bell') && state.rushHourLeft > 0) {
    tipBonus += 3;
    bonusReasons.push('高峰摇铃');
  }
  if (hasCharm('charm_aurora_prism') && (customer.isRare || state.currentCustomerWasInvited)) {
    tipBonus += 4;
    bonusReasons.push('极光棱镜');
  }
  if (hasCharm('charm_ginkgo_leaf') && items.some((it) => it.shelf === 'bakery' || it.shelf === 'sundries')) {
    tipBonus += 2;
    bonusReasons.push('银杏书签');
  }
  if (hasCharm('charm_brass_gear') && matchType === 'perfect') {
    tipBonus += 3;
    bonusReasons.push('时光齿轮');
  }
  if (hasUpgrade(storeData, 'noren_curtain')) {
    tipBonus += 2;
    bonusReasons.push('和风暖帘');
  }
  if (hasUpgrade(storeData, 'music_vinyl_wall') && (activeCombo || matchType === 'perfect')) {
    tipBonus += 3;
    bonusReasons.push('黑胶墙');
  }
  if (hasCharm('charm_noren_badge') && items.some((it) => it.shelf === 'hot' || it.shelf === 'cold')) {
    tipBonus += 2;
    bonusReasons.push('暖帘徽章');
  }
  if (hasCharm('charm_kaleidoscope_drop') && (activeCombo || state.perfectStreak >= 2)) {
    tipBonus += 3;
    bonusReasons.push('琉璃万花筒');
  }
  const soldSpotlight = Boolean(state.spotlightItemId && items.some((it) => it.id === state.spotlightItemId));
  if (soldSpotlight) {
    tipBonus += 4;
    bonusReasons.push('✨店长特推');
    if (hasUpgrade(storeData, 'neon_open_sign')) {
      tipBonus += 2;
      bonusReasons.push('24H霓虹灯牌');
    }
    if (hasCharm('charm_spotlight_star')) {
      tipBonus += 3;
      bonusReasons.push('星光特推牌');
    }
  }
  if (
    hasUpgrade(storeData, 'cat_bed_cushion') &&
    (PET_CUSTOMER_IDS.has(customer.id) || state.currentPeriod === 'night' || state.currentPeriod === 'predawn')
  ) {
    tipBonus += 3;
    bonusReasons.push('暖绒猫垫');
  }
  if (hasCharm('charm_paw_cushion') && (PET_CUSTOMER_IDS.has(customer.id) || state.trayHeated)) {
    tipBonus += 2;
    bonusReasons.push('猫爪挂坠');
  }
  if (hasCharm('charm_eco_ribbon') && wasBagged) {
    tipBonus += 3;
    bonusReasons.push('惜食绸带');
  }
  if (hasCharm('charm_dawn_bell') && (state.currentPeriod === 'predawn' || state.currentPeriod === 'dawn')) {
    tipBonus += 3;
    bonusReasons.push('拂晓金风铃');
  }

  // Daily Fortune Buff
  const todayFortune = getTodayFortune(storeData);
  if (todayFortune) {
    let fortuneExtra = 0;
    if (todayFortune.tipFlat) fortuneExtra += todayFortune.tipFlat;
    if (todayFortune.hotBonus && (items.some((it) => it.shelf === 'hot') || state.trayHeated)) {
      fortuneExtra += todayFortune.hotBonus;
    }
    if (todayFortune.coldBakeryBonus && (items.some((it) => it.shelf === 'cold' || it.shelf === 'bakery') || state.trayIced)) {
      fortuneExtra += todayFortune.coldBakeryBonus;
    }
    if (todayFortune.comboBonus && activeCombo) {
      fortuneExtra += todayFortune.comboBonus;
    }
    if (todayFortune.perfectBonus && matchType === 'perfect') {
      fortuneExtra += todayFortune.perfectBonus;
    }
    if (fortuneExtra > 0) {
      tipBonus += fortuneExtra;
      bonusReasons.push(`🎋${todayFortune.rank}`);
    }
    if (hasUpgrade(storeData, 'lucky_omikuji_box')) {
      tipBonus += 2;
      bonusReasons.push('御神签筒');
    }
  }

  if (state.currentCustomerWasInvited) {
    storeData.invitedVisits = (storeData.invitedVisits || 0) + 1;
    state.currentCustomerWasInvited = false;
  }

  if (prevBond.isBestFriend && matchType !== 'curious') {
    tipBonus += 3;
    bonusReasons.push('挚友回馈');
  } else if (prevVisit && prevVisit.count >= 2 && matchType !== 'curious') {
    tipBonus += 2;
    bonusReasons.push('熟客回馈');
  }

  // Evaluate optional Special Customer Wish (+¥4 or +¥8 with Lucky Bell)
  let fulfilledWish = false;
  const wishRewardAmt = state.currentWish ? (state.wishBoosted ? state.currentWish.bonus * 2 : state.currentWish.bonus) : 0;
  if (
    state.currentWish &&
    state.currentWish.check({
      wasHeated,
      wasIced,
      wasBagged,
      itemCount: items.length,
      chatted: state.chattedThisTurn
    })
  ) {
    tipBonus += wishRewardAmt;
    bonusReasons.push(state.wishBoosted ? '祈愿心愿×2' : '完成心愿');
    fulfilledWish = true;
  }

  // Active Supply Buff: Gift Bag (+¥4 + receipt badge)
  let usedGiftBag = false;
  if ((storeData.activeBuffs?.gift_bag || 0) > 0) {
    spendBuff('gift_bag');
    tipBonus += 4;
    usedGiftBag = true;
    bonusReasons.push('暖光礼袋');
  }

  // Counter Event Tip Bonus (+¥4)
  if ((storeData.activeBuffs?.event_tip_bonus || 0) > 0) {
    spendBuff('event_tip_bonus');
    tipBonus += 4;
    bonusReasons.push('街角口碑');
  }

  // v29 Midnight Craft Lab Ready Dish (+¥13 ~ +¥16 & extra customer bond)
  let servedCraftDish = null;
  if (storeData.activeCraftDish) {
    servedCraftDish = { ...storeData.activeCraftDish };
    tipBonus += servedCraftDish.bonus;
    bonusReasons.unshift('🧪手作特调');
    if (hasCharm('charm_craft_shaker')) {
      tipBonus += 4;
      bonusReasons.push('调酒雪克杯');
    }
    storeData.activeCraftDish = null;
    storeData.craftedServedCount = (storeData.craftedServedCount || 0) + 1;
  }

  const catTip = getCatTip(storeData.cat);
  if (catTip > 0) {
    tipBonus += catTip;
    bonusReasons.push('店猫小满');
  }

  const showcase = getDisplayTip(storeData.display, customer, todayKey());
  if (showcase.tip > 0) {
    tipBonus += showcase.tip;
    bonusReasons.push('橱窗陈列');
  }

  // 今夜营业：灵感卡小费在高峰与翻倍之前入账
  const nightOrder = buildNightOrder(items, { wish: fulfilledWish, crafted: Boolean(servedCraftDish) });
  const nightResult = extras.scoreOrder(nightOrder);
  if (nightResult?.tip > 0) {
    tipBonus += nightResult.tip;
    bonusReasons.push('店长灵感');
  }

  // Midnight Rush Hour (+50% tip & combo boost for 3 orders)
  if (state.rushHourLeft > 0) {
    const rushExtra = Math.max(2, Math.round(tipBonus * 0.5));
    tipBonus += rushExtra;
    bonusReasons.push('🔥深夜高峰+50%');
    if (!storeData.sandbox.keepBuffs) state.rushHourLeft -= 1;
  } else {
    state.guestsSinceRushHour += 1;
    if (state.guestsSinceRushHour >= 6 || (state.perfectStreak >= 3 && state.guestsSinceRushHour >= 4)) {
      state.rushHourLeft = 3;
      state.guestsSinceRushHour = 0;
      storeData.rushHoursTriggered = (storeData.rushHoursTriggered || 0) + 1;
      try {
        audioEngine.playEventChime();
      } catch {
        // Ignore audio errors
      }
      setTimeout(() => showToast('🔥 街角灯火大亮！触发「深夜微光高峰」（接下来 3 单小费与套餐加成 +50%）！'), 450);
    }
  }
  syncCounterLiveStrip();

  // Active Viral or Counter-Event Double Tip Buff
  if (!triggeredViral && (storeData.activeBuffs?.viral_double || 0) > 0) {
    spendBuff('viral_double');
    tipBonus *= 2;
    bonusReasons.unshift('爆款双倍小费');
  } else if ((storeData.activeBuffs?.event_double_tip || 0) > 0) {
    spendBuff('event_double_tip');
    tipBonus *= 2;
    bonusReasons.unshift('奇遇双倍小费');
  }

  // Story curio gratitude
  if (baseSubtotal === 0 && matchType === 'perfect') {
    tipBonus = Math.max(tipBonus, 5);
  }

  let orderTotal = baseSubtotal + tipBonus;

  // Active Supply Buff: Dashi Pack (+30% total revenue!)
  if ((storeData.activeBuffs?.dashi_pack || 0) > 0) {
    spendBuff('dashi_pack');
    const dashiExtra = Math.max(3, Math.round(orderTotal * 0.3));
    tipBonus += dashiExtra;
    orderTotal += dashiExtra;
    bonusReasons.unshift('秘制高汤+30%');
  }

  const { rate } = storeData.sandbox;
  if (rate > 1) {
    const rateExtra = orderTotal * (rate - 1);
    tipBonus += rateExtra;
    orderTotal += rateExtra;
    bonusReasons.unshift(`沙盒×${rate}`);
  }

  state.customerServed = true;
  dom.chatterBtn.classList.add('is-hidden');
  if (nightResult) extras.recordOrder(nightOrder, nightResult, orderTotal);
  if (matchType === 'perfect') extras.catCheer();

  const namesJoined = items.map((it) => it.name).join(' + ');
  let replyText = customer.responses[matchType];
  if (matchType === 'perfect') {
    if (state.storyChapter === 3 && CHAPTER3_STORIES[customer.id]) {
      replyText = CHAPTER3_STORIES[customer.id].perfectReply;
    } else if (state.storyChapter === 2 && REVISIT_STORIES[customer.id]) {
      replyText = REVISIT_STORIES[customer.id].perfectReply;
    }
  }

  setDialogueTextAnimated(replyText);
  showCustomerReaction(
    matchType === 'perfect' ? '💛 心满意足！' : matchType === 'warm' ? '😊 暖呼呼的！' : '👀 真有意思！',
    3400
  );
  dom.dialogueHints.innerHTML = `
    <span class="hint-chip">${matchLabels[matchType]}</span>
    ${nightResult ? `<span class="wish-chip">🌃 今夜 +${nightResult.score} 分${nightResult.challengeMet ? ' · 答对考题' : ''}</span>` : ''}
    <span class="hint-chip">实收 ¥${orderTotal}${tipBonus > 0 ? `（含 +¥${tipBonus} 加成）` : ''}</span>
    ${wasBagged ? `<span class="wish-chip">🛍️ ${bagInfo.label} +¥${bagInfo.bonus}</span>` : ''}
    ${servedCraftDish ? `<span class="wish-chip">🧪 手作特调：${servedCraftDish.icon}${servedCraftDish.name} +¥${servedCraftDish.bonus}</span>` : ''}
    ${fulfilledWish ? `<span class="wish-chip">⭐ 心愿达成 +¥${wishRewardAmt}</span>` : ''}
    ${activeCombo ? `<span class="hint-chip">✨ ${activeCombo.name}</span>` : ''}
    ${showcase.lured ? `<span class="hint-chip">🪟 冲着橱窗里的${showcase.lured.name}来的</span>` : ''}
  `;
  dom.afterCheckoutActions.classList.remove('is-hidden');

  const today = todayKey();
  storeData.servedCount += 1;
  storeData.milestoneProgress = (storeData.milestoneProgress || 0) + 1;
  storeData.bestSingleOrder = Math.max(storeData.bestSingleOrder || 0, orderTotal);
  storeData.bestStreak = Math.max(storeData.bestStreak || 0, state.perfectStreak);
  if (soldSpotlight) {
    storeData.spotlightSold = (storeData.spotlightSold || 0) + 1;
    pickNextSpotlightItem();
  } else {
    state.spotlightOrdersLeft = (state.spotlightOrdersLeft || 1) - 1;
    if (state.spotlightOrdersLeft <= 0) {
      pickNextSpotlightItem();
    }
  }
  storeData.receiptCounter += 1;
  storeData.totalRevenue = (storeData.totalRevenue || 0) + orderTotal;
  storeData.balance = (storeData.balance || 0) + orderTotal;
  storeData.totalTips = (storeData.totalTips || 0) + tipBonus;
  storeData.dailyRevenue[today] = (storeData.dailyRevenue[today] || 0) + orderTotal;
  storeData.dailyServed[today] = (storeData.dailyServed[today] || 0) + 1;

  if (wasHeated) {
    storeData.heatedCount = (storeData.heatedCount || 0) + 1;
  }
  if (wasIced) {
    storeData.icedCount = (storeData.icedCount || 0) + 1;
  }
  if (wasBagged) {
    storeData.baggedCount = (storeData.baggedCount || 0) + 1;
  }
  triggerHaptic(matchType === 'perfect' || Boolean(activeCombo) || wasBagged ? [14, 24, 18] : 10);

  const daily = storeData.dailyTasksState;
  daily.served += 1;
  if (matchType === 'perfect') daily.perfects += 1;
  if (wasHeated) daily.heated += 1;
  if (wasIced) daily.iced = (daily.iced || 0) + 1;
  if (wasBagged) daily.bagged = (daily.bagged || 0) + 1;
  if (activeCombo) daily.combos += 1;
  const claimedTasks = checkAndClaimDailyTasks(storeData);
  const commRes = advanceCommission(storeData, {
    type: 'checkout',
    items,
    wasHeated,
    wasIced,
    wasBagged,
    matchType,
    hasCombo: Boolean(activeCombo),
    chatted: state.chattedThisTurn
  });

  const prev = storeData.metCustomers[customer.id] || { count: 0, bestMatch: 'curious', perfectCount: 0, favoriteItems: [] };
  const rank = { curious: 1, warm: 2, perfect: 3 };
  const discoveredFavs = new Set(Array.isArray(prev.favoriteItems) ? prev.favoriteItems : []);
  items.forEach((it) => {
    if (customer.perfectItems.includes(it.id)) discoveredFavs.add(it.id);
  });
  const prevPerfectCount = typeof prev.perfectCount === 'number' ? prev.perfectCount : prev.bestMatch === 'perfect' ? 1 : 0;
  storeData.metCustomers[customer.id] = {
    count: prev.count + 1,
    bestMatch: rank[matchType] > rank[prev.bestMatch] ? matchType : prev.bestMatch,
    perfectCount: prevPerfectCount + (matchType === 'perfect' ? 1 : 0) + (servedCraftDish ? 1 : 0),
    favoriteItems: Array.from(discoveredFavs)
  };

  const newBond = getCustomerBondInfo(storeData.metCustomers[customer.id]);
  const becameBestFriend = !prevBond.isBestFriend && newBond.isBestFriend;

  let rushToast = '';
  if (state.rushActive) {
    if (matchType === 'perfect' || matchType === 'warm') {
      state.rushStep += 1;
      if (matchType === 'perfect') state.rushPerfects += 1;
      if (state.rushStep >= 3) {
        const allPerfect = state.rushPerfects === 3;
        const starExtra = hasUpgrade(storeData, 'star_projector') ? 15 : 0;
        const rushReward = (allPerfect ? 35 : 20) + starExtra;
        storeData.rushWins = (storeData.rushWins || 0) + 1;
        storeData.balance = (storeData.balance || 0) + rushReward;
        if (allPerfect) {
          storeData.activeBuffs.signboard = (storeData.activeBuffs.signboard || 0) + 1;
        }
        state.rushActive = false;
        state.rushStep = 0;
        state.rushPerfects = 0;
        audioEngine.playAchievementChime();
        rushToast = allPerfect
          ? `⚡ 完美三连绝配通关！赢得 +¥${rushReward} 奖金与「🪧 招客立牌 ×1」！`
          : `⚡ 三连单高峰挑战成功！赢得 +¥${rushReward} 挑战奖金！`;
      } else {
        rushToast = `⚡ 三连单进度 ${state.rushStep}/3，继续迎接下一位客人！`;
      }
    } else {
      state.rushActive = false;
      state.rushStep = 0;
      state.rushPerfects = 0;
      rushToast = '⚡ 本轮三连单稍差一点默契，随时可以点击黑板报重新挑战！';
    }
  }

  const completedArcs = checkAndCompleteStoryArcs(storeData);
  const newlyUnlocked = checkAndUnlockSpecials(storeData);
  const earnedAch = checkNewAchievements(false);
  const newLevelInfo = getStoreLevelInfo(storeData.totalRevenue);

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
    craftDishName: servedCraftDish ? `${servedCraftDish.icon} ${servedCraftDish.name}` : '',
    magicBagLabel: wasBagged ? bagInfo.label : '',
    heated: wasHeated,
    iced: wasIced,
    giftBag: usedGiftBag,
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
  spawnCheckoutFloat(`+¥${orderTotal}`, matchType === 'perfect' || Boolean(activeCombo) || wasBagged);
  displayReceipt(receipt);
  updateHeaderAndLedger();
  clearTray();
  scrollStageIntoViewIfMobile();

  if (storeData.servedCount % 3 === 0) {
    rotateStoreEvent();
  }

  if (storeData.autoBell && state.mode === 'counter') {
    cancelAutoBell();
    state.autoBellTimer = setTimeout(() => {
      state.autoBellTimer = null;
      if (state.mode === 'counter' && state.customerServed && !state.activeCounterEvent) {
        inviteCustomer(false);
      }
    }, 2200);
  }

  if (rushToast) {
    showToast(rushToast);
  } else if (commRes.justCompleted) {
    showToast(`📋 街角团单「${commRes.spec.title}」已完成！点击黑板报按钮领取 ${commRes.spec.rewardLabel}！`);
  } else if (completedArcs.length > 0) {
    showToast(`📖 街角连载终章达成：「${completedArcs[0].title}」奖金 +¥${completedArcs[0].reward}！`);
  } else if (triggeredViral) {
    showToast('📸 姜糖发了爆款探店帖！实收 +¥15 且下一位客人享双倍小费！');
  } else if (becameBestFriend) {
    showToast(`♥ 与「${customer.name}」达成挚友羁绊！今后光顾常带额外回礼`);
  } else if (newLevelInfo.current.level > prevLevel) {
    showToast(`恭喜升级为「Lv.${newLevelInfo.current.level} ${newLevelInfo.current.title}」！`);
  } else if (newlyUnlocked.length > 0) {
    showToast(`解锁新藏品：${newlyUnlocked.join('、')}`);
  } else if (claimedTasks.length > 0) {
    const rewardSum = claimedTasks.reduce((s, t) => s + t.reward, 0);
    showToast(`达成今日目标「${claimedTasks[0].label}」，奖金 +¥${rewardSum} 已入账！`);
  } else if (earnedAch.length > 0) {
    showToast(`🏆 解锁成就「${earnedAch[0].name}」${earnedAch.length > 1 ? `等 ${earnedAch.length} 枚` : ''}，奖金 +¥${earnedAch.length * 15}！`);
  } else if (newlyDiscoveredCombo) {
    showToast(`发现隐藏黄金套餐：「${newlyDiscoveredCombo}」(+¥${activeCombo.bonus})`);
  } else if (servedCraftDish) {
    showToast(`🧪 ${customer.name} 对店长手作「${servedCraftDish.name}」赞不绝口（+¥${servedCraftDish.bonus} & 羁绊+1）！`);
  } else if (wasBagged) {
    showToast(`🛍️ 「${bagInfo.label}」打包结账大受欢迎（额外 +¥${bagInfo.bonus}）！`);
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
      { name: '隐藏神仙吃法', priceText: `${(storeData.discoveredRecipes || []).length} / ${SECRET_RECIPES.length}` },
      { name: '街角团单交付', priceText: `${storeData.commissionsCompleted || 0} 笔` },
      { name: '深夜魔法袋', priceText: `${storeData.baggedCount || 0} 份` },
      { name: '单笔最高营收', priceText: `¥${storeData.bestSingleOrder || 0}` },
      { name: '最高连绝配', priceText: `${storeData.bestStreak || 0} 连` },
      { name: '店长特推售出', priceText: `${storeData.spotlightSold || 0} 次` },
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
  renderTray();
  if (isMobileViewport()) {
    openReceiptModal(receipt);
  } else {
    showToast('已打印今日营业总结小票，可一键保存 PNG！');
  }
}

// ---- Purchase Store Upgrade or Consumable Supply ----
function buyUpgrade(upgradeId) {
  const up = UPGRADES.find((u) => u.id === upgradeId);
  if (!up || hasUpgrade(storeData, upgradeId)) return;

  if ((storeData.balance || 0) < up.price) {
    showToast(`可用零钱不足（需要 ¥${up.price}，当前 ¥${storeData.balance || 0}）`);
    return;
  }

  storeData.balance -= up.price;
  storeData.ownedUpgrades.push(upgradeId);
  const earnedAch = checkNewAchievements(false);
  saveStoreData(storeData);

  audioEngine.playCashRegister();
  updateHeaderAndLedger();
  renderAlmanac();
  if (earnedAch.length > 0) {
    showToast(`已购置「${up.name}」，并解锁成就「${earnedAch[0].name}」+¥${earnedAch.length * 15}！`);
  } else {
    showToast(`已购置「${up.name}」！效果立即生效`);
  }
}

function buySupply(supplyId) {
  const sup = SHOP_SUPPLIES.find((s) => s.id === supplyId);
  if (!sup) return;

  if ((storeData.balance || 0) < sup.price) {
    showToast(`可用零钱不足（需要 ¥${sup.price}，当前 ¥${storeData.balance || 0}）`);
    return;
  }

  storeData.balance -= sup.price;
  storeData.supplyUses = (storeData.supplyUses || 0) + 1;

  if (sup.isInstantRush) {
    state.rushHourLeft += sup.charges;
    state.guestsSinceRushHour = 0;
    storeData.rushHoursTriggered = (storeData.rushHoursTriggered || 0) + 1;
    syncCounterLiveStrip();
  } else {
    storeData.activeBuffs[sup.id] = (storeData.activeBuffs[sup.id] || 0) + sup.charges;
  }

  const earnedAch = checkNewAchievements(false);
  saveStoreData(storeData);

  try {
    if (sup.isInstantRush) audioEngine.playEventChime();
    else audioEngine.playCashRegister();
  } catch {
    // Ignore audio errors
  }
  updateHeaderAndLedger();
  renderTray();
  renderAlmanac();

  if (earnedAch.length > 0) {
    showToast(`${sup.isInstantRush ? '🔥 高峰铜铃已摇响' : `进货成功！「${sup.name}」生效`}，并解锁成就「${earnedAch[0].name}」+¥${earnedAch.length * 15}！`);
  } else if (sup.isInstantRush) {
    showToast(`🔥 摇响「${sup.name}」！深夜微光高峰 +50% 立即点亮（当前剩 ${state.rushHourLeft} 单）！`);
  } else {
    showToast(`进货成功！「${sup.name}」已生效（+${sup.charges}次）`);
  }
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
  renderTray();
  showToast('小票已收进「装潢与图鉴 · 历史小票夹」');
}

// ---- Focus Pomodoro Mode ----
function formatMMSS(totalSeconds) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

const FOCUS_KEY = 'midnight_konbini_focus_v1';

function updateFocusTitle() {
  const time = formatMMSS(Math.ceil(state.focusMsLeft / 1000));
  const prefix = state.focusRunning ? time : state.focusMsLeft < state.focusPresetMinutes * 60000 ? '已暂停 ' + time : '24H';
  document.title = `${prefix} ${dom.storeTitleText.textContent} · Midnight Konbini`;
}

function updateFocusDisplay(tickOnly = false) {
  const total = state.focusPresetMinutes * 60000;
  const elapsed = total - state.focusMsLeft;
  const minutes = Math.floor(elapsed / 60000);
  const active = state.focusRunning || elapsed > 0;
  dom.focusTimerDisplay.textContent = formatMMSS(Math.ceil(state.focusMsLeft / 1000));
  dom.focusProgress.max = total;
  dom.focusProgress.value = elapsed;
  updateFocusTitle();
  if (tickOnly) return;
  dom.focusStatus.textContent = state.focusRunning ? '值班中' : active ? '已暂停' : '准备值班';
  dom.focusStartBtn.textContent = state.focusRunning ? '暂停值班' : active ? '继续值班' : '开始值班';
  dom.focusResetBtn.disabled = !active;
  dom.focusCompleteEarlyBtn.disabled = minutes < 1;
  const end = state.focusRunning
    ? new Date(state.focusEndAt).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }) + ' 下班 · '
    : '';
  dom.focusDetail.textContent = end + (minutes ? `已值班 ${minutes} 分钟 · 可领 ¥${focusRewardFor(minutes)}`
    : `满 1 分钟可打卡 · 全程补贴 ¥${focusRewardFor(state.focusPresetMinutes)}`);
  dom.presetBtns.forEach((btn) => {
    const selected = Number(btn.dataset.minutes) === state.focusPresetMinutes;
    btn.classList.toggle('is-active', selected);
    btn.setAttribute('aria-pressed', String(selected));
    btn.disabled = active;
  });
}

// Keep a pending shift local to this tab. Only completed shifts enter the game save.
function saveFocusSession() {
  try {
    if (!state.focusRunning && state.focusMsLeft === state.focusPresetMinutes * 60000) {
      sessionStorage.removeItem(FOCUS_KEY);
      return;
    }
    sessionStorage.setItem(FOCUS_KEY, JSON.stringify({
      minutes: state.focusPresetMinutes, remaining: state.focusMsLeft,
      endAt: state.focusEndAt, task: dom.focusTaskInput.value
    }));
  } catch { /* The timer also works without browser storage. */ }
}

function restoreFocusSession() {
  let saved;
  try { saved = JSON.parse(sessionStorage.getItem(FOCUS_KEY)); } catch { return; }
  if (!saved || !Array.from(dom.presetBtns).some(b => Number(b.dataset.minutes) === saved.minutes)
    || !Number.isInteger(saved.remaining) || saved.remaining <= 0 || saved.remaining > saved.minutes * 60000
    || (saved.endAt !== null && (!Number.isSafeInteger(saved.endAt) || saved.endAt <= 0))) return;
  state.focusPresetMinutes = saved.minutes;
  state.focusMsLeft = saved.remaining;
  dom.focusTaskInput.value = String(saved.task || '').slice(0, dom.focusTaskInput.maxLength);
  switchMode('focus');
  if (saved.endAt) startFocusTimer(saved.endAt);
  else updateFocusDisplay();
}

function stopFocusTimer() {
  clearInterval(state.focusIntervalId);
  state.focusIntervalId = null;
  state.focusRunning = false;
  state.focusEndAt = null;
}

function setWindowView(enabled) {
  dom.focusStage.classList.toggle('window-only', enabled);
  dom.focusViewBtn.setAttribute('aria-pressed', String(enabled));
  dom.focusViewBtn.textContent = enabled ? '返回值班台' : '只看窗景';
}

function resetFocusTimer(minutes = state.focusPresetMinutes) {
  stopFocusTimer();
  state.focusPresetMinutes = minutes;
  state.focusMsLeft = minutes * 60000;
  setWindowView(false);
  saveFocusSession();
  updateFocusDisplay();
}

function syncFocusTimerTick() {
  if (!state.focusRunning) return;
  const previous = state.focusMsLeft;
  state.focusMsLeft = Math.max(0, Math.min(previous, state.focusEndAt - Date.now()));
  if (!state.focusMsLeft) {
    completeFocusSession(state.focusPresetMinutes);
  } else if (Math.ceil(previous / 1000) !== Math.ceil(state.focusMsLeft / 1000)) {
    // The status, buttons and reward only change at whole-minute boundaries.
    updateFocusDisplay(Math.ceil(previous / 60000) === Math.ceil(state.focusMsLeft / 60000));
  }
}

function startFocusTimer(endAt) {
  state.focusRunning = true;
  state.focusEndAt = endAt;
  state.focusIntervalId = setInterval(syncFocusTimerTick, 250);
  saveFocusSession();
  syncFocusTimerTick();
  updateFocusDisplay();
}

function toggleFocusTimer() {
  if (!state.focusRunning) {
    startFocusTimer(Date.now() + state.focusMsLeft);
    return;
  }
  syncFocusTimerTick();
  stopFocusTimer();
  saveFocusSession();
  updateFocusDisplay();
}

function focusRewardFor(minutes) {
  return Math.min(30, minutes) + (hasCharm('charm_focus_lamp') ? 4 : 0);
}

function completeFocusSession(minutesCompleted) {
  const mins = Math.floor(minutesCompleted);
  if (mins < 1) return;
  resetFocusTimer();
  const taskNote = dom.focusTaskInput.value.trim() || '安静值班 · 放空充电';
  const focusReward = focusRewardFor(mins);

  audioEngine.playFocusComplete();

  storeData.focusMinutes += mins;
  storeData.cat.affection += Math.min(3, Math.floor(mins / 10)); // 小满陪着值班
  storeData.balance = (storeData.balance || 0) + focusReward;
  storeData.receiptCounter += 1;

  const receipt = createReceiptRecord({
    receiptNo: storeData.receiptCounter,
    type: 'focus',
    shopTitle: storeData.shopTitle,
    periodLabel: PERIODS[state.currentPeriod].label,
    weatherLabel: WEATHERS[state.weather].label,
    customerName: storeData.ownerName || '值班店长',
    itemName: taskNote,
    bonusText: `+¥${focusReward.toFixed(2)} (安静值班补贴)`,
    priceText: `${mins} 分钟`,
    matchLabel: '★ 值班打卡完成',
    goldStamp: hasUpgrade(storeData, 'gold_stamp')
  });

  storeData.receipts.unshift(receipt);
  if (storeData.receipts.length > 40) storeData.receipts.pop();
  const newlyUnlocked = checkAndUnlockSpecials(storeData);
  const earnedAch = checkNewAchievements(false);
  saveStoreData(storeData);

  displayReceipt(receipt);
  updateHeaderAndLedger();
  renderShelf();
  if (state.mode === 'focus' || isMobileViewport()) {
    openReceiptModal(receipt);
  } else if (newlyUnlocked.length > 0) {
    showToast(`完成 ${mins} 分钟值班 (+¥${focusReward})，解锁新藏品：${newlyUnlocked.join('、')}`);
  } else if (earnedAch.length > 0) {
    showToast(`完成 ${mins} 分钟值班 (+¥${focusReward})，并解锁成就「${earnedAch[0].name}」+¥${earnedAch.length * 15}！`);
  } else {
    showToast(`完成 ${mins} 分钟专注值班，获得值班补贴 +¥${focusReward}！`);
  }
}

// ---- 7-Day Revenue Trend Chart ----
function renderRevenueChart() {
  if (!dom.revenueChartCard) return;
  const days = [];
  const now = new Date();
  const todayStr = todayKey();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const label = `${d.getMonth() + 1}/${d.getDate()}`;
    const rev = storeData.dailyRevenue?.[key] || 0;
    days.push({ key, label, rev, isToday: key === todayStr });
  }
  const maxRev = Math.max(20, ...days.map((d) => d.rev));
  const weekSum = days.reduce((s, d) => s + d.rev, 0);

  dom.revenueChartCard.innerHTML = `
    <div class="revenue-chart-head">
      <h3 class="revenue-chart-title">近 7 日营业额手账</h3>
      <span class="revenue-chart-sub">近 7 日合计 ¥${weekSum} · 累计小费 ¥${storeData.totalTips || 0}</span>
    </div>
    <div class="revenue-bars">
      ${days
        .map((d) => {
          const pct = d.rev > 0 ? Math.max(10, Math.round((d.rev / maxRev) * 100)) : 4;
          return `
            <div class="revenue-bar-col ${d.isToday ? 'is-today' : ''}" title="${d.key}：¥${d.rev}">
              <span class="revenue-bar-val">${d.rev > 0 ? `¥${d.rev}` : ''}</span>
              <div class="revenue-bar-track">
                <div class="revenue-bar-fill" style="height:${pct}%"></div>
              </div>
              <span class="revenue-bar-day">${d.isToday ? '今日' : d.label}</span>
            </div>
          `;
        })
        .join('')}
    </div>
  `;
}

function closeQuickComboPanel() {
  if (!dom.quickComboPanel) return;
  dom.quickComboPanel.classList.add('is-hidden');
  if (dom.quickComboBtn) {
    dom.quickComboBtn.classList.remove('is-open');
    dom.quickComboBtn.setAttribute('aria-expanded', 'false');
  }
}

function getCustomerItemPreferenceScore(customer, itemId) {
  if (!customer) return 0;
  if (customer.perfectItems.includes(itemId)) return 2;
  if (customer.warmItems.includes(itemId)) return 1;
  return 0;
}

function findBestPairForCombo(combo, customer, unlockedItems) {
  const unlockedIds = new Set(unlockedItems.map((it) => it.id));
  const wishId = state.currentWish ? state.currentWish.id : null;

  if (customer) {
    const prefIds = [...new Set([...customer.perfectItems, ...customer.warmItems])].filter((id) => unlockedIds.has(id));
    let bestPair = null;
    let bestScore = -1;
    let bestBothPerfect = false;
    let bestHasPerfect = false;
    let bestMatchesWish = false;

    for (let i = 0; i < prefIds.length; i++) {
      for (let j = i + 1; j < prefIds.length; j++) {
        const pair = [prefIds[i], prefIds[j]];
        if (!combo.match(pair)) continue;
        const s1 = getCustomerItemPreferenceScore(customer, pair[0]);
        const s2 = getCustomerItemPreferenceScore(customer, pair[1]);
        const bothPerfect = s1 === 2 && s2 === 2;
        const hasPerfect = s1 === 2 || s2 === 2;
        const matchesWish =
          (wishId === 'wish_heat' && pair.some(isHeatable)) ||
          (wishId === 'wish_ice' && pair.some(isIceable));
        const score =
          (matchesWish ? 100 : 0) +
          (bothPerfect ? 40 : hasPerfect ? 20 : 0) +
          (s1 + s2) * 5;
        if (score > bestScore) {
          bestScore = score;
          bestPair = pair;
          bestBothPerfect = bothPerfect;
          bestHasPerfect = hasPerfect;
          bestMatchesWish = matchesWish;
        }
      }
    }

    if (bestPair) {
      return {
        pair: bestPair,
        allFit: true,
        bothPerfect: bestBothPerfect,
        hasPerfect: bestHasPerfect,
        matchesWish: bestMatchesWish,
        fitCount: 2
      };
    }
  }

  if (Array.isArray(combo.quickItems) && combo.quickItems.length >= 2 && combo.quickItems.every((id) => unlockedIds.has(id))) {
    const pair = combo.quickItems.slice(0, 2);
    const fitCount = customer ? pair.filter((id) => getCustomerItemPreferenceScore(customer, id) > 0).length : 0;
    const hasPerfect = customer ? pair.some((id) => customer.perfectItems.includes(id)) : false;
    const bothPerfect = customer ? pair.every((id) => customer.perfectItems.includes(id)) : false;
    const matchesWish =
      (wishId === 'wish_heat' && pair.some(isHeatable)) ||
      (wishId === 'wish_ice' && pair.some(isIceable));
    return {
      pair,
      allFit: Boolean(customer) && fitCount === pair.length,
      bothPerfect,
      hasPerfect,
      matchesWish,
      fitCount
    };
  }
  return null;
}

function getUnlockedCombos() {
  const unlockedItems = ITEMS.filter(isItemUnlocked);
  const unlockedIds = new Set(unlockedItems.map((it) => it.id));
  return COMBOS.filter((c) => {
    if (!Array.isArray(c.quickItems) || c.quickItems.length < 2) return false;
    return c.quickItems.every((id) => unlockedIds.has(id));
  });
}

function applyQuickCombo(comboId) {
  if (state.isHeating || state.isIcing || state.isBagging) return;
  const combo = COMBOS.find((c) => c.id === comboId);
  if (!combo) return;
  const unlockedItems = ITEMS.filter(isItemUnlocked);
  const activeCust = state.currentCustomer && !state.customerServed ? state.currentCustomer : null;
  const resolved = findBestPairForCombo(combo, activeCust, unlockedItems);
  if (!resolved || resolved.pair.length < 2) {
    showToast('该套餐包含尚未解锁的商品，先继续营业解锁吧！');
    return;
  }
  state.trayItemIds = resolved.pair.slice(0, MAX_TRAY_ITEMS);
  state.trayHeated = false;
  state.trayIced = false;
  state.trayBagged = false;
  try {
    audioEngine.playScanBeep();
  } catch {
    // Ignore audio errors
  }
  closeQuickComboPanel();
  closeComboModal();
  if (state.mode !== 'counter') {
    switchMode('counter');
  } else {
    renderShelf();
    renderTray();
  }
  showToast(`🍱 已一键搭配「${combo.name}」(+¥${combo.bonus}) 到托盘！`);
}

function handleSmartMatch() {
  if (state.isHeating || state.isIcing || state.isBagging) return;
  const unlockedAll = ITEMS.filter(isItemUnlocked);
  const unlockedCombos = getUnlockedCombos();
  const discoveredSet = new Set(storeData.discoveredCombos || []);

  if (state.currentCustomer && !state.customerServed) {
    const cust = state.currentCustomer;
    const wishId = state.currentWish ? state.currentWish.id : null;
    const perfectUnlocked = cust.perfectItems
      .map((id) => ITEMS.find((it) => it.id === id))
      .filter((it) => it && isItemUnlocked(it));
    const warmUnlocked = cust.warmItems
      .map((id) => ITEMS.find((it) => it.id === id))
      .filter((it) => it && isItemUnlocked(it));

    // Step 1: Search ONLY 100%-faithful Golden Combos whose BOTH items belong to this customer's preferences
    const exactComboMatches = [];
    COMBOS.forEach((combo) => {
      const res = findBestPairForCombo(combo, cust, unlockedAll);
      if (res && res.allFit && res.hasPerfect) {
        exactComboMatches.push({
          combo,
          ...res,
          isUndiscovered: discoveredSet.has(combo.id) ? 0 : 1
        });
      }
    });

    exactComboMatches.sort((a, b) => {
      if (Number(b.matchesWish) !== Number(a.matchesWish)) return Number(b.matchesWish) - Number(a.matchesWish);
      if (Number(b.bothPerfect) !== Number(a.bothPerfect)) return Number(b.bothPerfect) - Number(a.bothPerfect);
      if (b.isUndiscovered !== a.isUndiscovered) return b.isUndiscovered - a.isUndiscovered;
      return b.combo.bonus - a.combo.bonus;
    });

    let chosenIds = [];
    let matchedCombo = null;

    if (exactComboMatches.length > 0) {
      const best = exactComboMatches[0];
      const topTier = exactComboMatches.filter(
        (m) =>
          m.matchesWish === best.matchesWish &&
          m.bothPerfect === best.bothPerfect &&
          m.isUndiscovered === best.isUndiscovered &&
          m.combo.bonus === best.combo.bonus
      );
      const picked = topTier[Math.floor(Math.random() * topTier.length)];
      matchedCombo = picked.combo;
      chosenIds = [...picked.pair];
    } else if (perfectUnlocked.length > 0) {
      // Step 2: No 100%-faithful combo exists — pick 2 items strictly from this customer's own preferences!
      const orderedPerfect = [...perfectUnlocked].sort((a, b) => {
        const aWish =
          (wishId === 'wish_heat' && isHeatable(a.id)) || (wishId === 'wish_ice' && isIceable(a.id)) ? 1 : 0;
        const bWish =
          (wishId === 'wish_heat' && isHeatable(b.id)) || (wishId === 'wish_ice' && isIceable(b.id)) ? 1 : 0;
        return bWish - aWish;
      });
      chosenIds = orderedPerfect.slice(0, 2).map((it) => it.id);
      if (chosenIds.length < 2 && warmUnlocked.length > 0) {
        const extra = warmUnlocked.find((it) => !chosenIds.includes(it.id));
        if (extra) chosenIds.push(extra.id);
      }
    } else if (warmUnlocked.length > 0) {
      chosenIds = warmUnlocked.slice(0, 2).map((it) => it.id);
    } else {
      chosenIds = unlockedAll.slice(0, 2).map((it) => it.id);
    }

    // Step 3: If customer has a heat/ice/two_items wish not yet covered, add a matching item preferring customer's own pool
    const candidateOrder = [...perfectUnlocked, ...warmUnlocked, ...unlockedAll];
    if (wishId === 'wish_heat' && !chosenIds.some(isHeatable) && chosenIds.length < MAX_TRAY_ITEMS) {
      const heatPick = candidateOrder.find((it) => isHeatable(it.id) && !chosenIds.includes(it.id));
      if (heatPick) chosenIds.push(heatPick.id);
    } else if (wishId === 'wish_ice' && !chosenIds.some(isIceable) && chosenIds.length < MAX_TRAY_ITEMS) {
      const icePick = candidateOrder.find((it) => isIceable(it.id) && !chosenIds.includes(it.id));
      if (icePick) chosenIds.push(icePick.id);
    }
    if (wishId === 'wish_two_items' && chosenIds.length < 2) {
      const extraPick = candidateOrder.find((it) => !chosenIds.includes(it.id));
      if (extraPick) chosenIds.push(extraPick.id);
    }
    if (wishId === 'wish_bag') {
      while (chosenIds.length < MAX_TRAY_ITEMS) {
        const usedShelves = new Set(chosenIds.map((id) => ITEMS.find((x) => x.id === id)?.shelf).filter(Boolean));
        const crossShelfPick = candidateOrder.find((it) => !chosenIds.includes(it.id) && !usedShelves.has(it.shelf)) || candidateOrder.find((it) => !chosenIds.includes(it.id));
        if (!crossShelfPick) break;
        chosenIds.push(crossShelfPick.id);
      }
    }

    if (chosenIds.length === 0) {
      showToast('当前货架暂无可搭配商品。');
      return;
    }

    state.trayItemIds = chosenIds.slice(0, MAX_TRAY_ITEMS);
    state.trayHeated = false;
    state.trayIced = false;
    state.trayBagged = false;
    try {
      audioEngine.playScanBeep();
    } catch {
      // Ignore audio errors
    }
    closeQuickComboPanel();
    closeComboModal();
    renderShelf();
    renderTray();

    let actionTip = '';
    if (wishId === 'wish_bag' && state.trayItemIds.length === MAX_TRAY_ITEMS) {
      actionTip = '（记得点🛍️魔法袋完成心愿！）';
    } else if (wishId === 'wish_heat' && state.trayItemIds.some(isHeatable)) {
      actionTip = '（记得点♨加热完成心愿！）';
    } else if (wishId === 'wish_ice' && state.trayItemIds.some(isIceable)) {
      actionTip = '（记得点🧊加冰完成心愿！）';
    } else if (state.trayItemIds.some(isHeatable)) {
      actionTip = '（可顺手点加热♨）';
    } else if (state.trayItemIds.some(isIceable)) {
      actionTip = '（可顺手点加冰🧊）';
    }
    const chatTip = wishId === 'wish_chat' && !state.chattedThisTurn ? '（别忘了点「💬 聊两句」完成心愿）' : '';

    if (matchedCombo) {
      showToast(`✨ 已为「${cust.name}」一键搭配「${matchedCombo.name}」(+¥${matchedCombo.bonus})${actionTip}${chatTip}`);
    } else {
      showToast(`✨ 已按「${cust.name}」的心愿搭配专属绝配小物${actionTip}${chatTip}`);
    }
    return;
  }

  if (unlockedCombos.length > 0) {
    const undiscoveredPool = unlockedCombos.filter((c) => !discoveredSet.has(c.id));
    const pool = undiscoveredPool.length > 0 ? undiscoveredPool : unlockedCombos;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    applyQuickCombo(pick.id);
  } else {
    showToast('先摇响门铃迎接客人吧！');
  }
}

function renderQuickComboPanel(targetEl = dom.quickComboPanel) {
  if (!targetEl) return;
  const unlockedItems = ITEMS.filter(isItemUnlocked);
  const discoveredSet = new Set(storeData.discoveredCombos || []);
  const activeCust = state.currentCustomer && !state.customerServed ? state.currentCustomer : null;

  const entries = COMBOS.map((c) => {
    const resolved = findBestPairForCombo(c, activeCust, unlockedItems);
    if (!resolved) return null;
    const fitTier = !activeCust
      ? 0
      : resolved.allFit && resolved.hasPerfect
        ? 3
        : resolved.allFit
          ? 2
          : resolved.hasPerfect || resolved.fitCount > 0
            ? 1
            : 0;
    return { combo: c, resolved, fitTier, isDiscovered: discoveredSet.has(c.id) };
  }).filter(Boolean);

  const sortEntries = (list) =>
    [...list].sort((a, b) => {
      if (b.fitTier !== a.fitTier) return b.fitTier - a.fitTier;
      return b.combo.bonus - a.combo.bonus;
    });

  const discoveredList = sortEntries(entries.filter((e) => e.isDiscovered));
  const undiscoveredList = sortEntries(entries.filter((e) => !e.isDiscovered)).slice(0, 6);

  const renderRow = (entry) => {
    const { combo: c, resolved, fitTier, isDiscovered } = entry;
    const itemNames = resolved.pair
      .map((id) => ITEMS.find((it) => it.id === id)?.name || id)
      .join(' + ');
    const badgeHtml =
      fitTier >= 3
        ? '<span class="quick-combo-fit-tag is-perfect">★★★ 绝配套餐</span>'
        : fitTier >= 1
          ? '<span class="quick-combo-fit-tag">★ 含合意小物</span>'
          : '';
    return `
      <button class="quick-combo-item ${fitTier > 0 ? 'is-fit' : ''}" type="button" data-pick-combo="${c.id}">
        <div class="quick-combo-main">
          <span class="quick-combo-name">
            ${isDiscovered ? c.name : `🔮 探索：${c.hint}`}
            ${badgeHtml}
          </span>
          <span class="quick-combo-items">${isDiscovered ? itemNames : '点击一键装盘解锁此黄金套餐'}</span>
        </div>
        <span class="quick-combo-bonus">+¥${c.bonus}</span>
      </button>
    `;
  };

  targetEl.innerHTML = `
    <div class="quick-combo-head">
      <span>🍱 黄金套餐速选 (已发现 ${discoveredSet.size}/${COMBOS.length})</span>
      <button class="btn-ghost btn-xs" type="button" data-random-combo="true">🎲 随机装盘</button>
    </div>
    <div class="quick-combo-list">
      ${discoveredList.map(renderRow).join('')}
      ${undiscoveredList.map(renderRow).join('')}
    </div>
  `;

  targetEl.querySelectorAll('[data-pick-combo]').forEach((btn) => {
    btn.addEventListener('click', () => applyQuickCombo(btn.dataset.pickCombo));
  });

  const randBtn = targetEl.querySelector('[data-random-combo]');
  if (randBtn) {
    randBtn.addEventListener('click', () => {
      if (entries.length === 0) return;
      const exactPool = entries.filter((e) => e.fitTier >= 3);
      const anyFitPool = entries.filter((e) => e.fitTier >= 1);
      const pool = exactPool.length > 0 ? exactPool : anyFitPool.length > 0 ? anyFitPool : entries;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      applyQuickCombo(pick.combo.id);
    });
  }
}

function toggleQuickComboPanel() {
  if (!dom.quickComboPanel) return;
  const willOpen = dom.quickComboPanel.classList.contains('is-hidden');
  if (willOpen) {
    renderQuickComboPanel(dom.quickComboPanel);
    dom.quickComboPanel.classList.remove('is-hidden');
    dom.quickComboBtn?.classList.add('is-open');
    dom.quickComboBtn?.setAttribute('aria-expanded', 'true');
  } else {
    closeQuickComboPanel();
  }
}

function openComboModal() {
  if (!dom.comboModal || !dom.comboModalBody) return;
  renderQuickComboPanel(dom.comboModalBody);
  dom.comboModal.classList.remove('is-hidden');
  syncModalScrollLock();
}

function closeComboModal() {
  if (!dom.comboModal || dom.comboModal.classList.contains('is-hidden')) return;
  dom.comboModal.classList.add('is-hidden');
  syncModalScrollLock();
}

function replyToLetter(letterId, replyIdx) {
  const letter = MAILBOX_LETTERS.find((l) => l.id === letterId);
  if (!letter || (storeData.repliedLetters || []).includes(letterId)) return;
  const reply = letter.replies[replyIdx];
  if (!reply) return;

  storeData.repliedLetters = Array.isArray(storeData.repliedLetters) ? storeData.repliedLetters : [];
  storeData.repliedLetters.push(letterId);
  const msg = reply.apply(storeData);
  let mailboxExtra = '';
  if (hasUpgrade(storeData, 'brass_mailbox')) {
    storeData.balance = (storeData.balance || 0) + 8;
    mailboxExtra = '（黄铜信箱额外 +¥8）';
  }
  const newlyUnlocked = checkAndUnlockSpecials(storeData);
  const earnedAch = checkNewAchievements(false);
  saveStoreData(storeData);

  audioEngine.playLuckyBagChime();
  updateHeaderAndLedger();
  renderShelf();
  renderAlmanac();

  if (newlyUnlocked.length > 0) {
    showToast(`📮 回信成功！并解锁新奇物：${newlyUnlocked.join('、')}`);
  } else if (earnedAch.length > 0) {
    showToast(`📮 回信成功！并解锁成就「${earnedAch[0].name}」+¥${earnedAch.length * 15}！`);
  } else {
    showToast(`📮 ${msg}${mailboxExtra}`);
  }
}

// ---- Almanac, Upgrades, Supplies, Combos, Notes, Achievements & Settings ----
// 拿到过的徽章一直算数，哪怕条件后来不再满足
function hasAchievement(ach) {
  return storeData.unlockedAchievements.includes(ach.id) || ach.check(storeData);
}

function renderAlmanacCompletion() {
  if (!dom.almanacCompletionCard) return;
  const categories = [
    { label: '顾客', current: Object.keys(storeData.metCustomers || {}).length, total: CUSTOMERS.length, tab: 'customers' },
    { label: '套餐', current: (storeData.discoveredCombos || []).length, total: COMBOS.length, tab: 'combos' },
    { label: '隐藏配方', current: (storeData.discoveredRecipes || []).length, total: SECRET_RECIPES.length, tab: 'recipes' },
    { label: '商品奇物', current: ITEMS.filter(isItemUnlocked).length, total: ITEMS.length, tab: 'items' },
    { label: '街角连载', current: (storeData.claimedStoryArcs || []).length, total: STORY_ARCS.length, tab: 'stories' },
    { label: '扭蛋挂件', current: (storeData.collectedCharms || []).length, total: CAPSULE_CHARMS.length, gacha: true },
    { label: '永久装潢', current: (storeData.ownedUpgrades || []).length, total: UPGRADES.length, tab: 'upgrades' },
    { label: '成就徽章', current: ACHIEVEMENTS.filter(hasAchievement).length, total: ACHIEVEMENTS.length, tab: 'achievements' },
    { label: '信箱回信', current: (storeData.repliedLetters || []).length, total: MAILBOX_LETTERS.length, tab: 'mailbox' },
    { label: '今夜印章', current: Object.keys(storeData.night.stamps).length, total: NIGHT_THEMES.length, go: 'nightShiftBtn' },
    { label: '街角见闻', current: storeData.cat.finds.length, total: CAT_FINDS.length, go: 'catBtn' },
    { label: '失物故事', current: storeData.lost.stories.length, total: LOST_ITEMS.length, go: 'lostBtn' },
    { label: '点歌曲目', current: Object.keys(storeData.songs.stars).length, total: SONGS.length, go: 'songBtn' }
  ];
  const earned = categories.reduce((sum, c) => sum + Math.min(c.current, c.total), 0);
  const total = categories.reduce((sum, c) => sum + c.total, 0);
  const pct = total > 0 ? Math.round((earned / total) * 100) : 0;

  dom.almanacCompletionCard.innerHTML = `
    <div class="completion-head">
      <span class="completion-title">✦ 街角便利店全图鉴进度</span>
      <span class="completion-pct">${pct}% <small>(${earned}/${total}) · 最高单笔 ¥${storeData.bestSingleOrder || 0} · 最高连绝配 ${storeData.bestStreak || 0} · 团单 ${storeData.commissionsCompleted || 0}笔</small></span>
    </div>
    <div class="completion-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
      <div class="completion-fill" style="width:${pct}%"></div>
    </div>
    <div class="completion-pills">
      ${categories.map((c) => `
        <button type="button" class="completion-pill ${c.current >= c.total ? 'is-done' : ''}" ${c.gacha ? 'data-jump-gacha="1"' : c.go ? `data-go="${c.go}"` : `data-jump-tab="${c.tab}"`} title="点击直达${c.label}">
          ${c.label} <strong>${Math.min(c.current, c.total)}/${c.total}</strong>
        </button>
      `).join('')}
    </div>
  `;
}

// 换分类：清掉上一页的搜索词，并回到列表开头
function openAlmanacTab(tab) {
  state.almanacTab = tab;
  state.almanacSearchQuery = '';
  if (dom.almanacSearchInput) dom.almanacSearchInput.value = '';
  renderAlmanac();
  if (dom.almanacView.getBoundingClientRect().top < 0) dom.almanacView.scrollIntoView({ block: 'start' });
  // 手机上标签横向滚动，让当前这个露出来（只横滚，不带动页面）
  const strip = document.querySelector('.almanac-subtabs');
  const active = strip.querySelector('.is-active');
  strip.scrollLeft = active.offsetLeft - (strip.clientWidth - active.offsetWidth) / 2;
}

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
    const active = b.dataset.almanacTab === state.almanacTab;
    b.classList.toggle('is-active', active);
    b.setAttribute('aria-pressed', String(active));
  });

  const onOverview = state.almanacTab === 'overview';
  dom.almanacOverview.classList.toggle('is-hidden', !onOverview);
  dom.almanacContent.classList.toggle('is-hidden', onOverview);

  const q = (state.almanacSearchQuery || '').trim().toLowerCase();
  const matchQuery = (...fields) => !q || fields.some((f) => String(f || '').toLowerCase().includes(q));
  if (dom.almanacSearchBar) {
    const showSearch = !['overview', 'sandbox', 'settings'].includes(state.almanacTab);
    dom.almanacSearchBar.classList.toggle('is-hidden', !showSearch);
    if (dom.almanacSearchInput && showSearch) {
      const placeholders = {
        upgrades: '搜装潢、进货补给或效果…',
        mailbox: '搜来信人、信件标题或内容…',
        stories: '搜连载剧集名称或出场人物…',
        combos: '搜黄金套餐名称、线索或描述…',
        recipes: '搜深夜研味食谱名称、食材或风味…',
        customers: '搜顾客名字、职业或偏好…',
        items: '搜商品、奇物、标签或描述…',
        notes: '搜便签留言或客人身份…',
        achievements: '搜成就徽章名称或达成条件…',
        receipts: '搜小票编号、顾客名、商品或寄语…'
      };
      dom.almanacSearchInput.placeholder = `${placeholders[state.almanacTab] || '搜索图鉴内容…'}（按 / 聚焦）`;
    }
    if (dom.almanacSearchClear) {
      dom.almanacSearchClear.classList.toggle('is-hidden', !q);
    }
  }

  if (onOverview) {
    renderAlmanacCompletion();
    extras.renderRecords(dom.playRecords, pastimes.records());
    renderRevenueChart();
  } else if (state.almanacTab === 'upgrades') {
    const filteredSupplies = SHOP_SUPPLIES.filter((sup) => matchQuery(sup.name, sup.effect, sup.desc));
    const supplyCards = filteredSupplies.map((sup) => {
      const activeCount = sup.isInstantRush ? state.rushHourLeft : (storeData.activeBuffs?.[sup.id] || 0);
      const canAfford = (storeData.balance || 0) >= sup.price;
      const statusBadge = sup.isInstantRush
        ? (activeCount > 0 ? `🔥 高峰生效中 · 剩 ${activeCount} 单` : `主动触发 · ¥${sup.price}`)
        : (activeCount > 0 ? `生效中 · 剩余 ${activeCount} 次` : `可重复进货 · ¥${sup.price}`);
      return `
        <article class="almanac-card ${activeCount > 0 ? 'is-owned' : ''}">
          <div class="almanac-card-head">
            <div class="almanac-avatar">${sup.icon}</div>
            <div>
              <h3 class="almanac-title">${sup.name}</h3>
              <p class="almanac-sub">${sup.effect}</p>
            </div>
          </div>
          <p class="almanac-story">${sup.desc}</p>
          <div class="almanac-meta-row">
            <span class="badge-pill-supply">${statusBadge}</span>
            <button class="btn-primary btn-sm" data-buy-supply="${sup.id}" ${canAfford ? '' : 'disabled'}>${canAfford ? (sup.isInstantRush ? `摇铃 ¥${sup.price}` : `进货 ¥${sup.price}`) : `还差 ¥${sup.price - (storeData.balance || 0)}`}</button>
          </div>
        </article>
      `;
    }).join('');

    const plan = planUpgrades(storeData);
    const filteredUpgrades = UPGRADES.filter((up) => matchQuery(up.name, up.effect, up.desc));
    const upgradeCards = filteredUpgrades.map((up) => {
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
            <span>${owned ? '已安装生效' : `永久装潢 · ¥${up.price}`}</span>
            ${owned
              ? '<span class="badge-pill-owned">✓ 已拥有</span>'
              : `<button class="btn-primary btn-sm" data-buy-upgrade="${up.id}" ${canAfford ? '' : 'disabled'}>${canAfford ? `购买 ¥${up.price}` : `还差 ¥${up.price - (storeData.balance || 0)}`}</button>`}
          </div>
        </article>
      `;
    }).join('');

    dom.almanacContent.innerHTML = `
      <div class="almanac-section-divider">
        <span>街角进货补给（经营策略）</span>
        <span>随时可买，立即提升收益、招揽新客或主动点亮高峰</span>
      </div>
      ${supplyCards}
      <div class="almanac-section-divider">
        <span>小店永久装潢与设施</span>
        ${plan.picks.length > 1 ? `<button class="btn-secondary btn-sm" type="button" data-buy-all="1">🔨 一键购入 ${plan.picks.length} 件 · ¥${plan.cost}</button>` : '<span>一次购置，永久美化橱窗并提升经营体验</span>'}
      </div>
      ${upgradeCards}
    `;

  } else if (state.almanacTab === 'sandbox') {
    sandbox.render(dom.almanacContent);
  } else if (state.almanacTab === 'mailbox') {
    const unlockedIds = new Set(getUnlockedLetters(storeData).map((l) => l.id));
    const repliedSet = new Set(storeData.repliedLetters || []);
    const sortedLetters = [...MAILBOX_LETTERS]
      .filter((l) => unlockedIds.has(l.id) ? matchQuery(l.from, l.title, l.body) : matchQuery(l.unlockDesc, '未投递'))
      .sort((a, b) => {
        const rank = (l) => (!unlockedIds.has(l.id) ? 2 : repliedSet.has(l.id) ? 1 : 0);
        return rank(a) - rank(b);
      });
    const hasBrass = hasUpgrade(storeData, 'brass_mailbox');
    dom.almanacContent.innerHTML = `
      <div class="almanac-section-divider">
        <span>📮 街角信箱（已回信 ${repliedSet.size} / ${MAILBOX_LETTERS.length}）</span>
        <span>${hasBrass ? '复古黄铜信箱生效中：每封回信额外 +¥8' : '回复 3 封来信可解锁珍藏奇物「萤火提灯玻璃瓶」'}</span>
      </div>
      ${sortedLetters.length === 0 ? `<article class="almanac-card"><h3 class="almanac-title">没有匹配的来信</h3><p class="almanac-story">试试换一个关键词，或清空搜索框查看全部来信。</p></article>` : sortedLetters.map((letter) => {
        const isUnlocked = unlockedIds.has(letter.id);
        const isReplied = repliedSet.has(letter.id);
        if (!isUnlocked) {
          return `
            <article class="mailbox-card is-locked">
              <div class="letter-head">
                <div class="letter-avatar">✉️</div>
                <div>
                  <h3 class="almanac-title">未投递的邻居来信</h3>
                  <p class="almanac-sub">解锁条件：${letter.unlockDesc || '继续在街角柜台营业后投递'}</p>
                </div>
              </div>
              <p class="letter-body">继续在街角柜台营业，这封来自邻居的手写信很快就会静静落进信箱里。</p>
            </article>
          `;
        }
        return `
          <article class="mailbox-card ${isReplied ? 'is-replied' : ''}">
            <div class="letter-head">
              <div class="letter-avatar">${letter.avatar || '✉️'}</div>
              <div>
                <h3 class="almanac-title">${letter.title}</h3>
                <p class="almanac-sub">寄件人：${letter.from || letter.sender || '街角邻居'}</p>
              </div>
            </div>
            <p class="letter-body">${letter.body}</p>
            ${isReplied
              ? '<div class="letter-done-note">✓ 已寄出暖心回信并收下谢礼</div>'
              : `<div class="letter-replies">
                  ${letter.replies.map((r, idx) => `
                    <button class="letter-reply-btn" type="button" data-reply-letter="${letter.id}" data-reply-idx="${idx}">
                      <span class="letter-reply-label">${r.label}</span>
                      <span class="letter-reply-reward">${r.rewardText}${hasBrass ? ' +¥8' : ''}</span>
                    </button>
                  `).join('')}
                </div>`}
          </article>
        `;
      }).join('')}
    `;
  } else if (state.almanacTab === 'stories') {
    const doneArcIds = new Set(storeData.claimedStoryArcs || []);
    const doneCount = STORY_ARCS.filter((a) => doneArcIds.has(a.id)).length;
    const storyFilterDefs = [
      { id: 'all', label: `全部 (${STORY_ARCS.length})` },
      { id: 'ongoing', label: `进行中 (${STORY_ARCS.length - doneCount})` },
      { id: 'done', label: `已完结 (${doneCount})` }
    ];
    const filteredArcs = STORY_ARCS.filter((arc) => {
      const done = doneArcIds.has(arc.id);
      if (state.storyAlmanacFilter === 'ongoing' && done) return false;
      if (state.storyAlmanacFilter === 'done' && !done) return false;
      const castNames = (arc.cast || []).map((cid) => CUSTOMERS.find((c) => c.id === cid)?.name || '').join(' ');
      const chapterText = (arc.chapters || []).map((ch) => ch.text || '').join(' ');
      return matchQuery(arc.title, chapterText, castNames);
    }).sort((a, b) => {
      const aDone = doneArcIds.has(a.id) ? 1 : 0;
      const bDone = doneArcIds.has(b.id) ? 1 : 0;
      if (aDone !== bDone) return aDone - bDone;
      const aMet = a.cast.filter((cid) => Boolean(storeData.metCustomers?.[cid])).length / a.cast.length;
      const bMet = b.cast.filter((cid) => Boolean(storeData.metCustomers?.[cid])).length / b.cast.length;
      return bMet - aMet;
    });
    const storyFilterHtml = `
      <div class="almanac-filter-bar">
        <div class="almanac-filter-pills">
          ${storyFilterDefs
            .map(
              (f) => `<button class="filter-chip ${state.storyAlmanacFilter === f.id ? 'is-active' : ''}" type="button" data-story-filter="${f.id}">${f.label}</button>`
            )
            .join('')}
        </div>
      </div>
    `;
    const arcCardsHtml = filteredArcs.length === 0
      ? `<article class="almanac-card"><h3 class="almanac-title">当前筛选下暂无连载</h3><p class="almanac-story">回柜台迎接更多街坊邻居，解锁新的《街角连载》故事吧！</p></article>`
      : filteredArcs.map((arc) => {
      const completed = doneArcIds.has(arc.id);
      const metInArc = arc.cast.filter((cid) => Boolean(storeData.metCustomers?.[cid])).length;
      const chaptersHtml = arc.chapters.map((ch, idx) => {
        const unlocked = ch.need.every((cid) => Boolean(storeData.metCustomers?.[cid]));
        if (unlocked) {
          return `<div class="story-chapter">${ch.text}</div>`;
        }
        const missingNames = ch.need
          .filter((cid) => !storeData.metCustomers?.[cid])
          .map((cid) => CUSTOMERS.find((c) => c.id === cid)?.name || '神秘邻居')
          .join('、');
        return `<div class="story-chapter is-locked">第 ${idx + 1} 幕未解锁：需先在柜台邂逅 ${missingNames}</div>`;
      }).join('');

      return `
        <article class="almanac-card ${completed ? 'is-owned' : ''}">
          <div class="almanac-card-head">
            <div class="almanac-avatar">${completed ? '📖' : '🔖'}</div>
            <div>
              <h3 class="almanac-title">${arc.title}</h3>
              <p class="almanac-sub">登场邻居：${arc.castNames} (${metInArc}/${arc.cast.length})</p>
            </div>
          </div>
          <div class="story-chapter-list">${chaptersHtml}</div>
          <div class="almanac-meta-row">
            <span>${completed ? '✓ 终章已完结 · 已发放纪念奖金' : '集齐登场邻居自动解锁终章'}</span>
            <span class="badge-pill-supply">+¥${arc.reward}</span>
          </div>
        </article>
      `;
    }).join('');
    dom.almanacContent.innerHTML = storyFilterHtml + arcCardsHtml;
  } else if (state.almanacTab === 'combos') {
    const foundCount = COMBOS.filter((c) => storeData.discoveredCombos.includes(c.id)).length;
    const comboFilterDefs = [
      { id: 'all', label: `全部 (${COMBOS.length})` },
      { id: 'found', label: `已发现 (${foundCount})` },
      { id: 'unfound', label: `未发现 (${COMBOS.length - foundCount})` }
    ];
    const filteredCombos = COMBOS.filter((c) => {
      const found = storeData.discoveredCombos.includes(c.id);
      if (state.comboAlmanacFilter === 'found' && !found) return false;
      if (state.comboAlmanacFilter === 'unfound' && found) return false;
      return found ? matchQuery(c.name, c.hint, c.desc) : matchQuery(c.hint, '未发现');
    });
    const comboFilterHtml = `
      <div class="almanac-filter-bar">
        <div class="almanac-filter-pills">
          ${comboFilterDefs
            .map((f) => `<button class="filter-chip ${state.comboAlmanacFilter === f.id ? 'is-active' : ''}" type="button" data-combo-filter="${f.id}">${f.label}</button>`)
            .join('')}
        </div>
      </div>
    `;
    const comboCardsHtml = filteredCombos.length === 0
      ? `<article class="almanac-card"><h3 class="almanac-title">当前筛选下暂无套餐</h3><p class="almanac-story">切换上方筛选条件即可查看其余黄金套餐线索。</p></article>`
      : filteredCombos.map((combo) => {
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
                <span>${found ? '已收录进套餐菜单' : `奖金 +¥${combo.bonus}`}</span>
                ${found ? `<button class="btn-secondary btn-xs" type="button" data-quick-combo="${combo.id}">一键放入托盘</button>` : '<span>待发现</span>'}
              </div>
            </article>
          `;
        }).join('');
    dom.almanacContent.innerHTML = comboFilterHtml + comboCardsHtml;
  } else if (state.almanacTab === 'recipes') {
    const discoveredSet = new Set(storeData.discoveredRecipes || []);
    const foundCount = SECRET_RECIPES.filter((r) => discoveredSet.has(r.id)).length;
    const itemMap = new Map(ITEMS.map((it) => [it.id, it]));
    const methodMap = new Map(CRAFT_METHODS.map((m) => [m.id, m]));
    const recipeFilterDefs = [
      { id: 'all', label: `全部 (${SECRET_RECIPES.length})` },
      { id: 'found', label: `已发现 (${foundCount})` },
      { id: 'unfound', label: `未发现 (${SECRET_RECIPES.length - foundCount})` }
    ];
    const filteredRecipes = SECRET_RECIPES.filter((r) => {
      const found = discoveredSet.has(r.id);
      if (state.recipeAlmanacFilter === 'found' && !found) return false;
      if (state.recipeAlmanacFilter === 'unfound' && found) return false;
      const ingNames = (r.ingredients || []).map((id) => itemMap.get(id)?.name || '').join(' ');
      const methodName = methodMap.get(r.method)?.label || '';
      return found ? matchQuery(r.name, r.desc, r.hint, ingNames, methodName) : matchQuery(r.hint, methodName, '未发现');
    });
    const recipeFilterHtml = `
      <div class="almanac-filter-bar">
        <div class="almanac-filter-pills">
          ${recipeFilterDefs
            .map(
              (f) => `<button class="filter-chip ${state.recipeAlmanacFilter === f.id ? 'is-active' : ''}" type="button" data-recipe-filter="${f.id}">${f.label}</button>`
            )
            .join('')}
        </div>
        <button class="btn-primary btn-xs" type="button" data-open-craft-lab="1">🧪 打开深夜研味工坊</button>
      </div>
    `;
    const recipeCardsHtml = filteredRecipes.length === 0
      ? `<article class="almanac-card"><h3 class="almanac-title">当前筛选下暂无研味食谱</h3><p class="almanac-story">前往「🧪 深夜研味工坊」挑选食材与技法，发现更多隐藏神仙吃法吧！</p></article>`
      : filteredRecipes.map((r) => {
          const found = discoveredSet.has(r.id);
          const m = methodMap.get(r.method);
          const ingNames = r.ingredients.map((id) => itemMap.get(id)?.name || id).join(' + ');
          return `
            <article class="almanac-card ${found ? 'is-owned' : 'is-undiscovered'}">
              <div class="almanac-card-head">
                <div class="almanac-avatar">${found ? r.icon : '🧪'}</div>
                <div>
                  <h3 class="almanac-title">${found ? r.name : '未发现的隐藏神仙吃法'}</h3>
                  <p class="almanac-sub">${found ? `${ingNames} · ${m ? `${m.icon}${m.label}` : r.method}` : `研味线索：${r.hint}`}</p>
                </div>
              </div>
              <p class="almanac-story">${found ? r.desc : '在「深夜研味工坊」选 2 件基础食材和 1 种收尾技法试味，首创发现奖 +¥25，试错不扣费！'}</p>
              <div class="almanac-meta-row">
                <span>${found ? `结账招待 +¥${r.bonus} & 羁绊+1` : `首创奖 +¥25 · 招待 +¥${r.bonus}`}</span>
                ${found
                  ? `<button class="btn-secondary btn-xs" type="button" data-almanac-rebrew="${r.id}">立即复刻上桌</button>`
                  : `<button class="btn-ghost btn-xs" type="button" data-open-craft-lab="1">去试味</button>`}
              </div>
            </article>
          `;
        }).join('');
    dom.almanacContent.innerHTML = recipeFilterHtml + recipeCardsHtml;
  } else if (state.almanacTab === 'customers') {
    const filterDefs = [
      { id: 'all', label: `全部 (${CUSTOMERS.length})` },
      { id: 'met', label: `已邂逅 (${metCount})` },
      { id: 'unmet', label: `未邂逅 (${CUSTOMERS.length - metCount})` },
      { id: 'rare', label: '✨ 稀有访客' },
      { id: 'best', label: '♥ 挚友' }
    ];
    const filteredCustomers = CUSTOMERS.filter((c) => {
      const rec = storeData.metCustomers[c.id];
      if (state.customerAlmanacFilter === 'met' && !rec) return false;
      if (state.customerAlmanacFilter === 'unmet' && rec) return false;
      if (state.customerAlmanacFilter === 'rare' && !c.isRare) return false;
      if (state.customerAlmanacFilter === 'best' && !getCustomerBondInfo(rec).isBestFriend) return false;
      const periodText = (c.periods || []).map((p) => PERIODS[p]?.label || '').join(' ');
      return rec
        ? matchQuery(c.name, c.role, c.bio, periodText, ...(c.hints || []))
        : matchQuery(periodText, c.isRare ? '稀有' : '未邂逅');
    });
    const filterBarHtml = `
      <div class="almanac-filter-bar">
        <div class="almanac-filter-pills">
          ${filterDefs
            .map(
              (f) => `<button class="filter-chip ${state.customerAlmanacFilter === f.id ? 'is-active' : ''}" type="button" data-cust-filter="${f.id}">${f.label}</button>`
            )
            .join('')}
        </div>
      </div>
    `;
    const cardsHtml = filteredCustomers.length === 0
      ? `<article class="almanac-card"><h3 class="almanac-title">当前筛选下暂无顾客</h3><p class="almanac-story">切换其他筛选条件，或回柜台继续摇响门铃迎接新朋友吧！</p></article>`
      : filteredCustomers.map((c) => {
      const record = storeData.metCustomers[c.id];
      const periodNames = c.periods.map((p) => PERIODS[p].label).join(' / ');
      if (!record) {
        return `
          <article class="almanac-card is-undiscovered">
            <div class="almanac-card-head">
              <div class="almanac-avatar" aria-hidden="true">${c.isRare ? '✨' : '?'}</div>
              <div>
                <h3 class="almanac-title">${c.isRare ? '✨ 神秘稀有访客' : '未邂逅的客人'}</h3>
                <p class="almanac-sub">常出没时段：${periodNames}</p>
              </div>
            </div>
            <p class="almanac-story">${c.isRare ? '营业中随机降临，或使用「手写街头招客立牌」可大大提高邂逅概率！' : `在「${periodNames}」切换窗外天色并摇响门铃，也许就会遇见 TA。`}</p>
          </article>
        `;
      }

      const matchMap = { perfect: '★★★ 绝配默契', warm: '★★☆ 暖心相熟', curious: '★☆☆ 奇妙初遇' };
      const bond = getCustomerBondInfo(record);
      const storyProgress =
        record.count >= 3 && CHAPTER3_STORIES[c.id]
          ? ' · 联动终章已解锁'
          : record.count >= 2
            ? ' · 二段故事已解锁'
            : '';
      const favNames = (Array.isArray(record.favoriteItems) ? record.favoriteItems : [])
        .map((fid) => ITEMS.find((it) => it.id === fid)?.name)
        .filter(Boolean);
      return `
        <article class="almanac-card ${c.isRare || bond.isBestFriend ? 'is-owned' : ''}">
          <div class="almanac-card-head">
            <div class="almanac-avatar">${c.portrait}</div>
            <div>
              <h3 class="almanac-title">${c.isRare ? `✨ ${c.name}` : c.name} <span class="bond-pill ${bond.isBestFriend ? 'is-best' : ''}">${bond.label}</span></h3>
              <p class="almanac-sub">${c.role}</p>
            </div>
          </div>
          <div class="bond-bar-wrap" title="羁绊进度 ${bond.progress}%"><div class="bond-bar-fill" style="width:${bond.progress}%"></div></div>
          <p class="almanac-story">${c.bio}</p>
          ${favNames.length > 0 ? `<div class="almanac-favs"><span>已记下偏爱：</span>${favNames.map((n) => `<span class="fav-item-chip">♥ ${n}</span>`).join('')}</div>` : ''}
          <div class="almanac-meta-row">
            <span>光顾 ${record.count} 次${storyProgress}</span>
            <span>${matchMap[record.bestMatch]}</span>
          </div>
          ${record.count >= 2 && (REVISIT_STORIES[c.id] || (record.count >= 3 && CHAPTER3_STORIES[c.id])) ? `
          <details class="almanac-story-replay">
            <summary>📖 回看已解锁熟客故事</summary>
            ${REVISIT_STORIES[c.id] ? `<div class="story-replay-item"><strong>第二幕 · 熟客重逢</strong><p>${REVISIT_STORIES[c.id].request}</p><p class="story-replay-reply">${REVISIT_STORIES[c.id].perfectReply}</p></div>` : ''}
            ${record.count >= 3 && CHAPTER3_STORIES[c.id] ? `<div class="story-replay-item"><strong>第三幕 · 街角老友记</strong><p>${CHAPTER3_STORIES[c.id].request}</p><p class="story-replay-reply">${CHAPTER3_STORIES[c.id].perfectReply}</p></div>` : ''}
          </details>` : ''}
          <div class="almanac-card-actions">
            <button class="btn-invite-guest ${state.invitedCustomerId === c.id ? 'is-queued' : ''}" type="button" data-invite-customer="${c.id}">
              ${state.invitedCustomerId === c.id ? '✓ 已预约下一位（点击取消）' : '🔔 预约下一位来店'}
            </button>
          </div>
        </article>
      `;
    }).join('');
    dom.almanacContent.innerHTML = filterBarHtml + cardsHtml;
  } else if (state.almanacTab === 'items') {
    const lockedCount = ITEMS.filter((it) => !isItemUnlocked(it)).length;
    const itemFilterDefs = [
      { id: 'all', label: `全部 (${ITEMS.length})` },
      { id: 'hot', label: '热食' },
      { id: 'bakery', label: '烘焙' },
      { id: 'cold', label: '冷饮' },
      { id: 'sundries', label: '杂货' },
      { id: 'special', label: '招牌与奇物' },
      { id: 'locked', label: `未解锁 (${lockedCount})` }
    ];
    const filteredItems = ITEMS.filter((it) => {
      if (state.itemAlmanacFilter === 'locked' && isItemUnlocked(it)) return false;
      if (state.itemAlmanacFilter === 'special' && !(it.shelf === 'special' || Boolean(it.isSignature))) return false;
      if (state.itemAlmanacFilter !== 'all' && state.itemAlmanacFilter !== 'locked' && state.itemAlmanacFilter !== 'special' && it.shelf !== state.itemAlmanacFilter) return false;
      return isItemUnlocked(it)
        ? matchQuery(it.name, it.desc, ...(it.tags || []))
        : matchQuery(it.unlockHint, it.isSignature ? '招牌' : '奇物');
    });
    const itemFilterHtml = `
      <div class="almanac-filter-bar">
        <div class="almanac-filter-pills">
          ${itemFilterDefs
            .map((f) => `<button class="filter-chip ${state.itemAlmanacFilter === f.id ? 'is-active' : ''}" type="button" data-item-filter="${f.id}">${f.label}</button>`)
            .join('')}
        </div>
      </div>
    `;
    const itemCardsHtml = filteredItems.length === 0
      ? `<article class="almanac-card"><h3 class="almanac-title">当前分类下暂无商品</h3><p class="almanac-story">所有商品均已解锁或切换其他货架分类查看。</p></article>`
      : filteredItems.map((it) => {
          const unlocked = isItemUnlocked(it);
          if (!unlocked) {
            return `
              <article class="almanac-card is-undiscovered">
                <div class="almanac-card-head">
                  <div class="almanac-avatar">${it.isSignature ? '★' : '?'}</div>
                  <div>
                    <h3 class="almanac-title">${it.isSignature ? '未解锁招牌新品' : '未解锁奇物'}</h3>
                    <p class="almanac-sub">${it.unlockHint}</p>
                  </div>
                </div>
              </article>
            `;
          }
          const effPrice = getEffectiveItemPrice(it, storeData);
          return `
            <article class="almanac-card ${it.isSignature ? 'is-owned' : ''}">
              <div class="almanac-card-head">
                <div class="almanac-avatar">${it.icon}</div>
                <div>
                  <h3 class="almanac-title">${it.isSignature ? `★ ${it.name}` : it.name}</h3>
                  <p class="almanac-sub">${effPrice === 0 ? '神秘奇物 · 故事交换' : `当前售价 ¥${effPrice}`}${isDailySpecial(it.id) ? ' · 今日推荐' : ''}${isHeatable(it.id) ? ' · ♨可加热' : ''}${isIceable(it.id) ? ' · 🧊可加冰' : ''}</p>
                </div>
              </div>
              <p class="almanac-story">${it.desc}</p>
              <div class="almanac-meta-row">
                <span>${it.tags.map((t) => `#${t}`).join(' ')}</span>
              </div>
            </article>
          `;
        }).join('');
    dom.almanacContent.innerHTML = itemFilterHtml + itemCardsHtml;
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
    const matchedNotes = perfectCustomers.filter((c) => matchQuery(c.name, c.role, GUEST_NOTES[c.id]));
    dom.almanacContent.innerHTML = matchedNotes.length === 0
      ? `<article class="almanac-card"><h3 class="almanac-title">没有匹配的留言便签</h3><p class="almanac-story">试试更换关键词或清空搜索框查看全部便签。</p></article>`
      : matchedNotes.map((c) => `
      <article class="sticky-note-card">
        <p class="sticky-note-text">${GUEST_NOTES[c.id] || ''}</p>
        <div class="sticky-note-footer">
          <span>${c.role}</span>
          <span>★★★ 珍藏便签</span>
        </div>
      </article>
    `).join('');
  } else if (state.almanacTab === 'achievements') {
    const unlockedCount = ACHIEVEMENTS.filter(hasAchievement).length;
    const achFilterDefs = [
      { id: 'all', label: `全部 (${ACHIEVEMENTS.length})` },
      { id: 'done', label: `已达成 (${unlockedCount})` },
      { id: 'todo', label: `未达成 (${ACHIEVEMENTS.length - unlockedCount})` }
    ];
    const filteredAchs = ACHIEVEMENTS.filter((ach) => {
      const done = hasAchievement(ach);
      if (state.achievementAlmanacFilter === 'done' && !done) return false;
      if (state.achievementAlmanacFilter === 'todo' && done) return false;
      return matchQuery(ach.name, ach.desc);
    });
    const achFilterHtml = `
      <div class="almanac-filter-bar">
        <div class="almanac-filter-pills">
          ${achFilterDefs
            .map((f) => `<button class="filter-chip ${state.achievementAlmanacFilter === f.id ? 'is-active' : ''}" type="button" data-ach-filter="${f.id}">${f.label}</button>`)
            .join('')}
        </div>
      </div>
    `;
    const achCardsHtml = filteredAchs.length === 0
      ? `<article class="almanac-card"><h3 class="almanac-title">当前筛选下暂无徽章</h3><p class="almanac-story">切换上方筛选条件查看全部荣誉徽章。</p></article>`
      : filteredAchs.map((ach) => {
          const done = hasAchievement(ach);
          return `
            <article class="almanac-card ${done ? 'is-owned' : 'is-undiscovered'}">
              <div class="almanac-card-head">
                <div class="almanac-avatar">${done ? '★' : '☆'}</div>
                <div>
                  <h3 class="almanac-title">${ach.name}</h3>
                  <p class="almanac-sub">${done ? '✓ 已达成徽章 (+¥15)' : '尚未达成 · 奖励 +¥15'}</p>
                </div>
              </div>
              <p class="almanac-story">${ach.desc}</p>
            </article>
          `;
        }).join('');
    dom.almanacContent.innerHTML = `
      <div class="almanac-section-divider">
        <span>店铺荣誉徽章（已点亮 ${unlockedCount} / ${ACHIEVEMENTS.length}）</span>
        <span>每达成 1 枚新徽章自动奖励 +¥15 纪念奖金</span>
      </div>
      ${achFilterHtml}
      ${achCardsHtml}
    `;
  } else if (state.almanacTab === 'settings') {
    state.confirmResetPending = false;
    dom.almanacContent.innerHTML = `
      <article class="almanac-card">
        <h3 class="almanac-title">自定义门店招牌</h3>
        <p class="almanac-story">修改后将同步显示在页面顶部及每一张打印出的热敏纸小票上。</p>
        <div class="settings-field">
          <label for="inputShopTitle">便利店名称（前缀自带 24H）</label>
          <input type="text" id="inputShopTitle" class="settings-input" maxlength="16" value="${escapeAttr(storeData.shopTitle || '街角微光便利店')}" />
        </div>
        <div class="settings-field">
          <label for="inputOwnerName">值班店长昵称</label>
          <input type="text" id="inputOwnerName" class="settings-input" maxlength="12" value="${escapeAttr(storeData.ownerName || '值班店长')}" />
        </div>
        <div class="settings-actions">
          <button class="btn-primary btn-sm" id="saveBrandBtn" type="button">保存招牌设置</button>
        </div>
      </article>

      <article class="almanac-card">
        <h3 class="almanac-title">营业存档与交互偏好</h3>
        <p class="almanac-story">所有营业额、装潢、图鉴和小票都保存在本地浏览器。你可以随时导出 JSON 文件备份，或开关移动端触感震动反馈。</p>
        <div class="settings-actions">
          <button class="btn-secondary btn-sm" id="exportSaveBtn" type="button">导出存档 JSON</button>
          <button class="btn-ghost btn-sm" id="importSaveBtn" type="button">导入存档 JSON</button>
          <button class="btn-ghost btn-sm" id="toggleHapticsBtn" type="button">${storeData.hapticsEnabled !== false ? '📳 触感震动：开' : '📴 触感震动：关'}</button>
          <button class="btn-danger-ghost btn-sm" id="resetSaveBtn" type="button">重置存档</button>
          <input type="file" id="importSaveFile" accept="application/json" class="sr-only" />
        </div>
        <p class="almanac-sub">当前版本 v${APP_VERSION}</p>
      </article>

      <article class="almanac-card">
        <h3 class="almanac-title">⌨️ 桌面端快捷键一览</h3>
        <p class="almanac-story">在柜台或图鉴页使用键盘即可快速操作，按 <kbd>?</kbd> 可随时查看提示。</p>
        <div class="shortcut-grid">
          <div class="shortcut-item"><span>摇铃迎客 / 继续</span><kbd>Space</kbd></div>
          <div class="shortcut-item"><span>递上并结账</span><kbd>Enter</kbd></div>
          <div class="shortcut-item"><span>一键智能搭配</span><kbd>Q</kbd></div>
          <div class="shortcut-item"><span>一键接待 / 停下</span><kbd>E</kbd></div>
          <div class="shortcut-item"><span>一键领取</span><kbd>G</kbd></div>
          <div class="shortcut-item"><span>深夜研味工坊</span><kbd>R</kbd></div>
          <div class="shortcut-item"><span>微波炉加热</span><kbd>H</kbd></div>
          <div class="shortcut-item"><span>制冰机加冰</span><kbd>I</kbd></div>
          <div class="shortcut-item"><span>🛍️ 打包深夜魔法袋</span><kbd>B</kbd></div>
          <div class="shortcut-item"><span>与客人聊两句</span><kbd>C</kbd></div>
          <div class="shortcut-item"><span>自动迎客开关</span><kbd>A</kbd></div>
          <div class="shortcut-item"><span>聚焦搜索框</span><kbd>/</kbd></div>
          <div class="shortcut-item"><span>切换 1~5 号货架</span><kbd>1-5</kbd></div>
          <div class="shortcut-item"><span>关闭弹窗 / 清空</span><kbd>Esc</kbd></div>
        </div>
      </article>
    `;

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

    const receiptFilterDefs = [
      { id: 'all', label: `全部 (${storeData.receipts.length})` },
      { id: 'sale', label: `接待 (${storeData.receipts.filter((r) => r.type === 'sale' || !r.type).length})` },
      { id: 'focus', label: `专注 (${storeData.receipts.filter((r) => r.type === 'focus').length})` },
      { id: 'night', label: `今夜营业 (${storeData.receipts.filter((r) => r.type === 'night').length})` },
      { id: 'report', label: `日报 (${storeData.receipts.filter((r) => r.type === 'report').length})` }
    ];
    const filteredReceipts = storeData.receipts
      .map((r, origIdx) => ({ r, origIdx }))
      .filter(({ r }) => {
        if (state.receiptFilter === 'sale' && !(r.type === 'sale' || !r.type)) return false;
        if (state.receiptFilter !== 'all' && state.receiptFilter !== 'sale' && r.type !== state.receiptFilter) return false;
        return matchQuery(r.receiptNo, r.customerName, r.itemName, r.quote, r.periodLabel, r.weatherLabel);
      });

    const filterBarHtml = `
      <div class="almanac-filter-bar">
        <div class="almanac-filter-pills">
          ${receiptFilterDefs
            .map(
              (f) => `<button class="filter-chip ${state.receiptFilter === f.id ? 'is-active' : ''}" type="button" data-receipt-filter="${f.id}">${f.label}</button>`
            )
            .join('')}
        </div>
      </div>
    `;

    const cardsHtml = filteredReceipts.length === 0
      ? `<article class="almanac-card"><h3 class="almanac-title">该分类下暂无小票</h3><p class="almanac-story">切换其他小票类型查看，或回柜台继续营业吧。</p></article>`
      : filteredReceipts.map(({ r, origIdx }) => `
      <article class="almanac-card">
        <div class="almanac-card-head">
          <div>
            <h3 class="almanac-title">${r.type === 'report' ? '今日营业日报' : r.type === 'focus' ? '值班打卡' : r.type === 'night' ? `今夜营业 ${escapeAttr(r.matchLabel)}` : escapeAttr(r.customerName)} · ${escapeAttr(r.itemName)}</h3>
            <p class="almanac-sub">NO.${r.receiptNo} · ${r.timestamp} · ${r.periodLabel}/${r.weatherLabel}</p>
          </div>
        </div>
        <p class="almanac-story">${r.quote}</p>
        <div class="almanac-meta-row">
          <span>${r.priceText}</span>
          <div style="display:flex;gap:6px;">
            <button class="btn-ghost btn-xs" data-preview-idx="${origIdx}">预览</button>
            <button class="btn-secondary btn-xs" data-download-idx="${origIdx}">保存 PNG</button>
          </div>
        </div>
      </article>
    `).join('');

    dom.almanacContent.innerHTML = filterBarHtml + cardsHtml;
  }
}

// ---- Sound Controls ----
async function copyReceiptToClipboard(receipt) {
  if (!receipt) return;
  const text = formatReceiptText(receipt);
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    showToast('📋 已复制热敏纸小票文案，可直接粘贴分享！');
  } catch {
    showToast('复制失败，请尝试保存高清小票 PNG');
  }
}

function syncSoundToggleUI() {
  const on = audioEngine.ambientEnabled;
  dom.soundToggle.classList.toggle('is-on', on);
  dom.soundToggle.setAttribute('aria-pressed', String(on));
  dom.soundToggleLabel.textContent = on ? '声音：开' : '声音：关';
  if (dom.decorJukebox) {
    dom.decorJukebox.classList.toggle('is-playing', hasUpgrade(storeData, 'jukebox') && on);
  }
}

function toggleAmbientSound() {
  audioEngine.setAmbientEnabled(!audioEngine.ambientEnabled);
  syncSoundToggleUI();
  showToast(audioEngine.ambientEnabled ? '已开启便利店环境音' : '已关闭环境音');
}

// ---- Initialize App ----
const APP_VERSION = Number(new URL(import.meta.url).searchParams.get('v')) || 0;

// 新版本缓存好之后在页面上提示一声，由玩家决定何时换上，不打断正在进行的这一单
async function watchForUpdate() {
  const sw = navigator.serviceWorker;
  const check = async () => {
    const versions = (await caches.keys()).map((k) => Number(k.match(/^midnight-konbini-v(\d+)$/)?.[1] || 0));
    dom.updateBar.classList.toggle('is-hidden', Math.max(0, ...versions) <= APP_VERSION);
  };
  sw.addEventListener('controllerchange', () => check().catch(() => {}));
  document.getElementById('updateNowBtn').addEventListener('click', () => {
    saveStoreData(storeData);
    location.reload();
  });
  try {
    const reg = await sw.register('./sw.js');
    let last = Date.now();
    document.addEventListener('visibilitychange', () => {
      if (document.hidden || Date.now() - last < 600000) return;
      last = Date.now();
      reg.update().catch(() => {});
    });
  } catch {
    // 离线或浏览器不支持：照常营业
  }
}

function init() {
  const scene = new WindowScene(document.getElementById('sceneCanvas'));
  sceneInstance = scene;
  scene.start();

  const uiContext = {
    data: () => storeData,
    save: () => saveStoreData(storeData),
    toast: showToast,
    audio: audioEngine,
    haptic: triggerHaptic,
    today: todayKey,
    refresh: () => {
      updateHeaderAndLedger();
      renderShelf();
      renderTray();
    },
    invite: () => {
      if (state.mode !== 'counter') switchMode('counter');
      if (state.activeCounterEvent) return;
      if (!state.currentCustomer || state.customerServed) {
        inviteCustomer(true);
      } else {
        // A guest is already at the counter: they become the first guest of the night
        if (!storeData.night.run?.challengeId) drawNightChallengeFor(state.currentCustomer);
        renderTray();
      }
    },
    syncModals: syncModalScrollLock,
    claimAchievements: () => checkNewAchievements(false),
    addReceipt: (fields) => {
      storeData.receiptCounter += 1;
      const receipt = createReceiptRecord({
        receiptNo: storeData.receiptCounter,
        shopTitle: storeData.shopTitle,
        customerName: storeData.ownerName || '值班店长',
        periodLabel: PERIODS[state.currentPeriod].label,
        weatherLabel: WEATHERS[state.weather].label,
        goldStamp: hasUpgrade(storeData, 'gold_stamp'),
        ...fields
      });
      storeData.receipts.unshift(receipt);
      if (storeData.receipts.length > 40) storeData.receipts.pop();
      displayReceipt(receipt);
    }
  };
  extras = createExtras(uiContext);
  pastimes = createPastimes({ ...uiContext, unlockedItems: () => ITEMS.filter(isItemUnlocked) });
  sandbox = createSandbox({
    data: uiContext.data,
    save: uiContext.save,
    toast: showToast,
    refresh: updateHeaderAndLedger,
    rerender: () => { if (state.mode === 'almanac') renderAlmanac(); },
    rushLeft: () => state.rushHourLeft,
    addRush: (n) => {
      state.rushHourLeft += n;
      syncCounterLiveStrip();
    },
    inviteGuest: (id) => {
      switchMode('counter');
      state.invitedCustomerId = id;
      inviteCustomer(true);
    },
    startEvent: (id) => {
      if (storeData.night.run) {
        showToast('🌃 今夜营业中，等打烊再触发小插曲吧');
        return;
      }
      switchMode('counter');
      state.guestsSinceLastEvent = 0;
      showCounterEvent(id);
    }
  });
  activities = createActivities(uiContext);
  dom.boardToggle.addEventListener('click', toggleBoard);
  // 手机头部：时段、天气、主题与声音收在一个开关后面
  const envToggle = document.getElementById('envToggleBtn');
  envToggle.addEventListener('click', () => {
    const open = dom.appShell.classList.toggle('is-env-open');
    envToggle.setAttribute('aria-expanded', String(open));
  });
  dom.mobileDockInfo.addEventListener('click', () => dom.windowStage.scrollIntoView({ behavior: 'smooth', block: 'start' }));

  // Tab counts come from the data tables so they never drift from the content
  document.querySelectorAll('[data-count]').forEach((el) => {
    el.textContent = {
      upgrades: UPGRADES.length + SHOP_SUPPLIES.length,
      stories: STORY_ARCS.length,
      combos: COMBOS.length,
      recipes: SECRET_RECIPES.length,
      customers: CUSTOMERS.length,
      items: ITEMS.length,
      achievements: ACHIEVEMENTS.length
    }[el.dataset.count];
  });

  updateClockAndPeriod(scene);
  setInterval(() => updateClockAndPeriod(scene), 15000);

  updateHeaderAndLedger();
  renderShelf();
  renderTray();
  updateFocusDisplay();
  restoreFocusSession();
  syncSoundToggleUI();

  // Interactive storefront glass ripple + night sky shooting star on tap
  dom.windowStage.addEventListener('click', (e) => {
    if (e.target.closest('button, input, select, .dialogue-box, .idle-card, .focus-panel, .counter-event-card')) return;
    const rect = dom.windowStage.getBoundingClientRect();
    const rx = e.clientX - rect.left;
    const ry = e.clientY - rect.top;
    scene.addRipple(rx, ry);
    if (ry < rect.height * 0.45 && scene.triggerShootingStar(rx, ry)) {
      audioEngine.playLuckyCatChime();
    }
  });

  // Tap dialogue box to finish typewriter immediately
  dom.dialogueBox.addEventListener('click', (e) => {
    if (e.target.closest('button')) return;
    finishTypewriter();
  });

  dom.chatterBtn.addEventListener('click', handleChatter);
  dom.eventContinueBtn.addEventListener('click', continueFromEvent);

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

  if (dom.cancelInviteBtn) {
    dom.cancelInviteBtn.addEventListener('click', () => {
      state.invitedCustomerId = null;
      syncCounterLiveStrip();
      showToast('已取消熟客预约。');
    });
  }
  syncCounterLiveStrip();

  if (dom.decorWindChime) {
    dom.decorWindChime.addEventListener('click', () => {
      audioEngine.playEventChime();
      showToast('🎐 晚风拂过屋檐，手绘玻璃风铃发出一声清脆的叮铃～');
    });
  }
  if (dom.decorMailbox) {
    dom.decorMailbox.addEventListener('click', () => switchMode('almanac', 'mailbox'));
  }
  if (dom.decorGachaMachine) {
    dom.decorGachaMachine.addEventListener('click', openGachaModal);
  }
  if (dom.decorJukebox) {
    dom.decorJukebox.addEventListener('click', () => {
      const stations = [
        { id: 'rain_jazz', label: '雨夜爵士' },
        { id: 'midnight_lofi', label: '凌晨微醺' },
        { id: 'dawn_citypop', label: '清晨晴空' }
      ];
      const curIdx = stations.findIndex((s) => s.id === (storeData.radioStation || 'rain_jazz'));
      const next = stations[(curIdx + 1) % stations.length];
      storeData.radioStation = next.id;
      saveStoreData(storeData);
      audioEngine.setRadioStation(next.id);
      if (!audioEngine.ambientEnabled) {
        audioEngine.setAmbientEnabled(true);
      }
      syncSoundToggleUI();
      syncStoreDecorations();
      showToast(`💿 黑胶点唱机已切换为「${next.label}」`);
    });
  }

  // Mode tabs
  dom.modeTabs.forEach((btn) => {
    btn.addEventListener('click', () => switchMode(btn.dataset.mode));
  });

  if (dom.craftLabBtn) {
    dom.craftLabBtn.addEventListener('click', openCraftModal);
  }
  if (dom.closeCraftModalBtn) {
    dom.closeCraftModalBtn.addEventListener('click', closeCraftModal);
  }
  if (dom.craftModalBackdrop) {
    dom.craftModalBackdrop.addEventListener('click', closeCraftModal);
  }
  if (dom.craftSlotA) {
    dom.craftSlotA.addEventListener('click', () => {
      if (state.craftSelectedIds.length > 0) {
        state.craftSelectedIds.splice(0, 1);
        renderCraftModal(state.craftLastResult);
      }
    });
  }
  if (dom.craftSlotB) {
    dom.craftSlotB.addEventListener('click', () => {
      if (state.craftSelectedIds.length > 1) {
        state.craftSelectedIds.splice(1, 1);
        renderCraftModal(state.craftLastResult);
      }
    });
  }
  if (dom.craftMethodRow) {
    dom.craftMethodRow.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-craft-method]');
      if (!btn || !dom.craftMethodRow.contains(btn)) return;
      state.craftMethodId = btn.dataset.craftMethod;
      renderCraftModal(state.craftLastResult);
    });
  }
  if (dom.craftIngGrid) {
    dom.craftIngGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-craft-ing]');
      if (!btn || !dom.craftIngGrid.contains(btn)) return;
      toggleCraftIngredient(btn.dataset.craftIng);
    });
  }
  if (dom.craftBrewBtn) {
    dom.craftBrewBtn.addEventListener('click', handleBrewCraft);
  }
  if (dom.craftRecipeGrid) {
    dom.craftRecipeGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-rebrew-recipe]');
      if (!btn || !dom.craftRecipeGrid.contains(btn)) return;
      handleRebrewRecipe(btn.dataset.rebrewRecipe);
    });
  }
  if (dom.commissionBar) {
    dom.commissionBar.addEventListener('click', (e) => {
      const claimBtn = e.target.closest('[data-claim-commission]');
      if (claimBtn && dom.commissionBar.contains(claimBtn)) {
        handleClaimCommission();
        return;
      }
      const rerollBtn = e.target.closest('[data-reroll-commission]');
      if (rerollBtn && dom.commissionBar.contains(rerollBtn)) {
        handleRerollCommission();
      }
    });
  }
  if (dom.dialogueHints) {
    dom.dialogueHints.addEventListener('click', (e) => {
      const favBtn = e.target.closest('[data-quick-add-item]');
      if (!favBtn || !dom.dialogueHints.contains(favBtn)) return;
      if (!state.currentCustomer || state.customerServed) return;
      const itemId = favBtn.dataset.quickAddItem;
      if (!state.trayItemIds.includes(itemId)) {
        toggleTrayItem(itemId);
      } else {
        showToast('这件常点小物已经在托盘里啦！');
      }
    });
  }
  if (dom.gachaOpenBtn) {
    dom.gachaOpenBtn.addEventListener('click', openGachaModal);
  }
  if (dom.fortuneBtn) {
    dom.fortuneBtn.addEventListener('click', handleDrawFortune);
  }
  if (dom.decorOmikujiBox) {
    dom.decorOmikujiBox.addEventListener('click', handleDrawFortune);
  }
  if (dom.themeToggleBtn) {
    dom.themeToggleBtn.addEventListener('click', cycleStoreTheme);
  }
  if (dom.milestoneGiftBtn) {
    dom.milestoneGiftBtn.addEventListener('click', handleClaimMilestoneGift);
  }
  if (dom.decorVinylWall) {
    dom.decorVinylWall.addEventListener('click', () => {
      audioEngine.playEventChime();
      showToast('💿 黑胶唱片陈列墙正在轻柔旋转：黄金套餐或绝配可获 +¥3 旋律小费！');
    });
  }
  if (dom.spotlightBtn) {
    dom.spotlightBtn.addEventListener('click', handleQuickAddSpotlight);
  }
  if (dom.decorNeonOpen) {
    dom.decorNeonOpen.addEventListener('click', () => {
      dom.decorNeonOpen.classList.toggle('is-pulse-fast');
      audioEngine.playScanBeep();
      showToast('✨ 24H 霓虹营业灯牌流光闪烁：售出今日特推商品额外 +¥2 招牌小费！');
    });
  }
  if (dom.decorCatCushion) {
    dom.decorCatCushion.addEventListener('click', () => {
      audioEngine.playLuckyCatChime();
      showToast('🐾 轻轻拍了拍暖绒店猫窝垫，暖呼呼的！萌宠与深夜访客额外 +¥3 治愈小费！');
    });
  }
  syncStoreTheme();
  pickNextSpotlightItem();
  if (dom.closeGachaModalBtn) {
    dom.closeGachaModalBtn.addEventListener('click', closeGachaModal);
  }
  if (dom.gachaModalBackdrop) {
    dom.gachaModalBackdrop.addEventListener('click', closeGachaModal);
  }
  if (dom.spinGachaBtn) {
    dom.spinGachaBtn.addEventListener('click', handleSpinGacha);
  }
  if (dom.autoBellToggleBtn) {
    dom.autoBellToggleBtn.addEventListener('click', toggleAutoBell);
  }
  if (dom.dailyLuckyBagBtn) {
    dom.dailyLuckyBagBtn.addEventListener('click', handleClaimLuckyBag);
  }
  if (dom.rushChallengeBtn) {
    dom.rushChallengeBtn.addEventListener('click', startRushChallenge);
  }
  dom.openShopShortcutBtn.addEventListener('click', () => switchMode('almanac', 'upgrades'));
  dom.printDailyReportBtn.addEventListener('click', printDailyReport);

  // Jukebox radio station selector
  dom.radioPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const stationId = pill.dataset.station;
      storeData.radioStation = stationId;
      saveStoreData(storeData);
      audioEngine.setRadioStation(stationId);
      if (!audioEngine.ambientEnabled) {
        audioEngine.setAmbientEnabled(true);
        syncSoundToggleUI();
      }
      dom.radioPills.forEach((p) => p.classList.toggle('is-active', p === pill));
      showToast(`📻 深夜电台已切换为「${pill.textContent}」`);
    });
  });

  // Environment controls
  dom.periodSelect.addEventListener('change', (e) => {
    state.periodOverride = e.target.value;
    updateClockAndPeriod(scene);
    renderTray();
    showToast(`窗外切换为：${PERIODS[state.currentPeriod].label}`);
  });

  dom.clockChip.addEventListener('click', () => {
    const order = ['auto', 'dawn', 'afternoon', 'dusk', 'night', 'predawn'];
    const nextIdx = (order.indexOf(state.periodOverride) + 1) % order.length;
    state.periodOverride = order[nextIdx];
    dom.periodSelect.value = state.periodOverride;
    updateClockAndPeriod(scene);
    renderTray();
  });

  dom.weatherSelect.addEventListener('change', (e) => {
    state.weather = e.target.value;
    scene.setState({ weather: state.weather });
    renderTray();
    showToast(`天气切换为：${WEATHERS[state.weather].label}`);
  });

  dom.soundToggle.addEventListener('click', toggleAmbientSound);

  // Counter controls
  dom.ringBellBtn.addEventListener('click', () => inviteCustomer(false));
  dom.nextCustomerBtn.addEventListener('click', () => inviteCustomer(false));
  dom.checkoutBtn.addEventListener('click', handleCheckout);
  dom.oneServeBtn.addEventListener('click', () => startServeRun(1));
  dom.mobileServeBtn.addEventListener('click', () => startServeRun(1));
  dom.tenServeBtn.addEventListener('click', () => startServeRun(10));
  dom.claimAllBtn.addEventListener('click', handleClaimAll);
  dom.claimModal.addEventListener('click', (e) => {
    if (e.target.closest('[data-close-sheet]')) closeClaimModal();
  });
  dom.openSandboxBtn.addEventListener('click', () => switchMode('almanac', 'sandbox'));
  dom.heatTrayBtn.addEventListener('click', handleHeatTray);
  dom.iceTrayBtn.addEventListener('click', handleIceTray);
  if (dom.bagTrayBtn) {
    dom.bagTrayBtn.addEventListener('click', handleBagTray);
  }
  dom.clearTrayBtn.addEventListener('click', clearTray);
  if (dom.smartMatchBtn) {
    dom.smartMatchBtn.addEventListener('click', handleSmartMatch);
  }
  if (dom.quickComboBtn) {
    dom.quickComboBtn.addEventListener('click', toggleQuickComboPanel);
  }
  if (dom.comboPreviewBanner) {
    dom.comboPreviewBanner.addEventListener('click', () => {
      const partnerId = dom.comboPreviewBanner.dataset.addPartnerId;
      if (partnerId && state.trayItemIds.length < MAX_TRAY_ITEMS && !state.trayItemIds.includes(partnerId)) {
        toggleTrayItem(partnerId);
      }
    });
  }

  // Mobile Dock controls
  if (dom.mobileSmartMatchBtn) {
    dom.mobileSmartMatchBtn.addEventListener('click', handleSmartMatch);
  }
  if (dom.mobileComboBtn) {
    dom.mobileComboBtn.addEventListener('click', openComboModal);
  }
  if (dom.closeComboModalBtn) {
    dom.closeComboModalBtn.addEventListener('click', closeComboModal);
  }
  if (dom.comboModalBackdrop) {
    dom.comboModalBackdrop.addEventListener('click', closeComboModal);
  }
  dom.mobileHeatBtn.addEventListener('click', handleHeatTray);
  dom.mobileIceBtn.addEventListener('click', handleIceTray);
  if (dom.mobileBagBtn) {
    dom.mobileBagBtn.addEventListener('click', handleBagTray);
  }
  dom.mobileReceiptBtn.addEventListener('click', () => {
    if (state.currentReceipt) openReceiptModal(state.currentReceipt);
  });
  dom.mobileMainBtn.addEventListener('click', () => {
    if (state.activeCounterEvent) return;
    if (!state.currentCustomer || state.customerServed) {
      inviteCustomer(false);
    } else {
      handleCheckout();
    }
  });

  // Receipt modal controls
  dom.closeReceiptModalBtn.addEventListener('click', closeReceiptModal);
  dom.receiptModalBackdrop.addEventListener('click', closeReceiptModal);
  dom.modalDownloadReceiptBtn.addEventListener('click', () => {
    if (state.modalReceipt) {
      downloadReceiptPNG(state.modalReceipt);
      showToast('已生成高清热敏纸小票 PNG');
    }
  });
  if (dom.modalCopyReceiptBtn) {
    dom.modalCopyReceiptBtn.addEventListener('click', () => copyReceiptToClipboard(state.modalReceipt));
  }

  // Shelf tabs, quick filter chips & instant search
  const selectShelfTab = (shelfId) => {
    state.activeShelf = shelfId;
    state.shelfFilter = 'all';
    state.shelfSearch = '';
    if (dom.shelfSearchInput) dom.shelfSearchInput.value = '';
    dom.shelfTabs.forEach((t) => {
      const active = t.dataset.shelf === shelfId;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });
    renderShelf();
  };

  dom.shelfTabs.forEach((tab) => {
    tab.addEventListener('click', () => selectShelfTab(tab.dataset.shelf));
  });

  dom.filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      state.shelfFilter = chip.dataset.filter;
      state.shelfSearch = '';
      if (dom.shelfSearchInput) dom.shelfSearchInput.value = '';
      renderShelf();
    });
  });

  if (dom.shelfSearchInput) {
    dom.shelfSearchInput.addEventListener('input', (e) => {
      state.shelfSearch = e.target.value;
      renderShelf();
    });
  }

  // Receipt actions
  dom.downloadReceiptBtn.addEventListener('click', () => {
    if (state.currentReceipt) {
      downloadReceiptPNG(state.currentReceipt);
      showToast('已生成高清热敏纸小票 PNG');
    }
  });
  if (dom.copyReceiptBtn) {
    dom.copyReceiptBtn.addEventListener('click', () => copyReceiptToClipboard(state.currentReceipt));
  }
  dom.tearReceiptBtn.addEventListener('click', tearReceipt);

  // Focus controls
  dom.presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => resetFocusTimer(Number(btn.dataset.minutes)));
  });

  dom.focusStartBtn.addEventListener('click', toggleFocusTimer);
  dom.focusTaskInput.addEventListener('input', saveFocusSession);
  dom.focusViewBtn.addEventListener('click', () => setWindowView(!dom.focusStage.classList.contains('window-only')));
  dom.focusResetBtn.addEventListener('click', () => resetFocusTimer());
  dom.focusCompleteEarlyBtn.addEventListener('click', () => {
    syncFocusTimerTick();
    completeFocusSession((state.focusPresetMinutes * 60000 - state.focusMsLeft) / 60000);
  });

  // Ambient volume sliders (persisted in storeData.mixerVolumes)
  syncMixerFromStore();

  const bindSlider = (el, channel) => {
    if (!el) return;
    el.addEventListener('input', () => {
      if (!audioEngine.ambientEnabled) {
        audioEngine.setAmbientEnabled(true);
        syncSoundToggleUI();
      }
      const num = Number(el.value);
      audioEngine.setVolume(channel, num / 100);
      storeData.mixerVolumes = { ...(storeData.mixerVolumes || {}), [channel]: num };
    });
    el.addEventListener('change', () => {
      saveStoreData(storeData);
    });
  };
  bindSlider(dom.volRain, 'rain');
  bindSlider(dom.volFridge, 'fridge');
  bindSlider(dom.volWarm, 'warm');
  bindSlider(dom.volMusic, 'music');

  // Almanac subtabs & clickable completion pills
  dom.subtabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      openAlmanacTab(btn.dataset.almanacTab);
    });
  });
  if (dom.almanacCompletionCard) {
    dom.almanacCompletionCard.addEventListener('click', (e) => {
      const pill = e.target.closest('button.completion-pill');
      if (!pill) return;
      if (pill.dataset.jumpGacha) {
        openGachaModal();
      } else if (pill.dataset.jumpTab) {
        openAlmanacTab(pill.dataset.jumpTab);
      } else if (pill.dataset.go) {
        document.getElementById(pill.dataset.go).click();
      }
    });
  }
  if (dom.almanacSearchInput) {
    dom.almanacSearchInput.addEventListener('input', () => {
      state.almanacSearchQuery = dom.almanacSearchInput.value;
      renderAlmanac();
    });
  }
  if (dom.almanacSearchClear) {
    dom.almanacSearchClear.addEventListener('click', () => {
      state.almanacSearchQuery = '';
      if (dom.almanacSearchInput) dom.almanacSearchInput.value = '';
      renderAlmanac();
      dom.almanacSearchInput?.focus();
    });
  }

  // Keyboard shortcuts (Space, Enter, R craft, H heat, I ice, C chat, / search, A auto-bell, Esc close/clear, 1-5 shelves)
  const shelfOrder = ['hot', 'bakery', 'cold', 'sundries', 'special'];
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const openModal = getOpenModal();
      if (openModal) {
        closeModal(openModal);
        return;
      }
      if (state.mode === 'focus' && dom.focusStage.classList.contains('window-only')) {
        setWindowView(false);
        return;
      }
      if (dom.quickComboPanel && !dom.quickComboPanel.classList.contains('is-hidden')) {
        closeQuickComboPanel();
        return;
      }
      if (document.activeElement === dom.almanacSearchInput) {
        if (state.almanacSearchQuery) {
          state.almanacSearchQuery = '';
          dom.almanacSearchInput.value = '';
          renderAlmanac();
        } else {
          dom.almanacSearchInput.blur();
        }
        return;
      }
      if (document.activeElement === dom.shelfSearchInput) {
        dom.shelfSearchInput.blur();
        return;
      }
      if (state.mode === 'counter' && state.trayItemIds.length > 0) {
        clearTray();
        return;
      }
    }
    // Leave browser/OS shortcuts (Ctrl+R reload, Cmd+C copy, ...) alone
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const focused = document.activeElement;
    const tag = focused?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    // A button reached with Tab keeps its native Space / Enter activation
    if ((e.key === ' ' || e.key === 'Enter') && focused?.matches('button:focus-visible:not(:disabled)')) return;
    // While a modal is open only Esc (above) and the R craft-lab toggle apply
    const craftOpen = Boolean(dom.craftModal && !dom.craftModal.classList.contains('is-hidden'));
    if (document.body.classList.contains('modal-open') && !(craftOpen && e.key.toLowerCase() === 'r')) return;
    if (e.key === '?') {
      e.preventDefault();
      showToast('⌨️ Space迎客 · Enter结账 · Q搭配 · E一键接待 · G一键领取 · R研味 · H加热 · I加冰 · C聊天 · A自动 · /搜索 · 1-5切架 · Esc关闭');
      return;
    }
    if (state.mode === 'almanac' && e.key === '/' && dom.almanacSearchInput && !['overview', 'sandbox', 'settings'].includes(state.almanacTab)) {
      e.preventDefault();
      dom.almanacSearchInput.focus();
      return;
    }
    if (state.mode !== 'counter') return;

    const key = e.key.toLowerCase();
    if (e.key === '/' && dom.shelfSearchInput) {
      e.preventDefault();
      dom.shelfSearchInput.focus();
    } else if (key === 'r') {
      e.preventDefault();
      if (craftOpen) {
        closeCraftModal();
      } else {
        openCraftModal();
      }
    } else if (key === 'q') {
      e.preventDefault();
      handleSmartMatch();
    } else if (key === 'a') {
      e.preventDefault();
      toggleAutoBell();
    } else if (key === 'e') {
      e.preventDefault();
      startServeRun(1);
    } else if (key === 'g') {
      e.preventDefault();
      handleClaimAll();
    } else if (e.code === 'Space') {
      if (state.activeCounterEvent && !dom.counterEventOutcome.classList.contains('is-hidden')) {
        e.preventDefault();
        continueFromEvent();
      } else if (!state.activeCounterEvent && (!state.currentCustomer || state.customerServed)) {
        e.preventDefault();
        inviteCustomer(false);
      }
    } else if (e.code === 'Enter' && state.currentCustomer && !state.customerServed && state.trayItemIds.length > 0) {
      e.preventDefault();
      handleCheckout();
    } else if (key === 'h' && !dom.heatTrayBtn.disabled) {
      e.preventDefault();
      handleHeatTray();
    } else if (key === 'i' && !dom.iceTrayBtn.disabled) {
      e.preventDefault();
      handleIceTray();
    } else if (key === 'b' && dom.bagTrayBtn && !dom.bagTrayBtn.disabled) {
      e.preventDefault();
      handleBagTray();
    } else if (key === 'c' && state.currentCustomer && !state.customerServed && !state.chattedThisTurn) {
      e.preventDefault();
      handleChatter();
    } else if (e.key >= '1' && e.key <= '5') {
      selectShelfTab(shelfOrder[Number(e.key) - 1]);
    }
  });

  // Mobile compact decor toggle
  if (dom.compactDecorBtn) {
    dom.compactDecorBtn.addEventListener('click', toggleCompactDecor);
  }

  // Sync wall-clock focus timer & midnight rollover when returning to tab
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      syncFocusTimerTick();
      updateClockAndPeriod(scene);
    }
  });

  // Delegated listeners for dynamically rendered lists (shelf, tray, almanac)
  dom.goodsGrid.addEventListener('click', (e) => {
    const card = e.target.closest('.item-card:not(.is-locked)');
    if (card && dom.goodsGrid.contains(card)) {
      toggleTrayItem(card.dataset.itemId);
    }
  });

  dom.traySlot.addEventListener('click', (e) => {
    const btn = e.target.closest('.tray-remove-btn');
    if (btn && dom.traySlot.contains(btn)) {
      removeTrayItem(btn.dataset.removeId);
    }
  });

  dom.almanacContent.addEventListener('change', (e) => sandbox.onChange(e.target));
  dom.almanacContent.addEventListener('click', (e) => {
    const target = e.target.closest('button');
    if (target?.dataset.sb) {
      sandbox.onClick(target);
      return;
    }
    if (target?.dataset.buyAll) {
      handleBuyAllUpgrades();
      return;
    }
    if (!target || !dom.almanacContent.contains(target)) return;

    if (target.dataset.buySupply) {
      buySupply(target.dataset.buySupply);
    } else if (target.dataset.buyUpgrade) {
      buyUpgrade(target.dataset.buyUpgrade);
    } else if (target.dataset.replyLetter) {
      replyToLetter(target.dataset.replyLetter, Number(target.dataset.replyIdx));
    } else if (target.dataset.storyFilter) {
      state.storyAlmanacFilter = target.dataset.storyFilter;
      renderAlmanac();
    } else if (target.dataset.comboFilter) {
      state.comboAlmanacFilter = target.dataset.comboFilter;
      renderAlmanac();
    } else if (target.dataset.quickCombo) {
      applyQuickCombo(target.dataset.quickCombo);
    } else if (target.dataset.recipeFilter) {
      state.recipeAlmanacFilter = target.dataset.recipeFilter;
      renderAlmanac();
    } else if (target.dataset.almanacRebrew) {
      handleRebrewRecipe(target.dataset.almanacRebrew);
      if (state.mode === 'almanac') renderAlmanac();
    } else if (target.dataset.openCraftLab) {
      openCraftModal();
    } else if (target.dataset.custFilter) {
      state.customerAlmanacFilter = target.dataset.custFilter;
      renderAlmanac();
    } else if (target.dataset.inviteCustomer) {
      const cid = target.dataset.inviteCustomer;
      const cust = CUSTOMERS.find((c) => c.id === cid);
      if (!cust) return;
      if (state.invitedCustomerId === cid) {
        state.invitedCustomerId = null;
        syncCounterLiveStrip();
        renderAlmanac();
        showToast(`已取消「${cust.name}」的预约。`);
        return;
      }
      state.invitedCustomerId = cid;
      syncCounterLiveStrip();
      switchMode('counter');
      showToast(`🔔 已预约「${cust.name}」下一位来店，摇响门铃即可相见！`);
    } else if (target.dataset.itemFilter) {
      state.itemAlmanacFilter = target.dataset.itemFilter;
      renderAlmanac();
    } else if (target.dataset.achFilter) {
      state.achievementAlmanacFilter = target.dataset.achFilter;
      renderAlmanac();
    } else if (target.dataset.receiptFilter) {
      state.receiptFilter = target.dataset.receiptFilter;
      renderAlmanac();
    } else if (target.dataset.previewIdx !== undefined) {
      const rec = storeData.receipts[Number(target.dataset.previewIdx)];
      if (rec) openReceiptModal(rec);
    } else if (target.dataset.downloadIdx !== undefined) {
      const rec = storeData.receipts[Number(target.dataset.downloadIdx)];
      if (rec) downloadReceiptPNG(rec);
    } else if (target.id === 'saveBrandBtn') {
      const nextTitle = document.getElementById('inputShopTitle')?.value.trim() || '街角微光便利店';
      const nextOwner = document.getElementById('inputOwnerName')?.value.trim() || '值班店长';
      storeData.shopTitle = nextTitle;
      storeData.ownerName = nextOwner;
      saveStoreData(storeData);
      syncStoreDecorations();
      showToast(`招牌已更新为「24H ${nextTitle}」`);
    } else if (target.id === 'exportSaveBtn') {
      exportSaveJSON(storeData);
      showToast('已导出便利店营业存档 JSON');
    } else if (target.id === 'importSaveBtn') {
      document.getElementById('importSaveFile')?.click();
    } else if (target.id === 'toggleHapticsBtn') {
      storeData.hapticsEnabled = storeData.hapticsEnabled === false;
      saveStoreData(storeData);
      if (storeData.hapticsEnabled) triggerHaptic(12);
      renderAlmanac();
      showToast(storeData.hapticsEnabled ? '📳 已开启移动端触感震动反馈' : '📴 已关闭移动端触感震动反馈');
    } else if (target.id === 'resetSaveBtn') {
      if (!state.confirmResetPending) {
        state.confirmResetPending = true;
        target.textContent = '再次点击确认重置';
        showToast('再次点击「确认重置」将清空所有营业进度（建议先导出备份）');
        return;
      }
      state.confirmResetPending = false;
      storeData = resetStoreData();
      dom.focusTaskInput.value = '';
      resetFocusTimer(25);
      state.currentCustomer = null;
      state.customerServed = false;
      state.activeCounterEvent = null;
      state.trayItemIds = [];
      state.trayHeated = false;
      state.trayIced = false;
      state.trayBagged = false;
      state.perfectStreak = 0;
      state.chattedThisTurn = false;
      state.rushActive = false;
      state.rushStep = 0;
      state.rushPerfects = 0;
      state.rushHourLeft = 0;
      state.guestsSinceRushHour = 0;
      state.invitedCustomerId = null;
      state.currentCustomerWasInvited = false;
      state.craftSelectedIds = [];
      state.craftLastResult = null;
      state.almanacSearchQuery = '';
      if (dom.almanacSearchInput) dom.almanacSearchInput.value = '';
      hideCustomerReaction();
      dom.customerStage.classList.add('is-hidden');
      dom.eventStage.classList.add('is-hidden');
      dom.idleCounter.classList.remove('is-hidden');
      syncStoreDecorations();
      syncMixerFromStore();
      syncCounterLiveStrip();
      syncStoreTheme();
      syncFortuneUI();
      syncMilestoneGiftUI();
      syncSpotlightUI();
      syncCraftButton();
      renderCommissionBar();
      renderActiveBuffs();
      updateHeaderAndLedger();
      renderShelf();
      renderTray();
      renderAlmanac();
      showToast('已重置为全新小店，祝你重新开张大吉！');
    }
  });

  dom.almanacContent.addEventListener('change', (e) => {
    if (e.target.id !== 'importSaveFile') return;
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        storeData = importSaveJSON(String(reader.result));
        dom.focusTaskInput.value = '';
        resetFocusTimer(25);
        state.invitedCustomerId = null;
        state.currentCustomerWasInvited = false;
        state.craftSelectedIds = [];
        state.craftLastResult = null;
        state.trayItemIds = [];
        state.trayBagged = false;
        state.almanacSearchQuery = '';
        if (dom.almanacSearchInput) dom.almanacSearchInput.value = '';
        syncStoreDecorations();
        syncMixerFromStore();
        syncCounterLiveStrip();
        syncStoreTheme();
        syncFortuneUI();
        syncMilestoneGiftUI();
        syncSpotlightUI();
        syncCraftButton();
        renderCommissionBar();
        renderActiveBuffs();
        updateHeaderAndLedger();
        renderShelf();
        renderTray();
        renderAlmanac();
        showToast('存档已成功恢复！欢迎回到你的便利店');
      } catch (err) {
        showToast(err.message || '导入失败，请检查文件格式');
      }
    };
    reader.readAsText(file);
  });

  // Mobile floating dock interactive tray chips & scroll-to-top button
  if (dom.mobileDockTray) {
    dom.mobileDockTray.addEventListener('click', (e) => {
      const clearBtn = e.target.closest('[data-dock-clear]');
      if (clearBtn) {
        triggerHaptic(8);
        clearTray();
        return;
      }
      const remBtn = e.target.closest('[data-dock-remove]');
      if (remBtn) {
        triggerHaptic(6);
        removeTrayItem(remBtn.dataset.dockRemove);
      }
    });
  }
  if (dom.mobileScrollTopBtn) {
    const syncScrollTopVisibility = () => {
      const show = isMobileViewport() && window.scrollY > 420;
      dom.mobileScrollTopBtn.classList.toggle('is-hidden', !show);
    };
    window.addEventListener('scroll', syncScrollTopVisibility, { passive: true });
    window.addEventListener('resize', syncScrollTopVisibility, { passive: true });
    dom.mobileScrollTopBtn.addEventListener('click', () => {
      triggerHaptic(8);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Craft Lab hint fill & ingredient search
  if (dom.craftHintBtn) {
    dom.craftHintBtn.addEventListener('click', handleCraftHint);
  }
  if (dom.craftIngSearch) {
    dom.craftIngSearch.addEventListener('input', (e) => {
      state.craftIngQuery = e.target.value || '';
      renderCraftModal(state.craftLastResult);
    });
  }

  // Mobile touch gesture 1: Swipe left/right on shelf grid to switch shelves
  if (dom.goodsGrid) {
    let shelfTouchStartX = 0;
    let shelfTouchStartY = 0;
    dom.goodsGrid.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      shelfTouchStartX = e.touches[0].clientX;
      shelfTouchStartY = e.touches[0].clientY;
    }, { passive: true });
    dom.goodsGrid.addEventListener('touchend', (e) => {
      if (!isMobileViewport() || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - shelfTouchStartX;
      const dy = e.changedTouches[0].clientY - shelfTouchStartY;
      if (Math.abs(dx) > 55 && Math.abs(dy) < 42) {
        const shelfIds = SHELVES.map((s) => s.id);
        const idx = shelfIds.indexOf(state.activeShelf);
        if (idx >= 0) {
          const nextIdx = dx < 0 ? (idx + 1) % shelfIds.length : (idx - 1 + shelfIds.length) % shelfIds.length;
          triggerHaptic(8);
          selectShelfTab(shelfIds[nextIdx]);
          const activeTab = Array.from(dom.shelfTabs).find((t) => t.classList.contains('is-active'));
          if (activeTab) activeTab.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }
      }
    }, { passive: true });
  }

  // Mobile touch gesture 2: Swipe down on any modal header bar to dismiss
  document.querySelectorAll('.receipt-modal-bar').forEach((bar) => {
    let modalStartY = 0;
    bar.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      modalStartY = e.touches[0].clientY;
    }, { passive: true });
    bar.addEventListener('touchend', (e) => {
      if (!e.changedTouches.length) return;
      const dy = e.changedTouches[0].clientY - modalStartY;
      if (dy > 58) {
        triggerHaptic(8);
        closeModal(bar.closest('.receipt-modal'));
      }
    }, { passive: true });
  });

  // Register offline PWA Service Worker when served over HTTP(S)
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    watchForUpdate();
  }
}

init();
