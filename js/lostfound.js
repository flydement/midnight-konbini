// ============================================================================
// 🔍 失物招领：看线索推理，谁丢了什么、丢在哪里。每天一小一大两案，另有无限练习
// ============================================================================
import { CUSTOMERS } from './data.js?v=40';
import { makeRng } from './delivery.js?v=40';

export const LOST_ITEMS = [
  { id: 'umbrella', icon: '☂️', name: '长柄雨伞', story: '伞骨上缠着一圈胶带。失主说，修它的人已经搬去别的城市了。' },
  { id: 'keys', icon: '🔑', name: '一串钥匙', story: '五把钥匙里有三把打不开任何门了，但失主一把也舍不得取下来。' },
  { id: 'glove', icon: '🧤', name: '单只手套', story: '另一只一直揣在失主的口袋里，等了它整整一个星期。' },
  { id: 'scarf', icon: '🧣', name: '灰格围巾', story: '末端有一小截颜色不一样的毛线，是织到一半换了新线。' },
  { id: 'book', icon: '📖', name: '翻旧的小说', story: '第 87 页夹着一张便利店小票，日期是去年的今天，付款的就是这家店。' },
  { id: 'camera', icon: '📷', name: '傻瓜相机', story: '胶卷还剩最后一张。失主当场拍下了亮着灯的柜台。' },
  { id: 'cap', icon: '🧢', name: '褪色棒球帽', story: '帽檐内侧用圆珠笔写着一个电话号码，已经是空号了。' },
  { id: 'glasses', icon: '👓', name: '备用眼镜', story: '度数比现在浅两百度。失主戴上试了试，说像是看见了以前。' },
  { id: 'headphones', icon: '🎧', name: '头戴耳机', story: '里面还放着歌。暂停的地方，正好是副歌的前一拍。' },
  { id: 'watch', icon: '⌚', name: '停走的手表', story: '停在四点一刻。失主说不用修，那是个很好的时刻。' },
  { id: 'letter', icon: '✉️', name: '没贴邮票的信', story: '失主红着脸接过去，在柜台买了一张邮票。' },
  { id: 'notebook', icon: '📓', name: '线圈笔记本', story: '前面全是待办事项，最后一页只写了四个字：早点回家。' },
  { id: 'bottle', icon: '🫙', name: '保温杯', story: '里面的茶还是温的。原来失主只走出去了十分钟。' },
  { id: 'bear', icon: '🧸', name: '挂件小熊', story: '少了一只扣子眼睛。阿满婆婆听说后，送来了一颗差不多的。' },
  { id: 'ticket', icon: '🎫', name: '电影票根', story: '两张连号的座位。失主只认领了其中一张，说另一张先放在这里。' },
  { id: 'ring', icon: '💍', name: '细银戒指', story: '内圈刻的字磨平了，失主用指腹一摸，就知道是自己的。' },
  { id: 'wallet', icon: '👛', name: '零钱包', story: '里面有七枚一角硬币和一张画着太阳的纸条。一样都没少。' },
  { id: 'brush', icon: '🖌️', name: '一支画笔', story: '笔杆上有牙印。失主说，想不出来的时候就会咬一咬。' }
];
export const LOST_PLACES = ['窗边座位', '冰柜旁', '杂志架', '收银台', '微波炉边', '伞架下', '扭蛋机旁', '关东煮锅边'];
export const LOST_CASES = [
  { id: 'small', name: '小案', size: 3 },
  { id: 'big', name: '大案', size: 4 }
];
export const LOST_STAR_PAY = 6;

// 动物客人不来认领；名字太长的在手机上排不下
const NOT_CLAIMING = new Set(['tuanzi', 'huajuan', 'momo', 'bingtang', 'naicha', 'doubao', 'yoyo', 'tangyuan', 'zhima', 'k09', 'mianmian']);
const CLAIMANTS = CUSTOMERS.filter((c) => !NOT_CLAIMING.has(c.id) && c.name.length <= 4);

const permutations = (n) => (n === 0
  ? [[]]
  : permutations(n - 1).flatMap((p) => Array.from({ length: n }, (_, i) => [...p.slice(0, i), n - 1, ...p.slice(i)])));

// 线索种类：holds 判断一组答案是否符合；答案 = { item: [客人→物], place: [客人→地点] }
const CLUES = {
  itemAt: { holds: (s, i, p) => s.place[s.item.indexOf(i)] === p, text: (k, i, p) => `${k.items[i].name}是在${k.places[p]}捡到的。` },
  itemNotAt: { holds: (s, i, p) => s.place[s.item.indexOf(i)] !== p, text: (k, i, p) => `${k.places[p]}捡到的不是${k.items[i].name}。` },
  guestAt: { holds: (s, g, p) => s.place[g] === p, text: (k, g, p) => `${k.guests[g].name}整晚只待在${k.places[p]}。` },
  guestNotAt: { holds: (s, g, p) => s.place[g] !== p, text: (k, g, p) => `${k.guests[g].name}没靠近过${k.places[p]}。` },
  notOwner: { holds: (s, g, i) => s.item[g] !== i, text: (k, g, i) => `${k.items[i].name}不是${k.guests[g].name}的。` },
  eitherItem: { holds: (s, g, a, b) => s.item[g] === a || s.item[g] === b, text: (k, g, a, b) => `${k.guests[g].name}丢的是${k.items[a].name}或${k.items[b].name}。` },
  eitherPlace: { holds: (s, g, a, b) => s.place[g] === a || s.place[g] === b, text: (k, g, a, b) => `${k.guests[g].name}只去过${k.places[a]}和${k.places[b]}。` }
};
const holds = (clue, sol) => CLUES[clue.type].holds(sol, ...clue.args);

