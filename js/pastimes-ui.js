// 「失物招领」「深夜点歌」「橱窗陈列」的界面层；规则与计分在 lostfound.js / jukebox.js / display.js
import { SHELVES } from './data.js?v=40';
import {
  LOST_CASES,
  LOST_ITEMS,
  LOST_STAR_PAY,
  countCorrect,
  createLostCase,
  getTodayLost,
  settleLostCase
} from './lostfound.js?v=40';
import {
  SONGS,
  SONG_DAILY_PAY,
  SONG_STAR_PAY,
  askReplay,
  getDailySong,
  loadSong,
  noteFreq,
  pressKey,
  settleSong,
  startSong
} from './jukebox.js?v=40';
import {
  DISPLAY_LURE_TIP,
  DISPLAY_POINTS,
  DISPLAY_RANKS,
  arrangeDisplay,
  getDisplayRank,
  getDisplayTheme,
  scoreDisplay
} from './display.js?v=40';
import { setTile } from './activities-ui.js?v=40';

const $ = (id) => document.getElementById(id);
const starText = (n) => '★'.repeat(n) + '☆'.repeat(3 - n);
const signed = (n) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0');

// 整块重绘后，把键盘焦点还给同一个按钮
function redrawKeepingFocus(body, draw) {
  const active = document.activeElement;
  const key = body.contains(active) && active.matches(':focus-visible') ? active.dataset.k : null;
  draw();
  if (key) body.querySelector(`[data-k="${key}"]`)?.focus({ preventScroll: true });
}

