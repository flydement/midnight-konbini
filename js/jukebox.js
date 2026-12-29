// ============================================================================
// 🎵 深夜点歌：听一句、弹一句。曲目都是公有领域的老曲子
// 记谱：数字是音级，前缀 , 低八度 ' 高八度；后缀 - 两拍 _ 半拍 . 一拍半
// ============================================================================

export const SONGS = [
  { id: 'star', icon: '⭐', name: '小星星', guest: '小豆丁', line: '小豆丁踮脚跟着唱完了整首，一个字都没唱错。', beat: 0.42, phrases: ['1 1 5 5 6 6 5-', '4 4 3 3 2 2 1-', '5 5 4 4 3 3 2-', '1 1 5 5 6 6 5-', '4 4 3 3 2 2 1-'] },
  { id: 'lamb', icon: '🐑', name: '玛丽有只小羊羔', guest: '绵绵', line: '小云朵一闪一闪地亮着，每个拍子都踩准了。', beat: 0.4, phrases: ['3 2 1 2 3 3 3-', '2 2 2- 3 5 5-', '3 2 1 2 3 3 3', '3 2 2 3 2 1-'] },
  { id: 'tigers', icon: '🐯', name: '两只老虎', guest: '夏雨', line: '夏雨说，画室里打瞌睡的时候，大家就唱这个。', beat: 0.4, phrases: ['1 2 3 1 1 2 3 1', '3 4 5- 3 4 5-', '5_ 6_ 5_ 4_ 3 1', '5_ 6_ 5_ 4_ 3 1', '1 ,5 1- 1 ,5 1-'] },
  { id: 'joy', icon: '🌞', name: '欢乐颂', guest: '莫小梨', line: '莫小梨站在关东煮前面，指挥完了最后一个小节。', beat: 0.4, phrases: ['3 3 4 5 5 4 3 2', '1 1 2 3 3. 2_ 2-', '3 3 4 5 5 4 3 2', '1 1 2 3 2. 1_ 1-'] },
  { id: 'bells', icon: '🔔', name: '铃儿响叮当', guest: '林珊珊', line: '林珊珊听完看了眼登机时间，说今年想回家过冬。', beat: 0.36, phrases: ['3 3 3- 3 3 3-', '3 5 1. 2_ 3-', '4 4 4. 4_ 4 3 3', '3 2 2 3 2- 5-'] },
  { id: 'jasmine', icon: '🌼', name: '茉莉花', guest: '阿满婆婆', line: '阿满婆婆跟着哼，说收摊的路上，她母亲也这样哼。', beat: 0.42, phrases: ["3 3_ 5_ 6_ '1_ '1_ 6_ 5 5_ 6_ 5-", "3 3_ 5_ 6_ '1_ '1_ 6_ 5 5_ 6_ 5-", '5 5 5 3_ 5_ 6 6 5-', '3 2_ 3_ 5 3_ 2_ 1 1_ 2_ 1-'] },
  { id: 'home', icon: '🏔️', name: '念故乡', guest: '江河', line: '江河没说话，等最后一个音落下去，才把帽子戴回头上。', beat: 0.5, phrases: ['3. 5_ 5- 3. 2_ 1-', '2 3 5. 3_ 2-', '3. 5_ 5- 3. 2_ 1-', '2 3 2. 1_ 1-'] },
  { id: 'auld', icon: '🥂', name: '友谊地久天长', guest: '沈爷爷', line: '沈爷爷说，这首歌以前是打烊的时候放的，现在店不打烊了。', beat: 0.42, phrases: [',5 1. 1_ 1 3', '2. 1_ 2 3', '1 1 3 5 6-', '6 5. 3_ 3 1', '2. 1_ 2 3', '1 ,6 ,6 ,5 1-'] }
];
export const SONG_STAR_PAY = 8;
export const SONG_DAILY_PAY = 12;

const SEMITONE = [0, 2, 4, 5, 7, 9, 11];
const BEATS = { '-': 2, _: 0.5, '.': 1.5 };
const ROOT = 261.63; // C4

export function parsePhrase(text) {
  return text.split(' ').map((token) => {
    const [, oct, degree, len] = token.match(/^([,']?)([1-7])([-_.]?)$/);
    const semis = SEMITONE[degree - 1] + (oct === ',' ? -12 : oct === "'" ? 12 : 0);
    return { semis, beats: BEATS[len] || 1 };
  });
}

export const noteFreq = (semis) => ROOT * 2 ** (semis / 12);

// 曲子用到几个音就摆几个键，从低到高
export function loadSong(id) {
  const song = SONGS.find((s) => s.id === id);
  const parsed = song.phrases.map(parsePhrase);
  const keys = [...new Set(parsed.flat().map((n) => n.semis))].sort((a, b) => a - b);
  return { ...song, keys, phrases: parsed.map((p) => p.map((n) => ({ key: keys.indexOf(n.semis), beats: n.beats }))) };
}

export function getDailySong(dateKey) {
  return SONGS[Math.floor(Date.parse(dateKey) / 86400000) % SONGS.length];
}

// 演奏状态：phase 'listen' | 'play' | 'done'
export const startSong = (song) => ({ song, phrase: 0, step: 0, slips: 0, phase: 'listen' });

export function pressKey(run, key) {
  if (run.phase !== 'play') return null;
  const notes = run.song.phrases[run.phrase];
  if (notes[run.step].key !== key) {
    run.slips += 1;
    run.step = 0;
    run.phase = 'listen';
    return 'wrong';
  }
  run.step += 1;
  if (run.step < notes.length) return 'right';
  run.step = 0;
  run.phrase += 1;
  run.phase = run.phrase < run.song.phrases.length ? 'listen' : 'done';
  return run.phase === 'done' ? 'done' : 'phrase';
}

// 重听也算一次
export function askReplay(run) {
  if (run.phase !== 'play') return false;
  run.slips += 1;
  run.step = 0;
  run.phase = 'listen';
  return true;
}

export const rateSong = (slips) => (slips === 0 ? 3 : slips <= 3 ? 2 : 1);

const count = (v, max = Infinity) => (Number.isFinite(v) && v > 0 ? Math.min(max, Math.floor(v)) : 0);

export function createSongState() {
  return { day: '', plays: 0, stars: {} };
}

export function normalizeSongState(raw) {
  if (!raw || typeof raw !== 'object') return createSongState();
  const stars = {};
  SONGS.forEach((s) => {
    const n = count(raw.stars?.[s.id], 3);
    if (n > 0) stars[s.id] = n;
  });
  return { day: typeof raw.day === 'string' ? raw.day : '', plays: count(raw.plays), stars };
}

// 比自己最好成绩多出来的星给钱；当天的点播曲第一次弹完另有一份
export function settleSong(data, run, dateKey) {
  const s = data.songs;
  const { id } = run.song;
  const stars = rateSong(run.slips);
  const gained = Math.max(0, stars - (s.stars[id] || 0));
  const daily = getDailySong(dateKey).id === id && s.day !== dateKey;
  const coins = gained * SONG_STAR_PAY + (daily ? SONG_DAILY_PAY : 0);
  s.stars[id] = Math.max(stars, s.stars[id] || 0);
  s.plays += 1;
  if (daily) s.day = dateKey;
  data.balance = (data.balance || 0) + coins;
  return { stars, gained, daily, coins };
}
