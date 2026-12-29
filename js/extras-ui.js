// ============================================================================
// 「今夜营业」与「店猫小满」的界面：弹窗、橱窗计分条、柜台上的猫
// ============================================================================

import {
  NIGHT_GUESTS,
  NIGHT_RANKS,
  NIGHT_THEMES,
  NIGHT_UNLOCK_SERVED,
  drawNightChallenge,
  finishNightRun,
  getNightChallenge,
  getNightPerk,
  getNightTheme,
  getTodayNightTheme,
  isNightOver,
  pickNightPerk,
  recordNightOrder,
  scoreNightOrder,
  startNightRun
} from './night.js?v=40';
import {
  CAT_FINDS,
  CAT_NAME,
  CAT_ROUTES,
  CAT_TREATS,
  collectPatrol,
  feedCat,
  getCatLevel,
  getCatStatus,
  getCatToday,
  getPatrolMinutes,
  petCat,
  startPatrol
} from './cat.js?v=40';

import { setTile } from './activities-ui.js?v=40';

const $ = (id) => document.getElementById(id);
const MATCH_WORD = { perfect: '绝配', warm: '合意', curious: '意外' };

// ctx: { data, save, toast, audio, haptic, today, refresh, invite, syncModals, claimAchievements, addReceipt }
export function createExtras(ctx) {
  const el = {
    nightModal: $('nightModal'),
    nightTitle: $('nightModalTitle'),
    nightBody: $('nightModalBody'),
    nightBtn: $('nightShiftBtn'),
    idleNightBtn: $('idleNightBtn'),
    nightHud: $('nightHud'),
    catModal: $('catModal'),
    catBody: $('catModalBody'),
    catBtn: $('catBtn'),
    catSprite: $('shopCat'),
    catBubble: $('shopCatBubble')
  };
  let catLine = '';
  let catHaul = null;
  let bubbleTimer = null;

  const night = () => ctx.data().night;
  const cat = () => ctx.data().cat;

  function open(modal) {
    modal.classList.remove('is-hidden');
    ctx.syncModals();
  }
  function closeNight() {
    el.nightModal.classList.add('is-hidden');
    ctx.syncModals();
  }
  function closeCat() {
    el.catModal.classList.add('is-hidden');
    ctx.syncModals();
  }

  // ---- 今夜营业 ----
  const unlockLeft = () => Math.max(0, NIGHT_UNLOCK_SERVED - (ctx.data().servedCount || 0));

  function syncNight() {
    const { run } = night();
    const left = unlockLeft();
    const theme = run ? getNightTheme(run.themeId) : getTodayNightTheme(ctx.today());
    const freshToday = night().lastRewardDate !== ctx.today();
    const status = run ? `第 ${Math.min(run.log.length + 1, NIGHT_GUESTS)}/${NIGHT_GUESTS} 位客人` : left > 0 ? `再接待 ${left} 位开放` : theme.name;
    setTile(el.nightBtn, '今夜营业', status, { ready: !run && left === 0 && freshToday, active: Boolean(run) });
    el.idleNightBtn.classList.toggle('is-hidden', left > 0);
    el.idleNightBtn.textContent = run ? `继续今夜营业 ${run.log.length}/${NIGHT_GUESTS}` : `挑战今夜营业 · ${theme.name}`;
  }

  // 顶部计分条；order 为当前托盘的预估，没有客人时传 null
  function renderHud(order) {
    const { run } = night();
    el.nightHud.classList.toggle('is-hidden', !run);
    if (!run) return;
    const theme = getNightTheme(run.themeId);
    const challenge = getNightChallenge(run.challengeId);
    const preview = order && order.items.length > 0 ? scoreNightOrder(run, order) : null;
    el.nightHud.innerHTML = `
      <span class="night-hud-theme" title="${theme.rule}">${theme.icon} ${theme.name}<small>${theme.rule}</small></span>
      <span class="night-hud-dots" aria-label="第 ${Math.min(run.log.length + 1, NIGHT_GUESTS)} 位，共 ${NIGHT_GUESTS} 位">
        ${Array.from({ length: NIGHT_GUESTS }, (_, i) => `<i class="${run.log[i] ? `is-${run.log[i].match}` : i === run.log.length ? 'is-now' : ''}"></i>`).join('')}
      </span>
      ${challenge
        ? `<span class="night-hud-quiz ${preview?.challengeMet ? 'is-met' : ''}">${preview?.challengeMet ? '✓' : '考题'} ${challenge.label}<b>+20</b></span>`
        : ''}
      <span class="night-hud-score"><strong>${run.score}</strong> 分</span>
    `;
  }

  function stampRow() {
    const { stamps } = night();
    return `
      <div class="night-stamps">
        ${NIGHT_THEMES.map((t) => `
          <span class="night-stamp ${stamps[t.id] ? `rank-${stamps[t.id]}` : ''}" title="${t.name}：${t.rule}">
            <b>${stamps[t.id] || '–'}</b><small>${t.icon} ${t.name}</small>
          </span>`).join('')}
      </div>`;
  }

  function renderDraft() {
    const { run } = night();
    el.nightTitle.textContent = '挑一张店长灵感';
    el.nightBody.innerHTML = `
      <p class="sheet-lead">${run.log.length === 0 ? '开门前先定个路数。' : `已经接待 ${run.log.length} 位，歇口气再选一张。`}效果持续到今夜打烊，可以叠加。</p>
      <div class="perk-grid">
        ${run.draft.map((id) => {
          const p = getNightPerk(id);
          return `
            <button class="perk-card" type="button" data-night-perk="${id}">
              <span class="perk-icon" aria-hidden="true">${p.icon}</span>
              <span class="perk-name">${p.name}</span>
              <span class="perk-desc">${p.desc}</span>
            </button>`;
        }).join('')}
      </div>
      ${run.perks.length > 0 ? `<p class="perk-owned">手里已有：${run.perks.map((id) => `${getNightPerk(id).icon} ${getNightPerk(id).name}`).join('、')}</p>` : ''}
    `;
  }

  function renderIntro() {
    const { run, runs, bestScore, lastRewardDate } = night();
    const theme = run ? getNightTheme(run.themeId) : getTodayNightTheme(ctx.today());
    const left = unlockLeft();
    const paid = lastRewardDate === ctx.today();
    el.nightTitle.textContent = '🌃 今夜营业';
    el.nightBody.innerHTML = `
      <div class="night-poster">
        <span class="night-poster-icon" aria-hidden="true">${theme.icon}</span>
        <div>
          <h3>${theme.name}</h3>
          <p>${theme.desc}</p>
          <p class="night-poster-rule">${theme.rule}</p>
        </div>
      </div>
      ${run ? `
        <p class="sheet-lead">进行到第 ${run.log.length + 1} 位客人，目前 <strong>${run.score}</strong> 分。</p>
        ${run.perks.length > 0 ? `<p class="perk-owned">手里已有：${run.perks.map((id) => `${getNightPerk(id).icon} ${getNightPerk(id).name}（${getNightPerk(id).desc}）`).join('、')}</p>` : ''}
        <div class="sheet-actions">
          <button class="btn-primary" type="button" data-night-continue="1">继续营业</button>
          <button class="btn-ghost" type="button" data-night-quit="1">提前打烊</button>
        </div>
      ` : `
        <ul class="night-rules">
          <li>接待 ${NIGHT_GUESTS} 位客人，每位附带一道小考题，答对 +20 分。</li>
          <li>开门前、第 3 位和第 6 位之后，各挑一张店长灵感。</li>
          <li>猜中心意是底分，加热、加冰、打包、套餐都能加分。</li>
        </ul>
        <div class="sheet-actions">
          <button class="btn-primary" type="button" data-night-start="1" ${left > 0 ? 'disabled' : ''}>${left > 0 ? `再接待 ${left} 位客人后开放` : '开门营业'}</button>
        </div>
        <p class="sheet-note">${paid ? '今天的全额奖励已经领过，再玩可得三成零钱，也能刷新印章。' : '每天第一次打烊可领全额奖励。'}</p>
      `}
      <div class="night-ranks">
        ${NIGHT_RANKS.map((r) => `<span class="rank-${r.id}"><b>${r.id}</b>${r.min > 0 ? `${r.min} 分` : '完成'} · ¥${r.reward}${r.supplyText ? `<small>${r.supplyText}</small>` : ''}</span>`).join('')}
      </div>
      <div class="sheet-section-head"><span>主题印章</span><span>${runs > 0 ? `营业 ${runs} 夜 · 最高 ${bestScore} 分` : '每天换一个主题'}</span></div>
      ${stampRow()}
    `;
  }

  function renderResult(res) {
    const top = Math.max(...res.run.log.map((e) => e.score), 1);
    el.nightTitle.textContent = `${res.theme.icon} ${res.theme.name} · 打烊`;
    el.nightBody.innerHTML = `
      <div class="night-result">
        <span class="night-rank rank-${res.rank.id}">${res.rank.id}</span>
        <div>
          <p class="night-result-score"><strong>${res.run.score}</strong> 分${res.isRecord ? '<em>新纪录</em>' : ''}</p>
          <p>${res.rank.line}</p>
        </div>
      </div>
      <div class="night-bars">
        ${res.run.log.map((e, i) => `
          <div class="night-bar" title="第 ${i + 1} 位：${MATCH_WORD[e.match]}，${e.score} 分">
            <span>${e.score}</span>
            <i class="is-${e.match}" style="height:${Math.max(6, Math.round((e.score / top) * 64))}px"></i>
            <small>${e.quiz ? '✓' : '·'}</small>
          </div>`).join('')}
      </div>
      <p class="sheet-note">✓ 表示答对了小考题。今夜营收 ¥${res.run.revenue}。</p>
      <p class="sheet-lead">奖励：¥${res.reward}${res.firstToday && res.rank.supplyText ? `、${res.rank.supplyText}` : ''}${res.newStamp ? `，盖下「${res.theme.name}」${res.rank.id} 级印章` : ''}</p>
      <div class="sheet-actions">
        <button class="btn-primary" type="button" data-night-close="1">收好奖励</button>
        <button class="btn-secondary" type="button" data-night-start="1">再开一夜</button>
      </div>
    `;
  }

  function openNight() {
    if (night().run?.draft.length > 0) renderDraft();
    else renderIntro();
    open(el.nightModal);
  }

  // inviteCustomer 的闸门：该抽卡或该结算时先处理，返回 true 表示先别迎客
  function nightGate() {
    const { run } = night();
    if (!run) return false;
    if (isNightOver(night())) {
      const res = finishNightRun(ctx.data(), ctx.today());
      ctx.addReceipt({
        type: 'night',
        itemName: `${res.theme.icon} ${res.theme.name}`,
        lineItems: [
          { name: '今夜主题', priceText: `${res.theme.icon} ${res.theme.name}` },
          { name: '接待客人', priceText: `${NIGHT_GUESTS} 位` },
          { name: '答对考题', priceText: `${res.run.log.filter((e) => e.quiz).length} 道` },
          { name: '今夜营收', priceText: `¥${res.run.revenue}` }
        ],
        bonusText: `+¥${res.reward} (打烊奖励)`,
        matchLabel: `${res.rank.id} 级`,
        priceText: `${res.run.score} 分`
      });
      const earned = ctx.claimAchievements();
      ctx.save();
      ctx.audio.playAchievementChime();
      renderResult(res);
      open(el.nightModal);
      ctx.refresh();
      if (earned.length > 0) ctx.toast(`🏆 解锁成就「${earned[0].name}」，奖金 +¥${earned.length * 15}！`);
      return true;
    }
    if (run.draft.length > 0) {
      renderDraft();
      open(el.nightModal);
      return true;
    }
    return false;
  }

  el.nightModal.addEventListener('click', (e) => {
    if (e.target.closest('[data-close-sheet]')) return closeNight();
    const btn = e.target.closest('button');
    if (!btn) return undefined;
    if (btn.dataset.nightStart) {
      startNightRun(night(), ctx.today());
      ctx.save();
      ctx.audio.playEventChime();
      renderDraft();
      ctx.refresh();
    } else if (btn.dataset.nightPerk) {
      if (!pickNightPerk(night(), btn.dataset.nightPerk)) return undefined;
      ctx.save();
      ctx.audio.playCraftChime();
      ctx.haptic(10);
      closeNight();
      ctx.invite();
    } else if (btn.dataset.nightContinue) {
      closeNight();
      ctx.invite();
    } else if (btn.dataset.nightQuit) {
      if (!btn.dataset.armed) {
        btn.dataset.armed = '1';
        btn.textContent = '再点一次，放弃今夜得分';
        return undefined;
      }
      night().run = null;
      ctx.save();
      closeNight();
      ctx.refresh();
      ctx.toast('今夜提前打烊，得分不计。随时可以重新开门。');
    } else if (btn.dataset.nightClose) {
      closeNight();
    }
    return undefined;
  });
  el.nightBtn.addEventListener('click', openNight);
  el.idleNightBtn.addEventListener('click', openNight);
  el.nightHud.addEventListener('click', openNight);

  // ---- 店猫小满 ----
  const minutesText = (ms) => {
    const m = Math.ceil(ms / 60000);
    return m >= 60 ? `${Math.floor(m / 60)} 小时 ${m % 60} 分` : `${m} 分钟`;
  };

  function sayBubble(text) {
    el.catBubble.textContent = text;
    el.catBubble.classList.remove('is-hidden');
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(syncCat, 2200);
  }

  function syncCat() {
    const status = getCatStatus(cat());
    const { mealsLeft } = getCatToday(cat(), ctx.today());
    clearTimeout(bubbleTimer);
    el.catSprite.dataset.mode = status.mode;
    const line = status.mode === 'back'
      ? '回来了，看看收获'
      : status.mode === 'away' ? `巡逻中，${minutesText(status.msLeft)}` : mealsLeft > 0 ? '在店里，可以喂食' : '在店里打盹';
    setTile(el.catBtn, `店猫${CAT_NAME}`, line, { ready: status.mode === 'back' });
    el.catSprite.setAttribute('aria-label', `店猫${CAT_NAME}，${line}`);
    const hint = status.mode === 'back' ? '🎁' : status.mode === 'home' && mealsLeft === 3 ? '饿了' : '';
    el.catBubble.textContent = hint;
    el.catBubble.classList.toggle('is-hidden', !hint);
    if (!el.catModal.classList.contains('is-hidden') && status.mode !== 'home') renderCat();
  }

  function renderCat() {
    const c = cat();
    const status = getCatStatus(c);
    const { current, next, progress } = getCatLevel(c);
    const { petsLeft, mealsLeft } = getCatToday(c, ctx.today());
    const home = status.mode === 'home';
    const balance = ctx.data().balance || 0;

    let scene;
    if (catHaul) {
      scene = `
        <div class="cat-haul">
          <p>${CAT_NAME}从「${catHaul.route.name}」回来了，带回 <strong>¥${catHaul.coins}</strong> 零钱。</p>
          ${catHaul.find ? `<div class="cat-find is-new"><span aria-hidden="true">${catHaul.find.icon}</span><div><h4>${catHaul.find.name}</h4><p>${catHaul.find.story}</p></div></div>` : '<p class="sheet-note">这趟没有新见闻，不过心情不错。</p>'}
        </div>`;
    } else if (status.mode === 'back') {
      scene = `<button class="btn-primary btn-full" type="button" data-cat-collect="1">开门迎接${CAT_NAME}，看看带回了什么</button>`;
    } else if (status.mode === 'away') {
      scene = `
        <div class="cat-away">
          <p>${status.route.icon} 正在「${status.route.name}」巡逻，还有 ${minutesText(status.msLeft)}。关掉页面也会继续走。</p>
          <div class="cat-meter"><i style="width:${status.progress}%"></i></div>
        </div>`;
    } else {
      scene = `<p class="cat-line">${catLine || `${CAT_NAME}蹲在收银台边，尾巴一下一下拍着木头。`}</p>`;
    }

    el.catBody.innerHTML = `
      <div class="cat-head">
        <div class="cat-portrait" data-mode="${catHaul ? 'home' : status.mode}">${el.catSprite.querySelector('svg').outerHTML}</div>
        <div class="cat-status">
          <h3>${CAT_NAME}<small>Lv.${current.level} ${current.title}</small></h3>
          <div class="cat-meter" title="亲近度 ${c.affection}"><i style="width:${progress}%"></i></div>
          <p>${current.perk}</p>
          <p class="sheet-note">${next ? `再积累 ${next.min - c.affection} 点亲近：${next.perk}` : '已经是形影不离的店猫了'}</p>
        </div>
      </div>
      ${scene}
      <div class="sheet-section-head"><span>照顾</span><span>今日还能摸 ${petsLeft} 次、喂 ${mealsLeft} 顿</span></div>
      <div class="cat-options">
        <button class="cat-option" type="button" data-cat-pet="1" ${home ? '' : 'disabled'}><b>🤚 摸摸头</b><small>${petsLeft > 0 ? '亲近 +1' : '今天摸够了，但它不介意'}</small></button>
        ${CAT_TREATS.map((t) => `<button class="cat-option" type="button" data-cat-feed="${t.id}" ${home && mealsLeft > 0 && balance >= t.price ? '' : 'disabled'}><b>${t.icon} ${t.name}</b><small>¥${t.price} · 亲近 +${t.affection}</small></button>`).join('')}
      </div>
      <div class="sheet-section-head"><span>出门巡逻</span><span>安静值班每满 10 分钟，亲近 +1（单次最多 3）</span></div>
      <div class="cat-options is-routes">
        ${CAT_ROUTES.map((r) => {
          const seen = CAT_FINDS.filter((f) => f.route === r.id && c.finds.includes(f.id)).length;
          return `<button class="cat-option" type="button" data-cat-route="${r.id}" ${home ? '' : 'disabled'}><b>${r.icon} ${r.name}</b><small>${getPatrolMinutes(c, r)} 分钟 · ¥${r.coins[0]}~${r.coins[1]}</small><small>${r.desc} · 见闻 ${seen}/4</small></button>`;
        }).join('')}
      </div>
      <div class="sheet-section-head"><span>街角见闻</span><span>${c.finds.length} / ${CAT_FINDS.length}</span></div>
      <div class="cat-finds">
        ${CAT_FINDS.map((f) => (c.finds.includes(f.id)
          ? `<div class="cat-find"><span aria-hidden="true">${f.icon}</span><div><h4>${f.name}</h4><p>${f.story}</p></div></div>`
          : `<div class="cat-find is-locked"><span aria-hidden="true">?</span><div><h4>还没遇见</h4><p>去「${CAT_ROUTES.find((r) => r.id === f.route).name}」碰碰运气</p></div></div>`)).join('')}
      </div>
    `;
  }

  function openCat() {
    catLine = '';
    catHaul = null;
    renderCat();
    open(el.catModal);
  }

  function afterCatChange() {
    const earned = ctx.claimAchievements();
    ctx.save();
    ctx.refresh();
    renderCat();
    if (earned.length > 0) ctx.toast(`🏆 解锁成就「${earned[0].name}」，奖金 +¥${earned.length * 15}！`);
  }

  el.catModal.addEventListener('click', (e) => {
    if (e.target.closest('[data-close-sheet]')) return closeCat();
    const btn = e.target.closest('button');
    if (!btn) return undefined;
    const levelBefore = getCatLevel(cat()).current.level;
    if (btn.dataset.catPet) {
      const res = petCat(cat(), ctx.today());
      if (!res.ok) return ctx.toast(res.reason);
      catLine = res.gained
        ? ['小满眯起眼睛，喉咙里咕噜咕噜地响。', '它用头顶了顶你的手心，示意不要停。', '小满翻了个身，又装作什么都没发生。'][cat().pets % 3]
        : '小满甩了甩尾巴：差不多行了。';
      ctx.audio.playLuckyCatChime();
      ctx.haptic(8);
    } else if (btn.dataset.catFeed) {
      const res = feedCat(ctx.data(), btn.dataset.catFeed, ctx.today());
      if (!res.ok) return ctx.toast(res.reason);
      catLine = res.treat.reply;
      ctx.audio.playLuckyCatChime();
    } else if (btn.dataset.catRoute) {
      const res = startPatrol(cat(), btn.dataset.catRoute);
      if (!res.ok) return undefined;
      ctx.audio.playDoorChime();
      ctx.toast(`${CAT_NAME}钻出门缝，往「${res.route.name}」去了，约 ${res.minutes} 分钟后回来。`);
    } else if (btn.dataset.catCollect) {
      catHaul = collectPatrol(ctx.data());
      if (!catHaul) return undefined;
      ctx.audio.playLuckyBagChime();
    } else {
      return undefined;
    }
    if (!btn.dataset.catCollect) catHaul = null;
    afterCatChange();
    const levelNow = getCatLevel(cat()).current;
    if (levelNow.level > levelBefore) ctx.toast(`🐈 ${CAT_NAME}升到 Lv.${levelNow.level}「${levelNow.title}」：${levelNow.perk}`);
    return undefined;
  });
  el.catBtn.addEventListener('click', openCat);
  $('playRecords').addEventListener('click', (e) => {
    const card = e.target.closest('[data-go]');
    if (card) $(card.dataset.go).click();
  });
  el.catSprite.addEventListener('click', openCat);

  return {
    sync() {
      syncNight();
      syncCat();
    },
    syncCat,
    renderHud,
    nightGate,
    closeNight,
    closeCat,
    catCheer: () => {
      if (getCatStatus(cat()).mode === 'home') sayBubble('♥');
    },
    drawChallenge(perfectItems, unlockedItems, priceOf) {
      const { run } = night();
      if (run) drawNightChallenge(run, perfectItems, unlockedItems, priceOf);
    },
    scoreOrder: (order) => (night().run ? scoreNightOrder(night().run, order) : null),
    recordOrder(order, result, total) {
      recordNightOrder(night(), order, result, total);
    },
    // 图鉴概览里的玩法战绩
    renderRecords(target, more = []) {
      const d = ctx.data();
      const stamps = Object.keys(d.night.stamps).length;
      const rows = [
        ['nightShiftBtn', '🌃', '今夜营业', d.night.runs > 0 ? `最高 ${d.night.bestScore} 分` : '还没开过', `${d.night.runs} 夜 · 印章 ${stamps}/${NIGHT_THEMES.length}`],
        ['deliveryBtn', '🛵', '末班外送', `累计 ${d.delivery.totalStars} 星`, `满星日 ${d.delivery.perfectDays} 天`],
        ['simmerBtn', '🍢', '关东煮看火', d.simmer.runs > 0 ? `最高 ${d.simmer.bestScore} 分` : '还没开过火', `${d.simmer.runs} 锅 · 最长连续 ${d.simmer.bestCombo}`],
        ['catBtn', '🐈', `店猫${CAT_NAME}`, `Lv.${getCatLevel(d.cat).current.level} ${getCatLevel(d.cat).current.title}`, `巡逻 ${d.cat.patrols} 趟 · 见闻 ${d.cat.finds.length}/${CAT_FINDS.length}`],
        ...more
      ];
      target.innerHTML = rows.map(([id, icon, name, main, sub]) => `
        <button class="record-card" type="button" data-go="${id}">
          <span aria-hidden="true">${icon}</span>
          <span class="record-text"><small>${name}</small><b>${main}</b><small>${sub}</small></span>
        </button>`).join('');
    },
    // 结账后「下一位」按钮上的文字
    nextLabel() {
      const { run } = night();
      if (!run) return '';
      if (isNightOver(night())) return '打烊 · 看今夜成绩';
      if (run.draft.length > 0) return '挑一张店长灵感';
      return `迎接第 ${run.log.length + 1} 位客人`;
    }
  };
}