// ctx: uiContext，另有 unlockedItems()
export function createPastimes(ctx) {
  const lostModal = $('lostModal');
  const lostBody = $('lostModalBody');
  const songModal = $('songModal');
  const songBody = $('songModalBody');
  const displayModal = $('displayModal');
  const displayBody = $('displayModalBody');
  const isOpen = (modal) => !modal.classList.contains('is-hidden');
  const refocusSheet = (modal) => modal.querySelector('.receipt-modal-sheet').focus({ preventScroll: true });

  function open(modal) {
    modal.classList.remove('is-hidden');
    ctx.syncModals();
  }

  function settle() {
    const earned = ctx.claimAchievements();
    if (earned.length > 0) ctx.toast(`🏆 解锁成就「${earned[0].name}」，奖金 +¥${earned.length * 15}！`);
    ctx.save();
    ctx.refresh();
  }

  // ---- 失物招领 ----
  let caseIdx = 0;
  let practiceSeed = '';
  let kase = null;
  let caseKey = '';
  let guess = null;
  let struck = new Set();
  let misses = 0;
  let missNote = '';
  let lostResult = null;

  function loadCase() {
    const seed = practiceSeed || ctx.today();
    const key = `${seed}#${caseIdx}`;
    if (key === caseKey) return;
    caseKey = key;
    kase = createLostCase(seed, caseIdx);
    guess = { item: Array(kase.size).fill(null), place: Array(kase.size).fill(null) };
    struck = new Set();
    misses = 0;
    missNote = '';
    lostResult = null;
  }

  function lostBoard() {
    const filled = [...guess.item, ...guess.place].every((v) => v !== null);
    const choices = (kind, g, label) => guess[kind].map((_, i) => {
      const mine = guess[kind][g] === i;
      const taken = !mine && guess[kind].includes(i);
      return `<button class="lost-pick ${mine ? 'is-on' : ''} ${taken ? 'is-taken' : ''}" type="button" aria-pressed="${mine}" data-k="${kind}${g}-${i}" data-kind="${kind}" data-g="${g}" data-i="${i}">${label(i)}</button>`;
    }).join('');
    return `
      <ol class="lost-clues" aria-label="线索">
        ${kase.clues.map((c, i) => `<li><button class="lost-clue ${struck.has(i) ? 'is-used' : ''}" type="button" aria-pressed="${struck.has(i)}" data-k="c${i}" data-clue="${i}">${c.text}</button></li>`).join('')}
      </ol>
      <div class="lost-rows">
        ${kase.guests.map((guest, g) => `
          <section class="lost-row" aria-label="${guest.name}">
            <div class="lost-guest">${guest.portrait}<b>${guest.name}</b></div>
            <div class="lost-picks" role="group" aria-label="${guest.name}丢的东西">${choices('item', g, (i) => `<span aria-hidden="true">${kase.items[i].icon}</span>${kase.items[i].name}`)}</div>
            <div class="lost-picks" role="group" aria-label="${guest.name}丢在哪里">${choices('place', g, (i) => kase.places[i])}</div>
          </section>`).join('')}
      </div>
      <p class="sheet-note" aria-live="polite">${missNote || '每位客人配一件东西、一个地方，都不重复。用过的线索可以点一下划掉。'}</p>
      <div class="sheet-actions">
        <button class="btn-primary" type="button" data-k="submit" data-submit="1" ${filled ? '' : 'disabled'}>请他们来认领</button>
        <button class="btn-ghost" type="button" data-k="clear" data-clear="1">清空</button>
      </div>`;
  }

  function lostSolved(stars) {
    const pairs = kase.guests.map((guest, g) => `<li><b>${guest.name}</b>${kase.items[kase.answer.item[g]].icon} ${kase.items[kase.answer.item[g]].name}<small>${kase.places[kase.answer.place[g]]}</small></li>`).join('');
    const story = lostResult?.story;
    return `
      <div class="pot-result">
        <p class="night-result-score"><strong>${starText(stars)}</strong></p>
        <h3>都物归原主了</h3>
        <p class="sheet-note">${lostResult ? (lostResult.coins ? `谢礼 ¥${lostResult.coins}` : practiceSeed ? '练习不计谢礼，但故事是真的。' : '') : '今天这一案已经结了，明天会有新的。'}</p>
      </div>
      <ul class="lost-answer">${pairs}</ul>
      ${story ? `<blockquote class="lost-story"><b>${story.icon} ${story.name}</b>${story.story}</blockquote>` : ''}
      <div class="sheet-actions">
        ${!practiceSeed && caseIdx === 0 && getTodayLost(ctx.data().lost, ctx.today())[1] === 0 ? '<button class="btn-primary" type="button" data-case="1">接着看大案</button>' : '<button class="btn-primary" type="button" data-practice="1">再来一案练习</button>'}
        <button class="btn-ghost" type="button" data-stories="1">失物故事 ${ctx.data().lost.stories.length}/${LOST_ITEMS.length}</button>
      </div>`;
  }

  function renderLost() {
    loadCase();
    const today = getTodayLost(ctx.data().lost, ctx.today());
    const done = practiceSeed ? lostResult?.stars : lostResult?.stars || today[caseIdx];
    redrawKeepingFocus(lostBody, () => {
      lostBody.innerHTML = `
        <div class="sheet-tabs" role="group" aria-label="选择案子">
          ${LOST_CASES.map((c, i) => `<button class="filter-chip ${!practiceSeed && caseIdx === i ? 'is-active' : ''}" type="button" data-k="case${i}" data-case="${i}">${c.name} · ${today[i] ? starText(today[i]) : `${c.size} 位客人`}</button>`).join('')}
          <button class="filter-chip ${practiceSeed ? 'is-active' : ''}" type="button" data-k="practice" data-practice="1">练习</button>
        </div>
        ${done ? '' : `<p class="sheet-lead">昨晚有 ${kase.size} 位客人落了东西。看线索，推出谁丢了什么、丢在哪里。${practiceSeed ? '' : `一次认对三星，每颗星 ¥${LOST_STAR_PAY}。`}</p>`}
        ${done ? lostSolved(done) : lostBoard()}`;
    });
  }

  function renderStories() {
    const { stories } = ctx.data().lost;
    lostBody.innerHTML = `
      <p class="sheet-lead">每结一案，就会多听到一件失物的故事。</p>
      <ul class="lost-stories">${LOST_ITEMS.map((x) => (stories.includes(x.id) ? `<li><b>${x.icon} ${x.name}</b>${x.story}</li>` : '<li class="is-locked">还没被捡到</li>')).join('')}</ul>
      <div class="sheet-actions"><button class="btn-ghost" type="button" data-back="1">回到案子</button></div>`;
    refocusSheet(lostModal);
  }

  function submitCase() {
    const right = countCorrect(kase, guess);
    if (right < kase.size) {
      misses += 1;
      missNote = right > 0 ? `有 ${right} 位拿到了自己的东西，另外 ${kase.size - right} 位摇了摇头。` : '没有一位认领成功，再看看线索吧。';
      ctx.haptic([20, 40, 20]);
      renderLost();
      return;
    }
    lostResult = settleLostCase(ctx.data(), kase, caseIdx, misses, ctx.today(), Boolean(practiceSeed));
    ctx.audio.playCraftChime();
    settle();
    renderLost();
    refocusSheet(lostModal);
  }

  lostModal.addEventListener('click', (e) => {
    if (e.target.closest('[data-close-sheet]')) return close(lostModal);
    const btn = e.target.closest('button');
    if (!btn) return undefined;
    const d = btn.dataset;
    if (d.submit) return submitCase();
    if (d.stories) return renderStories();
    if (d.clue) {
      const i = Number(d.clue);
      if (!struck.delete(i)) struck.add(i);
    } else if (d.kind) {
      const row = guess[d.kind];
      const [g, i] = [Number(d.g), Number(d.i)];
      const wasMine = row[g] === i;
      row.forEach((v, other) => { if (v === i) row[other] = null; });
      row[g] = wasMine ? null : i;
    } else if (d.clear) {
      guess = { item: Array(kase.size).fill(null), place: Array(kase.size).fill(null) };
    } else if (d.case) {
      practiceSeed = '';
      caseIdx = Number(d.case);
    } else if (d.practice) {
      practiceSeed = `practice${Date.now()}`;
      caseIdx = 1;
    }
    return renderLost();
  });

  // ---- 深夜点歌 ----
  let run = null;
  let timers = [];
  let playingAll = ''; // 正在整首播放的曲子
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));

  function hush() {
    timers.forEach(clearTimeout);
    timers = [];
    playingAll = '';
  }

  const sound = (song, key, beats) => ctx.audio.playTone(noteFreq(song.keys[key]), 0, Math.max(0.3, beats * song.beat * 1.15), 'triangle', 0.09);

  function glow(key, cls = 'is-lit', ms = 220) {
    const node = songBody.querySelector(`[data-key="${key}"]`);
    if (!node) return;
    node.classList.add(cls);
    setTimeout(() => node.classList.remove(cls), ms);
  }

  // 依次响起并点亮，放完后调用 done
  function playNotes(song, notes, done, startMs = 0) {
    let at = startMs;
    notes.forEach((n) => {
      const ms = n.beats * song.beat * 1000;
      later(() => {
        sound(song, n.key, n.beats);
        glow(n.key, 'is-lit', ms * 0.75);
      }, at);
      at += ms;
    });
    later(done, at);
  }

  function renderSongList() {
    hush();
    run = null;
    const s = ctx.data().songs;
    const daily = getDailySong(ctx.today());
    const paid = s.day === ctx.today();
    songBody.innerHTML = `
      <p class="sheet-lead">点唱机放一句，你跟着弹一句。琴键会跟着亮，记住顺序就行。</p>
      <ul class="song-list">
        ${SONGS.map((song) => {
          const stars = s.stars[song.id] || 0;
          return `
            <li class="${song.id === daily.id ? 'is-daily' : ''}">
              <span aria-hidden="true">${song.icon}</span>
              <div><b>${song.name}</b><small>${song.id === daily.id ? `今晚 ${song.guest} 点的歌${paid ? '，已弹过' : `，多得 ¥${SONG_DAILY_PAY}`}` : `${song.guest} 常点`}</small></div>
              <span class="song-stars" aria-label="${stars} 星">${starText(stars)}</span>
              ${stars ? `<button class="btn-ghost btn-sm" type="button" data-hear="${song.id}" aria-label="播放${song.name}">听</button>` : ''}
              <button class="btn-secondary btn-sm" type="button" data-song="${song.id}">弹</button>
            </li>`;
        }).join('')}
      </ul>
      <p class="sheet-note">一次没错三星，按错或重听三次以内两星。每颗新星 ¥${SONG_STAR_PAY}。<span class="kbd-hint">键盘可按数字键弹奏。</span></p>`;
  }

  function songStatus(text) {
    const node = $('songStatus');
    if (node) node.textContent = text;
  }

  function syncSongHud() {
    songBody.querySelectorAll('[data-dot]').forEach((dot, i) => {
      dot.classList.toggle('is-done', i < run.phrase);
      dot.classList.toggle('is-now', i === run.phrase);
    });
    $('songSlips').textContent = run.slips > 0 ? `失误 ${run.slips}` : '还没失误';
    songBody.querySelector('[data-replay]').disabled = run.phase !== 'play';
    songBody.querySelector('.song-keys').classList.toggle('is-listening', run.phase !== 'play');
  }

  function listen(delay = 500) {
    const current = run;
    syncSongHud();
    songStatus(`听第 ${run.phrase + 1} 句…`);
    playNotes(run.song, run.song.phrases[run.phrase], () => {
      if (run !== current) return;
      run.phase = 'play';
      syncSongHud();
      songStatus(`轮到你了，${run.song.phrases[run.phrase].length} 个音`);
    }, delay);
  }

  function playSong(id) {
    hush();
    const song = loadSong(id);
    run = startSong(song);
    songBody.innerHTML = `
      <div class="song-hud"><b>${song.icon} ${song.name}</b><span class="song-dots">${song.phrases.map(() => '<i data-dot="1"></i>').join('')}</span><span id="songSlips"></span></div>
      <p class="song-status" id="songStatus" aria-live="polite"></p>
      <div class="song-keys" style="--n:${song.keys.length}">
        ${song.keys.map((_, i) => `<button class="song-key" type="button" data-key="${i}" style="--i:${i}" aria-label="第 ${i + 1} 键"><kbd>${i + 1}</kbd></button>`).join('')}
      </div>
      <div class="sheet-actions">
        <button class="btn-secondary" type="button" data-replay="1">再听一遍（算一次失误）</button>
        <button class="btn-ghost" type="button" data-list="1">换一首</button>
      </div>`;
    listen(700);
    refocusSheet(songModal);
  }

  function hit(key) {
    if (!run || run.phase !== 'play') return;
    const { song } = run;
    const want = song.phrases[run.phrase][run.step];
    const res = pressKey(run, key);
    if (res === 'wrong') {
      ctx.audio.playTone(110, 0, 0.25, 'sawtooth', 0.04);
      ctx.haptic([20, 40, 20]);
      glow(key, 'is-wrong', 500);
      glow(want.key, 'is-lit', 700);
      songStatus('按错了一个音，这一句重来。');
      syncSongHud();
      later(() => listen(200), 1000);
      return;
    }
    sound(song, key, want.beats);
    glow(key);
    ctx.haptic(8);
    if (res === 'right') {
      songStatus(`${run.step} / ${song.phrases[run.phrase].length}`);
    } else if (res === 'phrase') {
      songStatus('这一句对了。');
      syncSongHud();
      later(() => listen(200), 800);
    } else {
      syncSongHud();
      later(finishSong, 700);
    }
  }

  function finishSong() {
    const { song } = run;
    const res = settleSong(ctx.data(), run, ctx.today());
    settle();
    const pay = [res.gained ? `${res.gained} 颗新星 ¥${res.gained * SONG_STAR_PAY}` : '', res.daily ? `今晚点播 ¥${SONG_DAILY_PAY}` : ''].filter(Boolean).join('，');
    songBody.innerHTML = `
      <div class="pot-result">
        <p class="night-result-score"><strong>${starText(res.stars)}</strong></p>
        <h3>${song.icon} ${song.name}</h3>
        <p>${song.line}</p>
        <p class="sheet-note">${pay || '这首的星已经拿满过了，弹着玩也很好。'}</p>
      </div>
      <div class="sheet-actions">
        <button class="btn-primary" type="button" data-hear="${song.id}">听完整的一首</button>
        ${res.stars < 3 ? `<button class="btn-secondary" type="button" data-song="${song.id}">再弹一次</button>` : ''}
        <button class="btn-ghost" type="button" data-list="1">回到歌单</button>
      </div>`;
    run = null;
    refocusSheet(songModal);
  }

  function hearSong(btn) {
    const id = btn.dataset.hear;
    const again = playingAll === id;
    const reset = () => songBody.querySelectorAll('[data-hear].is-playing').forEach((b) => {
      b.classList.remove('is-playing');
      b.textContent = b.dataset.label;
    });
    hush();
    reset();
    if (again) return;
    playingAll = id;
    btn.dataset.label = btn.textContent;
    btn.classList.add('is-playing');
    btn.textContent = '停';
    const song = loadSong(id);
    playNotes(song, song.phrases.flat(), () => {
      playingAll = '';
      reset();
    });
  }

  // 按下就响，不等手指抬起；键盘触发的 click 没有对应的 pointerdown
  songModal.addEventListener('pointerdown', (e) => {
    const key = e.target.closest('[data-key]');
    if (key) hit(Number(key.dataset.key));
  });
  songModal.addEventListener('click', (e) => {
    if (e.target.closest('[data-close-sheet]')) return close(songModal);
    const btn = e.target.closest('button');
    if (!btn) return undefined;
    if (btn.dataset.key) return e.detail === 0 ? hit(Number(btn.dataset.key)) : undefined;
    if (btn.dataset.song) return playSong(btn.dataset.song);
    if (btn.dataset.hear) return hearSong(btn);
    if (btn.dataset.list) return renderSongList();
    if (btn.dataset.replay && askReplay(run)) return listen(200);
    return undefined;
  });
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || !isOpen(songModal) || !run) return;
    const key = Number(e.key) - 1;
    if (Number.isInteger(key) && key >= 0 && key < run.song.keys.length) hit(key);
  });

  // ---- 橱窗陈列 ----
  let slotSel = 0;
  let shelfSel = 'hot';

  function renderDisplay() {
    const { display } = ctx.data();
    const theme = getDisplayTheme(ctx.today());
    const items = ctx.unlockedItems();
    const byId = new Map(items.map((it) => [it.id, it]));
    const slots = display.slots.map((id) => (byId.has(id) ? id : null));
    const now = scoreDisplay(slots, theme);
    const rank = getDisplayRank(now.score);
    const next = [...DISPLAY_RANKS].reverse().find((r) => r.min > now.score);
    const link = (a, b) => {
      const l = now.links.find((x) => x.a === a && x.b === b);
      return `<i class="show-link ${l ? `is-${l.type}` : ''}" ${l ? `title="${l.label}"` : ''}>${l ? signed(l.points) : ''}</i>`;
    };
    const cell = (i) => {
      const it = byId.get(slots[i]);
      return `<button class="show-slot ${i === slotSel ? 'is-selected' : ''} ${it && theme.match(it) ? 'is-themed' : ''}" type="button" data-k="slot${i}" data-slot="${i}" aria-pressed="${i === slotSel}" aria-label="第 ${i + 1} 格，${it ? it.name : '空'}">${it ? `${it.icon}<small>${it.name}</small>` : '<small>空</small>'}</button>`;
    };
    const grid = [0, 1, 2].map((r) => {
      const at = r * 3;
      const cells = `${cell(at)}${link(at, at + 1)}${cell(at + 1)}${link(at + 1, at + 2)}${cell(at + 2)}`;
      return r < 2 ? `${cells}${link(at, at + 3)}<i></i>${link(at + 1, at + 4)}<i></i>${link(at + 2, at + 5)}` : cells;
    }).join('');
    const gain = (id) => {
      const trial = [...slots];
      const from = trial.indexOf(id);
      if (from >= 0) trial[from] = trial[slotSel];
      trial[slotSel] = id;
      return scoreDisplay(trial, theme).score - now.score;
    };
    const chips = [
      ['tag', '同标签', now.parts.tag],
      ['combo', '套餐搭档', now.parts.combo],
      ['line', '整排整列', now.parts.line],
      ['theme', '今日主题', now.parts.theme],
      ['clash', '冷热相冲', now.parts.clash]
    ].filter(([, , v]) => v !== 0);

    const scroll = displayBody.querySelector('.show-picker')?.scrollTop || 0;
    redrawKeepingFocus(displayBody, () => {
      displayBody.innerHTML = `
        <div class="show-head">
          <p class="sheet-lead">${theme.icon} 今天路人「${theme.name}」，${theme.want}的商品每件 +${DISPLAY_POINTS.theme}。</p>
          <div class="show-score"><strong>${now.score}</strong><span><b>${rank.name}</b><small>${rank.tip ? `每单 +¥${rank.tip}` : '还没有加成'}${next ? `，再 ${next.min - now.score} 分 +¥${next.tip}` : '，已是最高档'}</small></span></div>
        </div>
        <div class="show-grid">${grid}</div>
        <div class="show-chips">${chips.map(([type, label, v]) => `<span class="is-${type}">${label} ${signed(v)}</span>`).join('')}</div>
        <div class="sheet-actions">
          <button class="btn-primary" type="button" data-k="auto" data-auto="1">一键摆放</button>
          <button class="btn-ghost" type="button" data-k="take" data-take="1" ${slots[slotSel] ? '' : 'disabled'}>撤下这一格</button>
          <button class="btn-ghost" type="button" data-k="wipe" data-wipe="1">全部撤下</button>
        </div>
        <div class="sheet-tabs" role="group" aria-label="货架">
          ${SHELVES.map((s) => `<button class="filter-chip ${shelfSel === s.id ? 'is-active' : ''}" type="button" data-k="shelf-${s.id}" data-shelf-pick="${s.id}">${s.label}</button>`).join('')}
        </div>
        <div class="show-picker" role="group" aria-label="放进第 ${slotSel + 1} 格">
          ${items.filter((it) => it.shelf === shelfSel).map((it) => {
            const here = slots[slotSel] === it.id;
            const g = here ? 0 : gain(it.id);
            return `<button class="show-item ${slots.includes(it.id) ? 'is-placed' : ''}" type="button" data-k="put-${it.id}" data-put="${it.id}" ${here ? 'disabled' : ''}><span>${it.name}</span><small class="${g > 0 ? 'is-up' : g < 0 ? 'is-down' : ''}">${here ? '在这格' : signed(g)}</small></button>`;
          }).join('')}
        </div>
        <ul class="night-rules">
          <li>相邻两件有共同标签 +${DISPLAY_POINTS.tag}，是黄金套餐搭档 +${DISPLAY_POINTS.combo}，热食挨着冷饮 −${-DISPLAY_POINTS.clash}。</li>
          <li>横排三件同一货架 +${DISPLAY_POINTS.line}；竖列三件各来自不同货架 +${DISPLAY_POINTS.line}。</li>
          <li>客人的心头好正好摆在橱窗里，那一单再 +¥${DISPLAY_LURE_TIP}。主题每天换。</li>
        </ul>`;
    });
    displayBody.querySelector('.show-picker').scrollTop = scroll;
  }

  function changeDisplay(mutate) {
    const { display } = ctx.data();
    const theme = getDisplayTheme(ctx.today());
    const before = getDisplayRank(scoreDisplay(display.slots, theme).score);
    mutate(display.slots);
    const { score } = scoreDisplay(display.slots, theme);
    display.best = Math.max(display.best, score);
    const after = getDisplayRank(score);
    if (after.tip > before.tip) {
      ctx.audio.playCraftChime();
      ctx.toast(`🪟 ${after.name}，每单小费 +¥${after.tip}`);
    } else {
      ctx.audio.playScanBeep();
    }
    settle();
    renderDisplay();
  }

  displayModal.addEventListener('click', (e) => {
    if (e.target.closest('[data-close-sheet]')) return close(displayModal);
    const btn = e.target.closest('button');
    if (!btn) return undefined;
    const d = btn.dataset;
    if (d.slot) {
      slotSel = Number(d.slot);
      const id = ctx.data().display.slots[slotSel];
      const item = ctx.unlockedItems().find((it) => it.id === id);
      if (item) shelfSel = item.shelf;
      return renderDisplay();
    }
    if (d.shelfPick) {
      shelfSel = d.shelfPick;
      return renderDisplay();
    }
    if (d.put) {
      return changeDisplay((slots) => {
        const from = slots.indexOf(d.put);
        if (from >= 0) slots[from] = slots[slotSel]; // 已经在橱窗里：两格对调
        slots[slotSel] = d.put;
        const empty = slots.indexOf(null);
        if (empty >= 0) slotSel = empty;
      });
    }
    if (d.take) return changeDisplay((slots) => { slots[slotSel] = null; });
    if (d.wipe) return changeDisplay((slots) => { slots.fill(null); slotSel = 0; });
    if (d.auto) {
      const best = arrangeDisplay(ctx.unlockedItems(), getDisplayTheme(ctx.today()));
      return changeDisplay((slots) => best.forEach((id, i) => { slots[i] = id; }));
    }
    return undefined;
  });

  function close(modal) {
    if (modal === songModal) {
      hush();
      run = null;
    }
    modal.classList.add('is-hidden');
    ctx.syncModals();
  }

  $('lostBtn').addEventListener('click', () => {
    if (practiceSeed && lostResult) practiceSeed = '';
    if (!practiceSeed) {
      const today = getTodayLost(ctx.data().lost, ctx.today());
      if (today[caseIdx] > 0 && today.includes(0)) caseIdx = today.indexOf(0);
    }
    renderLost();
    open(lostModal);
  });
  $('songBtn').addEventListener('click', () => {
    renderSongList();
    open(songModal);
  });
  $('displayBtn').addEventListener('click', () => {
    renderDisplay();
    open(displayModal);
  });

  return {
    modals: [lostModal, songModal, displayModal],
    close,
    sync() {
      const d = ctx.data();
      const today = getTodayLost(d.lost, ctx.today());
      const left = today.filter((s) => s === 0).length;
      setTile($('lostBtn'), '失物招领', left > 0 ? `${left} 案待解` : `今日 ${today[0] + today[1]}/6 星`, { ready: left > 0 });
      const songReady = d.songs.day !== ctx.today();
      setTile($('songBtn'), '深夜点歌', songReady ? getDailySong(ctx.today()).name : `学会 ${Object.keys(d.songs.stars).length}/${SONGS.length} 首`, { ready: songReady });
      const { score } = scoreDisplay(d.display.slots, getDisplayTheme(ctx.today()));
      const { tip } = getDisplayRank(score);
      setTile($('displayBtn'), '橱窗陈列', d.display.slots.some(Boolean) ? `${score} 分 · 每单 +¥${tip}` : '橱窗还空着', { ready: d.display.slots.every((s) => !s) });
    },
    // 图鉴概览里的战绩卡：[入口按钮, 图标, 名字, 主数据, 副数据]
    records() {
      const d = ctx.data();
      const stars = Object.values(d.songs.stars).reduce((n, v) => n + v, 0);
      return [
        ['lostBtn', '🔍', '失物招领', `结案 ${d.lost.solved} 件`, `故事 ${d.lost.stories.length}/${LOST_ITEMS.length}`],
        ['songBtn', '🎵', '深夜点歌', `学会 ${Object.keys(d.songs.stars).length}/${SONGS.length} 首`, `弹过 ${d.songs.plays} 次 · ${stars} 星`],
        ['displayBtn', '🪟', '橱窗陈列', d.display.best > 0 ? `最高 ${d.display.best} 分` : '还没摆过', getDisplayRank(d.display.best).name]
      ];
    }
  };
}
