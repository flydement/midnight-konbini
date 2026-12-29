#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

let failures = 0;
function ok(msg) {
  console.log(`✓ ${msg}`);
}
function fail(msg) {
  failures += 1;
  console.error(`✗ ${msg}`);
}

// 1. JS syntax checks
const jsFiles = ['js/data.js', 'js/storage.js', 'js/audio.js', 'js/scene.js', 'js/receipt.js', 'js/night.js', 'js/cat.js', 'js/delivery.js', 'js/simmer.js', 'js/weekly.js', 'js/sandbox.js', 'js/oneclick.js', 'js/sandbox-ui.js', 'js/lostfound.js', 'js/jukebox.js', 'js/display.js', 'js/pastimes-ui.js', 'js/activities-ui.js', 'js/extras-ui.js', 'js/app.js'];
for (const rel of jsFiles) {
  try {
    execFileSync(process.execPath, ['--check', path.join(ROOT, rel)], { stdio: 'pipe' });
    ok(`Syntax OK: ${rel}`);
  } catch (err) {
    fail(`Syntax error in ${rel}: ${err.stderr?.toString() || err.message}`);
  }
}

// 2. DOM ID cross-check (index.html vs js/app.js)
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const appSrc = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
const htmlIds = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
const dynamicIds = new Set([
  'inputShopTitle',
  'inputOwnerName',
  'saveBrandBtn',
  'exportSaveBtn',
  'importSaveBtn',
  'importSaveFile',
  'toggleHapticsBtn',
  'resetSaveBtn'
]);
const appIds = [...new Set([...appSrc.matchAll(/document\.getElementById\('([^']+)'\)/g)].map((m) => m[1]))];
const missingIds = appIds.filter((id) => !htmlIds.has(id) && !dynamicIds.has(id));
if (missingIds.length === 0) {
  ok(`DOM ID cross-check passed (${appIds.length} IDs verified)`);
} else {
  fail(`Missing DOM IDs in index.html: ${missingIds.join(', ')}`);
}

// 2b. Every data/storage export used in app.js must be imported (a missing one only throws at runtime)
const importBlocks = [...appSrc.matchAll(/^import\s*\{([^}]*)\}\s*from[^\n]*$/gm)];
const importedNames = new Set(importBlocks.flatMap((m) => m[1].split(',').map((n) => n.trim())).filter(Boolean));
const appBody = importBlocks.reduce((src, m) => src.replace(m[0], ''), appSrc);
const exportedNames = ['js/data.js', 'js/storage.js', 'js/receipt.js'].flatMap((rel) =>
  [...fs.readFileSync(path.join(ROOT, rel), 'utf8').matchAll(/^export (?:async )?(?:const|function|class) (\w+)/gm)].map((m) => m[1])
);
const notImported = exportedNames.filter((n) => !importedNames.has(n) && new RegExp(`\\b${n}\\b`).test(appBody));
if (notImported.length === 0) {
  ok('All data/storage/receipt exports used in js/app.js are imported');
} else {
  fail(`js/app.js uses exports it does not import: ${notImported.join(', ')}`);
}

// 3. Cache-busting ?v=40 consistency check
const expectedVer = 'v=40';
const versionRefs = [
  { file: 'index.html', content: html },
  ...jsFiles.map((rel) => ({ file: rel, content: fs.readFileSync(path.join(ROOT, rel), 'utf8') }))
];
const mismatchedRefs = [];
for (const { file, content } of versionRefs) {
  for (const m of content.matchAll(/(?:href|src|from)\s*=?\s*['"](\.\/[^'"]+\?(v=\d+))['"]/g)) {
    if (m[2] !== expectedVer) {
      mismatchedRefs.push(`${file}: ${m[1]}`);
    }
  }
}
if (mismatchedRefs.length === 0) {
  ok(`Asset/module version query strings consistent (?${expectedVer})`);
} else {
  fail(`Version mismatch found: ${mismatchedRefs.join('; ')}`);
}

// 4. PWA manifest & icons check
try {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.json'), 'utf8'));
  const icons = manifest.icons || [];
  if (icons.length < 3) fail(`Expected at least 3 icons in manifest.json, got ${icons.length}`);
  const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  for (const ic of icons) {
    const p = path.join(ROOT, ic.src.replace(/^\.\//, ''));
    if (!fs.existsSync(p)) {
      fail(`Missing manifest icon file: ${ic.src}`);
      continue;
    }
    if (ic.type === 'image/png') {
      const buf = fs.readFileSync(p);
      if (!buf.subarray(0, 8).equals(pngMagic)) {
        fail(`Invalid PNG header for ${ic.src}`);
      }
    }
  }
  ok(`PWA manifest.json & ${icons.length} icon assets verified`);
} catch (err) {
  fail(`manifest.json check failed: ${err.message}`);
}

// 4b. Service Worker check
try {
  const sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  if (!sw.includes(`midnight-konbini-${expectedVer.replace('=', '')}`)) {
    fail(`sw.js cache version does not match ${expectedVer}`);
  } else {
    ok(`sw.js present and synced to ${expectedVer}`);
  }
} catch (err) {
  fail(`sw.js check failed: ${err.message}`);
}

// 5. Data integrity checks
const dataMod = await import(pathToFileURL(path.join(ROOT, 'js/data.js')).href);
const {
  ITEMS,
  CUSTOMERS,
  COMBOS,
  UPGRADES,
  ACHIEVEMENTS,
  STORY_ARCS,
  MAILBOX_LETTERS,
  CAPSULE_CHARMS,
  CRAFT_METHODS,
  SECRET_RECIPES,
  STREET_COMMISSIONS,
  COUNTER_EVENTS
} = dataMod;

function assertUniqueIds(list, label) {
  const seen = new Set();
  const dups = [];
  for (const x of list) {
    if (seen.has(x.id)) dups.push(x.id);
    seen.add(x.id);
  }
  if (dups.length > 0) fail(`Duplicate IDs in ${label}: ${dups.join(', ')}`);
  else ok(`${label}: ${list.length} unique entries`);
}

assertUniqueIds(ITEMS, 'ITEMS');
assertUniqueIds(CUSTOMERS, 'CUSTOMERS');
assertUniqueIds(COMBOS, 'COMBOS');
assertUniqueIds(UPGRADES, 'UPGRADES');
assertUniqueIds(ACHIEVEMENTS, 'ACHIEVEMENTS');
assertUniqueIds(STORY_ARCS, 'STORY_ARCS');
assertUniqueIds(MAILBOX_LETTERS, 'MAILBOX_LETTERS');
assertUniqueIds(CAPSULE_CHARMS, 'CAPSULE_CHARMS');
assertUniqueIds(CRAFT_METHODS, 'CRAFT_METHODS');
assertUniqueIds(SECRET_RECIPES, 'SECRET_RECIPES');
assertUniqueIds(STREET_COMMISSIONS, 'STREET_COMMISSIONS');
assertUniqueIds(COUNTER_EVENTS, 'COUNTER_EVENTS');

const badLetters = MAILBOX_LETTERS.filter((l) => !l.avatar || !l.unlockDesc || !l.title || !l.from || !l.body);
if (badLetters.length === 0) ok('All MAILBOX_LETTERS have required display fields');
else fail(`Incomplete MAILBOX_LETTERS: ${badLetters.map((l) => l.id).join(', ')}`);

const badEvents = COUNTER_EVENTS.filter((ev) => !ev.kicker || !ev.title || !ev.desc || !Array.isArray(ev.choices));
if (badEvents.length === 0) ok('All COUNTER_EVENTS have required display fields');
else fail(`Incomplete COUNTER_EVENTS: ${badEvents.map((e) => e.id).join(', ')}`);

if (CUSTOMERS.length !== 60) {
  fail(`Expected 60 customers, got ${CUSTOMERS.length}`);
}

const itemMap = new Map(ITEMS.map((it) => [it.id, it]));
const methodSet = new Set(CRAFT_METHODS.map((m) => m.id));
const validShelves = new Set(['hot', 'bakery', 'cold', 'sundries', 'special']);
const badShelfItems = ITEMS.filter((it) => !validShelves.has(it.shelf));
if (badShelfItems.length > 0) {
  fail(`Invalid shelf on items: ${badShelfItems.map((i) => i.id).join(', ')}`);
}

const badCustomerRefs = [];
for (const c of CUSTOMERS) {
  if (!Array.isArray(c.perfectItems) || c.perfectItems.length === 0) {
    badCustomerRefs.push(`${c.id}: empty perfectItems`);
  }
  for (const id of [...(c.perfectItems || []), ...(c.warmItems || [])]) {
    if (!itemMap.has(id)) badCustomerRefs.push(`${c.id} -> unknown item ${id}`);
  }
}
if (badCustomerRefs.length === 0) {
  ok('All customer perfectItems/warmItems references are valid');
} else {
  fail(`Invalid customer item refs: ${badCustomerRefs.join('; ')}`);
}

const deadCombos = [];
for (const combo of COMBOS) {
  let triggered = false;
  if (Array.isArray(combo.quickItems) && combo.quickItems.length >= 2) {
    const validIds = combo.quickItems.every((id) => itemMap.has(id));
    triggered = validIds && (typeof combo.match !== 'function' || Boolean(combo.match(combo.quickItems)));
  } else if (typeof combo.match === 'function') {
    for (let i = 0; i < ITEMS.length && !triggered; i++) {
      for (let j = i + 1; j < ITEMS.length && !triggered; j++) {
        if (combo.match([ITEMS[i].id, ITEMS[j].id])) {
          triggered = true;
        }
      }
    }
  }
  if (!triggered) deadCombos.push(combo.id);
}
if (deadCombos.length === 0) {
  ok(`All ${COMBOS.length} golden combos are reachable`);
} else {
  fail(`Unreachable combos: ${deadCombos.join(', ')}`);
}

const badRecipes = [];
for (const r of SECRET_RECIPES) {
  if (!Array.isArray(r.ingredients) || r.ingredients.length !== 2 || r.ingredients[0] === r.ingredients[1]) {
    badRecipes.push(`${r.id}: must have 2 distinct ingredients`);
  } else {
    for (const id of r.ingredients) {
      const it = itemMap.get(id);
      if (!it) badRecipes.push(`${r.id}: unknown ingredient ${id}`);
      else if (it.isSignature || it.isCurio) badRecipes.push(`${r.id}: ingredient ${id} must be base unlocked item`);
    }
  }
  if (!methodSet.has(r.method)) {
    badRecipes.push(`${r.id}: unknown method ${r.method}`);
  }
}
if (badRecipes.length === 0) {
  ok(`All ${SECRET_RECIPES.length} secret craft recipes are valid and base-craftable`);
} else {
  fail(`Invalid secret recipes: ${badRecipes.join('; ')}`);
}

// 6. storage.js normalization, midnight rollover, Craft Lab & Commission tests
const memStorage = new Map();
globalThis.localStorage = {
  getItem: (k) => (memStorage.has(k) ? memStorage.get(k) : null),
  setItem: (k, v) => memStorage.set(k, String(v)),
  removeItem: (k) => memStorage.delete(k)
};

const storageMod = await import(pathToFileURL(path.join(ROOT, 'js/storage.js')).href);
const receiptMod = await import(pathToFileURL(path.join(ROOT, 'js/receipt.js')).href);
const {
  importSaveJSON,
  rolloverDailyStateIfNeeded,
  todayKey,
  brewSecretRecipe,
  advanceCommission,
  claimActiveCommission,
  getActiveCommissionInfo,
  rerollActiveCommission
} = storageMod;

try {
  const legacyJson = JSON.stringify({
    shopTitle: '旧版微光小店',
    totalRevenue: 120,
    balance: 50,
    metCustomers: { linchuan: { count: 2 } }
  });
  const imported = importSaveJSON(legacyJson);
  if (
    imported.shopTitle === '旧版微光小店' &&
    imported.compactDecor === false &&
    imported.dailyTasksState?.date === todayKey() &&
    Array.isArray(imported.collectedCharms) &&
    Array.isArray(imported.discoveredRecipes) &&
    imported.activeCommission?.id === STREET_COMMISSIONS[0].id
  ) {
    ok('storage.importSaveJSON normalizes legacy/partial saves');
  } else {
    fail('storage.importSaveJSON did not normalize expected fields');
  }
} catch (err) {
  fail(`storage.importSaveJSON failed: ${err.message}`);
}

try {
  let threw = false;
  try {
    importSaveJSON('{"not_a_save":true}');
  } catch {
    threw = true;
  }
  if (threw) ok('storage.importSaveJSON rejects invalid save payloads');
  else fail('storage.importSaveJSON accepted invalid save payload');
} catch (err) {
  fail(`Invalid JSON test error: ${err.message}`);
}

try {
  const data = storageMod.loadStoreData();
  data.dailySpecialDate = '2000-01-01';
  data.dailyTasksState = { date: '2000-01-01', served: 5, perfects: 2, heated: 1, iced: 1, combos: 1, claimedIds: ['serve_3'] };
  data.freeGachaDate = '2000-01-01';
  data.freeGachaUsedToday = 1;
  data.freeCraftDate = '2000-01-01';
  data.freeCraftUsedToday = 1;
  data.freeCommissionRerollDate = '2000-01-01';
  data.freeCommissionRerollUsed = 1;
  data.dailyFortune = { date: '2000-01-01', id: 'daikichi_gold' };
  data.visitDays = ['2000-01-01'];

  const rolled = rolloverDailyStateIfNeeded(data);
  const rolledAgain = rolloverDailyStateIfNeeded(data);
  const tk = todayKey();
  if (
    rolled === true &&
    rolledAgain === false &&
    data.dailySpecialDate === tk &&
    data.dailyTasksState.date === tk &&
    data.dailyTasksState.served === 0 &&
    data.freeGachaUsedToday === 0 &&
    data.freeCraftUsedToday === 0 &&
    data.freeCommissionRerollUsed === 0 &&
    data.dailyFortune === null &&
    data.visitDays.length === 2
  ) {
    ok('storage.rolloverDailyStateIfNeeded rolls over daily state once per day');
  } else {
    fail('storage.rolloverDailyStateIfNeeded behavior mismatch');
  }
} catch (err) {
  fail(`rolloverDailyStateIfNeeded test failed: ${err.message}`);
}

// 7. v29/v30 Midnight Craft Lab, Street Commission Reroll & Thermal Receipt test
try {
  const data = storageMod.resetStoreData();
  const wrongMethod = brewSecretRecipe(data, 'oden', 'onigiri', 'shake');
  if (!wrongMethod.ok || wrongMethod.matched !== false || !wrongMethod.nearMatch || data.freeCraftUsedToday !== 0) {
    fail('Craft Lab near-match should not consume free craft');
  }
  const hit = brewSecretRecipe(data, 'oden', 'onigiri', 'bake');
  const taskReward = (hit.claimedDailyTasks || []).reduce((sum, t) => sum + t.reward, 0);
  if (
    hit.ok &&
    hit.matched &&
    hit.isNewDiscovery &&
    hit.discoveryBonus === 25 &&
    hit.claimedDailyTasks.some((t) => t.id === 'brew_1') &&
    data.balance === 25 + taskReward &&
    data.activeCraftDish?.recipeId === 'recipe_oden_ochazuke' &&
    data.discoveredRecipes.includes('recipe_oden_ochazuke')
  ) {
    ok('Midnight Craft Lab discovers secret recipe, awards +¥25 plus the daily brew task, and sets activeCraftDish');
  } else {
    fail('Midnight Craft Lab brew behavior mismatch');
  }

  const hotItem = itemMap.get('oden');
  advanceCommission(data, { type: 'checkout', items: [hotItem], wasHeated: true, wasIced: false, wasBagged: false, matchType: 'perfect', hasCombo: false, chatted: false });
  const step2 = advanceCommission(data, { type: 'checkout', items: [hotItem], wasHeated: false, wasIced: false, wasBagged: false, matchType: 'warm', hasCombo: false, chatted: false });
  const commInfo = getActiveCommissionInfo(data);
  const claimed = claimActiveCommission(data);
  if (
    step2.justCompleted &&
    commInfo.allDone &&
    claimed.ok &&
    claimed.claimedSpec.id === 'comm_cinema' &&
    data.commissionsCompleted === 1 &&
    data.activeCommission.id === 'comm_office' &&
    data.activeBuffs.gift_bag === 1
  ) {
    ok('Neighborhood Group Commission progresses, claims rewards, and rotates to next contract');
  } else {
    fail('Neighborhood Group Commission lifecycle mismatch');
  }

  const rerollFree = rerollActiveCommission(data);
  const balBeforePaid = data.balance;
  const rerollPaid = rerollActiveCommission(data);
  if (
    rerollFree.ok &&
    rerollFree.usedFree &&
    rerollFree.nextSpec.id === 'comm_teaparty' &&
    rerollPaid.ok &&
    !rerollPaid.usedFree &&
    rerollPaid.cost === 8 &&
    data.balance === balBeforePaid - 8 &&
    rerollPaid.nextSpec.id === 'comm_wordofmouth'
  ) {
    ok('Street Commission reroll uses daily free swap first, then charges ¥8');
  } else {
    fail('Street Commission reroll mismatch');
  }

  const rec = receiptMod.createReceiptRecord({
    receiptNo: 1099,
    type: 'sale',
    shopTitle: '街角微光便利店',
    periodLabel: '深夜',
    weatherLabel: '窗外细雨',
    customerName: '林川',
    itemName: '关东煮 + 可颂 + 冰美式',
    craftDishName: '🍲 炙烤溏心饭团高汤泡饭',
    magicBagLabel: '三栖豪华魔法袋',
    heated: true,
    iced: true,
    priceText: '¥58.00',
    matchLabel: '★★★ 正中下怀'
  });
  const htmlOut = receiptMod.renderReceiptHTML(rec);
  const textOut = receiptMod.formatReceiptText(rec);
  if (
    htmlOut.includes('三栖豪华魔法袋') &&
    htmlOut.includes('炙烤溏心饭团高汤泡饭') &&
    textOut.includes('三栖豪华魔法袋') &&
    textOut.includes('炙烤溏心饭团高汤泡饭')
  ) {
    ok('Thermal receipt renders both Magic Bag & Midnight Craft Dish in HTML and text');
  } else {
    fail('Thermal receipt missing Magic Bag or Craft Dish lines');
  }
  // ---- 今夜营业 & 店猫小满 ----
  const night = await import('../js/night.js');
  const cat = await import('../js/cat.js');
  const baseItems = dataMod.ITEMS.filter((it) => !it.isSignature && (!it.isCurio || it.unlockedByDefault));
  const priceOf = (it) => it.price;

  const nightData = storageMod.normalizeStoreData({ balance: 100 });
  night.startNightRun(nightData.night, '2026-01-01');
  let nightOk = nightData.night.run.draft.length === 3;
  let drafts = 0;
  let unsolvable = 0;
  while (!night.isNightOver(nightData.night)) {
    const { run } = nightData.night;
    if (run.draft.length > 0) {
      drafts += 1;
      nightOk = nightOk && night.pickNightPerk(nightData.night, run.draft[0]);
    }
    const guest = dataMod.CUSTOMERS[run.log.length * 5];
    const perfect = baseItems.filter((it) => guest.perfectItems.includes(it.id));
    night.drawNightChallenge(run, perfect, baseItems, priceOf);
    const order = { items: perfect.slice(0, 1), subtotal: perfect[0].price, matchType: 'perfect' };
    night.recordNightOrder(nightData.night, order, night.scoreNightOrder(run, order), 10);
    // 存档往返不丢进度
    nightData.night = night.normalizeNightState(JSON.parse(JSON.stringify(nightData.night)));
  }
  const first = night.finishNightRun(nightData, '2026-01-01');
  nightOk = nightOk && drafts === 3 && first.firstToday && nightData.balance === 100 + first.rank.reward &&
    nightData.night.run === null && nightData.night.stamps[first.theme.id] === first.rank.id;
  dataMod.CUSTOMERS.forEach((c) => {
    const perfect = baseItems.filter((it) => c.perfectItems.includes(it.id));
    const quiz = night.drawNightChallenge({ challengeId: null }, perfect, baseItems, priceOf);
    const solvable = perfect.some((p) => quiz.check({ items: [p], subtotal: p.price }) || baseItems.some((a) => a !== p && (
      quiz.check({ items: [p, a], subtotal: p.price + a.price }) ||
      baseItems.some((b) => b !== p && b !== a && quiz.check({ items: [p, a, b], subtotal: p.price + a.price + b.price })))));
    if (!solvable) unsolvable += 1;
  });
  const themeDays = new Set(Array.from({ length: 6 }, (_, i) => night.getTodayNightTheme(`2026-02-0${i + 1}`).id));
  if (nightOk && unsolvable === 0 && themeDays.size === 6) {
    ok('Night Shift runs 8 guests with 3 drafts, solvable quizzes, daily themes and one full reward per day');
  } else {
    fail(`Night Shift mismatch (ok=${nightOk}, drafts=${drafts}, unsolvable=${unsolvable}, themes=${themeDays.size})`);
  }

  const catData = storageMod.normalizeStoreData({ balance: 50 });
  for (let i = 0; i < 7; i++) cat.petCat(catData.cat, '2026-01-01', 0);
  cat.feedCat(catData, 'fish', '2026-01-01', 0);
  const carePts = catData.cat.affection;
  cat.startPatrol(catData.cat, 'station', 0);
  const early = cat.collectPatrol(catData, 59 * 60000);
  const haul = cat.collectPatrol(catData, 60 * 60000);
  if (
    carePts === 9 && early === null && haul?.find && haul.coins >= 22 && haul.coins <= 32 &&
    catData.balance === 50 - 8 + haul.coins && cat.getCatToday(catData.cat, '2026-01-02').petsLeft === 5
  ) {
    ok('Shop cat petting/feeding limits, real-time patrol and finds work');
  } else {
    fail('Shop cat mismatch');
  }

  const messy = storageMod.normalizeStoreData({
    night: { run: { themeId: 'nope', log: [] }, stamps: { hot_soup: '<img>' }, bestScore: 'x' },
    cat: { affection: -5, finds: ['alley_lid', '<b>'], patrol: { routeId: 'moon', endAt: 1 } }
  });
  if (messy.night.run === null && Object.keys(messy.night.stamps).length === 0 && messy.night.bestScore === 0 &&
    messy.cat.affection === 0 && messy.cat.finds.length === 1 && messy.cat.patrol === null) {
    ok('Damaged night/cat save fields fall back safely');
  } else {
    fail('Night/cat save normalization mismatch');
  }

  // ---- 末班外送、关东煮看火、本周手账 ----
  const delivery = await import('../js/delivery.js');
  const simmer = await import('../js/simmer.js');
  const weekly = await import('../js/weekly.js');

  let badMaps = 0;
  for (let day = 0; day < 40; day++) {
    for (let lv = 0; lv < 3; lv++) {
      const map = delivery.createDeliveryMap(`check-${day}`, lv);
      const same = delivery.createDeliveryMap(`check-${day}`, lv);
      if (!map || delivery.solveDelivery(map) !== map.par || JSON.stringify(map) !== JSON.stringify(same) || (lv === 2 && !map.iceLimit)) badMaps += 1;
    }
  }
  const flat = { cells: Array(delivery.MAP_W * delivery.MAP_H).fill('road'), start: 0, parcels: [2], iceAt: 2, iceLimit: 2, par: 2 };
  let route = delivery.startRoute(flat);
  route = delivery.moveRoute(flat, delivery.moveRoute(flat, route, 'right'), 'right');
  const quick = delivery.rateRoute(flat, route);
  let slow = delivery.startRoute(flat);
  ['down', 'up', 'right', 'right'].forEach((d) => { slow = delivery.moveRoute(flat, slow, d); });
  const riderData = storageMod.normalizeStoreData({ balance: 0 });
  delivery.settleDelivery(riderData, 0, 2, '2026-01-01');
  delivery.settleDelivery(riderData, 0, 3, '2026-01-01');
  const repeat = delivery.settleDelivery(riderData, 0, 3, '2026-01-01');
  if (badMaps === 0 && quick === 3 && slow.iceMelted && delivery.rateRoute(flat, slow) === 1 &&
    riderData.balance === 15 && repeat.coins === 0 && riderData.delivery.totalStars === 3) {
    ok('Late Delivery maps are solvable, stable per day, rated fairly and never pay a star twice');
  } else {
    fail(`Late Delivery mismatch (badMaps=${badMaps}, quick=${quick}, balance=${riderData.balance})`);
  }

  const pot = simmer.createPotGame(() => 0.5);
  let guard = 0;
  while (!simmer.isPotDone(pot) && guard++ < 20000) {
    simmer.tickPot(pot, 1 / 60);
    pot.slots.forEach((piece, i) => { if (piece && piece.cook >= 0.9) simmer.scoopPot(pot, i); });
  }
  const idlePot = simmer.createPotGame(() => 0.5);
  for (let i = 0; i < 20000 && !simmer.isPotDone(idlePot); i++) simmer.tickPot(idlePot, 1 / 60);
  const cookData = storageMod.normalizeStoreData({ balance: 0 });
  const firstPot = simmer.settlePot(cookData, pot, '2026-01-01');
  const nextPot = simmer.settlePot(cookData, pot, '2026-01-01');
  if (pot.perfects === simmer.POT_PIECES && firstPot.rank.id === 'master' && idlePot.score === 0 && simmer.isPotDone(idlePot) &&
    nextPot.reward < firstPot.reward && nextPot.dashi === 0 && cookData.simmer.runs === 2) {
    ok('Oden pot timing, scoring and once-a-day reward work');
  } else {
    fail('Oden pot mismatch');
  }

  const weekData = storageMod.normalizeStoreData({ servedCount: 500, focusMinutes: 900 });
  weekly.rolloverWeekly(weekData, '2026-12-30');
  const freshWeek = weekly.getWeeklyProgress(weekData);
  const earlyClaim = weekly.claimWeekly(weekData, freshWeek[0].id);
  weekly.WEEKLY_GOALS.forEach((g) => { weekData.weekly.base[g.id] = g.read(weekData) - g.target; });
  const claims = freshWeek.map((g) => weekly.claimWeekly(weekData, g.id));
  if (
    freshWeek.length === weekly.WEEKLY_PICK && freshWeek.every((g) => g.value === 0) && earlyClaim === null &&
    claims.filter((c) => c.chest).length === 1 && claims[4].chest && weekly.claimWeekly(weekData, freshWeek[0].id) === null &&
    !weekly.rolloverWeekly(weekData, '2027-01-03') && weekly.rolloverWeekly(weekData, '2027-01-04') && weekData.weekly.claimed.length === 0
  ) {
    ok('Weekly journal starts from zero, pays each goal once and turns over on Monday');
  } else {
    fail('Weekly journal mismatch');
  }

  const junk = storageMod.normalizeStoreData({ delivery: { stars: [9, 'x'], totalStars: -1 }, simmer: 'x', weekly: { week: '<b>', base: { served: 'x' }, claimed: ['nope'] } });
  if (junk.delivery.stars.join() === '3,0,0' && junk.delivery.totalStars === 0 && junk.simmer.runs === 0 && junk.weekly.week === '' && junk.weekly.claimed.length === 0) {
    ok('Damaged delivery/simmer/weekly save fields fall back safely');
  } else {
    fail('Delivery/simmer/weekly normalization mismatch');
  }

  // ---- 沙盒与一键领取 ----
  const sb = await import('../js/sandbox.js');
  const one = await import('../js/oneclick.js');
  const today = storageMod.todayKey();
  const box = storageMod.normalizeStoreData({ sandbox: { rate: 7, instant: 'yes', keepBuffs: true } });
  const keptRules = box.sandbox.rate === 1 && box.sandbox.instant === false && box.sandbox.keepBuffs === true;
  sb.setCoins(box, 1e12);
  const capped = box.balance === sb.SANDBOX_MAX_COINS && sb.setCoins(box, -5) === 0 && sb.setCoins(box, NaN) === 0;
  const spec = sb.setStoreLevel(box, 7);
  sb.setBuff(box, 'dashi_pack', -3);
  sb.setBuff(box, 'balance', 9);
  if (keptRules && capped && storageMod.getStoreLevelInfo(box.totalRevenue).current === spec && box.activeBuffs.dashi_pack === 0 && !('balance' in box.activeBuffs)) {
    ok('Sandbox rules, coins, level and supplies stay within range');
  } else {
    fail('Sandbox value handling mismatch');
  }

  box.metCustomers[dataMod.CUSTOMERS[0].id] = { count: 9, bestMatch: 'warm', perfectCount: 0, favoriteItems: ['x'] };
  sb.unlockCollection(box, 'all');
  const reloaded = storageMod.normalizeStoreData(JSON.parse(JSON.stringify(box)));
  const incomplete = sb.SANDBOX_COLLECTIONS.filter((c) => c.count(reloaded) !== c.total).map((c) => c.id);
  if (incomplete.length === 0 && reloaded.metCustomers[dataMod.CUSTOMERS[0].id].count === 9 && storageMod.checkAndClaimAchievements(reloaded).length === 0) {
    ok('Sandbox unlock-all completes every collection, survives reload and keeps existing records');
  } else {
    fail(`Sandbox unlock-all incomplete: ${incomplete.join(', ')}`);
  }

  const claimer = storageMod.normalizeStoreData({ servedCount: 20, milestoneProgress: 12, balance: 0 });
  weekly.rolloverWeekly(claimer, today);
  weekly.getWeeklyProgress(claimer).forEach((g) => { claimer.weekly.base[g.id] = weekly.WEEKLY_GOALS.find((x) => x.id === g.id).read(claimer) - g.target; });
  cat.startPatrol(claimer.cat, 'alley', Date.now() - 3600000);
  const pending = one.countClaimables(claimer);
  const takeAll = one.claimEverything(claimer);
  const after = one.countClaimables(claimer);
  sb.resetToday(claimer);
  storageMod.rolloverDailyStateIfNeeded(claimer);
  const again = one.countClaimables(claimer);
  if (pending === 11 && takeAll.lines.length === 11 && takeAll.lines.every((l) => l.text && !/undefined/.test(l.text)) && takeAll.coins === claimer.balance && after === 0 && claimer.milestoneProgress === 2 && again === 3) {
    ok('One-click claim collects everything once; sandbox reset makes the daily ones available again');
  } else {
    fail(`One-click claim mismatch: ${pending} pending, ${takeAll.lines.length} lines, ${after} left, ${again} after reset`);
  }

  const shopper = storageMod.normalizeStoreData({ balance: 200 });
  const cheapest = Math.min(...dataMod.UPGRADES.map((u) => u.price));
  const bought = one.buyPlannedUpgrades(shopper);
  const leftOver = one.planUpgrades(shopper).picks.length;
  if (bought.picks.length > 0 && bought.picks[0].price === cheapest && shopper.balance === 200 - bought.cost && shopper.balance >= 0 && leftOver === 0 && shopper.ownedUpgrades.length === bought.picks.length) {
    ok('One-click upgrades buy cheapest first and never overspend');
  } else {
    fail('One-click upgrade purchase mismatch');
  }

  // ---- 失物招领、深夜点歌、橱窗陈列 ----
  const lostMod = await import('../js/lostfound.js');
  const songMod = await import('../js/jukebox.js');
  const show = await import('../js/display.js');

  let badCases = 0;
  for (let i = 0; i < 150; i += 1) {
    [0, 1].forEach((idx) => {
      const k = lostMod.createLostCase(`case-${i}`, idx);
      const minimal = k.clues.every((c) => lostMod.countSolutions({ ...k, clues: k.clues.filter((x) => x !== c) }) > 1);
      if (lostMod.countSolutions(k) !== 1 || !minimal || k.clues.some((c) => /undefined/.test(c.text))) badCases += 1;
    });
  }
  const sameCase = JSON.stringify(lostMod.createLostCase(today, 1).answer) === JSON.stringify(lostMod.createLostCase(today, 1).answer);
  const lostData = storageMod.normalizeStoreData({ balance: 0 });
  const caseA = lostMod.createLostCase(today, 0);
  const wrongGuess = { item: [...caseA.answer.item].reverse(), place: caseA.answer.place };
  const paidCase = lostMod.settleLostCase(lostData, caseA, 0, 1, today);
  const repeatCase = lostMod.settleLostCase(lostData, caseA, 0, 0, today);
  const practiceCase = lostMod.settleLostCase(lostData, lostMod.createLostCase('p', 1), 1, 0, today, true);
  if (badCases === 0 && sameCase && lostMod.countCorrect(caseA, caseA.answer) === 3 && lostMod.countCorrect(caseA, wrongGuess) === 1 &&
    paidCase.stars === 2 && lostData.balance === 2 * lostMod.LOST_STAR_PAY && repeatCase.coins === 0 && practiceCase.coins === 0 && lostData.lost.stars.join() === '2,0' && lostData.lost.stories.length === 3) {
    ok('300 lost-and-found cases have exactly one answer, no spare clues, and pay once a day');
  } else {
    fail(`Lost-and-found mismatch (${badCases} bad cases)`);
  }

  const songsOk = songMod.SONGS.every((s) => {
    const song = songMod.loadSong(s.id);
    return song.keys.length >= 4 && song.keys.length <= 8 && song.phrases.every((p) => p.length <= 11 && p.every((n) => n.key >= 0 && n.beats > 0));
  });
  const playThrough = (slip) => {
    const r = songMod.startSong(songMod.loadSong(songMod.getDailySong(today).id));
    let first = slip;
    for (let guard = 0; r.phase !== 'done' && guard < 500; guard += 1) {
      if (r.phase === 'listen') r.phase = 'play';
      const want = r.song.phrases[r.phrase][r.step].key;
      songMod.pressKey(r, first ? (want + 1) % r.song.keys.length : want);
      first = false;
    }
    return r;
  };
  const songData = storageMod.normalizeStoreData({ balance: 0 });
  const slipped = songMod.settleSong(songData, playThrough(true), today);
  const clean = songMod.settleSong(songData, playThrough(false), today);
  if (songsOk && slipped.stars === 2 && slipped.daily && slipped.coins === 28 && clean.stars === 3 && !clean.daily && clean.coins === 8 && songData.balance === 36 && songData.songs.plays === 2) {
    ok('All songs parse; jukebox stars pay only for improvement and the request pays once a day');
  } else {
    fail('Jukebox mismatch');
  }

  const openItems = dataMod.ITEMS.filter((it) => !it.isSignature && (!it.isCurio || it.unlockedByDefault));
  const arranged = show.DISPLAY_THEMES.map((th) => {
    const slots = show.arrangeDisplay(openItems, th);
    return new Set(slots).size === 9 ? show.scoreDisplay(slots, th).score : -1;
  });
  const empty = storageMod.normalizeStoreData({ display: { slots: ['oden', 'oden', 'nope', 7], best: 'x' } });
  const lure = show.getDisplayTip(empty.display, dataMod.CUSTOMERS[0], today);
  if (arranged.every((n) => n >= 45) && empty.display.slots.filter(Boolean).join() === 'oden' && empty.display.best === 0 && lure.lured.id === 'oden' && lure.tip === show.DISPLAY_LURE_TIP) {
    ok(`Window display reaches the top tier with starter goods for every theme (${arranged.join('/')})`);
  } else {
    fail(`Window display mismatch: ${arranged.join('/')}`);
  }

  // 旧存档没有记下本周目标：周中升级不换题，下周起才会出现新目标
  const midWeek = storageMod.normalizeStoreData({ weekly: { week: '2026-12-28', base: {}, claimed: [] } });
  const oldGoals = weekly.getWeeklyProgress(midWeek).map((g) => g.id);
  const seenGoals = new Set();
  for (let i = 1; i <= 10; i += 1) {
    weekly.rolloverWeekly(midWeek, new Date(Date.UTC(2026, 11, 28 + i * 7)).toISOString().slice(0, 10));
    const ids = weekly.getWeeklyProgress(storageMod.normalizeStoreData(JSON.parse(JSON.stringify(midWeek)))).map((g) => g.id);
    if (ids.length === weekly.WEEKLY_PICK) ids.forEach((id) => seenGoals.add(id));
  }
  if (oldGoals.length === 5 && !oldGoals.includes('lost') && !oldGoals.includes('song') && seenGoals.size === weekly.WEEKLY_GOALS.length) {
    ok('Weekly journal keeps the current week intact and rotates through every goal');
  } else {
    fail(`Weekly rotation mismatch: ${oldGoals.join()} / ${seenGoals.size}`);
  }
} catch (err) {
  fail(`v30 feature test error: ${err.message}`);
}

if (failures > 0) {
  console.error(`\nFAILED: ${failures} check(s) failed.`);
  process.exit(1);
}
console.log('\nALL CHECKS PASSED.');
