// ============================================================================
// 「末班外送」「关东煮看火」「本周手账」的界面
// ============================================================================

import {
  DELIVERY_LEVELS,
  MAP_H,
  MAP_W,
  STAR_PAY,
  createDeliveryMap,
  getTodayStars,
  isRouteDone,
  moveRoute,
  rateRoute,
  settleDelivery,
  startRoute,
  stepCost,
  stepTo
} from './delivery.js?v=40';
import {
  COOK_GOOD,
  COOK_MAX,
  POT_PIECES,
  POT_RANKS,
  createPotGame,
  getPotFood,
  isPotDone,
  scoopPot,
  settlePot,
  tickPot
} from './simmer.js?v=40';
import { WEEKLY_CHEST, WEEKLY_PAY, WEEKLY_PICK, claimWeekly, getWeeklyProgress, rolloverWeekly } from './weekly.js?v=40';

const $ = (id) => document.getElementById(id);
const starText = (n) => '★'.repeat(n) + '☆'.repeat(3 - n);
const KEY_DIRS = {
  ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', s: 'down', a: 'left', d: 'right'
};
const GRADE_WORD = { perfect: '正好', fine: '凑合', raw: '还生', mushy: '煮散了' };

// 统一写法：图标 + 名字 + 一句状态
export function setTile(btn, name, status, flags = {}) {
  btn.querySelector('b').textContent = name;
  btn.querySelector('small').textContent = status;
  btn.classList.toggle('is-ready', Boolean(flags.ready));
  btn.classList.toggle('is-active', Boolean(flags.active));
}

