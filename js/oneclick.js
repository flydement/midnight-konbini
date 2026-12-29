// 一键领取 / 一键购入：纯数据逻辑
import { UPGRADES } from './data.js?v=39';
import {
  canClaimDailyLuckyBag,
  claimActiveCommission,
  claimDailyLuckyBag,
  claimMilestoneGift,
  drawDailyFortune,
  getActiveCommissionInfo,
  getFreeGachaLeft,
  getTodayFortune,
  spinGachaCapsule
} from './storage.js?v=39';
import { CAT_NAME, collectPatrol, getCatStatus } from './cat.js?v=39';
import { claimWeekly, getWeeklyProgress } from './weekly.js?v=39';

const weeklyReady = (data) => getWeeklyProgress(data).filter((g) => g.done && !g.claimed);
const milestonesReady = (data) => Math.floor((data.milestoneProgress || 0) / 5);

// 现在不用花钱、不用做选择就能领的东西有几份
export function countClaimables(data) {
  return (
    (canClaimDailyLuckyBag(data) ? 1 : 0) +
    (getTodayFortune(data) ? 0 : 1) +
    getFreeGachaLeft(data) +
    milestonesReady(data) +
    (getActiveCommissionInfo(data).allDone ? 1 : 0) +
    weeklyReady(data).length +
    (getCatStatus(data.cat).mode === 'back' ? 1 : 0)
  );
}

// 全部领走，返回收获清单。rushOrders 是团单送的高峰单数，由界面层入账
export function claimEverything(data) {
  const before = data.balance || 0;
  const lines = [];
  let rushOrders = 0;
  const strip = (msg) => msg.replace(/^\S+\s*[^：]*：/, '');

  if (canClaimDailyLuckyBag(data)) lines.push({ icon: '🎁', name: '今日福袋', text: strip(claimDailyLuckyBag(data)) });
  if (!getTodayFortune(data)) {
    const { fortune } = drawDailyFortune(data);
    lines.push({ icon: '🎋', name: `今日运势 · ${fortune.rank}`, text: fortune.buffText });
  }
  for (let left = getFreeGachaLeft(data); left > 0; left -= 1) {
    const res = spinGachaCapsule(data);
    if (!res.ok) break;
    lines.push({ icon: '🎴', name: '免费扭蛋', text: res.isDuplicate ? `重复的「${res.charm.name}」，${res.dupRewardText || '已折算零钱'}` : `新挂件「${res.charm.name}」：${res.charm.perk}` });
  }
  for (let left = milestonesReady(data); left > 0; left -= 1) {
    lines.push({ icon: '🎁', name: '满 5 单礼盒', text: strip(claimMilestoneGift(data).message) });
  }
  if (getActiveCommissionInfo(data).allDone) {
    const res = claimActiveCommission(data);
    rushOrders = res.rushOrders;
    lines.push({ icon: '📋', name: `团单「${res.claimedSpec.title}」`, text: res.claimedSpec.rewardLabel });
  }
  weeklyReady(data).forEach((g) => {
    const res = claimWeekly(data, g.id);
    lines.push({ icon: '📒', name: '本周手账', text: `「${res.goal.label}」${res.chest ? '，全部完成，大礼到手' : ''}` });
  });
  const haul = collectPatrol(data);
  if (haul) lines.push({ icon: '🐈', name: `${CAT_NAME}巡逻归来`, text: `¥${haul.coins}${haul.find ? `，还叼回「${haul.find.name}」` : ''}` });

  return { lines, rushOrders, coins: (data.balance || 0) - before };
}

// 从便宜到贵，零钱够买哪些还没有的永久装潢
export function planUpgrades(data) {
  let left = data.balance || 0;
  const picks = [];
  UPGRADES.filter((u) => !data.ownedUpgrades.includes(u.id))
    .sort((a, b) => a.price - b.price)
    .forEach((u) => {
      if (u.price > left) return;
      left -= u.price;
      picks.push(u);
    });
  return { picks, cost: (data.balance || 0) - left };
}

export function buyPlannedUpgrades(data) {
  const plan = planUpgrades(data);
  data.balance -= plan.cost;
  data.ownedUpgrades.push(...plan.picks.map((u) => u.id));
  return plan;
}
