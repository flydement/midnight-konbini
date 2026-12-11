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
const jsFiles = ['js/data.js', 'js/storage.js', 'js/audio.js', 'js/scene.js', 'js/receipt.js', 'js/app.js'];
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
  'resetSaveBtn'
]);
const appIds = [...new Set([...appSrc.matchAll(/document\.getElementById\('([^']+)'\)/g)].map((m) => m[1]))];
const missingIds = appIds.filter((id) => !htmlIds.has(id) && !dynamicIds.has(id));
if (missingIds.length === 0) {
  ok(`DOM ID cross-check passed (${appIds.length} IDs verified)`);
} else {
  fail(`Missing DOM IDs in index.html: ${missingIds.join(', ')}`);
}

// 3. Cache-busting ?v=28 consistency check
const expectedVer = 'v=28';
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
  CAPSULE_CHARMS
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

if (CUSTOMERS.length !== 60) {
  fail(`Expected 60 customers, got ${CUSTOMERS.length}`);
}

const itemMap = new Map(ITEMS.map((it) => [it.id, it]));
const validShelves = new Set(['hot', 'bakery', 'cold', 'sundries', 'special']);
const badShelfItems = ITEMS.filter((it) => !validShelves.has(it.shelf));
if (badShelfItems.length > 0) {
  fail(`Invalid shelf on items: ${badShelfItems.map((i) => i.id).join(', ')}`);
}

const badCustomerRefs = [];
for (const c of CUSTOMERS) {
  if (!Array.isArray(c.favorites) || c.favorites.length === 0) {
    badCustomerRefs.push(`${c.id}: empty favorites`);
  }
  for (const id of [...(c.favorites || []), ...(c.goodItems || [])]) {
    if (!itemMap.has(id)) badCustomerRefs.push(`${c.id} -> unknown item ${id}`);
  }
}
if (badCustomerRefs.length === 0) {
  ok('All customer favorite/goodItem references are valid');
} else {
  fail(`Invalid customer item refs: ${badCustomerRefs.join('; ')}`);
}

const deadCombos = [];
for (const combo of COMBOS) {
  let triggered = false;
  if (Array.isArray(combo.itemIds) && combo.itemIds.length >= 2) {
    triggered = combo.itemIds.every((id) => itemMap.has(id));
  } else if (typeof combo.match === 'function') {
    for (let i = 0; i < ITEMS.length && !triggered; i++) {
      for (let j = i + 1; j < ITEMS.length && !triggered; j++) {
        if (combo.match([ITEMS[i], ITEMS[j]], { heated: true, iced: true })) {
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

// 6. storage.js normalization & midnight rollover tests
const memStorage = new Map();
globalThis.localStorage = {
  getItem: (k) => (memStorage.has(k) ? memStorage.get(k) : null),
  setItem: (k, v) => memStorage.set(k, String(v)),
  removeItem: (k) => memStorage.delete(k)
};

const storageMod = await import(pathToFileURL(path.join(ROOT, 'js/storage.js')).href);
const { importSaveJSON, rolloverDailyStateIfNeeded, todayKey } = storageMod;

try {
  const legacyJson = JSON.stringify({
    shopTitle: '旧版微光小店',
    totalRevenue: 120,
    balance: 50,
    metCustomers: { linchuan: { visits: 2 } }
  });
  const imported = importSaveJSON(legacyJson);
  if (
    imported.shopTitle === '旧版微光小店' &&
    imported.compactDecor === false &&
    Array.isArray(imported.dailyTasks) &&
    imported.dailyTasks.length === 3 &&
    Array.isArray(imported.capsuleCharms)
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
  data.dailyTasksDate = '2000-01-01';
  data.dailyTasks = [{ id: 'old', done: true, claimed: true }];
  data.dailyGachaDate = '2000-01-01';
  data.dailyFreeGachaUsed = 1;
  data.dailyFortuneDate = '2000-01-01';
  data.dailyFortuneId = 'old_fortune';
  data.lastVisitDate = '2000-01-01';
  const prevDays = data.daysOpened;

  const rolled = rolloverDailyStateIfNeeded(data);
  const rolledAgain = rolloverDailyStateIfNeeded(data);
  const tk = todayKey();
  if (
    rolled === true &&
    rolledAgain === false &&
    data.dailySpecialDate === tk &&
    data.dailyTasksDate === tk &&
    data.dailyFreeGachaUsed === 0 &&
    data.dailyFortuneId === null &&
    data.daysOpened === prevDays + 1
  ) {
    ok('storage.rolloverDailyStateIfNeeded rolls over daily state once per day');
  } else {
    fail('storage.rolloverDailyStateIfNeeded behavior mismatch');
  }
} catch (err) {
  fail(`rolloverDailyStateIfNeeded test failed: ${err.message}`);
}

if (failures > 0) {
  console.error(`\nFAILED: ${failures} check(s) failed.`);
  process.exit(1);
}
console.log('\nALL CHECKS PASSED.');