export function createLostCase(seedText, caseIdx) {
  const { size } = LOST_CASES[caseIdx];
  const rng = makeRng(`lost#${seedText}#${caseIdx}`);
  const pick = (list, n) => {
    const pool = [...list];
    return Array.from({ length: n }, () => pool.splice(Math.floor(rng() * pool.length), 1)[0]);
  };
  const shuffle = (list) => pick(list, list.length);
  const index = Array.from({ length: size }, (_, i) => i);
  const kase = { size, guests: pick(CLAIMANTS, size), items: pick(LOST_ITEMS, size), places: pick(LOST_PLACES, size) };
  const answer = { item: shuffle(index), place: shuffle(index) };

  const pool = { itemAt: [], itemNotAt: [], guestAt: [], guestNotAt: [], notOwner: [], eitherItem: [], eitherPlace: [] };
  Object.keys(pool).forEach((type) => {
    index.forEach((a) => index.forEach((b) => {
      const pairs = type.startsWith('either') ? index.filter((c) => c > b).map((c) => [a, b, c]) : [[a, b]];
      pairs.forEach((args) => { if (holds({ type, args }, answer)) pool[type].push({ type, args }); });
    }));
  });
  // 直白的线索各放一条打底，其余靠「二选一」和排除法推出来
  const queue = [
    ...pick(pool.itemAt, size - 2),
    ...pick(pool.guestAt, 1),
    ...shuffle([...pool.eitherItem, ...pool.eitherPlace, ...pool.itemNotAt]),
    ...shuffle([...pool.guestNotAt, ...pool.notOwner])
  ];
  const perms = permutations(size);
  const all = perms.flatMap((item) => perms.map((place) => ({ item, place })));
  let left = all;
  let clues = [];
  for (const clue of queue) {
    if (left.length === 1) break;
    const next = left.filter((s) => holds(clue, s));
    if (next.length < left.length) {
      clues.push(clue);
      left = next;
    }
  }
  // 去掉多余的线索，保证每一条都有用
  [...clues].reverse().forEach((c) => {
    const rest = clues.filter((x) => x !== c);
    if (all.filter((s) => rest.every((r) => holds(r, s))).length === 1) clues = rest;
  });
  kase.clues = shuffle(clues).map((c) => ({ ...c, text: CLUES[c.type].text(kase, ...c.args) }));
  kase.answer = answer;
  return kase;
}

export const countSolutions = (kase) => {
  const perms = permutations(kase.size);
  return perms.flatMap((item) => perms.map((place) => ({ item, place }))).filter((s) => kase.clues.every((c) => holds(c, s))).length;
};

// guess 与 answer 同形；返回认对了几位（物和地点都对才算）
export const countCorrect = (kase, guess) =>
  kase.answer.item.filter((it, g) => guess.item[g] === it && guess.place[g] === kase.answer.place[g]).length;

export const rateLostCase = (misses) => Math.max(1, 3 - misses);

const count = (v, max = Infinity) => (Number.isFinite(v) && v > 0 ? Math.min(max, Math.floor(v)) : 0);

export function createLostState() {
  return { day: '', stars: [0, 0], solved: 0, stories: [] };
}

export function normalizeLostState(raw) {
  if (!raw || typeof raw !== 'object') return createLostState();
  return {
    day: typeof raw.day === 'string' ? raw.day : '',
    stars: [0, 1].map((i) => count(raw.stars?.[i], 3)),
    solved: count(raw.solved),
    stories: LOST_ITEMS.filter((x) => Array.isArray(raw.stories) && raw.stories.includes(x.id)).map((x) => x.id)
  };
}

export const getTodayLost = (lost, dateKey) => (lost.day === dateKey ? lost.stars : [0, 0]);

// 每案每天只结一次账；练习不给钱，但一样能听到失物的故事
export function settleLostCase(data, kase, caseIdx, misses, dateKey, practice = false) {
  const s = data.lost;
  const stars = rateLostCase(misses);
  let coins = 0;
  if (!practice) {
    if (s.day !== dateKey) {
      s.day = dateKey;
      s.stars = [0, 0];
    }
    if (s.stars[caseIdx] === 0) {
      s.stars[caseIdx] = stars;
      coins = stars * LOST_STAR_PAY;
      data.balance = (data.balance || 0) + coins;
    }
  }
  s.solved += 1;
  const story = kase.items.find((x) => !s.stories.includes(x.id)) || null;
  if (story) s.stories.push(story.id);
  return { stars, coins, story };
}
