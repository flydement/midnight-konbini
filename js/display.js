// ============================================================================
// 🪟 橱窗陈列：3×3 九宫格摆货，相邻搭配得好，每单多拿小费
// ============================================================================
import { COMBOS, ITEMS } from './data.js?v=40';

export const DISPLAY_SLOTS = 9;
export const DISPLAY_LURE_TIP = 2;
export const DISPLAY_THEMES = [
  { id: 'warm', icon: '♨️', name: '想吃口热的', want: '热食柜', match: (it) => it.shelf === 'hot' },
  { id: 'sweet', icon: '🍰', name: '甜一点也没关系', want: '甜点烘焙', match: (it) => it.shelf === 'bakery' },
  { id: 'cool', icon: '🧊', name: '来点冰的醒醒', want: '冷饮柜', match: (it) => it.shelf === 'cold' },
  { id: 'daily', icon: '🧦', name: '路过顺手带一件', want: '杂货架', match: (it) => it.shelf === 'sundries' }
];
export const DISPLAY_POINTS = { tag: 2, combo: 3, line: 4, theme: 2, clash: -2 };
export const DISPLAY_RANKS = [
  { min: 45, name: '整条街都停下来看', tip: 4 },
  { min: 34, name: '路人会放慢脚步', tip: 3 },
  { min: 22, name: '看着很舒服', tip: 2 },
  { min: 12, name: '像那么回事', tip: 1 },
  { min: -Infinity, name: '还空着', tip: 0 }
];

const ROWS = [[0, 1, 2], [3, 4, 5], [6, 7, 8]];
const COLS = [[0, 3, 6], [1, 4, 7], [2, 5, 8]];
const PAIRS = Array.from({ length: DISPLAY_SLOTS }, (_, i) => [
  ...(i % 3 < 2 ? [[i, i + 1]] : []),
  ...(i < 6 ? [[i, i + 3]] : [])
]).flat();
const ITEM_BY_ID = new Map(ITEMS.map((it) => [it.id, it]));
const pairKey = (a, b) => (a < b ? `${a}|${b}` : `${b}|${a}`);
const COMBO_BY_PAIR = new Map(COMBOS.map((c) => [pairKey(...c.quickItems), c.name]));

export const getDisplayTheme = (dateKey) => DISPLAY_THEMES[Math.floor(Date.parse(dateKey) / 86400000) % DISPLAY_THEMES.length];
export const getDisplayRank = (score) => DISPLAY_RANKS.find((r) => score >= r.min);

// 两件相邻的商品之间是什么关系
export function relate(a, b) {
  if (!a || !b) return null;
  const combo = COMBO_BY_PAIR.get(pairKey(a.id, b.id));
  if (combo) return { type: 'combo', points: DISPLAY_POINTS.combo, label: combo };
  const tag = a.tags.find((t) => b.tags.includes(t));
  if (tag) return { type: 'tag', points: DISPLAY_POINTS.tag, label: tag };
  const shelves = [a.shelf, b.shelf];
  if (shelves.includes('hot') && shelves.includes('cold')) return { type: 'clash', points: DISPLAY_POINTS.clash, label: '冷热相冲' };
  return null;
}

export function scoreDisplay(slots, theme) {
  const items = slots.map((id) => ITEM_BY_ID.get(id) || null);
  const links = PAIRS.map(([a, b]) => ({ a, b, ...relate(items[a], items[b]) })).filter((l) => l.type);
  // 横排讲整齐：三件同一货架；竖列讲丰富：三件各来自不同货架
  const kinds = (line) => (line.every((i) => items[i]) ? new Set(line.map((i) => items[i].shelf)).size : 0);
  const lines = [...ROWS.filter((l) => kinds(l) === 1), ...COLS.filter((l) => kinds(l) === 3)];
  const themed = items.filter((it) => it && theme.match(it)).length;
  const sum = (type) => links.filter((l) => l.type === type).reduce((n, l) => n + l.points, 0);
  const parts = {
    combo: sum('combo'),
    tag: sum('tag'),
    line: lines.length * DISPLAY_POINTS.line,
    theme: themed * DISPLAY_POINTS.theme,
    clash: sum('clash')
  };
  return { score: Object.values(parts).reduce((n, v) => n + v, 0), parts, links, lines, themed };
}

// 一键摆放：几次随机开局，每次不断做能加分的替换与对调，取最好的一次
export function arrangeDisplay(items, theme, rng = Math.random, tries = 6) {
  const ids = items.map((it) => it.id);
  const value = (slots) => scoreDisplay(slots, theme).score;
  let best = null;
  for (let t = 0; t < tries; t += 1) {
    const pool = [...ids];
    let slots = Array.from({ length: DISPLAY_SLOTS }, () => pool.splice(Math.floor(rng() * pool.length), 1)[0] || null);
    let score = value(slots);
    for (let improved = true; improved;) {
      improved = false;
      for (let i = 0; i < DISPLAY_SLOTS; i += 1) {
        for (const id of ids) {
          const next = [...slots];
          const at = slots.indexOf(id);
          if (at === i) continue;
          if (at >= 0) next[at] = slots[i];
          next[i] = id;
          const nextScore = value(next);
          if (nextScore > score) {
            slots = next;
            score = nextScore;
            improved = true;
          }
        }
      }
    }
    if (!best || score > best.score) best = { slots, score };
  }
  return best.slots;
}

export function createDisplayState() {
  return { slots: Array(DISPLAY_SLOTS).fill(null), best: 0 };
}

export function normalizeDisplayState(raw) {
  const fresh = createDisplayState();
  if (!raw || typeof raw !== 'object') return fresh;
  const seen = new Set();
  fresh.slots = fresh.slots.map((_, i) => {
    const id = raw.slots?.[i];
    if (!ITEM_BY_ID.has(id) || seen.has(id)) return null;
    seen.add(id);
    return id;
  });
  fresh.best = Number.isFinite(raw.best) && raw.best > 0 ? Math.floor(raw.best) : 0;
  return fresh;
}

// 结账时的橱窗小费：等级小费 + 客人在橱窗里看见了心头好
export function getDisplayTip(display, customer, dateKey) {
  const { score } = scoreDisplay(display.slots, getDisplayTheme(dateKey));
  const lured = display.slots.find((id) => id && customer.perfectItems.includes(id)) || null;
  return { tip: getDisplayRank(score).tip + (lured ? DISPLAY_LURE_TIP : 0), lured: lured && ITEM_BY_ID.get(lured) };
}