export function createActivities(ctx) {
  const el = {
    deliveryModal: $('deliveryModal'),
    deliveryBody: $('deliveryModalBody'),
    deliveryBtn: $('deliveryBtn'),
    simmerModal: $('simmerModal'),
    simmerBody: $('simmerModalBody'),
    simmerBtn: $('simmerBtn'),
    weekly: $('weeklyStrip')
  };
  const isOpen = (modal) => !modal.classList.contains('is-hidden');
  const refocusSheet = (modal) => modal.querySelector('.receipt-modal-sheet').focus({ preventScroll: true });

  function announceAchievements() {
    const earned = ctx.claimAchievements();
    if (earned.length > 0) ctx.toast(`🏆 解锁成就「${earned[0].name}」，奖金 +¥${earned.length * 15}！`);
  }

  // ---- 末班外送 ----
  let level = 0;
  let practiceSeed = '';
  let map = null;
  let mapKey = '';
  let route = null;
  let history = [];
  let outcome = null;

  function loadMap() {
    const key = `${practiceSeed || ctx.today()}#${level}`;
    if (key !== mapKey) {
      map = createDeliveryMap(practiceSeed || ctx.today(), level);
      mapKey = key;
    }
    restartRoute();
  }

  function restartRoute() {
    route = startRoute(map);
    history = [];
    outcome = null;
  }

  function tryMove(dir) {
    if (outcome) return false;
    const next = moveRoute(map, route, dir);
    if (!next) return false;
    const delivered = next.done.length > route.done.length;
    history.push(route);
    route = next;
    if (delivered) {
      ctx.audio.playScanBeep();
      ctx.haptic(12);
    }
    if (isRouteDone(map, route)) {
      const stars = rateRoute(map, route);
      outcome = { stars, ...(practiceSeed ? { gained: 0, coins: 0 } : settleDelivery(ctx.data(), level, stars, ctx.today())) };
      ctx.audio.playCashRegister();
      if (!practiceSeed) {
        announceAchievements();
        ctx.save();
        ctx.refresh();
      }
    }
    return true;
  }

  // 点同一行或同一列的格子，会一路走过去
  function walkTo(target) {
    const dx = (target % MAP_W) - (route.at % MAP_W);
    const dy = Math.floor(target / MAP_W) - Math.floor(route.at / MAP_W);
    if ((dx === 0) === (dy === 0)) return false;
    const dir = dx ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up';
    for (let at = route.at; at !== target; at = stepTo(at, dir)) {
      if (!stepCost(map, at, dir)) return false;
    }
    while (route.at !== target && tryMove(dir)) { /* 逐格走 */ }
    return true;
  }

  function cellHTML(i) {
    const kind = map.cells[i];
    const parcel = map.parcels.includes(i);
    const done = route.done.includes(i);
    const here = route.at === i;
    const words = { wall: '楼房', puddle: '水洼', up: '向上单行', down: '向下单行', left: '向左单行', right: '向右单行', road: '路' };
    const label = here ? '你在这里' : parcel ? (done ? '已送达' : i === map.iceAt ? '冰淇淋急件' : '待送包裹') : i === map.start ? '便利店' : words[kind];
    const mark = here ? '🛵' : parcel ? (done ? '✓' : i === map.iceAt ? '🍦' : '📦') : i === map.start ? '🏪' : '';
    const cls = ['map-cell', `is-${kind}`, route.trail.includes(i) && 'is-trail', parcel && 'is-parcel', done && 'is-done', here && 'is-here'];
    return `<button class="${cls.filter(Boolean).join(' ')}" type="button" data-cell="${i}" aria-label="第 ${Math.floor(i / MAP_W) + 1} 行第 ${(i % MAP_W) + 1} 列，${label}" ${kind === 'wall' ? 'disabled' : ''}>${mark}</button>`;
  }

  function renderDelivery() {
    const stars = getTodayStars(ctx.data().delivery, ctx.today());
    const allDone = stars.every((s) => s > 0);
    const iceLeft = map.iceLimit - route.steps;
    const iceDone = route.done.includes(map.iceAt);
    el.deliveryBody.innerHTML = `
      <div class="map-tabs" role="group" aria-label="选择地图">
        ${DELIVERY_LEVELS.map((l, i) => `
          <button class="map-tab ${i === level ? 'is-active' : ''}" type="button" data-map-level="${i}" aria-pressed="${i === level}">
            <b>${l.name}</b><small>${practiceSeed ? '练习' : starText(stars[i])}</small>
          </button>`).join('')}
      </div>
      <p>把包裹全部送到，步数越少星越多。${DELIVERY_LEVELS.slice(0, level + 1).map((l) => l.rule).join('')}</p>
      <div class="map-status">
        <span>已走 <strong>${route.steps}</strong> 步</span>
        <span>满星 ≤ ${map.par} 步</span>
        ${map.iceLimit ? `<span class="${route.iceMelted ? 'is-bad' : ''}">🍦 ${iceDone && !route.iceMelted ? '准时送到' : route.iceMelted ? '已经化了' : `还剩 ${iceLeft} 步`}</span>` : ''}
        <span class="map-left">剩 ${map.parcels.length - route.done.length} 件</span>
      </div>
      <div class="map-grid" style="--cols:${MAP_W}">
        ${Array.from({ length: MAP_W * MAP_H }, (_, i) => cellHTML(i)).join('')}
      </div>
      ${outcome ? `
        <div class="map-result">
          <span class="map-stars" aria-label="${outcome.stars} 颗星">${starText(outcome.stars)}</span>
          <p>${outcome.stars === 3
            ? '一步都没有多走。'
            : route.iceMelted
              ? '冰淇淋化了一点，先送它试试。'
              : `比最短路线多了 ${route.steps - map.par} 步。`}${outcome.coins > 0 ? ` 跑腿费 <strong>+¥${outcome.coins}</strong>` : ''}${outcome.perfectDay ? '，三张地图全满星，再送你秘制高汤 ×2！' : ''}</p>
        </div>` : ''}
      <div class="sheet-actions">
        ${outcome && level < 2 ? '<button class="btn-primary" type="button" data-map-next="1">送下一张</button>' : ''}
        ${outcome ? '' : `<button class="btn-secondary" type="button" data-map-undo="1" ${history.length === 0 ? 'disabled' : ''}>退一步</button>`}
        <button class="btn-ghost" type="button" data-map-restart="1" ${history.length === 0 ? 'disabled' : ''}>重新出发</button>
        ${allDone || practiceSeed ? `<button class="btn-ghost" type="button" data-map-practice="1">${practiceSeed ? '换一张练习' : '随机练习'}</button>` : ''}
        ${practiceSeed ? '<button class="btn-ghost" type="button" data-map-today="1">回到今天的地图</button>' : ''}
      </div>
      <p class="sheet-note">点相邻的路，或同一条直路上的格子。<span class="kbd-hint">键盘用方向键，Z 退一步。</span>${practiceSeed ? '练习不计星。' : `每多拿 1 颗星 +¥${STAR_PAY}，可以反复重送，每天换新地图。`}</p>
    `;
  }

  function redrawDelivery() {
    renderDelivery();
    refocusSheet(el.deliveryModal);
  }

  function openDelivery() {
    practiceSeed = '';
    const stars = getTodayStars(ctx.data().delivery, ctx.today());
    const next = stars.findIndex((s) => s === 0);
    level = next >= 0 ? next : Math.max(0, stars.findIndex((s) => s < 3));
    loadMap();
    renderDelivery();
    el.deliveryModal.classList.remove('is-hidden');
    ctx.syncModals();
  }

  function undoMove() {
    if (outcome || history.length === 0) return;
    route = history.pop();
    redrawDelivery();
  }

  el.deliveryModal.addEventListener('click', (e) => {
    if (e.target.closest('[data-close-sheet]')) return close(el.deliveryModal);
    const btn = e.target.closest('button');
    if (!btn) return undefined;
    const { dataset } = btn;
    if (dataset.cell) {
      if (outcome || !walkTo(Number(dataset.cell))) return undefined;
    } else if (dataset.mapLevel) {
      level = Number(dataset.mapLevel);
      loadMap();
    } else if (dataset.mapNext) {
      level += 1;
      loadMap();
    } else if (dataset.mapUndo) {
      return undoMove();
    } else if (dataset.mapRestart) {
      restartRoute();
    } else if (dataset.mapPractice) {
      practiceSeed = `practice-${Math.random()}`;
      loadMap();
    } else if (dataset.mapToday) {
      practiceSeed = '';
      loadMap();
    } else {
      return undefined;
    }
    redrawDelivery();
    return undefined;
  });

  // ---- 关东煮看火 ----
  let pot = null;
  let potRaf = null;
  let potLast = 0;

  function stopPot() {
    if (potRaf) cancelAnimationFrame(potRaf);
    potRaf = null;
    pot = null;
  }

  function renderPotIntro() {
    const s = ctx.data().simmer;
    const paid = s.day === ctx.today();
    el.simmerBody.innerHTML = `
      <p class="sheet-lead">六格汤锅同时在煮，圆环走到绿色那一段时点一下，把它捞起来。</p>
      <ul class="night-rules">
        <li>一锅 ${POT_PIECES} 块，二十多秒，越往后火越旺。</li>
        <li>正好 3 分；连着 3 块正好，之后每块多 1 分。</li>
        <li>早一点或晚一点还能得 1 分，煮散了就没有分。</li>
      </ul>
      <div class="sheet-actions"><button class="btn-primary" type="button" data-pot-start="1">开火</button></div>
      <div class="night-ranks pot-ranks">
        ${POT_RANKS.map((r) => `<span><b>${r.name}</b>${r.min > 0 ? `${r.min} 分` : '煮完'} · ¥${r.reward}${r.dashi ? `<small>秘制高汤 ×${r.dashi}</small>` : ''}</span>`).join('')}
      </div>
      <p class="sheet-note">${paid ? '今天的头锅奖励已经领过，再煮可得三成零钱。' : '每天头一锅拿全额奖励。'}${s.runs > 0 ? `最高 ${s.bestScore} 分，最长连续 ${s.bestCombo} 块正好。` : ''}<span class="kbd-hint">键盘可按 1~6。</span></p>
    `;
  }

  function startPot() {
    pot = createPotGame();
    potLast = 0;
    el.simmerBody.innerHTML = `
      <div class="pot-hud" aria-live="off"><span>得分 <strong id="potScore">0</strong></span><span id="potCombo"></span><span>还剩 <strong id="potLeft">${POT_PIECES}</strong> 块</span></div>
      <div class="pot" style="--good-from:${(COOK_GOOD[0] / COOK_MAX).toFixed(4)}turn;--good-to:${(COOK_GOOD[1] / COOK_MAX).toFixed(4)}turn">
        ${pot.slots.map((_, i) => `
          <button class="pot-slot" type="button" data-slot="${i}" aria-label="第 ${i + 1} 格">
            <span class="pot-ring"></span><span class="pot-food"></span><span class="pot-pop" aria-hidden="true"></span><kbd>${i + 1}</kbd>
          </button>`).join('')}
      </div>
      <p class="sheet-note">绿色一段是正好的火候。</p>
    `;
    potRaf = requestAnimationFrame(potFrame);
  }

  const slotEl = (i) => el.simmerBody.querySelector(`[data-slot="${i}"]`);

  function showScoop(res) {
    if (!res) return;
    const node = slotEl(res.slot);
    const pop = node.querySelector('.pot-pop');
    pop.textContent = res.points > 0 ? `${GRADE_WORD[res.grade]} +${res.points}` : GRADE_WORD[res.grade];
    pop.className = `pot-pop is-${res.grade}`;
    pop.style.animation = 'none';
    void pop.offsetWidth;
    pop.style.animation = '';
    $('potScore').textContent = pot.score;
    $('potLeft').textContent = POT_PIECES - pot.finished;
    $('potCombo').textContent = pot.combo >= 2 ? `连续 ${pot.combo} 块正好` : '';
    if (res.grade === 'perfect') {
      ctx.audio.playScanBeep();
      ctx.haptic(10);
    }
  }

  function potFrame(ts) {
    const dt = potLast ? Math.min(0.1, (ts - potLast) / 1000) : 0;
    potLast = ts;
    tickPot(pot, dt).forEach(showScoop);
    pot.slots.forEach((piece, i) => {
      const node = slotEl(i);
      const id = piece?.food || '';
      if (node.dataset.food !== id) {
        node.dataset.food = id;
        node.querySelector('.pot-food').innerHTML = piece ? getPotFood(id).icon : '';
        node.setAttribute('aria-label', piece ? `第 ${i + 1} 格，${getPotFood(id).name}` : `第 ${i + 1} 格，空`);
      }
      node.style.setProperty('--cook', piece ? `${(piece.cook / COOK_MAX).toFixed(4)}turn` : '0turn');
    });
    if (isPotDone(pot)) return finishPot();
    potRaf = requestAnimationFrame(potFrame);
    return undefined;
  }

  function finishPot() {
    const game = pot;
    stopPot();
    const res = settlePot(ctx.data(), game, ctx.today());
    announceAchievements();
    ctx.save();
    ctx.refresh();
    ctx.audio.playCraftChime();
    el.simmerBody.innerHTML = `
      <div class="pot-result">
        <p class="night-result-score"><strong>${game.score}</strong> 分${res.isRecord ? '<em>新纪录</em>' : ''}</p>
        <h3>${res.rank.name}</h3>
        <p>${res.rank.line}</p>
        <p class="sheet-note">${POT_PIECES} 块里有 ${game.perfects} 块正好，最长连续 ${game.bestCombo} 块。</p>
      </div>
      <p class="sheet-lead">奖励：¥${res.reward}${res.dashi ? `、秘制高汤 ×${res.dashi}（接下来的订单小费加成）` : ''}</p>
      <div class="sheet-actions">
        <button class="btn-primary" type="button" data-pot-start="1">再煮一锅</button>
        <button class="btn-ghost" type="button" data-close-sheet="1">端给客人</button>
      </div>
    `;
    refocusSheet(el.simmerModal);
  }

  function openSimmer() {
    renderPotIntro();
    el.simmerModal.classList.remove('is-hidden');
    ctx.syncModals();
  }

  // 按下就算捞，不等手指抬起；键盘回车触发的 click 没有对应的 pointerdown
  el.simmerModal.addEventListener('pointerdown', (e) => {
    const slot = e.target.closest('[data-slot]');
    if (slot && pot) showScoop(scoopPot(pot, Number(slot.dataset.slot)));
  });
  el.simmerModal.addEventListener('click', (e) => {
    if (e.target.closest('[data-close-sheet]')) return close(el.simmerModal);
    const btn = e.target.closest('button');
    if (btn?.dataset.potStart) startPot();
    else if (btn?.dataset.slot && pot && e.detail === 0) showScoop(scoopPot(pot, Number(btn.dataset.slot)));
    return undefined;
  });

  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (isOpen(el.deliveryModal)) {
      if (KEY_DIRS[key]) {
        e.preventDefault();
        if (tryMove(KEY_DIRS[key])) redrawDelivery();
      } else if (key === 'z') {
        undoMove();
      }
    } else if (isOpen(el.simmerModal) && pot && !e.repeat && /^[1-6]$/.test(key)) {
      showScoop(scoopPot(pot, Number(key) - 1));
    }
  });

  // ---- 本周手账 ----
  const GO = { night: 'nightShiftBtn', delivery: 'deliveryBtn', simmer: 'simmerBtn', patrol: 'catBtn', focus: 'tabFocus', lost: 'lostBtn', song: 'songBtn' };

  function renderWeekly() {
    const goals = getWeeklyProgress(ctx.data());
    const [y, m, d] = ctx.today().split('-').map(Number);
    const daysLeft = 7 - ((new Date(y, m - 1, d).getDay() + 6) % 7);
    el.weekly.innerHTML = `
      <span class="weekly-head">📒 本周手账 <b>${goals.filter((g) => g.claimed).length}/${WEEKLY_PICK}</b><small>还剩 ${daysLeft} 天 · 全部完成再得 ¥${WEEKLY_CHEST} 与补给</small></span>
      ${goals.map((g) => {
        const text = `${g.label} ${g.value}/${g.target} ${g.unit}`;
        if (g.claimed) return `<span class="task-pill is-done">✓ ${g.label}</span>`;
        if (g.done) return `<button class="task-pill weekly-goal is-claim" type="button" data-weekly="${g.id}">${g.label}完成，领 ¥${WEEKLY_PAY}</button>`;
        const fill = `style="--fill:${Math.round((g.value / g.target) * 100)}%"`;
        return GO[g.id]
          ? `<button class="task-pill weekly-goal" type="button" data-go="${GO[g.id]}" ${fill}>${text}</button>`
          : `<span class="task-pill weekly-goal" ${fill}>${text}</span>`;
      }).join('')}
    `;
  }

  el.weekly.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (btn?.dataset.go) return $(btn.dataset.go).click();
    if (!btn?.dataset.weekly) return undefined;
    const res = claimWeekly(ctx.data(), btn.dataset.weekly);
    if (!res) return undefined;
    ctx.audio.playCashRegister();
    ctx.toast(res.chest
      ? `📒 本周手账全部完成！+¥${WEEKLY_PAY + WEEKLY_CHEST}，另得祈愿风铃 ×1、暖光礼袋 ×2`
      : `📒 「${res.goal.label}」完成，+¥${WEEKLY_PAY}`);
    announceAchievements();
    ctx.save();
    return ctx.refresh();
  });

  function close(modal) {
    if (modal === el.simmerModal) stopPot();
    modal.classList.add('is-hidden');
    ctx.syncModals();
  }

  el.deliveryBtn.addEventListener('click', openDelivery);
  el.simmerBtn.addEventListener('click', openSimmer);

  return {
    close,
    rollover() {
      if (rolloverWeekly(ctx.data(), ctx.today())) ctx.save();
    },
    sync() {
      const stars = getTodayStars(ctx.data().delivery, ctx.today());
      const total = stars.reduce((n, s) => n + s, 0);
      setTile(el.deliveryBtn, '末班外送', total > 0 ? `今日 ${total}/9 星` : '3 张新地图', { ready: stars.some((s) => s === 0) });
      const s = ctx.data().simmer;
      const cooked = s.day === ctx.today();
      setTile(el.simmerBtn, '关东煮看火', cooked ? `最高 ${s.bestScore} 分` : '头锅奖励待领', { ready: !cooked });
      renderWeekly();
    }
  };
}
