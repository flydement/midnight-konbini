// 图鉴里的「沙盒」页
import { COUNTER_EVENTS, CUSTOMERS, STORE_LEVELS } from './data.js?v=40';
import { getStoreLevelInfo, rolloverDailyStateIfNeeded } from './storage.js?v=40';
import { CAT_NAME, getCatStatus } from './cat.js?v=40';
import {
  SANDBOX_BUFFS,
  SANDBOX_COLLECTIONS,
  SANDBOX_RATES,
  SANDBOX_RULES,
  maxOutCat,
  recallCat,
  resetToday,
  setBuff,
  setCoins,
  setStoreLevel,
  unlockCollection
} from './sandbox.js?v=40';

const UNDO_LIMIT = 20;

// ctx: { data, save, toast, refresh, rerender, inviteGuest, startEvent, addRush, rushLeft }
export function createSandbox(ctx) {
  const undoStack = []; // { label, before, after }：只有存档仍停在 after 时才能撤，避免吞掉之后的营业进度
  const snapshot = () => JSON.stringify(ctx.data());
  const canUndo = () => undoStack.length > 0 && undoStack[undoStack.length - 1].after === snapshot();

  function change(label, mutate) {
    const before = snapshot();
    const note = mutate(ctx.data());
    ctx.save();
    ctx.refresh();
    const after = snapshot();
    if (after !== before) {
      undoStack.push({ label, before, after });
      if (undoStack.length > UNDO_LIMIT) undoStack.shift();
    }
    ctx.rerender();
    ctx.toast(`🧰 ${note || label}`);
  }

  function undo() {
    if (!canUndo()) return;
    const { label, before } = undoStack.pop();
    const data = ctx.data();
    Object.keys(data).forEach((k) => delete data[k]);
    Object.assign(data, JSON.parse(before));
    ctx.save();
    ctx.refresh();
    ctx.rerender();
    ctx.toast(`↩️ 已撤销：${label}`);
  }

  function render(target) {
    const d = ctx.data();
    const { sandbox } = d;
    const level = getStoreLevelInfo(d.totalRevenue || 0).current.level;
    const guestOption = (c) => `<option value="${c.id}">${c.name}${d.metCustomers[c.id] ? '' : '（未邂逅）'}</option>`;
    const owned = SANDBOX_COLLECTIONS.map((c) => ({ ...c, now: c.count(d) }));
    const allDone = owned.every((c) => c.now >= c.total);
    target.innerHTML = `
      <div class="sandbox-note">
        <p>想怎么玩就怎么改，<b>改动直接写进当前存档</b>。改错了可以撤销；去营业或领过奖励之后，就不能再往回撤了。</p>
        <button class="btn-secondary btn-sm" type="button" data-sb="undo" ${canUndo() ? '' : 'disabled'}>↩️ 撤销${canUndo() ? `「${undoStack[undoStack.length - 1].label}」` : ''}</button>
      </div>

      <article class="almanac-card sandbox-card">
        <h3 class="almanac-title">营业规则</h3>
        <div class="sandbox-row">
          <span>结账实收</span>
          <div class="sandbox-group">
            ${SANDBOX_RATES.map((r) => `<button class="filter-chip ${sandbox.rate === r ? 'is-active' : ''}" type="button" aria-pressed="${sandbox.rate === r}" data-sb="rate" data-v="${r}">×${r}</button>`).join('')}
          </div>
        </div>
        ${SANDBOX_RULES.map((r) => `
          <button class="sandbox-switch" type="button" role="switch" aria-checked="${sandbox[r.id]}" data-sb="rule" data-v="${r.id}">
            <span><b>${r.label}</b><small>${r.desc}</small></span><i aria-hidden="true"></i>
          </button>`).join('')}
      </article>

      <article class="almanac-card sandbox-card">
        <h3 class="almanac-title">零钱与等级</h3>
        <div class="sandbox-row">
          <label for="sandboxCoins">可用零钱</label>
          <div class="sandbox-group">
            <input class="settings-input" id="sandboxCoins" type="number" inputmode="numeric" min="0" max="9999999" value="${d.balance || 0}" />
            <button class="btn-primary btn-sm" type="button" data-sb="coins">设定</button>
          </div>
        </div>
        <div class="sandbox-group">
          ${[100, 1000, 10000].map((n) => `<button class="btn-ghost btn-sm" type="button" data-sb="addCoins" data-v="${n}">+¥${n}</button>`).join('')}
        </div>
        <div class="sandbox-row">
          <label for="sandboxLevel">店铺等级</label>
          <select class="settings-input" id="sandboxLevel">
            ${STORE_LEVELS.map((l) => `<option value="${l.level}" ${l.level === level ? 'selected' : ''}>Lv.${l.level} ${l.title}</option>`).join('')}
          </select>
        </div>
        <p class="almanac-sub">等级跟着累计营收走，改等级会把累计营收设到那一级的门槛。</p>
      </article>

      <article class="almanac-card sandbox-card">
        <h3 class="almanac-title">点名开店</h3>
        <div class="sandbox-row">
          <label for="sandboxGuest">下一位客人</label>
          <div class="sandbox-group">
            <select class="settings-input" id="sandboxGuest">
              <optgroup label="稀有访客">${CUSTOMERS.filter((c) => c.isRare).map(guestOption).join('')}</optgroup>
              <optgroup label="街坊">${CUSTOMERS.filter((c) => !c.isRare).map(guestOption).join('')}</optgroup>
            </select>
            <button class="btn-primary btn-sm" type="button" data-sb="guest">请进来</button>
          </div>
        </div>
        <div class="sandbox-row">
          <label for="sandboxEvent">街角小插曲</label>
          <div class="sandbox-group">
            <select class="settings-input" id="sandboxEvent">${COUNTER_EVENTS.map((e) => `<option value="${e.id}">${e.title}</option>`).join('')}</select>
            <button class="btn-primary btn-sm" type="button" data-sb="event">触发</button>
          </div>
        </div>
        <div class="sandbox-row">
          <span>🔥 深夜高峰（剩 ${ctx.rushLeft()} 单）</span>
          <button class="btn-ghost btn-sm" type="button" data-sb="rush">+10 单</button>
        </div>
      </article>

      <article class="almanac-card sandbox-card">
        <h3 class="almanac-title">补给</h3>
        ${SANDBOX_BUFFS.map((b) => `
          <div class="sandbox-row">
            <span>${b.label}</span>
            <div class="sandbox-group sandbox-stepper">
              <button class="btn-ghost btn-sm" type="button" aria-label="减少${b.label}" data-sb="buff" data-v="${b.id}" data-by="-1" ${d.activeBuffs[b.id] > 0 ? '' : 'disabled'}>−</button>
              <b>${d.activeBuffs[b.id] || 0}</b>
              <button class="btn-ghost btn-sm" type="button" aria-label="增加${b.label}" data-sb="buff" data-v="${b.id}" data-by="1">＋</button>
            </div>
          </div>`).join('')}
        <div class="sandbox-group">
          <button class="btn-secondary btn-sm" type="button" data-sb="allBuffs" data-by="10">全部 +10</button>
          <button class="btn-ghost btn-sm" type="button" data-sb="allBuffs" data-by="-999">清零</button>
        </div>
      </article>

      <article class="almanac-card sandbox-card">
        <h3 class="almanac-title">解锁收藏</h3>
        <p class="almanac-sub">点一类就补齐一类，原有记录保留。</p>
        <div class="sandbox-unlocks">
          ${owned.map((c) => `<button class="btn-ghost btn-sm" type="button" data-sb="unlock" data-v="${c.id}" ${c.now >= c.total ? 'disabled' : ''}><span>${c.label}</span><small>${c.now}/${c.total}</small></button>`).join('')}
        </div>
        <button class="btn-primary btn-sm" type="button" data-sb="unlock" data-v="all" ${allDone ? 'disabled' : ''}>${allDone ? '已经全部解锁' : '一键解锁全部'}</button>
      </article>

      <article class="almanac-card sandbox-card">
        <h3 class="almanac-title">今天与店猫</h3>
        <p class="almanac-sub">重置后，福袋、运势、免费扭蛋与研味、每日目标、今日推荐、逗猫喂食，以及今夜营业、外送、看火、失物招领、点歌的每日奖励都能再来一遍。</p>
        <div class="sandbox-group">
          <button class="btn-secondary btn-sm" type="button" data-sb="today">重置今日次数</button>
          <button class="btn-ghost btn-sm" type="button" data-sb="catMax">${CAT_NAME}亲近度拉满</button>
          <button class="btn-ghost btn-sm" type="button" data-sb="catBack" ${getCatStatus(d.cat).mode === 'away' ? '' : 'disabled'}>叫${CAT_NAME}马上回来</button>
        </div>
      </article>
    `;
  }

  const actions = {
    undo,
    rate: (b) => change('结账倍率', (d) => { d.sandbox.rate = Number(b.dataset.v); return `结账实收 ×${b.dataset.v}`; }),
    rule: (b) => {
      const rule = SANDBOX_RULES.find((r) => r.id === b.dataset.v);
      change(rule.label, (d) => { d.sandbox[rule.id] = !d.sandbox[rule.id]; return `${rule.label}：${d.sandbox[rule.id] ? '开' : '关'}`; });
    },
    coins: () => {
      const value = document.getElementById('sandboxCoins').valueAsNumber;
      if (!Number.isFinite(value)) return ctx.toast('请填一个数字');
      return change('设定零钱', (d) => `可用零钱设为 ¥${setCoins(d, value)}`);
    },
    addCoins: (b) => change('加零钱', (d) => `可用零钱 ¥${setCoins(d, (d.balance || 0) + Number(b.dataset.v))}`),
    guest: () => ctx.inviteGuest(document.getElementById('sandboxGuest').value),
    event: () => ctx.startEvent(document.getElementById('sandboxEvent').value),
    rush: () => { ctx.addRush(10); ctx.rerender(); ctx.toast('🧰 深夜高峰 +10 单'); },
    buff: (b) => change('调整补给', (d) => {
      setBuff(d, b.dataset.v, (d.activeBuffs[b.dataset.v] || 0) + Number(b.dataset.by));
      return `${SANDBOX_BUFFS.find((x) => x.id === b.dataset.v).label} ×${d.activeBuffs[b.dataset.v]}`;
    }),
    allBuffs: (b) => change('调整全部补给', (d) => {
      SANDBOX_BUFFS.forEach((x) => setBuff(d, x.id, (d.activeBuffs[x.id] || 0) + Number(b.dataset.by)));
      return Number(b.dataset.by) > 0 ? `全部补给 +${b.dataset.by}` : '补给已清零';
    }),
    unlock: (b) => {
      const all = b.dataset.v === 'all';
      const label = all ? '解锁全部收藏' : `解锁${SANDBOX_COLLECTIONS.find((c) => c.id === b.dataset.v).label}`;
      change(label, (d) => { unlockCollection(d, b.dataset.v); return `已${label}`; });
    },
    today: () => change('重置今日次数', (d) => { resetToday(d); rolloverDailyStateIfNeeded(d); return '今日次数已重置，福袋和扭蛋又能领了'; }),
    catMax: () => change(`${CAT_NAME}亲近度`, (d) => { maxOutCat(d); return `${CAT_NAME}现在最喜欢你了`; }),
    catBack: () => change(`叫${CAT_NAME}回来`, (d) => { recallCat(d); return `${CAT_NAME}叼着收获跑回来了`; })
  };

  return {
    render,
    onClick(btn) {
      const act = actions[btn.dataset.sb];
      if (!act) return;
      // 重绘会换掉按钮，键盘用户的焦点要还回去
      const keyboard = btn.matches(':focus-visible');
      const same = `[data-sb="${btn.dataset.sb}"]${btn.dataset.v ? `[data-v="${btn.dataset.v}"]` : ''}${btn.dataset.by ? `[data-by="${btn.dataset.by}"]` : ''}`;
      act(btn);
      if (keyboard) document.querySelector(same)?.focus();
    },
    onChange(input) {
      if (input.id !== 'sandboxLevel') return;
      change('设定店铺等级', (d) => {
        const spec = setStoreLevel(d, Number(input.value));
        return `店铺设为 Lv.${spec.level}「${spec.title}」`;
      });
    }
  };
}
