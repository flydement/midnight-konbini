// ============================================================================
// 24H 街角微光便利店 · v2 内容、货品、顾客与店铺等级数据
// ============================================================================

export const PERIODS = {
  dawn: {
    id: 'dawn',
    label: '清晨',
    sampleTime: '06:30',
    whisper: '清晨六点半，刚蒸好的关东煮锅盖上凝着细密水珠，现烤可颂正飘出黄油香。'
  },
  afternoon: {
    id: 'afternoon',
    label: '午后',
    sampleTime: '14:20',
    whisper: '午后的斜阳穿过玻璃门，在木柜台上落下一道暖色长方格。'
  },
  dusk: {
    id: 'dusk',
    label: '黄昏',
    sampleTime: '18:15',
    whisper: '晚霞把街角染成柿子色，收银机旁的小灯刚好亮起，下班的人潮开始路过。'
  },
  night: {
    id: 'night',
    label: '深夜',
    sampleTime: '23:40',
    whisper: '整条街只剩便利店的灯还亮着，像海面上一座小小灯塔。'
  },
  predawn: {
    id: 'predawn',
    label: '凌晨',
    sampleTime: '03:10',
    whisper: '凌晨三点，冷柜发出很轻的嗡鸣，世界安静得像被按了暂停键。'
  }
};

export const WEATHERS = {
  rain: { id: 'rain', label: '窗外细雨' },
  clear: { id: 'clear', label: '晴朗微风' },
  mist: { id: 'mist', label: '薄雾弥漫' },
  snow: { id: 'snow', label: '静谧微雪' }
};

export const STORE_LEVELS = [
  { level: 1, title: '街角新店', minRevenue: 0, perk: '刚挂上 24H 暖灯的小店' },
  { level: 2, title: '暖光小铺', minRevenue: 80, perk: '熟客开始互相推荐这里' },
  { level: 3, title: '深夜食堂', minRevenue: 200, perk: '热食柜与甜点区人气大涨' },
  { level: 4, title: '城市灯塔', minRevenue: 400, perk: '整条街最安心的歇脚处' },
  { level: 5, title: '传奇 24H', minRevenue: 700, perk: '时间旅人也会专程来打卡' },
  { level: 6, title: '星光不眠馆', minRevenue: 1200, perk: '城市夜晚最温柔的秘密坐标' },
  { level: 7, title: '永恒微光馆', minRevenue: 1800, perk: '整座城市口口相传的治愈传奇' },
  { level: 8, title: '星夜不眠传奇', minRevenue: 2600, perk: '街角暖灯与扭蛋机成全城夜归人的打卡地标' },
  { level: 9, title: '城市微光圣殿', minRevenue: 3600, perk: '跨越时光与四季的街角终极治愈地标' },
  { level: 10, title: '星夜传奇灯塔', minRevenue: 5000, perk: '整座城市跨越四季与星海的永恒微光坐标' }
];

export const SHELVES = [
  { id: 'hot', label: '热食柜' },
  { id: 'bakery', label: '甜点烘焙' },
  { id: 'cold', label: '冷饮柜' },
  { id: 'sundries', label: '杂货架' },
  { id: 'special', label: '神秘特调' }
];

export const ITEMS = [
  // ---- 热食柜 (hot: 7) ----
  {
    id: 'oden',
    shelf: 'hot',
    name: '关东煮·萝卜与竹轮',
    price: 12,
    desc: '昆布汤里咕嘟炖了四小时，咬开时烫得让人想叹一口长气。',
    tags: ['滚烫', '饱腹', '深夜慰藉'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M9 22h22l-2 10H11l-2-10Z" fill="#d99a5b" stroke="#f6efe2" stroke-width="1.6"/><circle cx="16" cy="18" r="4.5" fill="#f3e5c8" stroke="#f6efe2" stroke-width="1.4"/><rect x="21" y="13" width="7" height="9" rx="3" fill="#c96b45" stroke="#f6efe2" stroke-width="1.4"/><path d="M15 9c0-2 2-2 2-4M23 9c0-2 2-2 2-4" stroke="#f6efe2" stroke-width="1.4" stroke-linecap="round" opacity=".75"/></svg>`
  },
  {
    id: 'onigiri',
    shelf: 'hot',
    name: '溏心蛋炙烤饭团',
    price: 9,
    desc: '刷了薄薄一层甜酱油，海苔还保持着清脆的沙沙声。',
    tags: ['热食', '充饥', '扎实'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M20 7L33 30a2 2 0 0 1-1.7 3H8.7A2 2 0 0 1 7 30L20 7Z" fill="#f6efe2"/><path d="M13 24h14v9H13v-9Z" fill="#2b2623"/><circle cx="20" cy="19" r="3.5" fill="#e6a84f"/></svg>`
  },
  {
    id: 'sweet_potato',
    shelf: 'hot',
    name: '焦糖流心烤红薯',
    price: 11,
    desc: '牛皮纸袋里揣着的一小团冬天太阳，捧在手心就能回暖。',
    tags: ['滚烫', '甜糯', '暖手'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><ellipse cx="20" cy="22" rx="12" ry="7.5" transform="rotate(-18 20 22)" fill="#9b4636" stroke="#f6efe2" stroke-width="1.5"/><ellipse cx="20" cy="22" rx="7" ry="4" transform="rotate(-18 20 22)" fill="#f0b64c"/><path d="M16 10c0-2 1.8-2 1.8-4M23 9c0-2 1.8-2 1.8-4" stroke="#f6efe2" stroke-width="1.4" stroke-linecap="round" opacity=".7"/></svg>`
  },
  {
    id: 'ginger_cola',
    shelf: 'hot',
    name: '热柠檬姜汁可乐',
    price: 10,
    desc: '微辛的生姜片和黄柠檬一起煮开，专治淋雨后的微微发冷。',
    tags: ['热饮', '驱寒', '微辛'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="11" y="14" width="16" height="18" rx="3" fill="#6b3224" stroke="#f6efe2" stroke-width="1.6"/><path d="M27 18h3a3 3 0 0 1 0 6h-3" stroke="#f6efe2" stroke-width="1.6"/><circle cx="19" cy="21" r="4" fill="#f2cf66"/><path d="M16 10c0-2 2-2 2-4M22 10c0-2 2-2 2-4" stroke="#f6efe2" stroke-width="1.4" stroke-linecap="round" opacity=".75"/></svg>`
  },
  {
    id: 'hot_milk',
    shelf: 'hot',
    name: '温热北海道鲜奶',
    price: 8,
    desc: '刚好 52°C，奶香柔和，喝完眼皮会乖乖变沉。',
    tags: ['热饮', '安神', '温和'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M12 13h16l-1.5 19h-13L12 13Z" fill="#f6efe2"/><path d="M12 18h16" stroke="#c9b8a3" stroke-width="1.4"/><path d="M16 9c0-2 1.8-2 1.8-4M22 9c0-2 1.8-2 1.8-4" stroke="#f6efe2" stroke-width="1.4" stroke-linecap="round" opacity=".7"/></svg>`
  },
  {
    id: 'yuzu_tea',
    shelf: 'hot',
    name: '热蜂蜜柚子茶',
    price: 11,
    desc: '杯底沉着晶莹的柚子皮果肉，温润清甜，专治用嗓过度。',
    tags: ['热饮', '润喉', '清甜'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="11" y="14" width="16" height="18" rx="4" fill="#e5b34c" stroke="#f6efe2" stroke-width="1.5"/><path d="M27 18h3a3 3 0 0 1 0 6h-3" stroke="#f6efe2" stroke-width="1.5"/><circle cx="17" cy="25" r="2.2" fill="#f6efe2" opacity=".7"/><circle cx="22" cy="27" r="1.8" fill="#f6efe2" opacity=".7"/></svg>`
  },
  {
    id: 'corn_dog',
    shelf: 'hot',
    name: '芝士拉丝热狗棒',
    price: 10,
    desc: '外皮酥脆、内里能拉出长长芝士丝，夜宵幸福感直线上升。',
    tags: ['热食', '酥脆', '能量'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="14" y="8" width="12" height="19" rx="6" fill="#d98b44" stroke="#f6efe2" stroke-width="1.5"/><path d="M15 15c3-2 7 2 10 0M15 20c3-2 7 2 10 0" stroke="#c94e35" stroke-width="1.8" stroke-linecap="round"/><path d="M20 27v7" stroke="#e7c6a0" stroke-width="2.4" stroke-linecap="round"/></svg>`
  },

  // ---- 甜点烘焙 (bakery: 6) ----
  {
    id: 'dorayaki',
    shelf: 'bakery',
    name: '抹茶红豆铜锣烧',
    price: 10,
    desc: '蜂蜜饼皮松软微弹，夹着细腻绵密的宇治抹茶奶油与红豆。',
    tags: ['甜点', '治愈', '日式'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><ellipse cx="20" cy="23" rx="13" ry="7" fill="#a86434" stroke="#f6efe2" stroke-width="1.4"/><ellipse cx="20" cy="20" rx="12" ry="4.5" fill="#6b945e"/><ellipse cx="20" cy="17" rx="13" ry="6.5" fill="#c77d42" stroke="#f6efe2" stroke-width="1.4"/></svg>`
  },
  {
    id: 'pudding',
    shelf: 'bakery',
    name: '海盐焦糖布丁',
    price: 12,
    desc: '晃一晃会轻轻颤动，挖到底部是微苦回甘的手工琥珀焦糖。',
    tags: ['甜点', '仪式感', '丝滑'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M13 15h14l3 14H10l3-14Z" fill="#f3d689" stroke="#f6efe2" stroke-width="1.5"/><path d="M13 15h14l1 5c-4 2-12 2-16 0l1-5Z" fill="#7d4327"/><path d="M8 31h24" stroke="#f6efe2" stroke-width="1.6" stroke-linecap="round"/></svg>`
  },
  {
    id: 'strawberry_sando',
    shelf: 'bakery',
    name: '草莓鲜奶油三明治',
    price: 14,
    desc: '切面像一朵红白相间的小花，一口咬下去是轻盈的动物奶油香。',
    tags: ['甜点', '颜值', '轻盈'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M8 29L20 9l12 20H8Z" fill="#f6efe2" stroke="#d9c6b0" stroke-width="1.5"/><circle cx="20" cy="21" r="4.5" fill="#d95248"/><path d="M18 16l2 2 2-2" stroke="#5e8f6b" stroke-width="1.5" stroke-linecap="round"/></svg>`
  },
  {
    id: 'croissant',
    shelf: 'bakery',
    name: '现烤黄油可颂',
    price: 11,
    desc: '十六层酥皮在清晨烤炉里鼓起金黄弧度，配黑咖啡堪称绝配。',
    tags: ['烘焙', '酥香', '早餐'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M8 24c2-8 22-8 24 0-4 4-20 4-24 0Z" fill="#d89242" stroke="#f6efe2" stroke-width="1.5"/><path d="M15 19v6M20 18v7M25 19v6" stroke="#8a5220" stroke-width="1.5" stroke-linecap="round"/></svg>`
  },
  {
    id: 'daifuku',
    shelf: 'bakery',
    name: '黑芝麻糯米大福',
    price: 9,
    desc: '软糯到能捏出小酒窝，咬开是现磨黑芝麻的醇厚香气。',
    tags: ['甜点', '软糯', '温和'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><ellipse cx="20" cy="23" rx="12" ry="9" fill="#f6efe2" stroke="#cfc3b4" stroke-width="1.5"/><circle cx="17" cy="22" r="1.2" fill="#3a332e"/><circle cx="22" cy="20" r="1.2" fill="#3a332e"/><circle cx="23" cy="25" r="1.2" fill="#3a332e"/></svg>`
  },
  {
    id: 'cheesecake',
    shelf: 'bakery',
    name: '半熟巴斯克小蛋糕',
    price: 15,
    desc: '表层微焦、中心绵密如云，适合用来奖励认真过完今天的自己。',
    tags: ['甜点', '奖励', '浓郁'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M10 17h20v12a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2V17Z" fill="#f0d38c" stroke="#f6efe2" stroke-width="1.5"/><ellipse cx="20" cy="17" rx="10" ry="4" fill="#6b3e24" stroke="#f6efe2" stroke-width="1.3"/></svg>`
  },

  // ---- 冷饮柜 (cold: 6) ----
  {
    id: 'peach_soda',
    shelf: 'cold',
    name: '白桃气泡苏打',
    price: 9,
    desc: '拉开易拉罐的「咔哒」一声，像把一整个晴朗午后倒进杯里。',
    tags: ['冰爽', '微甜', '轻快'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="13" y="9" width="14" height="23" rx="3" fill="#f2a999" stroke="#f6efe2" stroke-width="1.5"/><circle cx="20" cy="21" r="4" fill="#f6efe2" opacity=".85"/><path d="M16 9V7h8v2" stroke="#f6efe2" stroke-width="1.5"/></svg>`
  },
  {
    id: 'black_coffee',
    shelf: 'cold',
    name: '午夜冷萃黑咖啡',
    price: 14,
    desc: '深烘豆带一点黑巧苦韵，给还需要再撑一会儿的人。',
    tags: ['提神', '微苦', '清醒'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M12 12h16l-2 20H14l-2-20Z" fill="#3a2820" stroke="#f6efe2" stroke-width="1.5"/><path d="M10 12h20" stroke="#f6efe2" stroke-width="1.8" stroke-linecap="round"/><path d="M22 6l-2 6" stroke="#e6a84f" stroke-width="1.8" stroke-linecap="round"/></svg>`
  },
  {
    id: 'mint_water',
    shelf: 'cold',
    name: '青柠薄荷气泡水',
    price: 8,
    desc: '细密气泡在舌尖炸开，能吹散脑袋里缠成一团的思绪。',
    tags: ['清爽', '解腻', '透亮'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="14" y="10" width="12" height="22" rx="4" fill="#77b89c" stroke="#f6efe2" stroke-width="1.5"/><circle cx="19" cy="18" r="1.5" fill="#f6efe2"/><circle cx="22" cy="23" r="1.2" fill="#f6efe2"/><circle cx="18" cy="26" r="1.2" fill="#f6efe2"/></svg>`
  },
  {
    id: 'fish_snack',
    shelf: 'cold',
    name: '低温柴鱼小鱼干',
    price: 10,
    desc: '摆在冷柜最下层的小包装，偶尔会有四条腿的客人专门来找。',
    tags: ['鲜香', '小零食', '毛孩最爱'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M9 21c5-6 13-6 18 0-5 6-13 6-18 0Z" fill="#d8a26a" stroke="#f6efe2" stroke-width="1.5"/><path d="M27 21l5-5v10l-5-5Z" fill="#d8a26a" stroke="#f6efe2" stroke-width="1.5"/><circle cx="14.5" cy="20.5" r="1.2" fill="#231c17"/></svg>`
  },
  {
    id: 'plum_wine',
    shelf: 'cold',
    name: '无酒精青梅气泡饮',
    price: 13,
    desc: '酸甜得恰到好处，像在闷热夏夜推开一扇对着庭院的窗。',
    tags: ['微酸', '怀旧', '解乏'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M16 7h8v5l4 6v14H12V18l4-6V7Z" fill="#89a868" stroke="#f6efe2" stroke-width="1.5"/><circle cx="20" cy="24" r="3.5" fill="#d4e4a5"/></svg>`
  },
  {
    id: 'matcha_latte',
    shelf: 'cold',
    name: '冰摇宇治抹茶拿铁',
    price: 14,
    desc: '鲜奶与微苦抹茶在杯里划出渐变云纹，下午三点的续命良方。',
    tags: ['冰爽', '茶香', '提神'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M12 12h16l-2 20H14l-2-20Z" fill="#f6efe2" stroke="#f6efe2" stroke-width="1.5"/><path d="M13 19h14l-1.2 13H14.2L13 19Z" fill="#6b945e"/><path d="M23 6l-2 6" stroke="#f6efe2" stroke-width="1.8" stroke-linecap="round"/></svg>`
  },

  // ---- 杂货架 (sundries: 6) ----
  {
    id: 'umbrella',
    shelf: 'sundries',
    name: '透明长柄晴雨伞',
    price: 18,
    desc: '撑开时能看见雨滴在头顶排成一串音符，也不遮挡前方的路灯。',
    tags: ['雨夜', '实用', '陪伴'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M8 21a12 12 0 0 1 24 0H8Z" fill="rgba(246,239,226,0.22)" stroke="#f6efe2" stroke-width="1.6"/><path d="M20 9v21a3 3 0 0 1-6 0" stroke="#e6a84f" stroke-width="1.8" stroke-linecap="round"/></svg>`
  },
  {
    id: 'hand_warmer',
    shelf: 'sundries',
    name: '12小时暖手贴',
    price: 6,
    desc: '撕开包装轻轻晃两下，就能在口袋里藏一小块不会熄灭的炭火。',
    tags: ['温暖', '实用', '微光'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="10" y="10" width="20" height="20" rx="4" fill="#d96b4d" stroke="#f6efe2" stroke-width="1.5"/><path d="M20 15c2.2 2.2 2.2 5.2 0 7.4-2.2-2.2-2.2-5.2 0-7.4Z" fill="#f6efe2"/></svg>`
  },
  {
    id: 'bandaid',
    shelf: 'sundries',
    name: '创可贴与酒精棉片',
    price: 7,
    desc: '细小的划伤也好，磨破的脚后跟也好，先好好包扎一下再走吧。',
    tags: ['照料', '应急', '温柔'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="8" y="15" width="24" height="10" rx="5" transform="rotate(-25 20 20)" fill="#e7c6a0" stroke="#f6efe2" stroke-width="1.5"/><rect x="17" y="16" width="6" height="8" rx="1" transform="rotate(-25 20 20)" fill="#f6efe2"/></svg>`
  },
  {
    id: 'postcard',
    shelf: 'sundries',
    name: '附邮票的空白明信片',
    price: 8,
    desc: '印着街角便利店深夜的剪影，适合写下当面说不出口的那句话。',
    tags: ['心意', '书信', '纪念'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="7" y="11" width="26" height="18" rx="2.5" fill="#f6efe2"/><rect x="24" y="14" width="5" height="6" fill="#c94e35"/><path d="M11 18h10M11 22h8" stroke="#7d6e60" stroke-width="1.6" stroke-linecap="round"/></svg>`
  },
  {
    id: 'battery',
    shelf: 'sundries',
    name: '两节备用五号电池',
    price: 9,
    desc: '给快没电的旧随身听、吉他调音器，或者偶尔卡顿的怀表与机器人。',
    tags: ['续航', '复古', '应急'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="12" y="11" width="16" height="21" rx="2.5" fill="#4f6d5c" stroke="#f6efe2" stroke-width="1.5"/><rect x="17" y="8" width="6" height="3" rx="1" fill="#f6efe2"/><path d="M20 17v6M17 20h6" stroke="#e6a84f" stroke-width="1.8" stroke-linecap="round"/></svg>`
  },
  {
    id: 'eye_mask',
    shelf: 'sundries',
    name: '洋甘菊蒸汽热敷眼罩',
    price: 9,
    desc: '戴上十分钟，把盯着屏幕一整天的酸胀悄悄蒸散。',
    tags: ['放松', '护眼', '助眠'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M7 18c0-3 4-5 13-5s13 2 13 5c0 5-3 9-8 9-2.5 0-3.5-2-5-2s-2.5 2-5 2c-5 0-8-4-8-9Z" fill="#d9c6b0" stroke="#f6efe2" stroke-width="1.5"/><path d="M13 20c1.5 1.2 3.5 1.2 5 0M22 20c1.5 1.2 3.5 1.2 5 0" stroke="#6c594c" stroke-width="1.5" stroke-linecap="round"/></svg>`
  },

  // ---- 神秘特调 (special: 7 curios, 2 unlocked initially + 5 unlockable) ----
  {
    id: 'courage_can',
    shelf: 'special',
    name: '一罐未说出口的勇气',
    price: 0,
    isCurio: true,
    unlockedByDefault: true,
    desc: '轻摇会听见心跳一样的碳酸声。以故事交换，不收现金。',
    tags: ['奇物', '勇气', '表白'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="13" y="9" width="14" height="23" rx="3" fill="#c94e35" stroke="#f6efe2" stroke-width="1.5"/><path d="M20 16l1.7 3.4 3.8.5-2.8 2.6.7 3.8L20 24.5l-3.4 1.8.7-3.8-2.8-2.6 3.8-.5L20 16Z" fill="#f6efe2"/></svg>`
  },
  {
    id: 'cloud_candy',
    shelf: 'special',
    name: '失眠者的云朵软糖',
    price: 0,
    isCurio: true,
    unlockedByDefault: true,
    desc: '含在嘴里会化成一小片轻飘飘的雾，把白天的嘈杂隔在门外。',
    tags: ['奇物', '助眠', '松弛'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M13 27h15a5 5 0 0 0 .5-9.97A6.5 6.5 0 0 0 16 15.5 5 5 0 0 0 13 27Z" fill="#f6efe2"/><circle cx="17" cy="21" r="1.2" fill="#c94e35"/><circle cx="23" cy="21" r="1.2" fill="#c94e35"/></svg>`
  },
  {
    id: 'old_summer',
    shelf: 'special',
    name: '微波30秒的旧夏天',
    price: 0,
    isCurio: true,
    unlockedByDefault: false,
    unlockHint: '招待 2 位客人后从仓库深处发现',
    desc: '叮的一声打开盖子，里面有蝉鸣、晒干的棉被和橘子汽水味。',
    tags: ['奇物', '怀旧', '温暖'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="9" fill="#e6a84f" stroke="#f6efe2" stroke-width="1.5"/><path d="M20 6v3M20 31v3M6 20h3M31 20h3M10 10l2 2M28 28l2 2M30 10l-2 2M12 28l-2 2" stroke="#f6efe2" stroke-width="1.5" stroke-linecap="round"/></svg>`
  },
  {
    id: 'pause_hourglass',
    shelf: 'special',
    name: '暂停三分钟的沙漏',
    price: 0,
    isCurio: true,
    unlockedByDefault: false,
    unlockHint: '招待 4 位客人后由时间旅人寄放',
    desc: '倒置之后，全世界都会礼貌地等你喘完这口气。',
    tags: ['奇物', '时间', '喘息'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M13 9h14M13 31h14M15 9l5 11 5-11M15 31l5-11 5 11" stroke="#f6efe2" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M17 28h6l-3-5-3 5Z" fill="#e6a84f"/></svg>`
  },
  {
    id: 'time_ticket',
    shelf: 'special',
    name: '单程街角月台车票',
    price: 0,
    isCurio: true,
    unlockedByDefault: false,
    unlockHint: '招待 6 位客人后在收银台抽屉里找到',
    desc: '没有印目的地，但检票员会带你去最想重来一遍的那个傍晚。',
    tags: ['奇物', '旅程', '重逢'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="7" y="13" width="26" height="14" rx="2.5" fill="#e6a84f" stroke="#f6efe2" stroke-width="1.5"/><path d="M14 13v14M26 13v14" stroke="#2a211a" stroke-width="1.5" stroke-dasharray="2 2"/></svg>`
  },
  {
    id: 'starlight_jar',
    shelf: 'special',
    name: '一小瓶流星余温',
    price: 0,
    isCurio: true,
    unlockedByDefault: false,
    unlockHint: '累计营业额达到 ¥100 后在天台拾得',
    desc: '暗处会泛起极轻的琥珀光，摇晃时像听见远方夜空的低语。',
    tags: ['奇物', '星空', '浪漫'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="14" y="13" width="12" height="18" rx="4" fill="rgba(230,168,79,0.28)" stroke="#f6efe2" stroke-width="1.5"/><rect x="16" y="9" width="8" height="4" rx="1" fill="#c79563"/><circle cx="20" cy="21" r="2.2" fill="#ffe194"/><circle cx="17" cy="26" r="1.2" fill="#ffe194"/><circle cx="23" cy="25" r="1.3" fill="#ffe194"/></svg>`
  },
  {
    id: 'lucky_coin',
    shelf: 'special',
    name: '正面朝上的幸运硬币',
    price: 0,
    isCurio: true,
    unlockedByDefault: false,
    unlockHint: '累计营业额达到 ¥220 后在找零盒里发现',
    desc: '犹豫不决时抛向空中，它总会稳稳指向你心里早就选好的答案。',
    tags: ['奇物', '抉择', '好运'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="11" fill="#e6a84f" stroke="#f6efe2" stroke-width="1.6"/><circle cx="20" cy="20" r="7" stroke="#99641f" stroke-width="1.2" stroke-dasharray="2 2"/><path d="M20 15v10M16 20h8" stroke="#f6efe2" stroke-width="1.6" stroke-linecap="round"/></svg>`
  },
  // ---- v6 店长隐藏限定新品 & 第8件奇物 (4) ----
  {
    id: 'oden_rice',
    shelf: 'hot',
    name: '深夜溏心蛋关东煮拌饭',
    price: 19,
    isSignature: true,
    unlockedByDefault: false,
    unlockHint: '累计使用 2 次微波加热后研制的隐藏招牌菜',
    desc: '把炙烤饭团浸进热腾腾的关东煮昆布汤里，再戳破溏心蛋黄，深夜幸福感直接封神。',
    tags: ['招牌限定', '滚烫', '饱腹'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M7 21h26a13 13 0 0 1-26 0Z" fill="#b85a3a" stroke="#f6efe2" stroke-width="1.5"/><ellipse cx="20" cy="20" rx="11" ry="4.5" fill="#f6efe2"/><circle cx="20" cy="19" r="4" fill="#f2b249"/><path d="M15 11c0-2 2-2 2-4M23 11c0-2 2-2 2-4" stroke="#f6efe2" stroke-width="1.4" stroke-linecap="round"/></svg>`
  },
  {
    id: 'pudding_latte',
    shelf: 'cold',
    name: '冰火焦糖布丁拿铁',
    price: 18,
    isSignature: true,
    unlockedByDefault: false,
    unlockHint: '发现 1 组「街角黄金套餐」后解锁的隐藏特饮',
    desc: '整颗晃动的海盐焦糖布丁沉入冷萃冰拿铁，苦甜交织的便利店隐藏神仙喝法。',
    tags: ['招牌限定', '提神', '丝滑'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M12 11h16l-2 21H14l-2-21Z" fill="#4f3325" stroke="#f6efe2" stroke-width="1.5"/><path d="M13 21h14l-1 10H14l-1-10Z" fill="#f0cf7b"/><path d="M12 15h16" stroke="#f6efe2" stroke-width="2" stroke-linecap="round"/><path d="M23 6l-2 5" stroke="#e6a84f" stroke-width="1.8" stroke-linecap="round"/></svg>`
  },
  {
    id: 'berry_sundae',
    shelf: 'bakery',
    name: '微光草莓巴斯克圣代',
    price: 22,
    isSignature: true,
    unlockedByDefault: false,
    unlockHint: '店铺升至「Lv.2 暖光小铺」后解锁的高人气甜点',
    desc: '半熟巴斯克蛋糕配鲜奶油与饱满草莓切块，端出来时连收银屏都显得更亮了。',
    tags: ['招牌限定', '仪式感', '甜点'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M12 19h16l-3 13H15l-3-13Z" fill="#f6efe2" stroke="#d9c6b0" stroke-width="1.5"/><path d="M11 19c0-5 4-8 9-8s9 3 9 8H11Z" fill="#f2d68d"/><circle cx="20" cy="11" r="4" fill="#d94e45"/><path d="M18 7l2 2 2-2" stroke="#5e8f6b" stroke-width="1.5" stroke-linecap="round"/></svg>`
  },
  {
    id: 'rain_chime',
    shelf: 'special',
    name: '装满雨声的玻璃风铃',
    price: 0,
    isCurio: true,
    unlockedByDefault: false,
    unlockHint: '邂逅 1 位「✨ 稀有访客」后获赠的珍藏奇物',
    desc: '轻摇时会响起仲夏细雨落在檐角的声音，能让所有风尘仆仆的旅人瞬间安静下来。',
    tags: ['奇物', '雨声', '治愈'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M20 6v4" stroke="#f6efe2" stroke-width="1.6"/><path d="M12 22a8 8 0 0 1 16 0H12Z" fill="rgba(160,210,235,0.38)" stroke="#f6efe2" stroke-width="1.5"/><path d="M20 22v6" stroke="#f6efe2" stroke-width="1.4"/><rect x="17" y="28" width="6" height="8" rx="1" fill="#c94e35"/></svg>`
  },
  // ---- v7 全新扩充货品 (8 件：总计 44 件) ----
  {
    id: 'corn_cup',
    shelf: 'hot',
    name: '明太子奶油烤玉米杯',
    price: 10,
    desc: '勺子舀起来粒粒爆汁，融化的黄油与明太子咸香飘满半个柜台。',
    tags: ['热食', '香甜', '暖胃'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M12 18h16l-2.5 14h-11L12 18Z" fill="#f6efe2" stroke="#d9c6b0" stroke-width="1.4"/><circle cx="16" cy="16" r="3" fill="#f3c959"/><circle cx="20" cy="14.5" r="3" fill="#f7d56e"/><circle cx="24" cy="16" r="3" fill="#f3c959"/><circle cx="20" cy="17.5" r="2.2" fill="#e27456"/></svg>`
  },
  {
    id: 'bento',
    shelf: 'hot',
    name: '日式照烧鸡排便当',
    price: 20,
    desc: '深夜热食柜里的重量级饱腹王，配金黄玉子烧、脆西兰花与米饭。',
    tags: ['热食', '正餐', '扎实'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="7" y="12" width="26" height="18" rx="3" fill="#2c241f" stroke="#f6efe2" stroke-width="1.5"/><rect x="10" y="15" width="10" height="12" rx="1.5" fill="#f6efe2"/><rect x="22" y="15" width="8" height="7" rx="1.5" fill="#b85a35"/><rect x="22" y="23" width="8" height="4" rx="1" fill="#5e8f6b"/></svg>`
  },
  {
    id: 'mochi',
    shelf: 'bakery',
    name: '冰皮芒果雪媚娘',
    price: 11,
    desc: '吹弹可破的软糯外皮里，藏着整块多汁鲜芒果与轻盈动物奶油。',
    tags: ['甜点', '果香', '软糯'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><ellipse cx="20" cy="23" rx="12" ry="9" fill="#f8f2e6" stroke="#e4d6c1" stroke-width="1.5"/><ellipse cx="20" cy="23" rx="6" ry="4" fill="#f5b841" opacity=".85"/></svg>`
  },
  {
    id: 'apple_pie',
    shelf: 'bakery',
    name: '肉桂焦糖苹果派',
    price: 13,
    desc: '微波叮一下外皮酥脆内馅温烫，焦糖苹果配肉桂最适合下雨夜。',
    tags: ['烘焙', '肉桂', '暖甜'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="9" y="14" width="22" height="14" rx="5" fill="#d89242" stroke="#f6efe2" stroke-width="1.5"/><path d="M14 17l3 8M20 17l3 8M26 17l2 6" stroke="#8a4c1d" stroke-width="1.6" stroke-linecap="round"/></svg>`
  },
  {
    id: 'lychee_soda',
    shelf: 'cold',
    name: '海盐荔枝冰萃气泡',
    price: 10,
    desc: '一丝微咸海盐吊出清甜荔枝香，夜跑或闷热午后一口透心凉。',
    tags: ['冰爽', '解渴', '果味'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="13" y="9" width="14" height="23" rx="3.5" fill="#e8e2ee" stroke="#f6efe2" stroke-width="1.5"/><circle cx="20" cy="21" r="4.5" fill="#df7a88" opacity=".8"/><path d="M16 9V7h8v2" stroke="#f6efe2" stroke-width="1.5"/></svg>`
  },
  {
    id: 'lozenge',
    shelf: 'sundries',
    name: '薄荷蜂蜜润喉糖盒',
    price: 8,
    desc: '复古铁盒一按就「咔哒」弹开，深夜主播、歌手与老师口袋必备。',
    tags: ['润喉', '清爽', '便携'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="9" y="14" width="22" height="14" rx="4" fill="#4f7c6b" stroke="#f6efe2" stroke-width="1.5"/><circle cx="20" cy="21" r="4" fill="#e6c45a"/></svg>`
  },
  {
    id: 'stickers',
    shelf: 'sundries',
    name: '复古星光贴纸手账包',
    price: 9,
    desc: '透明袋里装满亮晶晶的星球、猫咪和小票贴纸，大人小孩都会心动。',
    tags: ['可爱', '纪念', '手账'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="10" y="9" width="20" height="23" rx="3" fill="rgba(246,239,226,0.16)" stroke="#f6efe2" stroke-width="1.5"/><path d="M20 14l1.6 3.2 3.5.5-2.5 2.4.6 3.5L20 22l-3.2 1.6.6-3.5-2.5-2.4 3.5-.5L20 14Z" fill="#f3cf68"/><circle cx="15" cy="27" r="2" fill="#e87a68"/><circle cx="24" cy="27" r="2" fill="#7ec4a2"/></svg>`
  },
  {
    id: 'wind_tape',
    shelf: 'special',
    name: '留住晚风的磁带',
    price: 0,
    isCurio: true,
    unlockedByDefault: false,
    unlockHint: '完成任意 1 条「街角连载故事」终章后获赠的珍藏奇物',
    desc: '放进老式随身听没有歌词，只有那年傍晚吹过街角天台的温柔晚风。',
    tags: ['奇物', '回忆', '晚风'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="7" y="12" width="26" height="17" rx="3" fill="#3a302b" stroke="#f6efe2" stroke-width="1.5"/><circle cx="15" cy="20" r="3.2" stroke="#e6a84f" stroke-width="1.5"/><circle cx="25" cy="20" r="3.2" stroke="#e6a84f" stroke-width="1.5"/><path d="M13 29l2-3h10l2 3" stroke="#f6efe2" stroke-width="1.2"/></svg>`
  },
  // ---- v8 全新扩充货品 (6 件：总计 50 件) ----
  {
    id: 'ramen_cup',
    shelf: 'hot',
    name: '深夜豚骨拉面杯',
    price: 15,
    desc: '浇满滚烫奶白豚骨高汤，配上两片溏心叉烧与葱花，吸溜一口整个人都活了。',
    tags: ['热食', '夜宵', '浓郁'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M8 19h24l-2.5 12.5a2 2 0 0 1-2 1.5h-15a2 2 0 0 1-2-1.5L8 19Z" fill="#c94e35" stroke="#f6efe2" stroke-width="1.5"/><ellipse cx="20" cy="19" rx="12" ry="4" fill="#f3dfb6" stroke="#f6efe2" stroke-width="1.4"/><circle cx="16.5" cy="18.5" r="2.8" fill="#d97a4a"/><circle cx="23.5" cy="19" r="2.2" fill="#f2b84b"/><path d="M14 10c0-2 2-2 2-4M20 9c0-2 2-2 2-4M26 10c0-2 2-2 2-4" stroke="#f6efe2" stroke-width="1.4" stroke-linecap="round" opacity=".75"/></svg>`
  },
  {
    id: 'takoyaki',
    shelf: 'hot',
    name: '柴鱼花章鱼小丸子',
    price: 13,
    desc: '滚烫丸子顶着会跳舞的木鱼花，咬开是脆嫩章鱼粒与微甜照烧酱。',
    tags: ['热食', '香气', '解馋'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M7 24h26l-3 7H10l-3-7Z" fill="#4f3b2e" stroke="#f6efe2" stroke-width="1.4"/><circle cx="14.5" cy="20" r="5" fill="#d48341" stroke="#f6efe2" stroke-width="1.3"/><circle cx="25.5" cy="20" r="5" fill="#d48341" stroke="#f6efe2" stroke-width="1.3"/><circle cx="20" cy="16.5" r="5" fill="#dd8e49" stroke="#f6efe2" stroke-width="1.3"/><path d="M17 14c2-1.5 4 1.5 6 0" stroke="#5e8f6b" stroke-width="1.6" stroke-linecap="round"/></svg>`
  },
  {
    id: 'egg_tart',
    shelf: 'bakery',
    name: '焦糖酥皮葡式蛋挞',
    price: 11,
    desc: '现烤千层酥壳咬下去咔嚓作响，蛋奶布丁芯还带着焦糖斑点与微温。',
    tags: ['烘焙', '酥香', '暖甜'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M9 19h22l-3 11H12l-3-11Z" fill="#c9853b" stroke="#f6efe2" stroke-width="1.5"/><ellipse cx="20" cy="19" rx="11" ry="5" fill="#f5cf67" stroke="#f6efe2" stroke-width="1.4"/><ellipse cx="17.5" cy="18.5" rx="2.5" ry="1.2" fill="#7c411d" opacity=".75"/><ellipse cx="23.5" cy="19.5" rx="2" ry="1" fill="#7c411d" opacity=".65"/></svg>`
  },
  {
    id: 'melon_soda',
    shelf: 'cold',
    name: '复古蜜瓜冰淇淋苏打',
    price: 11,
    desc: '翡翠绿色气泡里漂着一颗香草冰球，像昭和老电影里发光的夏夜。',
    tags: ['冰爽', '复古', '甜蜜'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M12 14h16l-2 18H14l-2-18Z" fill="#52b878" stroke="#f6efe2" stroke-width="1.5"/><circle cx="20" cy="14" r="5.5" fill="#faf3e3" stroke="#f6efe2" stroke-width="1.2"/><circle cx="22.5" cy="9.5" r="2.3" fill="#d94e45"/><path d="M24 6l-1.5 5" stroke="#e6a84f" stroke-width="1.6" stroke-linecap="round"/></svg>`
  },
  {
    id: 'oat_latte',
    shelf: 'cold',
    name: '冰镇燕麦焦糖拿铁',
    price: 14,
    desc: '顺滑燕麦奶包裹微苦意式浓缩，不刺激肠胃也能稳稳赶走困意。',
    tags: ['提神', '轻盈', '丝滑'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M12 11h16l-2 21H14l-2-21Z" fill="#e5d1b5" stroke="#f6efe2" stroke-width="1.5"/><path d="M13 21h14l-1 11H14l-1-11Z" fill="#7d5238"/><path d="M13 17c4-2 10 2 14 0" stroke="#c9853b" stroke-width="1.8" stroke-linecap="round"/><path d="M23 6l-2 5" stroke="#f6efe2" stroke-width="1.6" stroke-linecap="round"/></svg>`
  },
  {
    id: 'mini_lantern',
    shelf: 'sundries',
    name: '掌心暖光钥匙扣小灯',
    price: 12,
    desc: '按一下就能亮起柔柔的琥珀光，照亮夜归人找钥匙孔的最后三米路。',
    tags: ['微光', '实用', '夜归'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="10" r="3.5" stroke="#f6efe2" stroke-width="1.5"/><rect x="13" y="15" width="14" height="17" rx="5" fill="#3a3028" stroke="#f6efe2" stroke-width="1.5"/><circle cx="20" cy="23.5" r="4.5" fill="#f7c865"/><path d="M20 19v-1.5M20 29.5V28M15.5 23.5H14M26 23.5h-1.5" stroke="#ffe7a3" stroke-width="1.3" stroke-linecap="round"/></svg>`
  },
  // ---- v9 全新扩充货品 (6 件：总计 56 件) ----
  {
    id: 'hot_cocoa',
    shelf: 'hot',
    name: '棉花糖海盐热可可',
    price: 12,
    desc: '浮着三颗慢慢融化的软绵棉花糖，捧着喝一口连指尖都暖和起来。',
    tags: ['热饮', '暖甜', '治愈'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="10" y="15" width="17" height="17" rx="4" fill="#6b3c2c" stroke="#f6efe2" stroke-width="1.5"/><path d="M27 19h3a3 3 0 0 1 0 6h-3" stroke="#f6efe2" stroke-width="1.5"/><rect x="13" y="13" width="5" height="4" rx="1.5" fill="#faf3e6"/><rect x="19" y="12" width="5" height="4.5" rx="1.5" fill="#faf3e6"/><path d="M16 9c0-1.8 1.8-1.8 1.8-3.6M22 9c0-1.8 1.8-1.8 1.8-3.6" stroke="#f6efe2" stroke-width="1.3" stroke-linecap="round" opacity=".7"/></svg>`
  },
  {
    id: 'matcha_parfait',
    shelf: 'bakery',
    name: '宇治抹茶生巧大福杯',
    price: 16,
    desc: '绵密抹茶生巧、红豆泥与软糯糯米圆子层层叠叠，一口尝尽日式甜意。',
    tags: ['甜点', '茶香', '精致'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M12 18h16l-2.5 14h-11L12 18Z" fill="rgba(246,239,226,0.18)" stroke="#f6efe2" stroke-width="1.5"/><path d="M13 22h14l-1.5 9h-11L13 22Z" fill="#5d8a55"/><circle cx="17" cy="16" r="4" fill="#f6efe2"/><circle cx="23" cy="16.5" r="3.5" fill="#709c66"/></svg>`
  },
  {
    id: 'iced_yuzu_americano',
    shelf: 'cold',
    name: '冰摇柚子冷萃美式',
    price: 15,
    desc: '清爽果香中和了深烘咖啡的微苦，加冰摇匀后泡沫细密得像云边。',
    tags: ['冰爽', '提神', '果香'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M12 11h16l-2 21H14l-2-21Z" fill="#4b2e21" stroke="#f6efe2" stroke-width="1.5"/><path d="M13.5 23h13l-1 8h-11l-1-8Z" fill="#e8b84c"/><circle cx="20" cy="17" r="2.5" fill="#f6efe2" opacity=".65"/><path d="M23 6l-2 5" stroke="#e6a84f" stroke-width="1.8" stroke-linecap="round"/></svg>`
  },
  {
    id: 'sparkling_plum',
    shelf: 'cold',
    name: '海盐紫苏冰梅气泡饮',
    price: 12,
    desc: '紫苏叶的清香撞上冰镇话梅气泡，一口下去把闷热和疲惫全吹散。',
    tags: ['冰爽', '微酸', '解乏'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="13" y="9" width="14" height="23" rx="3.5" fill="#8a5272" stroke="#f6efe2" stroke-width="1.5"/><circle cx="20" cy="22" r="4" fill="#d98fa6" opacity=".85"/><circle cx="18" cy="15" r="1.3" fill="#f6efe2"/><circle cx="22" cy="17" r="1.1" fill="#f6efe2"/><path d="M16 9V7h8v2" stroke="#f6efe2" stroke-width="1.5"/></svg>`
  },
  {
    id: 'neon_bento',
    shelf: 'hot',
    name: '霓虹夜宵关东煮寿喜锅',
    price: 24,
    isSignature: true,
    unlockedByDefault: false,
    unlockHint: '处理 2 次「街角随机小插曲」后研制的招牌热锅',
    desc: '肥牛、嫩豆腐、溏心蛋与萝卜在甜咸寿喜汤里咕嘟翻滚，深夜档终极满足。',
    tags: ['招牌限定', '滚烫', '正餐'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M7 20h26a13 13 0 0 1-26 0Z" fill="#2c2420" stroke="#e6a84f" stroke-width="1.6"/><ellipse cx="20" cy="20" rx="11.5" ry="4.2" fill="#b85d38"/><rect x="13" y="17" width="5" height="4" rx="1" fill="#f6efe2"/><circle cx="24" cy="19" r="3.2" fill="#f3be52"/><path d="M15 11c0-2 2-2 2-4M23 11c0-2 2-2 2-4" stroke="#f6efe2" stroke-width="1.4" stroke-linecap="round"/></svg>`
  },
  {
    id: 'paper_crane',
    shelf: 'special',
    name: '装满愿望的千纸鹤瓶',
    price: 0,
    isCurio: true,
    unlockedByDefault: false,
    unlockHint: '与 3 位顾客达成「♥ 挚友」羁绊（或 8 位 ★★★ 绝配）后获赠',
    desc: '玻璃瓶里叠满街角老友们用旧小票折成的千纸鹤，摇晃时会亮起暖金色微光。',
    tags: ['奇物', '心愿', '挚友'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="12" y="12" width="16" height="20" rx="5" fill="rgba(246,239,226,0.16)" stroke="#f6efe2" stroke-width="1.5"/><rect x="15" y="8" width="10" height="4" rx="1" fill="#c99562"/><path d="M16 22l4-5 5 4-4 3-5-2Z" fill="#f3cf68"/><path d="M18 27l3-3 4 2-3 2-4-1Z" fill="#e87a68"/></svg>`
  },
  // ---- v11 全新扩充货品 (6 件：总计 62 件) ----
  {
    id: 'curry_bun',
    shelf: 'hot',
    name: '芝士溏心咖喱包',
    price: 11,
    desc: '金黄脆皮里裹着浓香日式咖喱与拉丝芝士，加热后一口爆浆超治愈。',
    tags: ['热食', '酥脆', '浓香'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><ellipse cx="20" cy="22" rx="13" ry="9" fill="#d88c38" stroke="#f6efe2" stroke-width="1.5"/><ellipse cx="20" cy="20" rx="9" ry="5" fill="#e9a848"/><path d="M15 21c3-2 7-2 10 0" stroke="#8c4a18" stroke-width="1.6" stroke-linecap="round"/></svg>`
  },
  {
    id: 'chestnut_cake',
    shelf: 'bakery',
    name: '糖炒栗子蒙布朗',
    price: 15,
    desc: '绵密细滑的迁西板栗泥绕成小山丘，藏着一颗蜜渍糖栗与轻盈淡奶油。',
    tags: ['甜点', '秋日', '细腻'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M10 29c1-11 6-17 10-17s9 6 10 17H10Z" fill="#a66b43" stroke="#f6efe2" stroke-width="1.5"/><path d="M12 24h16M13 20h14M15 16h10" stroke="#7d4b29" stroke-width="1.3" stroke-linecap="round"/><circle cx="20" cy="11" r="3" fill="#e6a84f"/></svg>`
  },
  {
    id: 'white_peach_oolong',
    shelf: 'cold',
    name: '冰摇白桃乌龙茶',
    price: 13,
    desc: '冷萃高山乌龙茶底撞上水蜜桃果香，加冰摇出细密茶沫，清爽不甜腻。',
    tags: ['冰爽', '茶香', '果味'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M12 11h16l-2 21H14l-2-21Z" fill="#e5b384" stroke="#f6efe2" stroke-width="1.5"/><path d="M13 21h14l-1 11H14l-1-11Z" fill="#f29b8e" opacity=".82"/><circle cx="20" cy="17" r="2.4" fill="#f6efe2" opacity=".7"/><path d="M23 6l-2 5" stroke="#f6efe2" stroke-width="1.6" stroke-linecap="round"/></svg>`
  },
  {
    id: 'hand_cream',
    shelf: 'sundries',
    name: '桂花绵润护手霜',
    price: 11,
    desc: '淡淡晚秋桂花香，专为吹着冷风赶路或刚洗完画笔、工具的双手准备。',
    tags: ['照料', '桂花香', '实用'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M14 10h12l-2 19h-8l-2-19Z" fill="#f4e5c8" stroke="#f6efe2" stroke-width="1.5"/><rect x="17" y="29" width="6" height="4" rx="1" fill="#c98c3e"/><circle cx="20" cy="19" r="3" fill="#e8b84c"/></svg>`
  },
  {
    id: 'midnight_ramen_pot',
    shelf: 'hot',
    name: '深夜暖心拉面小火锅',
    price: 26,
    isSignature: true,
    unlockedByDefault: false,
    unlockHint: '完成 1 次「⚡ 三连单挑战」后研制的镇店热锅',
    desc: '砂锅里咕嘟沸腾的味增豚骨拉面、溏心蛋与肥牛卷，深夜高峰后的最高犒赏。',
    tags: ['招牌限定', '滚烫', '镇店'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M7 21h26a13 13 0 0 1-26 0Z" fill="#3b2a22" stroke="#f2b249" stroke-width="1.6"/><ellipse cx="20" cy="21" rx="11.5" ry="4" fill="#d9783e"/><circle cx="16" cy="20" r="3" fill="#f6efe2"/><circle cx="16" cy="20" r="1.5" fill="#f2b249"/><path d="M21 19c2 1 4-1 6 1" stroke="#f6efe2" stroke-width="1.6" stroke-linecap="round"/><path d="M15 11c0-2 2-2 2-4M23 11c0-2 2-2 2-4" stroke="#f6efe2" stroke-width="1.4" stroke-linecap="round"/></svg>`
  },
  {
    id: 'firefly_lamp',
    shelf: 'special',
    name: '萤火提灯玻璃瓶',
    price: 0,
    isCurio: true,
    unlockedByDefault: false,
    unlockHint: '在「📮 街角信箱」回复 3 封邻居来信后获赠的珍藏奇物',
    desc: '瓶中飘着七颗永不熄灭的暖金萤火，轻轻一晃，整条街的夜色都变得温柔。',
    tags: ['奇物', '萤火', '书信'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="12" y="12" width="16" height="20" rx="5" fill="rgba(255,222,125,0.22)" stroke="#f6efe2" stroke-width="1.5"/><path d="M16 12V9a4 4 0 0 1 8 0v3" stroke="#e6a84f" stroke-width="1.6"/><circle cx="18" cy="20" r="2" fill="#ffe58f"/><circle cx="23" cy="24" r="1.6" fill="#ffe58f"/><circle cx="17" cy="26" r="1.3" fill="#ffe58f"/></svg>`
  },
  // ---- v12 全新扩充货品 (6 件：总计 68 件) ----
  {
    id: 'mentaiko_riceball',
    shelf: 'hot',
    name: '炙烤明太子海苔饭卷',
    price: 12,
    desc: '微辣鲜香的明太子酱刷在焦香米卷上，咬下去外脆内糯，深夜加班一口回魂。',
    tags: ['热食', '微辣', '饱腹'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="9" y="14" width="22" height="14" rx="5" fill="#f6efe2" stroke="#d9c6b0" stroke-width="1.5"/><rect x="14" y="14" width="12" height="14" fill="#2b2623"/><circle cx="20" cy="21" r="3.2" fill="#e2674a"/><path d="M15 9c0-2 1.8-2 1.8-4M23 9c0-2 1.8-2 1.8-4" stroke="#f6efe2" stroke-width="1.3" stroke-linecap="round" opacity=".7"/></svg>`
  },
  {
    id: 'taro_mochi_pie',
    shelf: 'bakery',
    name: '芋泥麻薯酥皮派',
    price: 14,
    desc: '层层起酥的烤派里包着绵密荔浦芋泥与拉丝白麻薯，加热后香气直往鼻尖钻。',
    tags: ['烘焙', '芋泥', '拉丝'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="8" y="13" width="24" height="15" rx="6" fill="#d89b52" stroke="#f6efe2" stroke-width="1.5"/><ellipse cx="20" cy="20.5" rx="7" ry="4" fill="#b48bc4"/><path d="M13 17l2 7M20 16v9M27 17l-2 7" stroke="#8a5220" stroke-width="1.4" stroke-linecap="round"/></svg>`
  },
  {
    id: 'jasmine_lemon_tea',
    shelf: 'cold',
    name: '暴打茉莉柠檬冰茶',
    price: 12,
    desc: '手捣香水柠檬撞上冷泡双瓣茉莉绿茶，清爽解腻，看书赶论文时喝一口瞬间清醒。',
    tags: ['冰爽', '花香', '提神'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M12 11h16l-2 21H14l-2-21Z" fill="#e9d26b" stroke="#f6efe2" stroke-width="1.5"/><circle cx="19" cy="22" r="4" fill="#f7e89b" stroke="#e6a84f" stroke-width="1.2"/><path d="M23 6l-2 5" stroke="#f6efe2" stroke-width="1.6" stroke-linecap="round"/></svg>`
  },
  {
    id: 'mugwort_patch',
    shelf: 'sundries',
    name: '艾草暖颈舒缓贴',
    price: 10,
    desc: '淡淡中草药艾香持续发热六小时，贴在酸痛的后颈上，就像披了一条隐形热毛巾。',
    tags: ['照料', '热敷', '放松'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M9 17c0-3 4-5 11-5s11 2 11 5v6c0 3-4 5-11 5s-11-2-11-5v-6Z" fill="#77966d" stroke="#f6efe2" stroke-width="1.5"/><path d="M16 20c2-2 6-2 8 0" stroke="#f6efe2" stroke-width="1.6" stroke-linecap="round"/></svg>`
  },
  {
    id: 'starry_tiramisu',
    shelf: 'bakery',
    name: '星夜海盐提拉米苏',
    price: 25,
    isSignature: true,
    unlockedByDefault: false,
    unlockHint: '在「🎴 街角扭蛋机」集齐 4 枚不同挂件后解锁的星夜甜点',
    desc: '撒满可可金粉的马斯卡彭慕斯，像把整片仲夏星空舀进小铁盒里。',
    tags: ['招牌限定', '甜点', '星空'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="9" y="14" width="22" height="16" rx="3" fill="#5e3a28" stroke="#f2cf75" stroke-width="1.5"/><rect x="10" y="19" width="20" height="5" fill="#f7eedc"/><path d="M20 10l1.2 2.4 2.6.4-1.9 1.8.4 2.6-2.3-1.2-2.3 1.2.4-2.6-1.9-1.8 2.6-.4L20 10Z" fill="#ffe084"/></svg>`
  },
  {
    id: 'moonlight_musicbox',
    shelf: 'special',
    name: '月光街角八音盒',
    price: 0,
    isCurio: true,
    unlockedByDefault: false,
    unlockHint: '累计转动 5 次「🎴 街角扭蛋机」或集齐 6 枚挂件后获赠的珍藏奇物',
    desc: '拧上发条会叮咚奏出《街角24H》的温柔旋律，让每位思乡或迷茫的夜归人停下脚步。',
    tags: ['奇物', '音乐', '月光'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="9" y="15" width="22" height="16" rx="3" fill="#3a334a" stroke="#f6efe2" stroke-width="1.5"/><circle cx="20" cy="23" r="4.5" fill="#e6a84f"/><path d="M18 11c2-2 4-2 6 0" stroke="#ffe084" stroke-width="1.6" stroke-linecap="round"/><path d="M31 23h3" stroke="#f6efe2" stroke-width="1.8" stroke-linecap="round"/></svg>`
  },
  {
    id: 'truffle_oden_skewer',
    shelf: 'hot',
    name: '黑松露溏心关东煮串',
    price: 16,
    desc: '淋上黑松露菌菇高汤的溏心蛋与魔芋丝串，深夜一口就能抚平所有奔波。',
    tags: ['热食', '松露', '暖胃'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M10 31L30 11" stroke="#e6c38d" stroke-width="2" stroke-linecap="round"/><circle cx="17" cy="24" r="4.5" fill="#f5e4c3" stroke="#5a4332" stroke-width="1.3"/><circle cx="17" cy="24" r="2" fill="#e88b3a"/><rect x="21" y="13" width="7" height="7" rx="2" fill="#6c584c" stroke="#f6efe2" stroke-width="1.2"/></svg>`
  },
  {
    id: 'yuzu_cheesecake',
    shelf: 'bakery',
    name: '柚香流心巴斯克切角',
    price: 19,
    desc: '焦糖微苦表层包裹着清香黄柚奶酪流心，配冰美式或热奶都恰到好处。',
    tags: ['烘焙', '柚子', '流心'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M9 26L21 11l11 15H9Z" fill="#f6d479" stroke="#f6efe2" stroke-width="1.4"/><path d="M9 26h23v4H9v-4Z" fill="#8b5632"/><circle cx="20" cy="21" r="2.2" fill="#ffe88e"/></svg>`
  },
  {
    id: 'osmanthus_cold_brew',
    shelf: 'cold',
    name: '桂花蜜冷萃冰美式',
    price: 15,
    desc: '14小时低温冷萃咖啡融进晚秋金桂蜜，入口清冽回甘，毫无深夜苦涩。',
    tags: ['冷饮', '桂花', '提神'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M13 13h14l-1.8 18H14.8L13 13Z" fill="#5a3927" stroke="#f6efe2" stroke-width="1.5"/><path d="M14 19h12l-1 11H15l-1-11Z" fill="#c58a3a" opacity=".7"/><circle cx="18" cy="16" r="1.4" fill="#ffe084"/><circle cx="22" cy="17" r="1.2" fill="#ffe084"/></svg>`
  },
  {
    id: 'vinyl_coaster',
    shelf: 'sundries',
    name: '黑胶唱片软木杯垫',
    price: 12,
    desc: '微缩黑胶纹路的防烫软木杯垫，把热饮放上去就像按下了深夜播放键。',
    tags: ['杂货', '黑胶', '复古'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="12" fill="#23232c" stroke="#f6efe2" stroke-width="1.5"/><circle cx="20" cy="20" r="7.5" stroke="rgba(255,255,255,0.22)" stroke-width="1"/><circle cx="20" cy="20" r="3.5" fill="#e8944a"/></svg>`
  },
  {
    id: 'sakura_bento',
    shelf: 'hot',
    name: '星光鳗鱼玉子烧御膳',
    price: 28,
    isSignature: true,
    unlockedByDefault: false,
    unlockHint: '累计营业额达到 ¥2200 或购置 12 项永久装潢后研发的终极招牌御膳',
    desc: '炙烤蒲烧鳗鱼配厚烧玉子与明太子米饭，掀开漆盒的瞬间整条街都飘起香气。',
    tags: ['招牌限定', '御膳', '奢华'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="7" y="12" width="26" height="18" rx="3.5" fill="#2b2228" stroke="#f2cf75" stroke-width="1.6"/><rect x="10" y="15" width="11" height="12" rx="2" fill="#9e4b28"/><rect x="23" y="15" width="7" height="12" rx="2" fill="#f5cf64"/><path d="M12 18h7M12 22h7" stroke="#f7e2b8" stroke-width="1.2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'aurora_snowglobe',
    shelf: 'special',
    name: '装满极光雪夜的水晶球',
    price: 0,
    isCurio: true,
    unlockedByDefault: false,
    unlockHint: '累计接待 35 位顾客或集齐 8 枚扭蛋挂件后获赠的星夜奇物',
    desc: '轻轻摇晃就会飘起翠绿极光与细碎星雪，仿佛把北方冬夜的奇迹装进掌心。',
    tags: ['奇物', '极光', '奇迹'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="18" r="10.5" fill="#1d3347" stroke="#9fe3c0" stroke-width="1.5"/><path d="M12 18c4-5 12-5 16 0" stroke="#7fe7c4" stroke-width="2" stroke-linecap="round" opacity=".85"/><rect x="13" y="28" width="14" height="5" rx="2" fill="#7c5b3e" stroke="#f6efe2" stroke-width="1.3"/></svg>`
  },
  {
    id: 'eel_tamago_sando',
    shelf: 'hot',
    name: '厚烧玉子鳗鱼热压吐司',
    price: 18,
    desc: '焦脆黄油吐司夹进嫩滑厚蛋烧与炙烤蒲烧鳗鱼，一口咬下热气直冲鼻尖。',
    tags: ['热食', '鳗鱼', '玉子烧'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="8" y="13" width="24" height="16" rx="4" fill="#d99b52" stroke="#f6efe2" stroke-width="1.4"/><rect x="10" y="18" width="20" height="5" rx="1.5" fill="#f5cf64"/><rect x="11" y="23" width="18" height="3.5" rx="1" fill="#8a3e22"/></svg>`
  },
  {
    id: 'fig_tart',
    shelf: 'bakery',
    name: '无花果焦糖酥皮塔',
    price: 20,
    desc: '烤出微焦蜜香的新鲜无花果落在杏仁奶油塔壳上，深夜甜点里的低调贵族。',
    tags: ['烘焙', '无花果', '焦糖'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M9 22h22l-3 9H12l-3-9Z" fill="#d19453" stroke="#f6efe2" stroke-width="1.4"/><circle cx="17" cy="19" r="4" fill="#8f3f58"/><circle cx="23" cy="19" r="4" fill="#a94f69"/><circle cx="20" cy="16" r="3.5" fill="#c9677b"/></svg>`
  },
  {
    id: 'matcha_tonic',
    shelf: 'cold',
    name: '宇治抹茶青柠汤力冰饮',
    price: 16,
    desc: '手打浓抹茶缓流进气泡青柠汤力水，清苦回甘与细密气泡瞬间唤醒困意。',
    tags: ['冷饮', '抹茶', '气泡'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M13 12h14l-2 19H15l-2-19Z" fill="#6ca868" stroke="#f6efe2" stroke-width="1.5"/><path d="M14.5 21h11l-1 9H15.5l-1-9Z" fill="#d8f0c8" opacity=".75"/><circle cx="20" cy="15" r="2.5" fill="#b8e36c"/></svg>`
  },
  {
    id: 'brass_bookmark',
    shelf: 'sundries',
    name: '黄铜银杏叶书签',
    price: 14,
    desc: '蚀刻叶脉的哑光黄铜银杏叶书签，夹进深夜未读完的书页像存住一片秋光。',
    tags: ['杂货', '书签', '黄铜'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M20 28V18M20 20c-7 0-11-5-9-10 3 2 6 2 9 0 3 2 6 2 9 0 2 5-2 10-9 10Z" fill="#e8bc5c" stroke="#f6efe2" stroke-width="1.3" stroke-linejoin="round"/></svg>`
  },
  {
    id: 'midnight_sukiyaki_set',
    shelf: 'hot',
    name: '霜降和牛月见寿喜烧锅',
    price: 30,
    isSignature: true,
    unlockedByDefault: false,
    unlockHint: '触发 2 次「🔥 深夜微光高峰」或累计接待 50 位顾客后研发的殿堂级招牌锅',
    desc: '滚烫铁锅里翻涌着甜咸昆布汁、霜降肥牛与一颗金黄月见蛋，暖到骨子里。',
    tags: ['招牌限定', '和牛', '寿喜烧'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><ellipse cx="20" cy="23" rx="13" ry="8" fill="#2a2326" stroke="#f2cf75" stroke-width="1.6"/><ellipse cx="20" cy="22" rx="10" ry="5.5" fill="#8b3f2b"/><circle cx="20" cy="21.5" r="3.2" fill="#ffd15c"/></svg>`
  },
  {
    id: 'nebula_hourglass',
    shelf: 'special',
    name: '盛满星云流沙的玻璃沙漏',
    price: 0,
    isCurio: true,
    unlockedByDefault: false,
    unlockHint: '累计抽出 3 次「🎋 今日运势」或邂逅 35 位顾客后获赠的星云奇物',
    desc: '翻转后紫蓝星云细沙缓缓坠落，据说凝视三秒就能把焦虑轻轻放回过去。',
    tags: ['奇物', '星云', '时间'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M12 9h16M12 31h16M14 9c0 7 6 9 6 11s-6 4-6 11M26 9c0 7-6 9-6 11s6 4 6 11" stroke="#c8b5ff" stroke-width="1.6" stroke-linecap="round"/><path d="M17 28h6l-3-5-3 5Z" fill="#8bd9ff"/></svg>`
  },
  {
    id: 'truffle_tamago_rice',
    shelf: 'hot',
    name: '黑松露滑蛋盖饭',
    price: 19,
    desc: '半熟流心滑蛋盖在粒粒分明的热米饭上，淋一勺黑松露酱油瞬间香气扑鼻。',
    tags: ['热食', '松露', '滑蛋'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M8 21h24a12 12 0 0 1-24 0Z" fill="#3a322d" stroke="#f6efe2" stroke-width="1.4"/><ellipse cx="20" cy="20" rx="11" ry="5" fill="#f5cf64"/><circle cx="17" cy="19" r="1.5" fill="#3a2c22"/><circle cx="23" cy="20" r="1.4" fill="#3a2c22"/></svg>`
  },
  {
    id: 'matcha_basque_roll',
    shelf: 'bakery',
    name: '宇治抹茶生乳卷',
    price: 18,
    desc: '松软微苦的宇治抹茶戚风裹着北海道厚乳奶油，切开像一卷碧绿云朵。',
    tags: ['烘焙', '抹茶', '生乳卷'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="21" r="11" fill="#5e9157" stroke="#f6efe2" stroke-width="1.4"/><circle cx="20" cy="21" r="6.5" fill="#faf3e3"/><path d="M20 17a4 4 0 1 1-3.5 5.8" stroke="#5e9157" stroke-width="1.8" stroke-linecap="round"/></svg>`
  },
  {
    id: 'blood_orange_soda',
    shelf: 'cold',
    name: '西西里血橙迷迭香苏打',
    price: 14,
    desc: '酸甜鲜亮的血橙汁撞上绵密气泡与一枝新鲜迷迭香，一口吹散闷热与困倦。',
    tags: ['冷饮', '血橙', '气泡'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M13 11h14l-2 20H15l-2-20Z" fill="#d94e3f" stroke="#f6efe2" stroke-width="1.5"/><circle cx="20" cy="21" r="4.5" fill="#f58b5c" stroke="#f6efe2" stroke-width="1.1"/><path d="M23 7l-2 7" stroke="#68a86b" stroke-width="1.8" stroke-linecap="round"/></svg>`
  },
  {
    id: 'cedar_incense_cones',
    shelf: 'sundries',
    name: '雪松檀香助眠线香',
    price: 15,
    desc: '点上一支只需十秒，温暖沉静的雪松木香便会把夜里的浮躁轻轻抚平。',
    tags: ['杂货', '香氛', '助眠'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M10 28h20l-2 4H12l-2-4Z" fill="#6b4d3b" stroke="#f6efe2" stroke-width="1.3"/><path d="M20 14l5 14H15l5-14Z" fill="#b57c4a" stroke="#f6efe2" stroke-width="1.2"/><path d="M20 12c0-2.5 2.2-3 2-5.5" stroke="#e9e0d2" stroke-width="1.5" stroke-linecap="round"/></svg>`
  },
  {
    id: 'aurora_ramen_banquet',
    shelf: 'hot',
    name: '极光蟹黄溏心拉面御膳',
    price: 32,
    isSignature: true,
    unlockedByDefault: false,
    unlockHint: '累计拆开 2 次「🎁 满5单营业礼盒」或总营业额达 ¥3500 后研发的巅峰招牌御膳',
    desc: '金黄蟹黄高汤浇在手打拉面与溏心蛋上，深夜端出时整条街都飘起奢华暖香。',
    tags: ['招牌限定', '蟹黄', '御膳'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M7 20h26a13 13 0 0 1-26 0Z" fill="#23293a" stroke="#ffe084" stroke-width="1.6"/><ellipse cx="20" cy="20" rx="11.5" ry="4.5" fill="#f2a83b"/><circle cx="16" cy="19.5" r="2.8" fill="#faf3e3"/><circle cx="16" cy="19.5" r="1.4" fill="#e86f2c"/><path d="M22 18.5c2 1 4-1 6 1" stroke="#faf3e3" stroke-width="1.6" stroke-linecap="round"/></svg>`
  },
  {
    id: 'prism_kaleidoscope',
    shelf: 'special',
    name: '装满街灯倒影的万花筒',
    price: 0,
    isCurio: true,
    unlockedByDefault: false,
    unlockHint: '拆开 1 次「🎁 满5单营业礼盒」或邂逅 40 位顾客后获赠的琉璃奇物',
    desc: '对着便利店暖灯轻轻一转，整座城市的霓虹、雨丝与笑脸都会化作璀璨星花。',
    tags: ['奇物', '万花筒', '光影'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="13" y="8" width="14" height="24" rx="4" transform="rotate(18 20 20)" fill="#3b335c" stroke="#ffe084" stroke-width="1.5"/><circle cx="20" cy="20" r="4.5" fill="#8bd9ff" opacity=".85"/><path d="M20 14v12M14 20h12" stroke="#ffe084" stroke-width="1.2"/></svg>`
  },
  {
    id: 'yuzu_tonkotsu_ramen',
    name: '柚子猪骨浓汤拉面',
    shelf: 'hot',
    price: 21,
    desc: '慢熬八小时的乳白猪骨汤里滴入新鲜高知柚子皮油，浓郁又不腻，最抚深夜疲惫。',
    tags: ['热食', '拉面', '柚香'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M8 19h24c0 8-5 13-12 13S8 27 8 19Z" fill="#e9d8be" stroke="#6f4d35" stroke-width="1.5"/><ellipse cx="20" cy="19" rx="12" ry="4" fill="#f7e7c4"/><circle cx="24" cy="18" r="2.8" fill="#f2c14e"/><path d="M13 13c1-2 3-2 4 0M20 12c1-2 3-2 4 0" stroke="#fff3db" stroke-width="1.3" stroke-linecap="round"/></svg>`
  },
  {
    id: 'chestnut_mont_blanc',
    name: '栗子蒙布朗小塔',
    shelf: 'bakery',
    price: 19,
    desc: '细密甘甜的法式栗子泥层层盘绕在酥脆杏仁塔底上，咬开藏着轻盈朗姆淡奶油。',
    tags: ['甜点', '栗子', '治愈'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M10 28h20l-2 5H12l-2-5Z" fill="#d9a15b" stroke="#6b4423" stroke-width="1.4"/><path d="M11 28c1-9 5-16 9-16s8 7 9 16H11Z" fill="#8c5a36"/><path d="M14 24h12M15 20h10M17 16h6" stroke="#c79563" stroke-width="1.2" stroke-linecap="round"/><circle cx="20" cy="11" r="2" fill="#f5d78e"/></svg>`
  },
  {
    id: 'kyoho_grape_calpis',
    name: '巨峰葡萄乳酸气泡饮',
    shelf: 'cold',
    price: 13,
    desc: '熟透巨峰葡萄果酱撞上冰爽微酸乳酸菌，加冰后紫霞般渐变，一口回到晚风夏夜。',
    tags: ['冷饮', '葡萄', '清爽'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="13" y="10" width="14" height="22" rx="4" fill="#8858a8" stroke="#f0d9ff" stroke-width="1.4"/><rect x="14" y="21" width="12" height="10" rx="2" fill="#f3e6ff" opacity=".82"/><circle cx="18" cy="16" r="1.5" fill="#fff"/><circle cx="22" cy="18" r="1.2" fill="#fff"/></svg>`
  },
  {
    id: 'brass_pocket_warmer',
    name: '复古黄铜怀炉暖手宝',
    shelf: 'sundries',
    price: 17,
    desc: '雕有星纹镂空孔的复古黄铜小怀炉，握在掌心能持续散发六小时温柔恒温。',
    tags: ['杂货', '暖手', '复古'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="12" y="11" width="16" height="20" rx="6" fill="#d6a24c" stroke="#ffe5a3" stroke-width="1.5"/><circle cx="20" cy="19" r="3" stroke="#5c3d15" stroke-width="1.3"/><path d="M17 25h6" stroke="#5c3d15" stroke-width="1.4" stroke-linecap="round"/></svg>`
  },
  {
    id: 'starlight_sukiyaki_pot',
    name: '星夜和牛寿喜锅御膳',
    shelf: 'hot',
    price: 35,
    isSignature: true,
    unlockHint: '累计售出 5 次「✨ 今日特推」商品或总营业额达 ¥4200 解锁',
    desc: '厚切霜降和牛浸润甜咸关东寿喜汁，配无菌兰皇蛋与京葱豆腐，镇店级深夜奢享。',
    tags: ['镇店', '热食', '和牛'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><ellipse cx="20" cy="24" rx="13" ry="8" fill="#2c2420" stroke="#f2c46d" stroke-width="1.6"/><ellipse cx="20" cy="22" rx="10" ry="5" fill="#a8432d"/><circle cx="23" cy="21" r="2.6" fill="#ffd25a"/><circle cx="15" cy="22" r="2.2" fill="#f5e6cc"/></svg>`
  },
  {
    id: 'moonstone_windbell',
    name: '月光石星夜风铃坠',
    shelf: 'special',
    price: 0,
    isCurio: true,
    unlockHint: '累计拆开 4 次满5单礼盒或累计售出 3 次「✨ 今日特推」解锁',
    desc: '镶嵌着微蓝月光石的玻璃风铃坠，夜风掠过时会映出一圈细碎如银河般的柔光。',
    tags: ['奇物', '月光石', '风铃'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M20 7v6" stroke="#e8dcc8" stroke-width="1.4"/><path d="M13 21a7 7 0 0 1 14 0v3H13v-3Z" fill="#7aa8e8" stroke="#e4f0ff" stroke-width="1.4"/><circle cx="20" cy="28" r="2.5" fill="#cde3ff"/><path d="M20 30v4" stroke="#f5d98e" stroke-width="1.4"/></svg>`
  }
];

// ============================================================================
// 18 位奇妙顾客档案
// ============================================================================

export const CUSTOMERS = [
  {
    id: 'linchuan',
    name: '林川',
    role: '凌晨刚发完版本的前端工程师',
    periods: ['night', 'predawn'],
    request: '“呼……终于把最后一个线上 bug 修完了。胃里空得发慌，眼睛也酸得发干，想来点热乎饱腹或能放松一下的东西。”',
    hints: ['胃里发空', '用眼过度', '热乎慰藉'],
    perfectItems: ['oden', 'sweet_potato', 'onigiri', 'eye_mask', 'ramen_cup'],
    warmItems: ['ginger_cola', 'hot_milk', 'corn_dog', 'pause_hourglass', 'takoyaki'],
    responses: {
      perfect: '“哇，这口热乎的下去整个人都活过来了！谢谢你，今晚的便利店比任何会议室都温柔。”',
      warm: '“唔，虽然不是我想象的宵夜，但这股暖意刚好够我走回地铁站。辛苦值班啦！”',
      curious: '“哈哈，半夜递给我这个也太跳脱了——不过莫名让我清醒了不少，谢谢！”'
    },
    bio: '总背着装满贴纸的旧电脑包。每次发完版本都会来买一碗多加萝卜的关东煮。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="46" ry="26" fill="#3b4b59"/><rect x="52" y="122" width="36" height="24" rx="8" fill="#d9c6b0"/><circle cx="70" cy="76" r="34" fill="#f1d9c1"/><path d="M36 72c2-24 18-38 35-38 20 0 33 14 33 38-8-10-18-13-34-13-14 0-25 4-34 13Z" fill="#2c2522"/><rect x="49" y="70" width="16" height="12" rx="4" stroke="#2c2522" stroke-width="2.2"/><rect x="75" y="70" width="16" height="12" rx="4" stroke="#2c2522" stroke-width="2.2"/><path d="M65 76h10" stroke="#2c2522" stroke-width="2"/><circle cx="57" cy="76" r="2.2" fill="#2c2522"/><circle cx="83" cy="76" r="2.2" fill="#2c2522"/><path d="M64 91c3.5 2.5 8.5 2.5 12 0" stroke="#7c5442" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'tuanzi',
    name: '团子',
    role: '离家出走两小时的胖橘猫',
    periods: ['night', 'dusk', 'afternoon'],
    request: '“喵呜……（它把毛茸茸的前爪搭在木柜台边缘，认真地盯着冷柜最下层，尾巴一甩一甩，似乎在抗议家里晚饭少了小鱼干。）”',
    hints: ['毛茸茸顾客', '盯着冷柜', '鲜香小零食'],
    perfectItems: ['fish_snack', 'hot_milk'],
    warmItems: ['hand_warmer', 'cloud_candy', 'daifuku', 'takoyaki'],
    responses: {
      perfect: '“呼噜呼噜——！（团子满足地蹭了蹭你的手背，叼起包装袋，留下了一枚小小的肉垫印。）”',
      warm: '“喵~（它闻了闻，歪着脑袋把耳朵贴在暖和的地方眯起了眼，决定原谅铲屎官半小时。）”',
      curious: '“喵？（它用爪子轻轻推了推，又抬头看你，仿佛在说：人类真是奇怪，但我勉强收下了。）”'
    },
    bio: '住在隔壁二楼阳台。每次和主人冷战，就会来便利店门口吹空调顺便蹭一包小鱼干。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="144" rx="42" ry="26" fill="#e59a54"/><path d="M40 58L47 28l22 18M100 58L93 28 71 46" fill="#e59a54"/><path d="M44 52l4-16 12 10M96 52l-4-16-12 10" fill="#f3c5a2"/><circle cx="70" cy="82" r="36" fill="#eea660"/><ellipse cx="70" cy="94" rx="22" ry="16" fill="#faebd7"/><path d="M64 48v10M70 46v12M76 48v10" stroke="#b5672c" stroke-width="2.5" stroke-linecap="round"/><circle cx="56" cy="79" r="3.4" fill="#2c241e"/><circle cx="84" cy="79" r="3.4" fill="#2c241e"/><path d="M67 87h6l-3 3.5-3-3.5Z" fill="#d97b6c"/><path d="M64 93c2 2 4 2 6 0 2 2 4 2 6 0" stroke="#5a3b2a" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'chronos',
    name: '季言',
    role: '弄丢返程车票的时间旅人',
    periods: ['predawn', 'night'],
    request: '“抱歉打扰，我的怀表停在 1998 年的夏夜了。有没有什么能让旧机器重新走起来，或者干脆带我回一趟旧夏天的小东西？”',
    hints: ['旧怀表没电', '怀念旧夏天', '时间奇物'],
    perfectItems: ['battery', 'old_summer', 'time_ticket', 'pause_hourglass'],
    warmItems: ['plum_wine', 'postcard', 'black_coffee', 'starlight_jar', 'melon_soda'],
    responses: {
      perfect: '“就是这个！听——怀表重新滴答响起来了。下次路过这个世纪，我一定还来光顾。”',
      warm: '“嗯，味道很像我出发那天的风。虽然还没找到车票，但在这里多待一晚也不错。”',
      curious: '“你们这个年代的便利店真有意思，连这种意料之外的补给品都有卖。”'
    },
    bio: '穿着总是略显宽大的风衣，口袋里装着不同年份的公交票根和一颗永远走不准的铜怀表。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="48" ry="26" fill="#5c4938"/><path d="M44 126l26 22 26-22" fill="#8b6f54"/><circle cx="70" cy="76" r="32" fill="#ebd5be"/><path d="M35 60c0-18 16-30 35-30s35 12 35 30H35Z" fill="#3a2f29"/><rect x="26" y="57" width="88" height="7" rx="3.5" fill="#4b3c34"/><circle cx="58" cy="78" r="2.6" fill="#2b231e"/><circle cx="82" cy="78" r="2.6" fill="#2b231e"/><path d="M63 91c4 2 10 2 14 0" stroke="#6c4d3e" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'suqing',
    name: '苏晴',
    role: '刚结束十二小时夜班的急诊护士',
    periods: ['dawn', 'predawn'],
    request: '“终于交完班啦……站了一整夜，脚后跟磨得有点疼，脑袋也嗡嗡的。能给我一样舒服点、能让我回去好好睡一觉的东西吗？”',
    hints: ['脚后跟磨破', '需要安神', '温和照料'],
    perfectItems: ['hot_milk', 'bandaid', 'cloud_candy', 'eye_mask', 'mini_lantern'],
    warmItems: ['oden', 'sweet_potato', 'hand_warmer', 'daifuku', 'oat_latte'],
    responses: {
      perfect: '“你真的好细心……手里暖暖的，感觉紧绷了一整晚的肩膀终于落下来了。晚安，早班加油！”',
      warm: '“谢谢你，光是走进来听见那声门铃，就觉得今天被好好接住了。”',
      curious: '“诶？没想到你会递给我这个，不过笑了一下，好像真的没那么累了。”'
    },
    bio: '白大褂口袋里常年备着水果糖。她说清晨六点的便利店是整座城市最像家的地方。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="46" ry="26" fill="#dce6e8"/><path d="M56 124h28v24H56z" fill="#7aa6a0"/><circle cx="70" cy="76" r="33" fill="#f4dcc6"/><path d="M37 78c0-25 14-42 33-42s33 17 33 42c-6-14-14-20-33-20s-27 6-33 20Z" fill="#3b2f2a"/><circle cx="70" cy="36" r="10" fill="#3b2f2a"/><circle cx="58" cy="78" r="2.6" fill="#2b231e"/><circle cx="82" cy="78" r="2.6" fill="#2b231e"/><path d="M63 90c4 3 10 3 14 0" stroke="#8a5a4a" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'azhe',
    name: '阿哲',
    role: '在天桥下弹吉他的雨夜乐手',
    periods: ['night', 'dusk'],
    request: '“刚收起琴盒就下起雨了，头发全淋湿，手指冻得按不住和弦。帮我挑点能挡雨或者驱寒的吧，不然明天嗓子要哑了。”',
    hints: ['淋了雨', '手指发冷', '驱寒润喉'],
    perfectItems: ['umbrella', 'ginger_cola', 'hand_warmer', 'yuzu_tea'],
    warmItems: ['oden', 'battery', 'sweet_potato', 'corn_dog', 'ramen_cup', 'takoyaki'],
    responses: {
      perfect: '“太救命了！等雨停了，我把刚写完的新歌起名叫《街角24H》，第一个弹给你听。”',
      warm: '“谢啦老板，有这个垫着，我一路小跑回出租屋肯定没问题。”',
      curious: '“哈哈，这搭配很有即兴爵士的味道，我收下了！”'
    },
    bio: '琴盒上贴着三张褪色的 livehouse 贴纸。据说他最喜欢在便利店门口的屋檐下躲雨写词。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="46" ry="26" fill="#463830"/><path d="M50 128l20 14 20-14" stroke="#c94e35" stroke-width="5" stroke-linecap="round"/><circle cx="70" cy="76" r="32" fill="#eccfb4"/><path d="M36 74c2-26 16-40 34-40 19 0 32 14 34 40-10-12-20-16-34-16s-24 4-34 16Z" fill="#26201d"/><path d="M40 54c8-10 52-10 60 0" stroke="#c94e35" stroke-width="5" stroke-linecap="round"/><circle cx="58" cy="78" r="2.6" fill="#26201d"/><circle cx="82" cy="78" r="2.6" fill="#26201d"/><path d="M64 91c4 2.5 8 2.5 12 0" stroke="#7a5140" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'xiaoyu',
    name: '小屿',
    role: '把毕业情书折了七遍的高中生',
    periods: ['afternoon', 'dusk'],
    request: '“那个……明天就要毕业典礼了，我有句话憋了整整两年一直不敢说。店里有没有能让人鼓起一点点勇气，或者帮我写下来的东西？”',
    hints: ['毕业告白', '需要勇气', '甜蜜心意'],
    perfectItems: ['courage_can', 'postcard', 'peach_soda', 'strawberry_sando', 'melon_soda'],
    warmItems: ['plum_wine', 'old_summer', 'lucky_coin', 'pudding'],
    responses: {
      perfect: '“嗯！握在手里突然不那么紧张了……明天我一定会好好说出口的，谢谢你！”',
      warm: '“尝一口好像心里亮堂了一点。就算明天结巴了，应该也没关系吧？”',
      curious: '“虽然有点出乎意料，但老板你这么淡定，我也跟着放松下来了。”'
    },
    bio: '书包挂着一只褪色的蓝鲸挂件。每次放学路过都会在玻璃窗外张望两秒。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="44" ry="26" fill="#2f3f58"/><path d="M55 125l15 16 15-16" fill="#f6efe2"/><circle cx="70" cy="76" r="32" fill="#f5dec8"/><path d="M38 74c0-24 14-38 32-38s32 14 32 38c-7-11-16-16-32-16s-25 5-32 16Z" fill="#2a2422"/><circle cx="58" cy="78" r="2.7" fill="#2a2422"/><circle cx="82" cy="78" r="2.7" fill="#2a2422"/><ellipse cx="51" cy="84" rx="4" ry="2.2" fill="#e89a8c" opacity=".6"/><ellipse cx="89" cy="84" rx="4" ry="2.2" fill="#e89a8c" opacity=".6"/><path d="M64 90c3.5 2.5 8.5 2.5 12 0" stroke="#8a5a4a" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'laozhou',
    name: '老周',
    role: '开第一班 05:30 公交车的老师傅',
    periods: ['dawn', 'predawn'],
    request: '“早啊小老板！还有二十分钟发首班车，路上风大，给我拿份顶饱又能提提神的早饭吧。”',
    hints: ['清晨早班', '顶饱扎实', '提神醒脑'],
    perfectItems: ['onigiri', 'black_coffee', 'croissant', 'oden'],
    warmItems: ['hot_milk', 'sweet_potato', 'hand_warmer', 'corn_dog', 'ramen_cup', 'egg_tart'],
    responses: {
      perfect: '“地道！吃了这口，今天沿路二十八个站台都能开得稳稳当当。明天见！”',
      warm: '“哈哈，暖和着呢，够撑到中午换班了。谢啦！”',
      curious: '“年轻人现在流行清晨吃这个？行，我也尝个鲜！”'
    },
    bio: '开了二十二年环城公交，记得整条街每一盏路灯熄灭的时间。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="48" ry="26" fill="#3a4c5e"/><rect x="58" y="124" width="24" height="24" fill="#d9e2e8"/><circle cx="70" cy="77" r="33" fill="#e4c3a4"/><path d="M38 64c4-20 18-30 32-30s28 10 32 30H38Z" fill="#334354"/><rect x="36" y="61" width="68" height="6" rx="3" fill="#222d38"/><circle cx="58" cy="78" r="2.6" fill="#2a221d"/><circle cx="82" cy="78" r="2.6" fill="#2a221d"/><path d="M61 91c5 3 13 3 18 0" stroke="#6d4b3c" stroke-width="2.2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'chenmo',
    name: '陈默',
    role: '总在午后卡文的悬疑小说家',
    periods: ['afternoon', 'dusk'],
    request: '“脑子彻底打结了，第三章的密室怎么也推不下去……需要一点清爽带气泡、微苦提神或者茶香的东西把思绪冲开。”',
    hints: ['灵感枯竭', '清爽提神', '咖啡或抹茶'],
    perfectItems: ['black_coffee', 'mint_water', 'matcha_latte', 'dorayaki', 'oat_latte'],
    warmItems: ['peach_soda', 'plum_wine', 'pause_hourglass', 'lucky_coin'],
    responses: {
      perfect: '“咕嘟——啊，有了！凶手根本没离开过便利店！我先冲回去写完这一章！”',
      warm: '“嗯，稍微慢下来喘口气，反而想通了一个细节。谢谢你的招待。”',
      curious: '“有意思，或许我可以把这件东西写进下一章的伏笔里。”'
    },
    bio: '随身带一支墨水快用完的钢笔。每当写到转折点，就会来买一瓶冰镇饮品。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="46" ry="26" fill="#4f5646"/><circle cx="70" cy="76" r="32" fill="#eed6be"/><path d="M36 78c0-28 15-43 34-43 18 0 34 15 34 43-8-14-18-20-34-20s-26 6-34 20Z" fill="#352d28"/><circle cx="57" cy="77" r="7" stroke="#2c241e" stroke-width="1.8"/><circle cx="83" cy="77" r="7" stroke="#2c241e" stroke-width="1.8"/><path d="M64 77h12" stroke="#2c241e" stroke-width="1.8"/><circle cx="57" cy="77" r="2" fill="#2c241e"/><circle cx="83" cy="77" r="2" fill="#2c241e"/><path d="M65 92h10" stroke="#7a5646" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'wanwan',
    name: '晚晚',
    role: '刚搬到这座城市第一周的插画师',
    periods: ['dusk', 'night'],
    request: '“刚把画箱拆完，新家还有点空荡荡的。想买点甜甜的烘焙小物，或者能寄给老朋友报平安的东西。”',
    hints: ['初来乍到', '微甜治愈', '思念老友'],
    perfectItems: ['postcard', 'strawberry_sando', 'pudding', 'peach_soda', 'egg_tart'],
    warmItems: ['cheesecake', 'hot_milk', 'sweet_potato', 'old_summer'],
    responses: {
      perfect: '“真好呀，感觉自己和这条街一下子熟起来了。等我画完这附近，送你一张水彩小卡！”',
      warm: '“谢谢你，搬家的第一周能遇见一家亮着暖灯的便利店，真是幸运。”',
      curious: '“嘿嘿，这也算我在新城市收到的第一份神秘见面礼吧！”'
    },
    bio: '手指边缘常沾着一点群青色颜料。喜欢收集不同城市便利店的小票夹在速写本里。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="46" ry="26" fill="#b86b52"/><circle cx="70" cy="76" r="32" fill="#f5ddc8"/><path d="M35 84c0-28 15-46 35-46s35 18 35 46c-4-16-15-24-35-24S39 68 35 84Z" fill="#4b352c"/><path d="M44 46c12-10 40-10 52 0" stroke="#e6a84f" stroke-width="6" stroke-linecap="round"/><circle cx="58" cy="78" r="2.6" fill="#2d241f"/><circle cx="82" cy="78" r="2.6" fill="#2d241f"/><path d="M63 90c4 3 10 3 14 0" stroke="#8a5a4a" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'shenye',
    name: '沈爷爷',
    role: '睡不着出来散步的旧书店老板',
    periods: ['predawn', 'dawn'],
    request: '“年纪大了，凌晨三点就醒，翻来覆去睡不踏实。给老头子找点温和安神、软糯不折腾肠胃的小东西吧。”',
    hints: ['凌晨失眠', '温和软糯', '怀旧安静'],
    perfectItems: ['hot_milk', 'cloud_candy', 'daifuku', 'pause_hourglass'],
    warmItems: ['sweet_potato', 'yuzu_tea', 'oden', 'old_summer', 'mini_lantern'],
    responses: {
      perfect: '“嗯，温和顺口，心里一下子静下来了。年轻人，今晚谢谢你陪老头子说说话。”',
      warm: '“热乎乎的，拿回去慢慢享用。白天路过巷口记得来我书店喝茶。”',
      curious: '“呵呵，你们年轻人的小店真有意思，带回去放在书架上当摆件也好。”'
    },
    bio: '巷子深处旧书店的掌柜，总能从蒙尘的书页里翻出夹了三十年的银杏叶。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="48" ry="26" fill="#524a44"/><circle cx="70" cy="77" r="33" fill="#ebd2ba"/><path d="M38 68c4-20 16-32 32-32s28 12 32 32c-8-10-18-14-32-14s-24 4-32 14Z" fill="#d9d4ce"/><circle cx="58" cy="78" r="2.5" fill="#2e2722"/><circle cx="82" cy="78" r="2.5" fill="#2e2722"/><path d="M60 91c5 3 15 3 20 0" stroke="#7c5d4c" stroke-width="2" stroke-linecap="round"/><path d="M56 100c8 6 20 6 28 0" stroke="#d9d4ce" stroke-width="5" stroke-linecap="round"/></svg>`
  },

  // ---- 8 位全新顾客 ----
  {
    id: 'xinghe',
    name: '陆星河',
    role: '在天台守流星雨的业余天文迷',
    periods: ['night', 'predawn'],
    request: '“今晚预报两点半有英仙座流星雨！楼顶风可真大，帮我备点暖手的热饮或贴片，要是有星空相关的奇物就更棒了！”',
    hints: ['天台风大', '保暖驱寒', '浪漫星空'],
    perfectItems: ['hand_warmer', 'starlight_jar', 'ginger_cola', 'sweet_potato', 'mini_lantern'],
    warmItems: ['yuzu_tea', 'hot_milk', 'oden', 'black_coffee', 'ramen_cup'],
    responses: {
      perfect: '“太棒了！捧着这个上天台，就算云层挡住一颗流星，今晚也绝对不虚此行！”',
      warm: '“谢啦老板，等我拍到清晰的流星轨迹，洗一张明信片贴你收银台旁边。”',
      curious: '“哈哈，带这个去观星听起来像什么科幻小说开头，我喜欢！”'
    },
    bio: '背着比自己还高的三脚架。每次晴朗的深夜都会来买两贴暖宝宝上天台。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="48" ry="26" fill="#26354d"/><path d="M46 124h48v10H46z" fill="#e6a84f"/><circle cx="70" cy="76" r="32" fill="#f0d5bc"/><path d="M36 68c4-22 18-34 34-34s30 12 34 34H36Z" fill="#233044"/><circle cx="70" cy="33" r="6" fill="#e6a84f"/><circle cx="58" cy="78" r="2.6" fill="#1f1b18"/><circle cx="82" cy="78" r="2.6" fill="#1f1b18"/><path d="M62 90c5 3.5 11 3.5 16 0" stroke="#7a5140" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'huajuan',
    name: '花卷',
    role: '脖子上挂着零钱袋的晨跑柴犬',
    periods: ['dawn', 'afternoon'],
    request: '“汪！（它摇着卷成一团的尾巴，用鼻尖顶了顶脖子上的帆布小钱包，眼睛亮晶晶地看着小鱼干和温牛奶。）”',
    hints: ['摇尾柴犬', '晨跑口渴', '鲜香或奶香'],
    perfectItems: ['fish_snack', 'hot_milk'],
    warmItems: ['croissant', 'daifuku', 'sweet_potato'],
    responses: {
      perfect: '“汪汪！（花卷开心地原地转了一圈，乖乖让你从零钱袋里取出硬币，叼着袋子跑向门外的主人。）”',
      warm: '“呜~（它凑近闻了闻，满足地舔了舔嘴角，尾巴摇成了小风扇。）”',
      curious: '“汪？（它歪头把耳朵竖得笔直，虽然没看懂，但还是礼貌地叼起来带回去给主人看。）”'
    },
    bio: '住在街尾的面包店。每天清晨陪主人跑完五公里，都会自己进来「独立消费」。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="145" rx="42" ry="25" fill="#d9974c"/><path d="M42 58L48 26l20 20M98 58L92 26 72 46" fill="#d9974c"/><circle cx="70" cy="82" r="35" fill="#e5a75e"/><path d="M40 86c8-10 22-8 30 0 8-8 22-10 30 0 0 18-14 31-30 31S40 104 40 86Z" fill="#faf2e4"/><circle cx="56" cy="78" r="3.2" fill="#261f1a"/><circle cx="84" cy="78" r="3.2" fill="#261f1a"/><ellipse cx="70" cy="87" rx="4.5" ry="3.2" fill="#261f1a"/><path d="M64 94c3 2.5 9 2.5 12 0" stroke="#5c3c29" stroke-width="2" stroke-linecap="round"/><rect x="54" y="120" width="32" height="10" rx="5" fill="#c94e35"/></svg>`
  },
  {
    id: 'bailu',
    name: '白露',
    role: '刚从尴尬相亲局溜出来的策展人',
    periods: ['dusk', 'night'],
    request: '“呼，终于逃出来了！新鞋把脚后跟磨得好痛，还想喝点酸酸甜甜冰冰凉的解解腻，或者来块巴斯克蛋糕补偿自己。”',
    hints: ['新鞋磨脚', '微酸解腻', '犒劳甜点'],
    perfectItems: ['bandaid', 'plum_wine', 'cheesecake', 'pudding'],
    warmItems: ['mint_water', 'peach_soda', 'courage_can', 'strawberry_sando', 'oat_latte'],
    responses: {
      perfect: '“太懂我了！贴好创可贴再吃一口甜的，今晚瞬间从灾难片变成文艺片了。”',
      warm: '“谢谢你，在便利店站这两分钟，比刚才聊两小时还让人松弛。”',
      curious: '“噗，这件小物虽然不在计划内，但莫名很合我今晚的叛逆心情。”'
    },
    bio: '美术馆青年策展人，擅长在任何高跟鞋阵亡的夜晚精准找到最近一家便利店。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="46" ry="26" fill="#7a3e38"/><circle cx="70" cy="76" r="32" fill="#f7e1cc"/><path d="M34 86c0-30 16-48 36-48s36 18 36 48c-8-18-16-26-36-26S42 68 34 86Z" fill="#231d1a"/><circle cx="58" cy="78" r="2.6" fill="#231d1a"/><circle cx="82" cy="78" r="2.6" fill="#231d1a"/><path d="M63 91c4 2.5 10 2.5 14 0" stroke="#b84a42" stroke-width="2.2" stroke-linecap="round"/><circle cx="38" cy="88" r="3" fill="#e6a84f"/><circle cx="102" cy="88" r="3" fill="#e6a84f"/></svg>`
  },
  {
    id: 'aman',
    name: '阿满婆婆',
    role: '刚收完花摊的街角卖花老人',
    periods: ['dusk', 'dawn'],
    request: '“今天巷口的栀子和洋桔梗全卖完啦！就是沾了一手冷花露，指尖凉丝丝的，帮婆婆拿点暖手又清甜的吧。”',
    hints: ['指尖微凉', '暖手温润', '清甜软糯'],
    perfectItems: ['sweet_potato', 'yuzu_tea', 'hand_warmer', 'daifuku'],
    warmItems: ['hot_milk', 'dorayaki', 'oden', 'postcard', 'egg_tart'],
    responses: {
      perfect: '“哎哟真暖和！这支最后剩下的小雏菊送你插在收银台边，祝你今晚生意红火！”',
      warm: '“谢谢小老板，手心里热乎起来了，婆婆慢慢推车回家去咯。”',
      curious: '“呵呵，好新鲜的玩意儿，我带回去给小孙女瞧瞧。”'
    },
    bio: '在地铁口摆了十五年花摊，每天收摊总会留一枝最好看的花送给值夜班的店员。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="48" ry="26" fill="#5b6e58"/><circle cx="70" cy="78" r="32" fill="#eed4bc"/><circle cx="70" cy="38" r="11" fill="#c9c4be"/><path d="M38 72c3-22 16-34 32-34s29 12 32 34c-8-12-18-16-32-16s-24 4-32 16Z" fill="#c9c4be"/><circle cx="58" cy="79" r="2.4" fill="#2c241f"/><circle cx="82" cy="79" r="2.4" fill="#2c241f"/><path d="M61 91c5 3.5 13 3.5 18 0" stroke="#855a4a" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'qiyuan',
    name: '齐远',
    role: '通宵赶模型评图的建筑系研究生',
    periods: ['predawn', 'night'],
    request: '“救命！明天上午九点终期评图，模型还差一半！给我最提神的咖啡、能一边单手吃的热食，或者能让时间暂停一下的法宝！”',
    hints: ['通宵赶图', '双倍提神', '单手能量'],
    perfectItems: ['black_coffee', 'corn_dog', 'onigiri', 'pause_hourglass', 'ramen_cup'],
    warmItems: ['matcha_latte', 'croissant', 'eye_mask', 'battery', 'oat_latte'],
    responses: {
      perfect: '“神仙补给！我感觉自己还能再切三十块椴木板！评图通过了请你吃大餐！”',
      warm: '“谢了兄弟，有这口续命，今晚图纸肯定能顺利出图！”',
      curious: '“虽然不太确定这怎么帮我做模型，但先放桌角当护身符吧！”'
    },
    bio: '手指上常贴着防美工刀划伤的胶布，是凌晨三点便利店冷萃咖啡的头号大客户。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="46" ry="26" fill="#2d2d2d"/><circle cx="70" cy="76" r="32" fill="#edd3b9"/><path d="M35 72c2-24 16-38 35-38 20 0 34 12 35 38-9-10-18-14-35-14-16 0-26 4-35 14Z" fill="#1e1a18"/><path d="M52 82h11M77 82h11" stroke="#8c7a6b" stroke-width="2" opacity=".6"/><circle cx="57" cy="76" r="2.6" fill="#1e1a18"/><circle cx="83" cy="76" r="2.6" fill="#1e1a18"/><path d="M64 92c4 1.5 8 1.5 12 0" stroke="#7a5443" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'xiaoli',
    name: '莫小梨',
    role: '刚谢完幕还没卸妆的话剧演员',
    periods: ['night', 'dusk'],
    request: '“今晚连演了两场独白，嗓子干得冒烟，心里却还沉浸在戏里出不来。想喝点润喉热饮，配一块软绵绵的小甜点。”',
    hints: ['用嗓过度', '润喉热饮', '松软甜点'],
    perfectItems: ['yuzu_tea', 'hot_milk', 'dorayaki', 'pudding'],
    warmItems: ['cheesecake', 'strawberry_sando', 'cloud_candy', 'eye_mask'],
    responses: {
      perfect: '“啊，嗓子瞬间舒服多了……感觉自己终于从角色里轻轻走回现实世界啦，谢谢！”',
      warm: '“谢谢你，便利店的暖光比舞台追光灯还要让人安心。”',
      curious: '“哈哈，如果下一场戏需要即兴道具，我一定借用你的灵感！”'
    },
    bio: '眼角总留着一两颗卸妆没擦干净的小亮片。演完悲剧会买布丁，演完喜剧会买柚子茶。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="46" ry="26" fill="#3b3146"/><circle cx="70" cy="76" r="32" fill="#f7e2ce"/><path d="M36 80c0-26 15-42 34-42s34 16 34 42c-7-14-16-20-34-20s-27 6-34 20Z" fill="#2c2220"/><circle cx="58" cy="78" r="2.7" fill="#231c1a"/><circle cx="82" cy="78" r="2.7" fill="#231c1a"/><circle cx="50" cy="82" r="1.5" fill="#f3d689"/><circle cx="90" cy="82" r="1.5" fill="#f3d689"/><path d="M63 90c4 3 10 3 14 0" stroke="#b5524c" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'k09',
    name: 'K-09',
    role: '电量仅剩 7% 的老式街区机器人',
    periods: ['predawn', 'afternoon'],
    request: '“哔哔——检测到低电量警告。急需五号电池续命，或者一罐能帮主板降温的冰饮。谢谢人类店长。^_^”',
    hints: ['电量告急', '五号电池', '冰爽降温'],
    perfectItems: ['battery', 'mint_water', 'black_coffee', 'time_ticket'],
    warmItems: ['peach_soda', 'matcha_latte', 'starlight_jar', 'lucky_coin', 'mini_lantern', 'oat_latte'],
    responses: {
      perfect: '“叮咚！电量回升至 84%！已将本便利店标记为【全城五星级友好充电站】！”',
      warm: '“主板温度已下降 4.2°C，运行顺畅。祝人类店长今日营业额节节攀升。”',
      curious: '“哔？未在数据库中检索到该配件，但已妥善存入胸口储物格作为纪念。”'
    },
    bio: '原本负责给写字楼送文件，退休后喜欢在街角漫无目的地散步、听便利店的门铃声。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><rect x="34" y="122" width="72" height="38" rx="14" fill="#6d7c82"/><rect x="38" y="48" width="64" height="58" rx="14" fill="#8fa0a6" stroke="#d9e2e6" stroke-width="2"/><path d="M70 48V34" stroke="#d9e2e6" stroke-width="3"/><circle cx="70" cy="30" r="5" fill="#e6a84f"/><rect x="48" y="60" width="44" height="28" rx="6" fill="#1b2622"/><path d="M56 73l4-4 4 4M76 73l4-4 4 4" stroke="#9be2ad" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M63 81c3 2.5 11 2.5 14 0" stroke="#9be2ad" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'gucheng',
    name: '顾澄',
    role: '刚拿到第一笔实习工资的应届生',
    periods: ['afternoon', 'dusk'],
    request: '“嘿嘿，人生第一笔工资刚到账！我想买点有仪式感的小蛋糕、布丁或者好看的冰饮，好好犒劳一下努力了一个月的自己！”',
    hints: ['人生第一薪', '甜点仪式感', '精致饮品'],
    perfectItems: ['cheesecake', 'strawberry_sando', 'pudding', 'matcha_latte', 'egg_tart'],
    warmItems: ['croissant', 'dorayaki', 'peach_soda', 'lucky_coin', 'oat_latte'],
    responses: {
      perfect: '“太有仪式感啦！我要拍照发朋友圈纪念，谢谢老板，祝你生意兴隆！”',
      warm: '“真开心！原来自己挣钱在便利店实现零食自由，是这么爽的感觉！”',
      curious: '“哈哈，这份意外的小确幸也很棒，记入我的成长纪念册！”'
    },
    bio: '把第一笔工资里的一张便利店小票夹在了透明手机壳背面。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="46" ry="26" fill="#4f745e"/><path d="M55 124h30v24H55z" fill="#f6efe2"/><circle cx="70" cy="76" r="32" fill="#f5dcc5"/><path d="M36 74c2-24 16-38 34-38 19 0 32 14 34 38-8-12-18-16-34-16s-26 4-34 16Z" fill="#3a2d25"/><circle cx="58" cy="78" r="2.7" fill="#261f1b"/><circle cx="82" cy="78" r="2.7" fill="#261f1b"/><path d="M61 89c5 4.5 13 4.5 18 0" stroke="#8c5542" stroke-width="2.2" stroke-linecap="round"/></svg>`
  },

  // ---- 4 位 ✨ 稀有访客 (Rare VIP Visitors) ----
  {
    id: 'baiyu',
    name: '白羽',
    role: '骑单车派送遗忘信件的月光邮差',
    isRare: true,
    rareBonus: 10,
    periods: ['night', 'predawn', 'dusk'],
    request: '“叮铃~ 抱歉打扰，今晚要送完三封迷路的旧信。车筐还空着一角，能帮我配张明信片、温热饮品或时间系奇物吗？”',
    hints: ['✨ 稀有访客', '旧信明信片', '热饮或奇物'],
    perfectItems: ['postcard', 'yuzu_tea', 'time_ticket', 'starlight_jar', 'rain_chime', 'mini_lantern'],
    warmItems: ['hot_milk', 'hand_warmer', 'old_summer', 'pudding_latte'],
    responses: {
      perfect: '“正是我需要的补给！这枚带着月光邮戳的谢礼请收下，愿你们家门铃总迎来好消息。”',
      warm: '“真贴心，一路上心里都暖洋洋的。下一站送完信，我再顺路来看你。”',
      curious: '“哈哈，虽然不在邮包清单里，但当作旅途彩蛋收进车筐也很浪漫！”'
    },
    bio: '只在街灯最安静的时刻骑着薄荷绿单车出现，专程递送那些差一点没寄出去的心意。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="46" ry="26" fill="#39526b"/><path d="M44 128l52 20" stroke="#e6a84f" stroke-width="5" stroke-linecap="round"/><circle cx="70" cy="76" r="32" fill="#f4dec9"/><path d="M34 62c4-20 18-30 36-30s32 10 36 30H34Z" fill="#2e4459"/><rect x="32" y="59" width="76" height="6" rx="3" fill="#e6a84f"/><circle cx="70" cy="46" r="4.5" fill="#f6efe2"/><circle cx="58" cy="78" r="2.6" fill="#1e2730"/><circle cx="82" cy="78" r="2.6" fill="#1e2730"/><path d="M62 90c5 3.5 11 3.5 16 0" stroke="#7d5342" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'jiangtang',
    name: '姜糖',
    role: '背着胶片相机的深夜美食探店博主',
    isRare: true,
    rareBonus: 14,
    specialTask: 'craft', // Extra viral reward if heated OR golden combo!
    periods: ['dusk', 'night', 'afternoon'],
    request: '“咔嚓！听说这家 24H 便利店藏着超治愈的隐藏吃法！快给我来一份招牌甜点/热食——如果帮我「♨ 微波加热」或配出「黄金套餐」，我直接给你发爆款推荐！”',
    hints: ['✨ 探店考验', '招牌或热食', '加热/套餐加倍奖'],
    perfectItems: ['oden_rice', 'pudding_latte', 'berry_sundae', 'oden', 'cheesecake', 'strawberry_sando', 'takoyaki', 'egg_tart'],
    warmItems: ['sweet_potato', 'pudding', 'croissant', 'matcha_latte', 'ramen_cup', 'melon_soda'],
    responses: {
      perfect: '“天哪太出片了！！香气和卖相全满分！我已经写好标题《整座城市最温暖的街角24H》，明天客人肯定排长队！”',
      warm: '“味道真不错，很有深夜治愈感！我先拍两张胶片放进合集里！”',
      curious: '“哇，这搭配好有实验先锋味，粉丝看到肯定会在评论区狂问同款！”'
    },
    bio: '颈间常挂着一台银色胶片机，专门挖掘藏在街角巷尾的宝藏深夜小店。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="46" ry="26" fill="#c96b45"/><rect x="52" y="132" width="36" height="20" rx="4" fill="#2c2522" stroke="#f6efe2" stroke-width="1.5"/><circle cx="70" cy="142" r="5.5" fill="#e6a84f"/><circle cx="70" cy="75" r="32" fill="#f7e0cb"/><path d="M36 74c2-24 16-39 34-39s32 15 34 39c-8-13-18-18-34-18s-26 5-34 18Z" fill="#593524"/><path d="M44 42c12-10 40-10 52 0" stroke="#e6a84f" stroke-width="5" stroke-linecap="round"/><circle cx="58" cy="77" r="2.7" fill="#2b201a"/><circle cx="82" cy="77" r="2.7" fill="#2b201a"/><path d="M61 89c5 4 13 4 18 0" stroke="#a64b3b" stroke-width="2.2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'mianmian',
    name: '绵绵',
    role: '溜进店里躲雨的发光小云朵精灵',
    isRare: true,
    rareBonus: 10,
    periods: ['dawn', 'afternoon', 'night', 'predawn'],
    request: '“呼哇……外面的风把我的云边吹得湿漉漉的。店长能给我一点软绵绵、甜甜的，或者像星光与雨声一样轻盈的小东西吗？”',
    hints: ['✨ 稀有精灵', '软绵甜意', '云朵或风铃'],
    perfectItems: ['cloud_candy', 'hot_milk', 'peach_soda', 'starlight_jar', 'rain_chime', 'daifuku'],
    warmItems: ['strawberry_sando', 'berry_sundae', 'pudding', 'old_summer', 'melon_soda'],
    responses: {
      perfect: '“哇呀——我整朵云都重新蓬松起来啦！送你一缕暖晴光，祝小店今天风和日丽！”',
      warm: '“暖呼呼的好舒服，等我飘回天上时，一定悄悄帮你挡住淋湿门口的大雨！”',
      curious: '“呼哇？人类便利店里的宝贝都亮晶晶的，我抱回去当小枕头！”'
    },
    bio: '每当城市落细雨时偶尔会在便利店屋檐下探头。开心时会像棉花糖一样发出柔光。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="144" rx="40" ry="12" fill="rgba(255,228,166,0.22)"/><path d="M36 106h68a20 20 0 0 0 2-39.8A27 27 0 0 0 56 54a22 22 0 0 0-20 52Z" fill="#faf4e8" stroke="#f0d28b" stroke-width="2.4"/><circle cx="58" cy="84" r="3.4" fill="#3a3029"/><circle cx="82" cy="84" r="3.4" fill="#3a3029"/><ellipse cx="48" cy="91" rx="5" ry="2.6" fill="#f0a898" opacity=".65"/><ellipse cx="92" cy="91" rx="5" ry="2.6" fill="#f0a898" opacity=".65"/><path d="M64 92c3 3 9 3 12 0" stroke="#7d5948" stroke-width="2.2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'heijiao',
    name: '黑胶叔',
    role: '收摊路过的深夜爵士唱片行掌柜',
    isRare: true,
    rareBonus: 12,
    periods: ['night', 'predawn', 'dusk'],
    request: '“嘿，小店里的灯色和我的旧唱机很搭嘛。刚盘完一批八十年代黑胶，给我拿点微苦提神、带点怀旧微酸或者能给唱机续航的小玩意儿吧。”',
    hints: ['✨ 稀有访客', '微苦或怀旧', '电池与旧夏天'],
    perfectItems: ['black_coffee', 'plum_wine', 'battery', 'old_summer', 'pudding_latte', 'melon_soda'],
    warmItems: ['oden', 'oden_rice', 'yuzu_tea', 'lucky_coin', 'oat_latte'],
    responses: {
      perfect: '“漂亮！这味道简直像一张音色温润的头版爵士黑胶！小费拿好，以后常来串门！”',
      warm: '“唔，余韵很不错，够我抱着唱片箱慢悠悠走回巷尾啦。”',
      curious: '“哈哈，年轻人选品很有摇滚即兴精神，我欣赏！”'
    },
    bio: '在两条街外经营着一间只收现金的地下唱片店，熟记所有经典蓝调黑胶的转速。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="48" ry="26" fill="#2c2420"/><circle cx="70" cy="76" r="32" fill="#e5c2a3"/><path d="M36 62c4-18 18-28 34-28s30 10 34 28H36Z" fill="#463327"/><rect x="47" y="70" width="18" height="10" rx="3" fill="#1e1b18"/><rect x="75" y="70" width="18" height="10" rx="3" fill="#1e1b18"/><path d="M65 75h10" stroke="#e6a84f" stroke-width="2"/><path d="M58 92c6 4 18 4 24 0" stroke="#4a382e" stroke-width="3.2" stroke-linecap="round"/></svg>`
  },

  // ---- v7 新增 4 位奇妙顾客 (含第 5 位 ✨ 稀有访客，总计 26 位) ----
  {
    id: 'chengche',
    name: '程澈',
    role: '刚沿着滨江跑完十公里的马拉松跑者',
    periods: ['dawn', 'afternoon'],
    request: '“呼——今天配速破纪录啦！现在浑身冒热汗，急需冰爽解渴的果味气泡饮，再配份扎实顶饱的便当或饭团补补能量！”',
    hints: ['跑完十公里', '冰爽解渴', '补充能量'],
    perfectItems: ['lychee_soda', 'mint_water', 'bento', 'onigiri'],
    warmItems: ['peach_soda', 'corn_cup', 'bandaid', 'oden_rice', 'ramen_cup'],
    responses: {
      perfect: '“咕嘟咕嘟——爽透了！这口海盐荔枝配热饭简直是跑者天堂，明天晨跑再见！”',
      warm: '“谢啦老板，能量条瞬间拉满，感觉我还能慢跑回家！”',
      curious: '“哈哈，虽然不是常规运动补给，但跑完步尝点新鲜的也挺带劲！”'
    },
    bio: '手腕上戴着一块磨旧的运动手表，每次刷完个人最好成绩都会来买一瓶冰气泡水。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="46" ry="26" fill="#2e5c6e"/><path d="M52 124h36v12H52z" fill="#e6a84f"/><circle cx="70" cy="76" r="32" fill="#e9c4a3"/><path d="M36 68c4-22 16-34 34-34s30 12 34 34c-8-10-18-13-34-13s-26 3-34 13Z" fill="#241e1b"/><rect x="38" y="54" width="64" height="7" rx="3.5" fill="#c94e35"/><circle cx="58" cy="78" r="2.6" fill="#241e1b"/><circle cx="82" cy="78" r="2.6" fill="#241e1b"/><path d="M61 90c5 4 13 4 18 0" stroke="#7d4f3d" stroke-width="2.2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'nanyin',
    name: '南音',
    role: '凌晨两点刚下播的深夜电台情感主播',
    periods: ['night', 'predawn'],
    request: '“晚安呀店长，今晚的《城市夜归人》刚播完。连读了两个小时听众来信，嗓子有点干，给我来盒润喉糖、热柚子茶，或者藏着晚风和雨声的奇物吧。”',
    hints: ['电台刚下播', '润喉护嗓', '晚风与雨声'],
    perfectItems: ['lozenge', 'yuzu_tea', 'wind_tape', 'rain_chime'],
    warmItems: ['hot_milk', 'apple_pie', 'cloud_candy', 'eye_mask', 'mini_lantern'],
    responses: {
      perfect: '“真温柔呀，喉咙一下子舒展了。明晚节目开场白，我想把你这家亮灯的便利店讲给全城听众听。”',
      warm: '“谢谢你，每次下播走进来，总觉得自己从倾听者变回了被照料的人。”',
      curious: '“咦，很有故事感的小物呢，也许今晚就能写成一段电台片尾曲独白。”'
    },
    bio: '声音像温热的红茶，常在凌晨两点半的便利店窗边一边喝柚子茶一边整理听众来信。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="46" ry="26" fill="#4f3d4f"/><circle cx="70" cy="76" r="32" fill="#f6e0cb"/><path d="M34 86c0-28 16-46 36-46s36 18 36 46c-6-16-16-24-36-24S40 70 34 86Z" fill="#322524"/><path d="M36 74c0-22 15-38 34-38s34 16 34 38" stroke="#e6a84f" stroke-width="4" fill="none"/><rect x="31" y="70" width="9" height="16" rx="4" fill="#c94e35"/><rect x="100" y="70" width="9" height="16" rx="4" fill="#c94e35"/><circle cx="58" cy="78" r="2.6" fill="#2a211e"/><circle cx="82" cy="78" r="2.6" fill="#2a211e"/><path d="M63 90c4 3 10 3 14 0" stroke="#8f5449" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'douding',
    name: '小豆丁',
    role: '踮着脚攥紧十元零花钱的小学生',
    periods: ['afternoon', 'dusk'],
    request: '“老板姐姐/哥哥好！我今天数学考了满分，妈妈奖励我十块钱！我想买亮晶晶的贴纸、芒果雪媚娘、布丁或者烤玉米杯！”',
    hints: ['考了满分', '可爱贴纸', '甜甜小零食'],
    perfectItems: ['stickers', 'mochi', 'pudding', 'corn_cup', 'egg_tart'],
    warmItems: ['peach_soda', 'strawberry_sando', 'berry_sundae', 'apple_pie', 'takoyaki', 'melon_soda'],
    responses: {
      perfect: '“哇——太好啦！！我要把最亮的那颗星星贴纸贴在试卷一百分旁边，谢谢老板！”',
      warm: '“嘿嘿好甜呀！下次期中考试我还考满分再来找你玩！”',
      curious: '“哇塞这是大人才能买的神秘东西吗？我小心揣进书包里！”'
    },
    bio: '背着黄色小恐龙书包，每次放学路过都会隔着玻璃和柜台里的关东煮打招呼。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="150" rx="40" ry="22" fill="#e6a84f"/><circle cx="70" cy="84" r="30" fill="#f7e2cd"/><path d="M40 78c2-20 14-32 30-32s28 12 30 32c-7-9-16-12-30-12s-23 3-30 12Z" fill="#2c231f"/><circle cx="59" cy="86" r="2.8" fill="#231c19"/><circle cx="81" cy="86" r="2.8" fill="#231c19"/><ellipse cx="51" cy="91" rx="4" ry="2.2" fill="#ee9888" opacity=".7"/><ellipse cx="89" cy="91" rx="4" ry="2.2" fill="#ee9888" opacity=".7"/><path d="M63 96c4 3.5 10 3.5 14 0" stroke="#8a5242" stroke-width="2.2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'yinhu',
    name: '银狐老板',
    role: '深夜才开张的街尾神秘古董铺掌柜',
    isRare: true,
    rareBonus: 16,
    periods: ['night', 'predawn'],
    request: '“呵呵，好久不见人间灯火。今晚散步闻到一阵肉桂苹果派与关东煮拌饭的香气，若能再捎上一件稀奇的时间或晚风奇物，重重有赏。”',
    hints: ['✨ 稀有贵客', '招牌热食/派', '珍稀奇物重赏'],
    perfectItems: ['apple_pie', 'oden_rice', 'berry_sundae', 'wind_tape', 'time_ticket', 'starlight_jar'],
    warmItems: ['bento', 'pudding_latte', 'rain_chime', 'old_summer', 'lucky_coin'],
    responses: {
      perfect: '“妙极，妙极！人间便利店的烟火气，比我架上百年的青花瓷还耐人寻味。这枚古币权当厚礼！”',
      warm: '“唔，火候与心意皆属上乘，不枉我今夜专程拐过这条街。”',
      curious: '“有意思，竟用此物招待老夫——倒也别具雅兴，收下了！”'
    },
    bio: '总披着银灰暗纹羽织，据说巷尾那家只在月圆夜现身的古董铺就是他的产业。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="48" ry="26" fill="#2c303a"/><path d="M46 126l24 22 24-22" fill="#d9d5ce"/><path d="M44 54L50 22l18 22M96 54L90 22 72 44" fill="#e6e4e0"/><path d="M48 48l3-15 10 12M92 48l-3-15-10 12" fill="#d99a8c"/><circle cx="70" cy="78" r="33" fill="#f2f0ec"/><path d="M54 76c3-2 7-2 10 0M76 76c3-2 7-2 10 0" stroke="#2c2420" stroke-width="2.4" stroke-linecap="round"/><circle cx="70" cy="84" r="2.2" fill="#2c2420"/><path d="M62 93c5 3 11 3 16 0" stroke="#8a5a4e" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  // ---- v9 新增 4 位奇妙顾客 (含第 6 位 ✨ 稀有访客，总计 30 位) ----
  {
    id: 'yuzhe',
    name: '周予哲',
    role: '刚考完研在街角长椅发呆的毕业生',
    periods: ['dusk', 'night'],
    request: '“最后一场专业课铃声刚响完，走出考场反而觉得脑子空落落的。想喝杯热可可或者冰梅气泡饮松口气，再配点甜甜的小点心。”',
    hints: ['考完松口气', '热可可/冰梅', '暖甜犒劳'],
    perfectItems: ['hot_cocoa', 'sparkling_plum', 'matcha_parfait', 'paper_crane', 'egg_tart'],
    warmItems: ['cheesecake', 'pudding', 'ramen_cup', 'lucky_coin', 'courage_can'],
    responses: {
      perfect: '“呼——第一口下去眼眶居然有点热，复习这一年的紧绷终于彻底卸下来啦，谢谢你！”',
      warm: '“真好呀，不管结果怎么样，今晚先允许自己好好吃顿宵夜睡个懒觉！”',
      curious: '“哈哈，考完试的第一份小惊喜这么别致，感觉好运已经在路上了！”'
    },
    bio: '帆布包里装着写满荧光笔笔记的真题册，考完那天在便利店窗边坐了整整半小时。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="46" ry="26" fill="#3f5549"/><path d="M50 126l20 14 20-14" stroke="#e6c387" stroke-width="6" stroke-linecap="round"/><circle cx="70" cy="76" r="32" fill="#f3dbc3"/><path d="M36 74c2-24 16-38 34-38 19 0 32 14 34 38-8-12-18-16-34-16s-26 4-34 16Z" fill="#2b2421"/><circle cx="58" cy="78" r="2.6" fill="#231d1a"/><circle cx="82" cy="78" r="2.6" fill="#231d1a"/><path d="M63 91c4 3 10 3 14 0" stroke="#7d5342" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'momo',
    name: '墨墨',
    role: '蹲在屋檐下巡逻的黑白奶牛猫',
    periods: ['night', 'predawn'],
    request: '“咪嗷！（一只戴着反光小项圈的黑白奶牛猫跳上柜台，先警惕地扫视了门口，然后用爪子拍了拍你手边，明显是冲着小鱼干、热可可味奶香或软糯大福来的。）”',
    hints: ['深夜奶牛猫', '巡逻宵夜', '小鱼干/奶香'],
    perfectItems: ['fish_snack', 'hot_milk', 'daifuku'],
    warmItems: ['takoyaki', 'mochi', 'hand_warmer', 'cloud_candy'],
    responses: {
      perfect: '“咪呜~！（墨墨矜持地点了点头，叼起小零食敏捷地跃下柜台，临走还帮你赶跑了一只飞蛾。）”',
      warm: '“呼噜……（它把尾巴优雅地盘在身前，赏脸嗅了两下，决定把你纳入本街区保护名单。）”',
      curious: '“咪？（它把圆眼睛瞪得像两枚铜钱，轻轻扒拉了一下，勉为其难当作巡逻战利品。）”'
    },
    bio: '自封整条夜宵街的治安队长，和胖橘猫团子表面互不理睬，其实总一起分小鱼干。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="144" rx="42" ry="26" fill="#262426"/><path d="M40 58L47 28l22 18M100 58L93 28 71 46" fill="#262426"/><circle cx="70" cy="82" r="36" fill="#faf6ee"/><path d="M36 74c3-20 18-32 34-30-6 12-16 20-34 30Z" fill="#262426"/><path d="M104 72c-3-18-16-28-30-28 8 10 18 18 30 28Z" fill="#262426"/><circle cx="56" cy="80" r="3.4" fill="#e6a84f"/><circle cx="84" cy="80" r="3.4" fill="#e6a84f"/><circle cx="56" cy="80" r="1.6" fill="#1b1817"/><circle cx="84" cy="80" r="1.6" fill="#1b1817"/><path d="M67 88h6l-3 3-3-3Z" fill="#d98278"/><rect x="52" y="118" width="36" height="7" rx="3.5" fill="#5e8f6b"/></svg>`
  },
  {
    id: 'shanshan',
    name: '林珊珊',
    role: '凌晨四点拖着登机箱赶早班机的空乘',
    periods: ['predawn', 'dawn'],
    request: '“早安呀，还有一小时就要去机场报到啦！想带一杯清爽提神的冰摇柚子美式或热饮，再配份好携带的烘焙点心或护眼小物。”',
    hints: ['赶早班机', '柚子美式/热饮', '便携烘焙'],
    perfectItems: ['iced_yuzu_americano', 'croissant', 'eye_mask', 'oat_latte', 'yuzu_tea'],
    warmItems: ['strawberry_sando', 'egg_tart', 'lozenge', 'mini_lantern', 'hot_cocoa'],
    responses: {
      perfect: '“太周到啦！捧着这杯飞去三万英尺，连云层里的日出都会变得更温柔，祝你今天顺顺利利！”',
      warm: '“谢谢你，每次凌晨路过这里看见暖灯亮着，就觉得出发也没那么孤单啦。”',
      curious: '“嘻嘻，带这件小物上飞机说不定会成为今天机组最受欢迎的神秘道具！”'
    },
    bio: '登机箱拉杆上系着一条琥珀色丝巾，飞遍三十座城市，最怀念的还是巷口这盏 24H 暖灯。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="46" ry="26" fill="#2a3d59"/><path d="M56 124l14 14 14-14" fill="#e6a84f"/><circle cx="70" cy="76" r="32" fill="#f7e2cd"/><path d="M36 78c0-25 14-42 34-42s34 17 34 42c-7-14-16-20-34-20s-27 6-34 20Z" fill="#2d221e"/><path d="M46 44h48l-4 12H50l-4-12Z" fill="#2a3d59"/><path d="M52 54h36" stroke="#e6a84f" stroke-width="2.2"/><circle cx="58" cy="78" r="2.6" fill="#231b18"/><circle cx="82" cy="78" r="2.6" fill="#231b18"/><path d="M63 90c4 3 10 3 14 0" stroke="#c2544a" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'xingzhu',
    name: '星筑师·阿岚',
    role: '专门修复老街霓虹灯牌的神秘匠人',
    isRare: true,
    rareBonus: 15,
    periods: ['dusk', 'night', 'predawn'],
    request: '“滋滋……刚把巷口那块老霓虹招牌重新点亮！工具箱里缺两节备用电池或掌心小灯，要是能配上一锅热腾腾的寿喜锅、冰摇柚子美式或千纸鹤愿望瓶就太完美了。”',
    hints: ['✨ 稀有匠人', '电池/小灯', '招牌热锅/奇物'],
    perfectItems: ['neon_bento', 'battery', 'mini_lantern', 'iced_yuzu_americano', 'paper_crane', 'starlight_jar'],
    warmItems: ['hot_cocoa', 'sparkling_plum', 'ramen_cup', 'oden_rice', 'wind_tape'],
    responses: {
      perfect: '“漂亮！就像灯管瞬间通电亮起的那一秒一样令人心动！这笔修灯赏金请你收好，你们店的霓虹我免费保修十年！”',
      warm: '“够劲！歇完这口气，我再去把街尾那盏坏了三年的路灯也一并修好。”',
      curious: '“嘿，很有趣的灵感配件，说不定能帮我调出一种全新的霓虹暖光色！”'
    },
    bio: '背着贴满荧光胶带的工具箱，专门替城市里快要熄灭的老招牌重新接上电流与温度。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="48" ry="26" fill="#302b38"/><path d="M48 126h44v10H48z" fill="#c94e35"/><circle cx="70" cy="76" r="32" fill="#f0d6be"/><path d="M36 74c2-26 16-38 34-38s32 12 34 38c-8-11-18-15-34-15s-26 4-34 15Z" fill="#232028"/><rect x="45" y="52" width="20" height="11" rx="5" fill="#e6a84f" opacity=".85" stroke="#f6efe2" stroke-width="1.6"/><rect x="75" y="52" width="20" height="11" rx="5" fill="#e6a84f" opacity=".85" stroke="#f6efe2" stroke-width="1.6"/><path d="M65 57h10" stroke="#f6efe2" stroke-width="2"/><circle cx="58" cy="79" r="2.6" fill="#1f1b18"/><circle cx="82" cy="79" r="2.6" fill="#1f1b18"/><path d="M62 91c5 3.5 11 3.5 16 0" stroke="#7d5242" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  // ---- v11 新增 4 位奇妙顾客 (含第 7 位 ✨ 稀有访客，总计 34 位) ----
  {
    id: 'xiayu',
    name: '夏雨',
    role: '刚在画室练完素描的油画系大二生',
    periods: ['dusk', 'night'],
    request: '“洗了一晚上画笔，手背干得有点起皮，肚子也饿得咕咕叫！想来个热腾腾的咖喱包、冰摇白桃乌龙，或者香香的桂花护手霜。”',
    hints: ['洗完画笔', '咖喱包/乌龙', '护手霜/栗子'],
    perfectItems: ['curry_bun', 'white_peach_oolong', 'hand_cream', 'chestnut_cake'],
    warmItems: ['matcha_parfait', 'hot_cocoa', 'corn_dog', 'eye_mask', 'stickers'],
    responses: {
      perfect: '“哇——咖喱香气和桂花味撞在一起也太治愈了！今晚画室的灯光好像都温柔起来了！”',
      warm: '“谢谢店长，补充完能量回去再改两笔高光就能交作业啦！”',
      curious: '“嘻嘻，虽然和我想的不太一样，但色彩搭配莫名很有静物写生感呢！”'
    },
    bio: '牛仔外套袖口总沾着一点暖黄色颜料，常在画室闭馆前冲来便利店补给宵夜。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="46" ry="26" fill="#4b617a"/><path d="M52 126h36v22H52z" fill="#e8c589"/><circle cx="70" cy="76" r="32" fill="#f6dec8"/><path d="M35 82c0-26 15-44 35-44s35 18 35 44c-6-15-16-22-35-22S41 67 35 82Z" fill="#3d2c26"/><path d="M42 46c12-12 44-12 56 0" stroke="#c95b45" stroke-width="7" stroke-linecap="round"/><circle cx="58" cy="78" r="2.6" fill="#241d19"/><circle cx="82" cy="78" r="2.6" fill="#241d19"/><path d="M63 90c4 3 10 3 14 0" stroke="#945646" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'laotang',
    name: '老唐',
    role: '凌晨替街角老灶添火的早餐铺师傅',
    periods: ['predawn', 'dawn'],
    request: '“凌晨四点半刚发好面团，趁锅还没开出来透口气。给我来份热辣实在的咖喱包或拉面小火锅，或者抹抹干燥手背的护手霜！”',
    hints: ['清晨发面', '热食实在', '护手/暖饮'],
    perfectItems: ['curry_bun', 'midnight_ramen_pot', 'hand_cream', 'oden', 'ginger_cola'],
    warmItems: ['onigiri', 'black_coffee', 'sweet_potato', 'hand_warmer', 'ramen_cup'],
    responses: {
      perfect: '“敞亮！吃饱抹好，回去蒸笼一掀准保香气飘满整条街！明天给你留两个热肉包！”',
      warm: '“谢啦小老板，咱们都是替这座城市最早亮灯的人，辛苦啦！”',
      curious: '“哈哈，年轻人新潮玩意儿不少，我也带回铺子里瞧个新鲜！”'
    },
    bio: '在巷口经营着一家开了二十年的老面馒头铺，每天凌晨四点准时和便利店互相打招呼。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="48" ry="26" fill="#4e5a4d"/><path d="M52 124h36v24H52z" fill="#f4ede0"/><circle cx="70" cy="77" r="33" fill="#e2bd9b"/><path d="M38 64c4-18 16-28 32-28s28 10 32 28H38Z" fill="#f4ede0"/><circle cx="58" cy="78" r="2.6" fill="#29201a"/><circle cx="82" cy="78" r="2.6" fill="#29201a"/><path d="M60 91c6 3.5 14 3.5 20 0" stroke="#6c4a39" stroke-width="2.2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'bingtang',
    name: '冰糖',
    role: '挂着铃铛牵着绳来逛街的微笑萨摩耶',
    periods: ['afternoon', 'dusk', 'night'],
    request: '“嗷呜~！（一团雪白蓬松的大棉花糖探头进门，吐着粉红舌头笑成一道弯月，尾巴把门口风铃扫得叮当响，满眼都是小鱼干、栗子蛋糕与温牛奶！）”',
    hints: ['微笑萨摩耶', '雪白棉花糖', '小鱼干/奶香'],
    perfectItems: ['fish_snack', 'hot_milk', 'chestnut_cake'],
    warmItems: ['cloud_candy', 'daifuku', 'mochi', 'hand_warmer'],
    responses: {
      perfect: '“汪汪！（冰糖开心地原地踩起了小碎步，把毛茸茸的大脑袋贴在你掌心蹭了三下！）”',
      warm: '“呜~（它满足地眯起月牙眼，把主人提前准备好的零钱袋往前顶了顶！）”',
      curious: '“汪？（它歪着雪白大耳朵嗅了半天，依然保持着 100 分招牌微笑叼走了袋子！）”'
    },
    bio: '整条街公认的微笑大使，和柴犬花卷、胖橘团子并称「街角毛孩三巨头」。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="145" rx="45" ry="26" fill="#f7f5f0"/><path d="M38 58L46 26l20 20M102 58L94 26 74 46" fill="#f7f5f0"/><path d="M43 52l4-16 11 11M97 52l-4-16-11 11" fill="#f2c5be"/><circle cx="70" cy="82" r="36" fill="#ffffff" stroke="#e2ddd4" stroke-width="1.5"/><circle cx="56" cy="78" r="3.2" fill="#231d19"/><circle cx="84" cy="78" r="3.2" fill="#231d19"/><ellipse cx="70" cy="86" rx="4.5" ry="3.2" fill="#231d19"/><path d="M61 93c4 4 14 4 18 0" stroke="#3b2d26" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="70" cy="98" rx="4" ry="3" fill="#e88a8a"/><rect x="52" y="120" width="36" height="8" rx="4" fill="#5a8ab0"/></svg>`
  },
  {
    id: 'shiguang',
    name: '萤火婆婆',
    role: '拎着旧铜提灯收集街角信笺的守夜老人',
    isRare: true,
    rareBonus: 18,
    periods: ['night', 'predawn'],
    request: '“孩子，今夜的街角灯火真暖呀。老身走了半座城收集未眠者的心愿，若能赐我一碗热腾腾的拉面小火锅、栗子蒙布朗，或是一瓶暖金萤火提灯与白桃乌龙，必有厚谢。”',
    hints: ['✨ 稀有贵客', '拉面锅/蒙布朗', '萤火瓶重赏'],
    perfectItems: ['firefly_lamp', 'midnight_ramen_pot', 'chestnut_cake', 'white_peach_oolong', 'paper_crane', 'starlight_jar'],
    warmItems: ['curry_bun', 'hand_cream', 'yuzu_tea', 'rain_chime', 'wind_tape'],
    responses: {
      perfect: '“善哉，善哉……这份余温足以照亮整条归途。这枚刻着萤火的旧金币便留作小店福气吧！”',
      warm: '“暖到心坎里去了，孩子，你把这家 24H 小店守得极好。”',
      curious: '“呵呵，好生别致的小礼，老身便珍藏进提灯旁的布袋里啦。”'
    },
    bio: '据说每当有人认真回复完街角信箱里的来信，就能在深夜看见她提着暖金灯笼缓缓经过。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="48" ry="26" fill="#353145"/><path d="M46 126l24 22 24-22" fill="#e6b85c" opacity=".85"/><circle cx="70" cy="78" r="32" fill="#f0d6be"/><circle cx="70" cy="38" r="11" fill="#e0dcd6"/><path d="M38 72c3-22 16-34 32-34s29 12 32 34c-8-12-18-16-32-16s-24 4-32 16Z" fill="#e0dcd6"/><circle cx="58" cy="79" r="2.4" fill="#2a221d"/><circle cx="82" cy="79" r="2.4" fill="#2a221d"/><path d="M61 91c5 3.5 13 3.5 18 0" stroke="#855a4a" stroke-width="2" stroke-linecap="round"/><circle cx="106" cy="112" r="7" fill="#ffe184" opacity=".85"/></svg>`
  },
  // ---- v12 新增 6 位奇妙顾客 (含 2 位 ✨ 稀有访客，总计 40 位) ----
  {
    id: 'wenyan',
    name: '文晏',
    role: '凌晨还在修改毕业论文的古籍修复生',
    periods: ['night', 'predawn'],
    request: '“终于把宋版书残页的修复报告写到致谢了……后颈酸得僵硬，脑袋也转不动了，给我来份明太子饭卷、暴打茉莉柠檬茶或者艾草暖颈贴吧！”',
    hints: ['凌晨改论文', '后颈酸痛', '微辣或花香茶'],
    perfectItems: ['mentaiko_riceball', 'jasmine_lemon_tea', 'mugwort_patch', 'eye_mask'],
    warmItems: ['black_coffee', 'oden', 'taro_mochi_pie', 'hot_cocoa'],
    responses: {
      perfect: '“呼——后颈暖呼呼的，茉莉柠檬茶一口下去整个人都清醒了！明天答辩肯定稳过！”',
      warm: '“谢谢店长，每次熬夜改稿能来这儿喘口气，就觉得一切辛苦都值得。”',
      curious: '“哈哈，半夜收到这件小物也很特别，先放笔袋里当护身符！”'
    },
    bio: '帆布袋里总装着竹起子和浆糊刷，最喜欢在凌晨两点半来便利店买一贴艾草贴。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="46" ry="26" fill="#3c4c47"/><path d="M54 125h32v23H54z" fill="#e8dcc8"/><circle cx="70" cy="76" r="32" fill="#f3dcc5"/><path d="M36 74c2-24 16-38 34-38 19 0 32 14 34 38-8-12-18-16-34-16s-26 4-34 16Z" fill="#2c2420"/><circle cx="57" cy="77" r="6.5" stroke="#3a3028" stroke-width="1.6"/><circle cx="83" cy="77" r="6.5" stroke="#3a3028" stroke-width="1.6"/><path d="M63.5 77h13" stroke="#3a3028" stroke-width="1.5"/><circle cx="57" cy="77" r="2" fill="#231c19"/><circle cx="83" cy="77" r="2" fill="#231c19"/><path d="M64 91c4 2.5 8 2.5 12 0" stroke="#7c5442" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'azhi',
    name: '阿枝',
    role: '抱着多肉盆栽来寄快递的花艺学徒',
    periods: ['dawn', 'afternoon'],
    request: '“早安！刚给花店搬完三十盆晨露多肉，手指上还沾着泥土呢～想买个芋泥麻薯酥皮派、暴打茉莉柠檬茶，或者护手霜犒劳一下自己！”',
    hints: ['花艺学徒', '芋泥麻薯', '花香茶/护手'],
    perfectItems: ['taro_mochi_pie', 'jasmine_lemon_tea', 'hand_cream', 'strawberry_sando'],
    warmItems: ['croissant', 'white_peach_oolong', 'yuzu_tea', 'chestnut_cake'],
    responses: {
      perfect: '“哇——芋泥拉丝配茉莉茶香简直绝了！这盆迷你熊童子多肉送你摆在收银台边！”',
      warm: '“好幸福呀，吃完这口又有力气回去修剪花枝啦！”',
      curious: '“嘻嘻，好有趣的小物，我带回花店摆在木架子上当装饰！”'
    },
    bio: '围裙口袋里总插着一把小花剪，每天清晨会替街角便利店捎来新鲜绿植消息。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="46" ry="26" fill="#5e7d63"/><path d="M50 126h40v22H50z" fill="#f3e7d3"/><circle cx="70" cy="76" r="32" fill="#f7e1cb"/><path d="M35 80c0-26 15-42 35-42s35 16 35 42c-7-14-16-20-35-20s-28 6-35 20Z" fill="#473228"/><circle cx="44" cy="52" r="5" fill="#e6a84f"/><circle cx="58" cy="78" r="2.6" fill="#261f1a"/><circle cx="82" cy="78" r="2.6" fill="#261f1a"/><path d="M62 90c5 3.5 11 3.5 16 0" stroke="#8f5449" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'naicha',
    name: '奶茶',
    role: '爱蹲在花盆旁打盹的街角垂耳兔',
    periods: ['afternoon', 'dusk'],
    request: '“咕噜噜~（一只软绵绵的奶咖色垂耳兔从花篮里探出圆滚滚的小脑袋，耳朵一晃一晃，盯着香甜的烤红薯、芋泥派和暖乎乎的牛奶看个不停！）”',
    hints: ['毛绒垂耳兔', '香甜软糯', '奶香或红薯'],
    perfectItems: ['sweet_potato', 'taro_mochi_pie', 'hot_milk', 'daifuku'],
    warmItems: ['cloud_candy', 'mochi', 'hand_warmer', 'fish_snack'],
    responses: {
      perfect: '“噗咻~！（奶茶开心地竖起半边耳朵原地蹦了两下，把一颗小三叶草推到你手边！）”',
      warm: '“嚼嚼嚼……（它满足地眯起豆豆眼，软乎乎趴在柜台角打了个小盹。）”',
      curious: '“？（垂耳兔歪着头用粉嫩鼻尖拱了拱，礼貌地收进了花篮里。）”'
    },
    bio: '阿枝花店里的吉祥物，每天下午四点准时溜达过马路，来便利店门前晒太阳。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="145" rx="42" ry="25" fill="#d9b994"/><ellipse cx="42" cy="88" rx="11" ry="28" transform="rotate(14 42 88)" fill="#c9a47c"/><ellipse cx="98" cy="88" rx="11" ry="28" transform="rotate(-14 98 88)" fill="#c9a47c"/><circle cx="70" cy="80" r="34" fill="#e5c7a3"/><ellipse cx="70" cy="90" rx="18" ry="13" fill="#faf2e4"/><circle cx="57" cy="77" r="3" fill="#2b221c"/><circle cx="83" cy="77" r="3" fill="#2b221c"/><ellipse cx="70" cy="85" rx="3.5" ry="2.5" fill="#e28b85"/><path d="M65 91c2.5 2 7.5 2 10 0" stroke="#6c4d3e" stroke-width="1.8" stroke-linecap="round"/></svg>`
  },
  {
    id: 'chenxi',
    name: '陈曦',
    role: '刚送走末班车的地铁夜班调度员',
    periods: ['night', 'predawn'],
    request: '“00:45 末班车安全入库！盯着信号灯看了一整晚，肩颈僵得不行，帮我配份炙烤明太子饭卷或热关东煮，再加贴艾草暖颈贴吧！”',
    hints: ['地铁调度员', '明太子饭卷', '暖颈贴/热食'],
    perfectItems: ['mentaiko_riceball', 'mugwort_patch', 'oden', 'ramen_cup'],
    warmItems: ['black_coffee', 'ginger_cola', 'hand_warmer', 'bento'],
    responses: {
      perfect: '“太舒坦了！明太子饭卷配艾草热敷，明天早高峰调度保证零失误！”',
      warm: '“谢啦老板，每晚下班经过你这盏 24H 暖灯，心里就踏实。”',
      curious: '“哈哈，虽然不在我的宵夜清单里，但这份心意我收下啦！”'
    },
    bio: '制服口袋里永远别着一支双色荧光笔，和开首班公交的老周是二十年老街坊。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="46" ry="26" fill="#2c3e55"/><path d="M54 125h32v23H54z" fill="#e6ecf2"/><circle cx="70" cy="76" r="32" fill="#eed4bc"/><path d="M36 66c4-20 18-32 34-32s30 12 34 32H36Z" fill="#233245"/><rect x="34" y="63" width="72" height="5.5" rx="2.7" fill="#e6a84f"/><circle cx="58" cy="78" r="2.6" fill="#231c19"/><circle cx="82" cy="78" r="2.6" fill="#231c19"/><path d="M63 90c4 2.5 10 2.5 14 0" stroke="#7c5240" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'shiyue',
    name: '拾月',
    role: '背着双筒望远镜的屋顶观星少女',
    isRare: true,
    rareBonus: 20,
    periods: ['night', 'predawn', 'dusk'],
    request: '“嘘——今晚猎户座星云亮得像打翻的银粉！在屋顶吹着夜风等流星，要是有星夜海盐提拉米苏、月光八音盒或流星余温，我送你一枚罕见星图徽章礼！”',
    hints: ['✨ 稀有贵客', '星夜提拉米苏', '月光八音盒重赏'],
    perfectItems: ['starry_tiramisu', 'moonlight_musicbox', 'starlight_jar', 'hot_cocoa', 'mini_lantern'],
    warmItems: ['taro_mochi_pie', 'hand_warmer', 'yuzu_tea', 'rain_chime'],
    responses: {
      perfect: '“天哪！！这味道和八音盒简直像把整片猎户座端进手里！这枚观星谢礼请你务必收下！”',
      warm: '“好暖和呀，今晚屋顶的星星一定会为你的便利店多眨几下眼睛！”',
      curious: '“嘻嘻，好新奇的小物，我要拿它和星星一起合影！”'
    },
    bio: '笔记本里画满整座城市天台的观星坐标，最喜欢和陆星河、文晏一起分享便利店夜宵。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="48" ry="26" fill="#252c48"/><path d="M46 126l24 22 24-22" fill="#e6c465" opacity=".88"/><circle cx="70" cy="76" r="32" fill="#f7e1cc"/><path d="M34 84c0-28 16-46 36-46s36 18 36 46c-6-16-16-24-36-24S40 68 34 84Z" fill="#28233a"/><path d="M70 32l2.5 5 5.5.8-4 3.8 1 5.4-5-2.6-5 2.6 1-5.4-4-3.8 5.5-.8L70 32Z" fill="#ffe084"/><circle cx="58" cy="78" r="2.7" fill="#231d28"/><circle cx="82" cy="78" r="2.7" fill="#231d28"/><path d="M62 90c5 3.5 11 3.5 16 0" stroke="#99524a" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'qinglan',
    name: '青岚',
    role: '收集老街风铃与旧明信片的民俗画师',
    isRare: true,
    rareBonus: 19,
    periods: ['dusk', 'night', 'dawn'],
    request: '“刚把巷口那面《二十四节气》老墙绘补完色，肩上还落着夜露。能替我挑份星夜提拉米苏、装满雨声的玻璃风铃、八音盒或手绘明信片吗？”',
    hints: ['✨ 稀有画师', '风铃/明信片', '八音盒或提拉米苏'],
    perfectItems: ['rain_chime', 'moonlight_musicbox', 'postcard', 'starry_tiramisu', 'firefly_lamp'],
    warmItems: ['jasmine_lemon_tea', 'chestnut_cake', 'hand_cream', 'wind_tape'],
    responses: {
      perfect: '“太妙了！风铃与月光八音盒的声音一响，明天墙绘上的飞鸟都要活过来了！这份润笔重谢请收下！”',
      warm: '“清润又妥帖，难怪整条街的手艺人都爱往你这儿跑。”',
      curious: '“呵呵，好别致的小玩意儿，正好放进我的写生百宝箱里！”'
    },
    bio: '背着竹编画筒走遍老城巷弄，将每条老街最温柔的灯火与风铃声都记录在宣纸折扇上。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="48" ry="26" fill="#2d4f4c"/><path d="M48 126l22 20 22-20" fill="#d9c6a3"/><circle cx="70" cy="76" r="32" fill="#f3dbc3"/><path d="M36 78c0-26 15-42 34-42s34 16 34 42c-7-14-16-20-34-20s-27 6-34 20Z" fill="#2a2422"/><circle cx="70" cy="36" r="8" fill="#2a2422"/><path d="M62 34h16" stroke="#7ec4a2" stroke-width="3" stroke-linecap="round"/><circle cx="58" cy="78" r="2.6" fill="#231c19"/><circle cx="82" cy="78" r="2.6" fill="#231c19"/><path d="M63 90c4 3 10 3 14 0" stroke="#855244" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'shenqing',
    name: '沈青',
    role: '深夜天文馆穹顶讲解员',
    periods: ['night', 'predawn', 'dusk'],
    request: '“刚结束今晚最后一场《北境极光》球幕放映，喉咙发干。能给我一份柚香流心巴斯克、桂花冷萃美式，或者极光水晶球吗？”',
    hints: ['天文馆夜场', '桂花冷萃/柚香蛋糕', '极光与星空'],
    perfectItems: ['osmanthus_cold_brew', 'yuzu_cheesecake', 'aurora_snowglobe', 'starlight_jar'],
    warmItems: ['hot_cocoa', 'starry_tiramisu', 'lozenge', 'mini_lantern', 'cheesecake', 'black_coffee'],
    responses: {
      perfect: '“太合心意了！一口桂花冷萃配柚香奶酪，比穹顶投影还让人清醒又治愈！”',
      warm: '“清甜顺口，正好带回值班室写明晚的星图解说词。”',
      curious: '“咦，挺新鲜的搭配，说不定能给我一点星座故事灵感！”'
    },
    bio: '声音像深夜电台一样沉静温柔，总在口袋里揣着一枚微型激光指星笔。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="48" ry="26" fill="#213352"/><path d="M52 126l18 22 18-22" fill="#8bd9c7" opacity=".8"/><circle cx="70" cy="76" r="32" fill="#f5dec8"/><path d="M36 74c2-24 16-38 34-38s32 14 34 38c-8-14-18-18-34-18s-26 4-34 18Z" fill="#1d2438"/><circle cx="58" cy="78" r="2.6" fill="#1d2233"/><circle cx="82" cy="78" r="2.6" fill="#1d2233"/><path d="M63 90c4 3 10 3 14 0" stroke="#8e5548" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'linmu',
    name: '林木',
    role: '巷尾旧唱片店黑胶修复师',
    periods: ['dusk', 'night', 'afternoon'],
    request: '“修了一整晚 1984 年的老爵士胶片，手都酸了。来份黑胶软木杯垫、桂花冷萃美式，或者一串黑松露关东煮吧！”',
    hints: ['黑胶修复师', '杯垫/桂花冷萃', '松露关东煮'],
    perfectItems: ['vinyl_coaster', 'osmanthus_cold_brew', 'truffle_oden_skewer', 'wind_tape'],
    warmItems: ['black_coffee', 'oden', 'plum_wine', 'moonlight_musicbox'],
    responses: {
      perfect: '“绝配！这杯桂花冷萃放在黑胶杯垫上，连空气里都有老唱片的温暖沙沙声！”',
      warm: '“稳妥！回去听着爵士乐慢慢享用。”',
      curious: '“嘿，很有个性的选品，像一张意外淘到的冷门 B 面单曲！”'
    },
    bio: '手指总带着淡淡松香与旧纸味，能在十秒内听出一张黑胶唱片产自哪个年代。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="48" ry="26" fill="#4b3428"/><path d="M50 126l20 20 20-20" fill="#e2a858"/><circle cx="70" cy="76" r="32" fill="#f0d4b7"/><path d="M35 76c0-26 16-42 35-42s35 16 35 42c-7-12-16-18-35-18s-28 6-35 18Z" fill="#2c201b"/><rect x="48" y="71" width="18" height="12" rx="4" stroke="#2c201b" stroke-width="2.2"/><rect x="74" y="71" width="18" height="12" rx="4" stroke="#2c201b" stroke-width="2.2"/><path d="M66 77h8" stroke="#2c201b" stroke-width="2"/><path d="M63 91c4 3 10 3 14 0" stroke="#7c4c3a" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'suyan',
    name: '苏砚',
    role: '24H 自助洗衣房暖灯值守姑娘',
    periods: ['predawn', 'dawn', 'night'],
    request: '“刚帮晚归的邻居烘干两筐大衣，闻着柔顺剂香味反而饿了。想吃黑松露关东煮串、柚香巴斯克，或者来杯温热鲜奶！”',
    hints: ['洗衣房夜守', '暖胃松露串', '柚香巴斯克或热奶'],
    perfectItems: ['truffle_oden_skewer', 'yuzu_cheesecake', 'hot_milk', 'hand_cream'],
    warmItems: ['croissant', 'apple_pie', 'hot_cocoa', 'eye_mask', 'oden', 'cheesecake'],
    responses: {
      perfect: '“哇，热乎乎又香喷喷！像刚从烘干机里抱出来的羽绒服一样让人幸福！”',
      warm: '“好暖和，谢谢店长，今晚的滚筒声听起来都温柔多了。”',
      curious: '“嘻嘻，虽然和我想的不一样，但也很适合凌晨加餐呢！”'
    },
    bio: '总在洗衣房备着一盒备用硬币和折叠伞，顺路帮失眠的街坊看管烘干机。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="48" ry="26" fill="#6b5778"/><path d="M52 126l18 20 18-20" fill="#f5e4d2"/><circle cx="70" cy="76" r="32" fill="#f8e4d0"/><path d="M36 82c0-28 15-44 34-44s34 16 34 44c-6-16-16-22-34-22s-28 6-34 22Z" fill="#3d2e29"/><circle cx="58" cy="78" r="2.6" fill="#2a1f1c"/><circle cx="82" cy="78" r="2.6" fill="#2a1f1c"/><path d="M63 90c5 3.5 9 3.5 14 0" stroke="#a35d52" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'starlight_postman',
    name: '星夜邮差',
    role: '踏着午夜铃声投递未寄信件的神秘旅人',
    isRare: true,
    rareBonus: 20,
    periods: ['night', 'predawn', 'dusk', 'dawn'],
    request: '“今夜的邮袋里装满跨越十年的未寄心愿，途经你这盏永不熄灭的微光。能替我备一份星光鳗鱼御膳、极光水晶球、月光八音盒或空白明信片吗？”',
    hints: ['✨ 稀有邮差', '鳗鱼御膳/极光球', '明信片或八音盒'],
    perfectItems: ['sakura_bento', 'aurora_snowglobe', 'postcard', 'moonlight_musicbox', 'vinyl_coaster'],
    warmItems: ['osmanthus_cold_brew', 'truffle_oden_skewer', 'starlight_jar', 'time_ticket'],
    responses: {
      perfect: '“星辰为证，这份夜宵足以让我穿过整片银河邮路！这枚星夜邮资重谢请务必收下！”',
      warm: '“温柔又妥帖，难怪许多迷路的信件都指向这座街角。”',
      curious: '“有趣的小物，我会把它夹进邮袋最里层留作纪念！”'
    },
    bio: '只在街角灯火最暖的午夜现身，据说他能把人没来得及寄出的思念悄悄送到明天。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="48" ry="26" fill="#1d2e47"/><path d="M46 126l24 22 24-22" fill="#f2cf75"/><circle cx="70" cy="78" r="31" fill="#f5dfca"/><path d="M36 58c6-16 20-24 34-24s28 8 34 24H36Z" fill="#223859" stroke="#f2cf75" stroke-width="2"/><path d="M66 44h8v6h-8z" fill="#ffe084"/><circle cx="58" cy="80" r="2.7" fill="#1d2233"/><circle cx="82" cy="80" r="2.7" fill="#1d2233"/><path d="M62 92c5 3.5 11 3.5 16 0" stroke="#8e5446" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'jianghe',
    name: '江河',
    role: '凌晨跨江渡轮轮机长',
    periods: ['predawn', 'dawn', 'night'],
    request: '“刚把末班渡轮稳稳靠岸，江风吹得骨头都凉了。来份厚烧玉子鳗鱼吐司、宇治抹茶汤力冰饮，或者滚烫寿喜烧锅吧！”',
    hints: ['渡轮轮机长', '热压鳗鱼吐司', '抹茶汤力或热锅'],
    perfectItems: ['eel_tamago_sando', 'matcha_tonic', 'midnight_sukiyaki_set', 'truffle_oden_skewer'],
    warmItems: ['black_coffee', 'oden', 'ginger_cola', 'hand_warmer'],
    responses: {
      perfect: '“痛快！这口热乎厚蛋鳗鱼吐司下肚，明早六点的江雾都不算啥了！”',
      warm: '“扎实暖和，干完夜班就图这一口！”',
      curious: '“哈哈，岸上年轻人吃得真讲究，我也带回船舱尝尝！”'
    },
    bio: '在渡轮机舱守了十八年，总能在江雾最浓的清晨准时鸣响第一声汽笛。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="48" ry="26" fill="#233b4d"/><path d="M48 126l22 20 22-20" fill="#d9a75a"/><circle cx="70" cy="78" r="31" fill="#ecc8a6"/><path d="M38 58h64l-4-14H42l-4 14Z" fill="#1c2e3d" stroke="#d9a75a" stroke-width="1.8"/><circle cx="58" cy="80" r="2.6" fill="#1b2229"/><circle cx="82" cy="80" r="2.6" fill="#1b2229"/><path d="M62 92c5 3 11 3 16 0" stroke="#7c4e3b" stroke-width="2.2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'zhixia',
    name: '知夏',
    role: '24H 旧书店夜班整理员',
    periods: ['night', 'afternoon', 'dusk'],
    request: '“整理完三箱绝版诗集，指尖都是旧书香。能给我一份无花果焦糖酥皮塔、黄铜银杏叶书签，或者抹茶青柠汤力吗？”',
    hints: ['旧书店夜班', '无花果塔/银杏书签', '抹茶青柠汤力'],
    perfectItems: ['fig_tart', 'brass_bookmark', 'matcha_tonic', 'osmanthus_cold_brew'],
    warmItems: ['yuzu_cheesecake', 'postcard', 'eye_mask', 'vinyl_coaster'],
    responses: {
      perfect: '“太精致了！把黄铜银杏书签夹进诗集，再咬一口无花果塔，今晚太幸福啦！”',
      warm: '“淡淡香气特别适合伴读，谢谢店长！”',
      curious: '“咦，意外地和书店木架子很搭呢！”'
    },
    bio: '记性好得惊人，能准确说出书店里每一本旧书夹过什么车票与干花。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="48" ry="26" fill="#5a4236"/><path d="M52 126l18 20 18-20" fill="#f3e0c2"/><circle cx="70" cy="76" r="32" fill="#f7e2ce"/><path d="M35 84c0-28 16-44 35-44s35 16 35 44c-6-16-16-22-35-22s-29 6-35 22Z" fill="#3b2a22"/><circle cx="58" cy="78" r="2.6" fill="#231a16"/><circle cx="82" cy="78" r="2.6" fill="#231a16"/><path d="M63 90c4 3 10 3 14 0" stroke="#9c594d" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'yoyo',
    name: '柚柚',
    role: '爱蹲在便利店门口听雨的三花猫',
    periods: ['dusk', 'night', 'predawn'],
    request: '“喵呜～（蓬松的三花猫踮起前爪扒住柜台边缘，亮晶晶的眼睛盯着低温小鱼干、温热鲜奶和厚烧玉子吐司！）”',
    hints: ['🐾 街角三花猫', '小鱼干/温热鲜奶', '厚烧玉子吐司'],
    perfectItems: ['fish_snack', 'hot_milk', 'eel_tamago_sando', 'truffle_oden_skewer'],
    warmItems: ['daifuku', 'pudding', 'yuzu_cheesecake', 'hand_warmer'],
    responses: {
      perfect: '“呼噜呼噜～（柚柚开心地把尾巴卷成问号，轻轻蹭了蹭你的手背！）”',
      warm: '“喵～（小口舔完后满意地在暖风口蜷成一团小面包！）”',
      curious: '“咪？（歪着三花小脑袋嗅了嗅，还是赏脸轻轻碰了碰爪子！）”'
    },
    bio: '胸口有一块心形白毛的三花猫，和团子、奶茶组成了街角夜间巡逻小分队。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="146" rx="44" ry="24" fill="#f6efe2"/><path d="M44 64l10-22 14 14h4l14-14 10 22" fill="#f6efe2" stroke="#3a2e28" stroke-width="2"/><circle cx="70" cy="84" r="32" fill="#f6efe2"/><path d="M42 74c4-14 14-20 24-18-6 10-8 16-8 24-6 0-12-2-16-6Z" fill="#e28b42"/><path d="M98 74c-4-14-14-20-24-18 6 10 8 16 8 24 6 0 12-2 16-6Z" fill="#352c28"/><circle cx="58" cy="84" r="3" fill="#2a211c"/><circle cx="82" cy="84" r="3" fill="#2a211c"/><path d="M66 93l4 3 4-3" stroke="#c97b6d" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'clockmaker_wu',
    name: '钟表匠老吴',
    role: '专修停摆怀表与失落时光的神秘守时人',
    isRare: true,
    rareBonus: 22,
    periods: ['predawn', 'night', 'dawn', 'dusk'],
    request: '“子夜零点零一分，这枚百年怀表终于重新走动了。店长，可否赠我一份星云流沙沙漏、霜降和牛寿喜烧、黄铜银杏书签或无花果塔？”',
    hints: ['✨ 稀有守时人', '星云沙漏/和牛寿喜锅', '银杏书签或无花果塔'],
    perfectItems: ['nebula_hourglass', 'midnight_sukiyaki_set', 'brass_bookmark', 'fig_tart', 'pause_hourglass'],
    warmItems: ['matcha_tonic', 'eel_tamago_sando', 'aurora_snowglobe', 'moonlight_musicbox'],
    responses: {
      perfect: '“滴答、滴答……时光在此刻走得格外温柔！这枚黄金齿轮谢礼请务必收下！”',
      warm: '“好手艺，连我的老怀表都多走快了半拍欢喜。”',
      curious: '“呵呵，很有意思的物件，值得放进我的钟表陈列匣！”'
    },
    bio: '只在指针重叠的深夜悄然推门，听说经他修好的怀表总能让人重逢错过的风景。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="48" ry="26" fill="#2f2733"/><path d="M48 126l22 22 22-22" fill="#d9b166"/><circle cx="70" cy="78" r="31" fill="#f0d8c0"/><path d="M38 66c4-20 18-30 32-30s28 10 32 30c-8-10-18-14-32-14s-24 4-32 14Z" fill="#c8c2b8"/><circle cx="58" cy="80" r="6.5" stroke="#d9b166" stroke-width="2"/><circle cx="58" cy="80" r="2.3" fill="#241d26"/><circle cx="82" cy="80" r="2.5" fill="#241d26"/><path d="M61 92c5 3 13 3 18 0" stroke="#8e6a56" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'qingshan',
    name: '青山',
    role: '凌晨归港的远洋气象观测员',
    periods: ['predawn', 'dawn', 'night'],
    request: '“刚把西太平洋的季风记录传回岸台，吹了一夜海风肚子里空荡荡的。来份黑松露滑蛋盖饭、西西里血橙苏打，或者极光蟹黄拉面御膳吧！”',
    hints: ['气象观测员', '松露滑蛋盖饭', '血橙苏打或热面'],
    perfectItems: ['truffle_tamago_rice', 'blood_orange_soda', 'aurora_ramen_banquet', 'oden'],
    warmItems: ['eel_tamago_sando', 'black_coffee', 'ginger_cola', 'hand_warmer'],
    responses: {
      perfect: '“太解乏了！这口滑蛋松露香配上血橙气泡，比气象图上的万里晴空还让人畅快！”',
      warm: '“暖和扎实，靠岸第一顿能吃到这口太幸福了！”',
      curious: '“哈哈，岸上便利店的新鲜玩意儿真多，我带回观测船分享给队友！”'
    },
    bio: '航海日志里夹满不同海域的云朵照片，每次靠岸第一件事就是冲来便利店吃热饭。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="48" ry="26" fill="#254056"/><path d="M48 126l22 20 22-20" fill="#e2b45a"/><circle cx="70" cy="77" r="31" fill="#edc9a8"/><path d="M36 68c4-22 18-34 34-34s30 12 34 34c-8-10-18-14-34-14s-26 4-34 14Z" fill="#252c36"/><circle cx="58" cy="79" r="2.6" fill="#1e242c"/><circle cx="82" cy="79" r="2.6" fill="#1e242c"/><path d="M62 91c5 3 11 3 16 0" stroke="#7d4f3c" stroke-width="2.2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'tangyuan',
    name: '汤圆',
    role: '爱叼着旧报纸逛街的银渐层肥猫',
    periods: ['afternoon', 'dusk', 'night'],
    request: '“咪呜～（圆滚滚的银渐层猫咪跳上柜台，爪子下压着半张折整齐的街区晚报，绿眼睛亮晶晶盯着小鱼干、宇治抹茶生乳卷和温鲜奶！）”',
    hints: ['🐾 银渐层肥猫', '小鱼干/温热鲜奶', '生乳卷或滑蛋饭'],
    perfectItems: ['fish_snack', 'hot_milk', 'matcha_basque_roll', 'truffle_tamago_rice'],
    warmItems: ['daifuku', 'pudding', 'fig_tart', 'hand_warmer'],
    responses: {
      perfect: '“呼噜呼噜～（汤圆把毛茸茸的大圆脸埋进你手心蹭了两下，满意地留下一张报纸当小费！）”',
      warm: '“喵～（它优雅地舔了舔胡须，在暖灯下缩成一颗蓬松银白汤圆！）”',
      curious: '“咪？（歪着圆脑袋嗅了嗅，还是大方赏脸用肉垫拍了拍袋子！）”'
    },
    bio: '住在报刊亭旁的银渐层猫，每天准时帮街坊传递晚报，顺路来便利店领加班宵夜。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="146" rx="45" ry="25" fill="#d9dde2"/><path d="M42 64l10-22 14 14h8l14-14 10 22" fill="#d9dde2" stroke="#6f7882" stroke-width="2"/><circle cx="70" cy="84" r="34" fill="#eef1f5" stroke="#8a94a0" stroke-width="1.6"/><circle cx="57" cy="82" r="3.4" fill="#529e68"/><circle cx="83" cy="82" r="3.4" fill="#529e68"/><circle cx="57" cy="82" r="1.5" fill="#1e2420"/><circle cx="83" cy="82" r="1.5" fill="#1e2420"/><path d="M66 91l4 3 4-3" stroke="#c97b6d" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'yunshu',
    name: '云舒',
    role: '深夜剧场修补戏服的青年刺绣师',
    periods: ['night', 'dusk', 'predawn'],
    request: '“刚把明晚歌剧主戏服的银线暗纹绣完，指尖又酸又紧。能给我一份宇治抹茶生乳卷、雪松檀香助眠线香，或者西西里血橙苏打吗？”',
    hints: ['剧场刺绣师', '抹茶生乳卷/线香', '血橙苏打放松'],
    perfectItems: ['matcha_basque_roll', 'cedar_incense_cones', 'blood_orange_soda', 'hand_cream'],
    warmItems: ['fig_tart', 'yuzu_tea', 'eye_mask', 'brass_bookmark'],
    responses: {
      perfect: '“太温柔了！点燃雪松线香再尝一口抹茶生乳卷，连眼睛里的细线疲惫都散开了！”',
      warm: '“清爽又妥帖，谢谢店长替我接住这一晚的疲惫。”',
      curious: '“咦，挺别致的小物，配色倒像一块很美的锦缎呢！”'
    },
    bio: '针线盒里常年备着七十二种丝线，能在最安静的凌晨把破损的舞台戏服修补如初。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="48" ry="26" fill="#4f3954"/><path d="M52 126l18 20 18-20" fill="#f2dec8"/><circle cx="70" cy="76" r="32" fill="#f8e3cf"/><path d="M34 84c0-28 16-44 36-44s36 16 36 44c-6-16-16-22-36-22S40 68 34 84Z" fill="#2d232b"/><circle cx="58" cy="78" r="2.6" fill="#231a21"/><circle cx="82" cy="78" r="2.6" fill="#231a21"/><path d="M63 90c4 3 10 3 14 0" stroke="#a65a52" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'lantern_keeper',
    name: '提灯人·墨白',
    role: '巡行老城替失眠者点亮巷灯的神秘旅人',
    isRare: true,
    rareBonus: 24,
    periods: ['night', 'predawn', 'dusk', 'dawn'],
    request: '“长夜漫漫，唯有你这盏街角微光无需我添油便自明。掌柜，可否替我备一份极光蟹黄拉面御膳、街灯万花筒、雪松线香或黑松露滑蛋盖饭？”',
    hints: ['✨ 稀有提灯人', '蟹黄御膳/万花筒', '雪松线香或滑蛋饭'],
    perfectItems: ['aurora_ramen_banquet', 'prism_kaleidoscope', 'cedar_incense_cones', 'truffle_tamago_rice', 'firefly_lamp'],
    warmItems: ['blood_orange_soda', 'matcha_basque_roll', 'nebula_hourglass', 'mini_lantern'],
    responses: {
      perfect: '“灯火如昼，香气入魂！这枚琥珀灯芯重礼赠予掌柜，愿你店中长明不熄！”',
      warm: '“好暖的一餐，足以伴我走完今夜最后三条老巷。”',
      curious: '“呵呵，好生有趣的物件，挂在我的提灯柄上倒也别致！”'
    },
    bio: '披着深墨色斗篷提一盏暖琥珀玻璃灯，据说每当有人失眠推窗，就能看见他沿着巷口缓缓经过。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="48" ry="26" fill="#1e222e"/><path d="M46 126l24 22 24-22" fill="#f2c464"/><circle cx="70" cy="78" r="31" fill="#f3dcc6"/><path d="M34 72c4-24 18-36 36-36s32 12 36 36c-9-12-20-16-36-16s-27 4-36 16Z" fill="#1a1d26"/><circle cx="58" cy="80" r="2.6" fill="#1a1d26"/><circle cx="82" cy="80" r="2.6" fill="#1a1d26"/><path d="M62 92c5 3 11 3 16 0" stroke="#855a48" stroke-width="2" stroke-linecap="round"/><circle cx="106" cy="112" r="8" fill="#ffd978" opacity=".9"/></svg>`
  },
  {
    id: 'shiyu',
    name: '时雨',
    role: '深夜电台剪辑师',
    periods: ['night', 'predawn'],
    request: '“刚剪完凌晨两点的城市夜话节目，耳边全是雨声和底噪，想吃一碗带柚子清香的热拉面，配杯巨峰葡萄乳酸饮醒醒神。”',
    hints: ['🎧 电台剪辑师', '柚子猪骨拉面', '巨峰葡萄乳酸饮'],
    perfectItems: ['yuzu_tonkotsu_ramen', 'kyoho_grape_calpis', 'starlight_sukiyaki_pot'],
    warmItems: ['black_coffee', 'chestnut_mont_blanc', 'brass_pocket_warmer'],
    responses: {
      perfect: '“热汤混着柚子香和葡萄气泡，比监听耳机里的任何一段伴奏都让人安心！”',
      warm: '“谢谢掌柜，吃完回去就能把最后一轨人声修得妥妥帖帖。”',
      curious: '“也挺有意思，深夜有亮灯的便利店就已经很治愈了。”'
    },
    bio: '脖子上常年挂着监听耳机，喜欢收集街角雨声与风铃声剪进凌晨两点的电台片头。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="46" ry="26" fill="#3a4c6e"/><circle cx="70" cy="78" r="30" fill="#f5dec8"/><path d="M38 72c3-22 15-34 32-34s29 12 32 34c-8-10-18-14-32-14s-24 4-32 14Z" fill="#2c2a3a"/><path d="M36 74a34 34 0 0 1 68 0" stroke="#e2a856" stroke-width="4" stroke-linecap="round"/><circle cx="58" cy="80" r="2.5" fill="#231f20"/><circle cx="82" cy="80" r="2.5" fill="#231f20"/><path d="M63 91c4 3 10 3 14 0" stroke="#8a5a44" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'zhima',
    name: '芝麻',
    role: '黑白奶牛猫（巷口巡逻队长）',
    periods: ['dusk', 'night', 'predawn', 'dawn'],
    request: '“喵嗷～（一只戴着小红铃铛的黑白奶牛猫熟练地跳上门口垫子，尾巴勾着空气撒娇讨要小鱼干、鲜奶或热拉面！）”',
    hints: ['🐾 巷口奶牛猫', '小鱼干/温鲜奶', '柚子猪骨拉面'],
    perfectItems: ['fish_snack', 'hot_milk', 'yuzu_tonkotsu_ramen'],
    warmItems: ['chestnut_mont_blanc', 'egg_tart', 'brass_pocket_warmer'],
    responses: {
      perfect: '“呼噜呼噜～（芝麻啃完小鱼干开心地用脑袋蹭了蹭柜台边，留下一个帅气的猫猫 Wink！）”',
      warm: '“喵呜～（芝麻眯起圆眼睛舔了舔爪子，蜷在暖气口打了个小盹。）”',
      curious: '“咪～（芝麻好奇地嗅了嗅纸袋，挥了挥黑白小肉垫表示收下啦。）”'
    },
    bio: '脖颈系着小红铃铛的黑白奶牛猫，每天按时巡逻三条老巷，是团子和汤圆的夜巡好拍档。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="44" ry="24" fill="#2b2e3a"/><path d="M40 52l10 22H32l8-22ZM100 52l8 22H90l10-22Z" fill="#202229"/><circle cx="70" cy="84" r="33" fill="#f7f5f0"/><path d="M40 70c6-14 18-20 30-19-8 8-12 16-14 26-8-1-14-3-16-7Z" fill="#202229"/><circle cx="58" cy="84" r="3" fill="#202229"/><circle cx="82" cy="84" r="3" fill="#202229"/><path d="M66 92l4 3 4-3" stroke="#d97b84" stroke-width="2.2" stroke-linecap="round"/><circle cx="70" cy="118" r="5" fill="#e0584b"/></svg>`
  },
  {
    id: 'qinghe',
    name: '清禾',
    role: '古籍修复学徒',
    periods: ['dusk', 'night', 'dawn'],
    request: '“在修复室糊了一整晚宣纸，指尖冰凉得都快捏不住竹起子了，想来份栗子蒙布朗小塔和复古黄铜怀炉。”',
    hints: ['📜 古籍修复徒', '栗子蒙布朗塔', '复古黄铜怀炉'],
    perfectItems: ['chestnut_mont_blanc', 'brass_pocket_warmer', 'kyoho_grape_calpis'],
    warmItems: ['yuzu_tonkotsu_ramen', 'hot_cocoa', 'matcha_basque_roll'],
    responses: {
      perfect: '“栗子泥香甜细腻，黄铜怀炉一握进掌心，整个人都暖回春天啦！”',
      warm: '“谢谢掌柜，带回修复室配一盏台灯，今晚又能多修好两页线装书。”',
      curious: '“清清淡淡的也很好，谢谢你深夜还守着柜台。”'
    },
    bio: '在老城图书馆修复室当学徒，袖口总沾着淡淡浆糊与古纸清香，最怕冬天手指僵硬。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="46" ry="26" fill="#5e7668"/><circle cx="70" cy="78" r="30" fill="#f6e1cd"/><path d="M38 74c4-24 16-36 32-36s28 12 32 36c-9-11-19-16-32-16s-23 5-32 16Z" fill="#2d2621"/><circle cx="58" cy="80" r="2.4" fill="#261f1b"/><circle cx="82" cy="80" r="2.4" fill="#261f1b"/><path d="M64 92c4 2.5 8 2.5 12 0" stroke="#96614d" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'star_cartographer',
    name: '星图测绘师·南歌',
    role: '稀有访客 · 观星台星图绘师',
    isRare: true,
    rareBonus: 26,
    periods: ['night', 'predawn', 'dawn'],
    request: '“今夜天顶能见度极佳，我从山顶观星台顺着你们家这盏 24H 暖灯走下来，能讨一份星夜和牛寿喜锅、月光石风铃坠或黄铜怀炉吗？”',
    hints: ['✨ 稀有测绘师', '和牛寿喜锅/月光风铃', '黄铜怀炉或柚子拉面'],
    perfectItems: ['starlight_sukiyaki_pot', 'moonstone_windbell', 'brass_pocket_warmer', 'yuzu_tonkotsu_ramen'],
    warmItems: ['chestnut_mont_blanc', 'kyoho_grape_calpis', 'prism_kaleidoscope'],
    responses: {
      perfect: '“绝妙！这股暖意配着月光石风铃的清响，我一定要把你这间便利店也标进新版星图里！”',
      warm: '“暖和多了，星尘与人间烟火果然最相配，这点星图稿费请收下。”',
      curious: '“山风虽冷，便利店的灯光却比北极星还稳，多谢款待。”'
    },
    bio: '长驻山顶旧观星台的星图绘师，随身带着蓝晒星图卷轴，总把街角便利店的灯光当作人间坐标原点。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="48" ry="26" fill="#263963"/><circle cx="70" cy="78" r="30" fill="#f3dcc7"/><path d="M36 72c4-24 17-36 34-36s30 12 34 36c-10-12-20-16-34-16s-24 4-34 16Z" fill="#1e2438"/><circle cx="58" cy="80" r="2.5" fill="#1a1d26"/><circle cx="82" cy="80" r="2.5" fill="#1a1d26"/><path d="M63 92c4 3 10 3 14 0" stroke="#855a48" stroke-width="2" stroke-linecap="round"/><path d="M104 34l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5 2.5-6Z" fill="#ffe28a"/></svg>`
  },
  {
    id: 'chenxing',
    name: '晨星旅人',
    role: '只在破晓与星夜交界靠岸的候鸟航海士',
    isRare: true,
    rareBonus: 20,
    periods: ['dawn', 'predawn', 'night'],
    request: '“雾潮退去，罗盘又一次指向你这盏不熄的街角暖灯。临行靠岸前，可否替我备一份星光鳗鱼御膳、桂花蜜冷萃、极光水晶球或留住晚风的磁带？”',
    hints: ['✨ 稀有航海士', '御膳/桂花冷萃', '极光球或晚风磁带'],
    perfectItems: ['sakura_bento', 'osmanthus_cold_brew', 'aurora_snowglobe', 'wind_tape', 'time_ticket'],
    warmItems: ['yuzu_cheesecake', 'starlight_jar', 'rain_chime', 'mini_lantern', 'truffle_oden_skewer'],
    responses: {
      perfect: '“灯塔之味，足以抵御万顷寒潮！这枚北境远洋星币权作厚礼，后会有期，掌灯人！”',
      warm: '“清润又暖心，已够我伴着晓风驶向下一座港口了。”',
      curious: '“哈哈，岸上小店的奇巧心思果然不凡，我带去船长室细细品鉴！”'
    },
    bio: '身披深蓝星纹航海披风，随身携带着一只永远指向最温暖灯火的黄铜罗盘。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="48" ry="26" fill="#1c354c"/><path d="M44 126l26 24 26-24" fill="#7ec4b8"/><circle cx="70" cy="77" r="32" fill="#f3dcc6"/><path d="M34 72c4-24 18-38 36-38s32 14 36 38c-9-14-19-18-36-18s-27 4-36 18Z" fill="#dce4ec"/><path d="M40 46c12-12 48-12 60 0" stroke="#e6a84f" stroke-width="4" stroke-linecap="round"/><circle cx="58" cy="79" r="2.7" fill="#1c2738"/><circle cx="82" cy="79" r="2.7" fill="#1c2738"/><path d="M62 91c5 3.5 11 3.5 16 0" stroke="#855143" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'doubao',
    name: '豆包',
    role: '戴着小草帽替邮局跑腿的小刺猬助手',
    periods: ['afternoon', 'dusk'],
    request: '“叽叽！（一只背着帆布小邮袋的小刺猬踮起脚尖，圆溜溜的眼睛盯着糖炒栗子蒙布朗、芒果雪媚娘、温热鲜奶和星光贴纸！）”',
    hints: ['毛孩跑腿员', '栗子甜点/雪媚娘', '温热鲜奶或贴纸'],
    perfectItems: ['chestnut_cake', 'mochi', 'hot_milk', 'stickers'],
    warmItems: ['egg_tart', 'pudding', 'sweet_potato', 'daifuku'],
    responses: {
      perfect: '“叽叽~！（豆包开心得把小草帽顶歪了，认真从邮袋里摸出一枚四叶草印章按在你手背上！）”',
      warm: '“叽~（小刺猬抱紧温暖的小点心，冲你礼貌地点了三下圆脑袋！）”',
      curious: '“叽？（它嗅了嗅这个新奇小物，还是小心翼翼装进小邮袋准备带回去研究！）”'
    },
    bio: '住在街角旧邮筒旁的树洞里，每天下午戴着迷你草帽帮白羽和花卷传递小纸条。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="144" rx="42" ry="24" fill="#8b6647"/><circle cx="70" cy="84" r="38" fill="#6b4e37"/><ellipse cx="70" cy="92" rx="28" ry="24" fill="#f3dfc6"/><path d="M36 56c10-12 58-12 68 0" stroke="#e5b865" stroke-width="7" stroke-linecap="round"/><ellipse cx="70" cy="48" rx="22" ry="10" fill="#e5b865"/><path d="M50 51h40" stroke="#c94e35" stroke-width="3"/><circle cx="57" cy="86" r="3.4" fill="#231c18"/><circle cx="83" cy="86" r="3.4" fill="#231c18"/><circle cx="70" cy="94" r="3.2" fill="#2b211b"/><path d="M64 100c3 2.5 9 2.5 12 0" stroke="#6e4b3a" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'qiaomu',
    name: '乔木',
    role: '扛着 16 毫米老胶片放映机的露天电影放映员',
    periods: ['dusk', 'night'],
    request: '“刚把巷口的白色银幕收进布袋！放胶片最讲究氛围，能给我来份明太子烤玉米杯、复古蜜瓜冰淇淋苏打，或者肉桂焦糖苹果派吗？”',
    hints: ['露天电影', '烤玉米/蜜瓜苏打', '苹果派或黑胶杯垫'],
    perfectItems: ['corn_cup', 'melon_soda', 'apple_pie', 'vinyl_coaster'],
    warmItems: ['takoyaki', 'lychee_soda', 'hot_cocoa', 'old_summer'],
    responses: {
      perfect: '“太有老影院散场那股浪漫味了！下周五街角免费露天夜场，前排一定给你留座！”',
      warm: '“好味！伴着胶片咔哒咔哒的余音吃这个，今晚特别圆满。”',
      curious: '“哈哈，很有独立电影彩蛋气质的选品，我收进器材箱里！”'
    },
    bio: '旧帆布包里装着三卷手写片名的老胶片，最爱把老街白墙变成免费的深夜电影院。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="48" ry="26" fill="#5b4332"/><rect x="52" y="126" width="36" height="22" rx="6" fill="#c9853b"/><circle cx="70" cy="77" r="32" fill="#edd1b5"/><path d="M35 74c2-24 16-38 35-38 19 0 33 14 35 38-8-12-18-16-35-16s-27 4-35 16Z" fill="#32251f"/><path d="M40 50c10-12 50-12 60 0" stroke="#7d593e" stroke-width="6" stroke-linecap="round"/><circle cx="58" cy="78" r="2.7" fill="#261e1a"/><circle cx="82" cy="78" r="2.7" fill="#261e1a"/><path d="M62 91c5 3 11 3 16 0" stroke="#7a4c3b" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'yutang',
    name: '渔棠',
    role: '刚锁好地铁老站卷闸门的夜班售票员',
    periods: ['night', 'predawn', 'dawn'],
    request: '“最后一位乘客也平安出站啦！在售票亭坐了一整晚，手脚都有点凉，想吃碗热豚骨拉面或关东煮，再挑盏暖光钥匙扣小灯照路回家。”',
    hints: ['老站夜班', '热拉面/关东煮', '暖光小灯或明信片'],
    perfectItems: ['ramen_cup', 'oden', 'mini_lantern', 'postcard'],
    warmItems: ['takoyaki', 'hot_milk', 'hand_warmer', 'mentaiko_riceball'],
    responses: {
      perfect: '“哇，捧在手心里连指尖都暖过来了！送你一枚剪成星形的旧站台票当纪念！”',
      warm: '“舒坦多了！有这股热气垫着，走回老宿舍的路一点也不冷啦。”',
      curious: '“咦，没想到收工还能收到这么有趣的惊喜小物，谢谢店长！”'
    },
    bio: '制服口袋里装着一把黄铜打孔钳，喜欢替深夜末班车的乘客在纪念票角剪出一颗小星星。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="48" ry="26" fill="#2e4a5e"/><path d="M52 126l18 20 18-20" fill="#f3d8a0"/><circle cx="70" cy="77" r="32" fill="#f6e0cc"/><path d="M36 74c2-24 16-38 34-38s32 14 34 38c-8-14-18-18-34-18s-26 4-34 18Z" fill="#2b2421"/><path d="M40 54c8-10 52-10 60 0" stroke="#355770" stroke-width="8" stroke-linecap="round"/><circle cx="70" cy="48" r="3.5" fill="#f2cf75"/><circle cx="58" cy="79" r="2.6" fill="#241e1b"/><circle cx="82" cy="79" r="2.6" fill="#241e1b"/><path d="M63 91c4 3 10 3 14 0" stroke="#8a5448" stroke-width="2" stroke-linecap="round"/></svg>`
  }
];

export const RECEIPT_QUOTES = [
  '“今晚的风有点凉，但街角的灯一直为你留着。”',
  '“不必急着赶路，喝完这口热饮再出发也来得及。”',
  '“所有认真生活过的小瞬间，都会在这里被妥善记账。”',
  '“世界很吵的时候，可以把自己暂时寄存在便利店。”',
  '“愿你口袋里有零钱，心里有余温，明天有好天气。”',
  '“你已经做得很棒了，今天允许自己多放空十分钟。”',
  '“门铃叮咚响起时，新的好故事也跟着推门进来了。”',
  '“哪怕只是微小的一步，也值得打印一张小票纪念。”',
  '“每一笔小小的营业额，都是有人曾在这里被温柔接住的证明。”',
  '“热气腾腾的夜晚，连加班回家的路都变短了一点。”'
];

// ============================================================================
// 小店装潢与设施升级 (使用营业额余额购买，不影响累计营收等级)
// ============================================================================

export const UPGRADES = [
  {
    id: 'lanterns',
    name: '暖光手绘红灯笼',
    price: 45,
    effect: '橱窗挂起摇曳红灯笼，每笔结账额外 +¥1 氛围小费',
    desc: '风吹过檐角时，灯笼会把玻璃窗映得像老电影画面。',
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M20 5v5" stroke="#f6efe2" stroke-width="1.6"/><ellipse cx="20" cy="21" rx="9" ry="11" fill="#c94e35" stroke="#f6efe2" stroke-width="1.5"/><path d="M12 18h16M12 24h16" stroke="#f3c57a" stroke-width="1.2" opacity=".75"/><path d="M17 32h6v3h-6z" fill="#e6a84f"/></svg>`
  },
  {
    id: 'jukebox',
    name: '复古黑胶点唱机',
    price: 65,
    effect: '解锁「深夜电台和弦」氛围音乐，并提升专注打卡体验',
    desc: '在雨声和冷柜低鸣之外，多了一段缓慢呼吸的电钢琴和弦。',
    icon: `<svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="12" fill="#231e1b" stroke="#f6efe2" stroke-width="1.5"/><circle cx="20" cy="20" r="5" fill="#e6a84f"/><circle cx="20" cy="20" r="1.6" fill="#231e1b"/></svg>`
  },
  {
    id: 'copper_pot',
    name: '恒温关东煮铜锅',
    price: 80,
    effect: '「热食柜」所有商品售价永久 +¥2',
    desc: '汤头始终保持在刚好烫口却不灼人的温度，香气飘出半条街。',
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="8" y="17" width="24" height="14" rx="4" fill="#c97d42" stroke="#f6efe2" stroke-width="1.5"/><path d="M11 17h18" stroke="#f6efe2" stroke-width="1.8"/><path d="M15 11c0-2 2-2 2-4M23 11c0-2 2-2 2-4" stroke="#f6efe2" stroke-width="1.5" stroke-linecap="round"/></svg>`
  },
  {
    id: 'pastry_case',
    name: '法式温控甜品柜',
    price: 95,
    effect: '「甜点烘焙」所有商品售价永久 +¥2',
    desc: '暖白玻璃柜把每一块布丁、可颂和草莓三明治都照得像展品。',
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M10 14h20l2 17H8l2-17Z" fill="rgba(246,239,226,0.16)" stroke="#f6efe2" stroke-width="1.5"/><path d="M10 23h20" stroke="#e6a84f" stroke-width="1.5"/><circle cx="16" cy="19" r="2.2" fill="#f3d689"/><circle cx="24" cy="19" r="2.2" fill="#d95248"/></svg>`
  },
  {
    id: 'maneki_neko',
    name: '招财胖橘陶瓷猫',
    price: 120,
    effect: '现身木质柜台！每次结账 30% 概率触发 +¥5 招财彩蛋',
    desc: '胖乎乎地摆在收银机旁，左爪一晃一晃地替你留住好福气。',
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M12 16l2-7 5 5M28 16l-2-7-5 5" fill="#f6efe2"/><circle cx="20" cy="21" r="10" fill="#f6efe2" stroke="#d9c6b0" stroke-width="1.4"/><circle cx="16.5" cy="19.5" r="1.4" fill="#2a2420"/><circle cx="23.5" cy="19.5" r="1.4" fill="#2a2420"/><rect x="14" y="27" width="12" height="3.5" rx="1.5" fill="#c94e35"/><circle cx="20" cy="29.5" r="2" fill="#e6a84f"/></svg>`
  },
  {
    id: 'gold_stamp',
    name: '热敏纸鎏金名店印章',
    price: 150,
    effect: '所有打印与导出的热敏纸小票加盖「★ 街角名店认证 ★」印记',
    desc: '店长的专属红木印章，盖在小票角落里，仪式感瞬间拉满。',
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M17 10a3 3 0 0 1 6 0v7h5v5H12v-5h5v-7Z" fill="#e6a84f" stroke="#f6efe2" stroke-width="1.5"/><rect x="10" y="25" width="20" height="5" rx="2" fill="#c94e35" stroke="#f6efe2" stroke-width="1.4"/></svg>`
  },
  {
    id: 'ice_maker',
    name: '复古碎冰气泡机',
    price: 90,
    effect: '「冷饮柜」所有商品售价永久 +¥2，且「🧊 现调加冰」额外 +¥1',
    desc: '晶莹剔透的方冰落进杯底咔哒作响，冷饮口感直接升级成街角特调吧。',
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="10" y="8" width="20" height="24" rx="4" fill="#3b5e66" stroke="#f6efe2" stroke-width="1.5"/><rect x="14" y="13" width="12" height="10" rx="2" fill="rgba(168,230,242,0.3)"/><rect x="16" y="16" width="4" height="4" rx="1" fill="#dff8ff"/><rect x="21" y="18" width="3.5" height="3.5" rx="1" fill="#dff8ff"/><path d="M14 27h12" stroke="#e6a84f" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'neon_cat_sign',
    name: '霓虹「深夜营业」小灯牌',
    price: 135,
    effect: '橱窗点亮暖光霓虹招牌与玻璃光晕，每笔结账额外 +¥2 客流小费',
    desc: '星筑师阿岚同款手工暖光灯管，隔着两条街都能一眼认出你的小店。',
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="6" y="12" width="28" height="16" rx="4" fill="#241c1d" stroke="#f2765c" stroke-width="1.8"/><path d="M12 20h16M15 16v8M25 16v8" stroke="#ffd37d" stroke-width="1.6" stroke-linecap="round"/></svg>`
  },
  {
    id: 'brass_mailbox',
    name: '复古黄铜街角信箱',
    price: 110,
    effect: '每回复 1 封「📮 街角信箱」来信额外 +¥8 谢礼，且每笔结账额外 +¥1',
    desc: '挂在门柱上的老式黄铜信箱，邻里们最爱把悄悄话和感谢信投进这里。',
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="9" y="11" width="22" height="20" rx="4" fill="#b8823c" stroke="#f6efe2" stroke-width="1.5"/><path d="M13 17h14" stroke="#2c2017" stroke-width="2.2" stroke-linecap="round"/><path d="M15 24l5 3 5-3" stroke="#f6efe2" stroke-width="1.4" stroke-linecap="round"/></svg>`
  },
  {
    id: 'star_projector',
    name: '屋檐星光投影灯',
    price: 160,
    effect: '橱窗泛起暖金星光投影粒子，且完成「⚡ 三连单挑战」额外 +¥15 奖金',
    desc: '把整片微缩银河投在便利店玻璃上，让每个深夜赶单的瞬间都闪闪发光。',
    icon: `<svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="22" r="9" fill="#2c334a" stroke="#f6efe2" stroke-width="1.5"/><path d="M20 9l1.3 2.7 3 .4-2.2 2 .5 3L20 15.7 17.4 17l.5-3-2.2-2 3-.4L20 9Z" fill="#ffe084"/><circle cx="13" cy="14" r="1.3" fill="#ffe084"/><circle cx="28" cy="15" r="1.2" fill="#ffe084"/></svg>`
  },
  {
    id: 'retro_gacha',
    name: '街角复古扭蛋机',
    price: 130,
    effect: '每日免费扭蛋次数 +1（共 2 次），且每次扭蛋额外返还 ¥3 零钱',
    desc: '红白相间的老式投币扭蛋机，拧动旋钮「咔哒」落下的不仅是挂件，更是整晚的好运气。',
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="11" y="21" width="18" height="12" rx="2.5" fill="#c94e35" stroke="#f6efe2" stroke-width="1.5"/><circle cx="20" cy="14" r="8" fill="rgba(246,239,226,0.22)" stroke="#f6efe2" stroke-width="1.5"/><circle cx="17.5" cy="14.5" r="2.6" fill="#e6a84f"/><circle cx="22.5" cy="13" r="2.4" fill="#77b89c"/><circle cx="20" cy="27" r="2.5" fill="#f6efe2"/></svg>`
  },
  {
    id: 'warm_awning_lights',
    name: '屋檐暖金串灯',
    price: 175,
    effect: '橱窗屋檐挂起一整排呼吸感暖金灯珠，每笔结账额外 +¥2 氛围小费',
    desc: '十六颗琥珀色玻璃灯珠沿屋檐排开，风一吹就轻轻亮成一条温暖银河。',
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M5 13c5 5 10 5 15 0s10-5 15 0" stroke="#f6efe2" stroke-width="1.5" stroke-linecap="round"/><circle cx="10" cy="18" r="3" fill="#ffe084"/><circle cx="20" cy="16" r="3" fill="#ffcf66"/><circle cx="30" cy="18" r="3" fill="#ffe084"/></svg>`
  },
  {
    id: 'window_succulents',
    name: '窗台多肉绿植角',
    price: 105,
    effect: '橱窗下沿摆满生机勃勃的小盆栽，「杂货架」与「神秘特调」成交额外 +¥2',
    desc: '阿枝帮忙挑选的熊童子、白牡丹与常春藤，让深夜玻璃窗多了一抹温柔绿意。',
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M12 24h16l-2.5 9h-11L12 24Z" fill="#b86b4b" stroke="#f6efe2" stroke-width="1.4"/><circle cx="20" cy="19" r="4.5" fill="#78a878"/><circle cx="15" cy="21" r="3.5" fill="#8dc28d"/><circle cx="25" cy="21" r="3.5" fill="#689968"/></svg>`
  },
  {
    id: 'hanging_windchime',
    name: '檐下和风玻璃风铃',
    price: 145,
    effect: '橱窗檐角挂起摇曳玻璃风铃，每笔结账额外 +¥2 晴朗小费',
    desc: '青岚亲手绘了竹纹的江户玻璃风铃，夜风拂过时会轻轻摇出清脆水滴声。',
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M20 5v4" stroke="#f6efe2" stroke-width="1.5"/><path d="M12 21a8 8 0 0 1 16 0H12Z" fill="rgba(166,220,238,0.35)" stroke="#f6efe2" stroke-width="1.5"/><path d="M20 21v5" stroke="#f6efe2" stroke-width="1.3"/><rect x="17" y="26" width="6" height="9" rx="1" fill="#7ec4a2" stroke="#f6efe2" stroke-width="1.2"/></svg>`
  },
  {
    id: 'stained_glass_lamp',
    name: '彩绘玻璃柜台吊灯',
    price: 158,
    effect: '橱窗上方垂挂彩色玻璃暖灯，每笔结账额外 +¥2 琥珀光晕小费',
    desc: '琥珀、松绿与暖橘拼接的复古彩绘玻璃灯罩，把深夜柜台照得像一幅油画。',
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M20 4v7" stroke="#f6efe2" stroke-width="1.6"/><path d="M10 25c0-7 4.5-13 10-13s10 6 10 13H10Z" fill="#e89c4a" stroke="#f6efe2" stroke-width="1.5"/><path d="M15 25c0-6 2.2-11 5-13 2.8 2 5 7 5 13" fill="#6fb9a8" opacity=".75"/><circle cx="20" cy="28" r="2.5" fill="#ffe599"/></svg>`
  },
  {
    id: 'aurora_curtain',
    name: '极光星砂门帘',
    price: 198,
    effect: '橱窗门楣垂挂微光极光星砂门帘，稀有访客出现概率额外 +8%',
    desc: '织入细碎夜光星砂的半透明冰蓝门帘，推门时像穿过一片温柔的北境极光。',
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M8 10h24" stroke="#f6efe2" stroke-width="2" stroke-linecap="round"/><rect x="9" y="11" width="6" height="18" rx="2" fill="rgba(126,230,206,0.55)" stroke="#9fe3c0" stroke-width="1.2"/><rect x="17" y="11" width="6" height="20" rx="2" fill="rgba(130,192,248,0.55)" stroke="#9bd0ff" stroke-width="1.2"/><rect x="25" y="11" width="6" height="18" rx="2" fill="rgba(176,154,246,0.55)" stroke="#c8b5ff" stroke-width="1.2"/></svg>`
  },
  {
    id: 'shoji_screen',
    name: '和风暖纸格子窗棂',
    price: 168,
    effect: '橱窗左右边缘浮现温润木格和纸窗棂，每笔结账额外 +¥2 雅致小费',
    desc: '老木匠打磨的桧木格子窗框，透过和纸把夜色滤成柔和蜂蜜色。',
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="8" y="8" width="24" height="24" rx="2" fill="rgba(246,225,180,0.22)" stroke="#d8a86a" stroke-width="1.8"/><path d="M20 8v24M8 16h24M8 24h24" stroke="#d8a86a" stroke-width="1.3"/></svg>`
  },
  {
    id: 'lucky_omikuji_box',
    name: '木质御神签筒摆件',
    price: 188,
    effect: '橱窗右下摆出可点击摇签的木质签筒，每日运势结账额外 +¥2 福气加成',
    desc: '六角桧木签筒里装着温柔的深夜签诗，轻摇一下就能抽中整晚好运。',
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="13" y="12" width="14" height="21" rx="2.5" fill="#a96d3f" stroke="#f6efe2" stroke-width="1.5"/><path d="M20 6v6" stroke="#f6d479" stroke-width="2" stroke-linecap="round"/><path d="M16 17h8M16 22h8" stroke="#f6efe2" stroke-width="1.2" opacity=".7"/></svg>`
  },
  {
    id: 'noren_curtain',
    name: '和风深蓝暖帘',
    price: 178,
    effect: '橱窗上方垂挂手工印染「微光24H」和风暖帘，每笔结账额外 +¥2 烟火小费',
    desc: '靛蓝棉麻织成的三片式布暖帘，微风拂过时会轻轻摇曳出深夜食堂的温润气息。',
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M7 10h26" stroke="#f6efe2" stroke-width="2" stroke-linecap="round"/><rect x="8" y="11" width="7" height="17" rx="1.5" fill="#2c4a72" stroke="#f6efe2" stroke-width="1.2"/><rect x="16.5" y="11" width="7" height="17" rx="1.5" fill="#2c4a72" stroke="#f6efe2" stroke-width="1.2"/><rect x="25" y="11" width="7" height="17" rx="1.5" fill="#2c4a72" stroke="#f6efe2" stroke-width="1.2"/></svg>`
  },
  {
    id: 'music_vinyl_wall',
    name: '黑胶唱片陈列墙',
    price: 210,
    effect: '橱窗右侧点亮迷你黑胶展示架，达成「黄金套餐」或「绝配」额外 +¥3 旋律小费',
    desc: '林木与黑胶叔共同挑选的三张限定头版爵士黑胶，让整间小店充满复古律动。',
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="7" y="9" width="26" height="22" rx="3" fill="#2d2420" stroke="#e6a84f" stroke-width="1.4"/><circle cx="15" cy="20" r="5" fill="#18181f" stroke="#f6efe2" stroke-width="1"/><circle cx="15" cy="20" r="1.8" fill="#e6a84f"/><circle cx="25" cy="20" r="5" fill="#18181f" stroke="#f6efe2" stroke-width="1"/><circle cx="25" cy="20" r="1.8" fill="#c94e35"/></svg>`
  },
  {
    id: 'neon_open_sign',
    name: '24H 霓虹营业灯牌',
    price: 225,
    effect: '橱窗左上角亮起珊瑚粉「OPEN 24H」霓虹灯牌，售出「✨ 今日特推」商品额外 +¥2 招牌小费',
    desc: '复古手工弯制的双色玻璃霓虹灯管，在细雨夜色里远远就能指引晚归的旅人。',
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="5" y="11" width="30" height="18" rx="5" fill="#1b1426" stroke="#ff88a8" stroke-width="1.8"/><text x="20" y="23" text-anchor="middle" fill="#ffe194" font-size="8.5" font-weight="700">24H</text></svg>`
  },
  {
    id: 'cat_bed_cushion',
    name: '暖绒店猫窝垫',
    price: 195,
    effect: '橱窗底部添置可轻点抚摸的暖绒猫窝垫，萌宠顾客与深夜时段额外 +¥3 治愈小费',
    desc: '蓬松柔软的焦糖色羊羔绒软垫，团子、汤圆和芝麻路过时总会忍不住来踩两脚奶。',
    icon: `<svg viewBox="0 0 40 40" fill="none"><ellipse cx="20" cy="24" rx="14" ry="8" fill="#d99a5b" stroke="#ffe5bd" stroke-width="1.5"/><ellipse cx="20" cy="23" rx="9" ry="4.5" fill="#f7dec0"/><circle cx="17" cy="22" r="1.2" fill="#8a5a38"/><circle cx="23" cy="22" r="1.2" fill="#8a5a38"/></svg>`
  }
];

// ============================================================================
// 店内黑板报 · 动态微事件
// ============================================================================

export const STORE_EVENTS = [
  {
    id: 'rain_surge',
    title: '街角黑板报 · 阵雨微凉',
    desc: '窗外雨势渐大，递出「热食柜」或晴雨伞额外 +¥3 暖心加成',
    bonusShelf: 'hot',
    bonusItem: 'umbrella',
    bonusAmount: 3
  },
  {
    id: 'fresh_oven',
    title: '街角黑板报 · 烘焙刚出炉',
    desc: '烤箱刚「叮」了一声，「甜点烘焙」货架每单额外 +¥3 香气加成',
    bonusShelf: 'bakery',
    bonusItem: null,
    bonusAmount: 3
  },
  {
    id: 'midnight_chill',
    title: '街角黑板报 · 冰爽气泡夜',
    desc: '冷柜刚补满货，「冷饮柜」货架每单额外 +¥3 清爽加成',
    bonusShelf: 'cold',
    bonusItem: null,
    bonusAmount: 3
  },
  {
    id: 'errand_rescue',
    title: '街角黑板报 · 应急杂货站',
    desc: '路人急需贴心小物，「杂货架」商品每单额外 +¥3 救急小费',
    bonusShelf: 'sundries',
    bonusItem: null,
    bonusAmount: 3
  },
  {
    id: 'curio_resonance',
    title: '街角黑板报 · 奇物共鸣时刻',
    desc: '今晚微光流转，「神秘特调」奇物成交额外 +¥4 故事回礼',
    bonusShelf: 'special',
    bonusItem: null,
    bonusAmount: 4
  }
];

// ============================================================================
// 顾客手写留言便签 (达成 ★★★ 正中下怀 后解锁)
// ============================================================================

export const GUEST_NOTES = {
  linchuan: '“凌晨两点的关东煮萝卜，是我今年遇到最温柔的线上热修复。” —— 林川',
  tuanzi: '“🐾🐾🐾（一张沾着柴鱼碎屑的完美梅花肉垫印）” —— 团子',
  chronos: '“若你在 1998 年听见门铃响，那大概是我准时赶上了回程车。” —— 季言',
  suqing: '“谢谢你把清晨六点照得这么暖，祝每一位守夜人都有好梦。” —— 苏晴',
  azhe: '“新歌副歌写好了！等晴天我在店门口免费开一场十秒钟巡演。” —— 阿哲',
  xiaoyu: '“我终于把那句话说出口啦！她笑了，还说毕业后一起再来买白桃汽水。” —— 小屿',
  laozhou: '“早班车二十八站，第一站永远是你们家亮灯的橱窗。” —— 老周',
  chenmo: '“第三章写完啦，我把这家便利店写成了书里最安全的庇护所。” —— 陈默',
  wanwan: '“画了一张你们家雨夜玻璃窗的水彩，等干了贴在收银台边。” —— 晚晚',
  shenye: '“夹了一片旧书里的银杏叶送你，愿小店岁岁长明。” —— 沈爷爷',
  xinghe: '“昨晚在天台数到七颗流星，其中一颗替你许了生意兴隆。” —— 陆星河',
  huajuan: '“汪！（零钱袋里多塞了一颗狗饼干当小费）” —— 花卷',
  bailu: '“创可贴加巴斯克蛋糕，简直是都市逃生指南满分组合。” —— 白露',
  aman: '“小雏菊换烤红薯，今天也是很划算的一笔好买卖。” —— 阿满婆婆',
  qiyuan: '“模型评图拿了 A！这杯午夜冷萃绝对占一半功劳！” —— 齐远',
  xiaoli: '“卸妆之后才发现，生活里最动人的戏份其实就在街角柜台前。” —— 莫小梨',
  k09: '“系统日志：人类善意指数 100%，已永久收藏本坐标。” —— K-09',
  gucheng: '“人生第一笔工资花在这里，感觉长大成了一件挺甜的事。” —— 顾澄',
  baiyu: '“所有写给未来的信，最终都会在街角暖灯下找到收件人。” —— 月光邮差·白羽',
  jiangtang: '“已列入年度私藏宝藏榜单 No.1，记得帮我留一份热腾腾的招牌！” —— 姜糖',
  mianmian: '“呼哇~ 悄悄把一片小晴天叠进你的零钱盒里啦！” —— 绵绵',
  heijiao: '“如果人生有 B 面唱片，这里一定是音色最温暖的那一轨。” —— 黑胶叔',
  chengche: '“跑完半马的终点线，就设在你们家亮着冷柜灯的便利店门口！” —— 程澈',
  nanyin: '“凌晨两点半的电波关机了，但街角的暖光一直在广播温柔。” —— 南音',
  douding: '“我要给这家便利店打 100 分，再贴三颗亮晶晶的大星星！” —— 小豆丁',
  yinhu: '“人间灯火最难得，愿小店历尽四时风雨，常明不熄。” —— 银狐老板',
  yuzhe: '“考完试那天在柜台前喝到的热可可，是我青春里最踏实的句号。” —— 周予哲',
  momo: '“🐾（一枚工整的黑猫掌印，旁边画着一颗巡逻值班星）” —— 墨墨',
  shanshan: '“哪怕飞过十个时区，降落后最想念的还是巷口这杯冰摇柚子美式。” —— 林珊珊',
  xingzhu: '“只要你这盏 24H 暖灯不熄灭，整条老街的夜晚就永远不会迷路。” —— 星筑师·阿岚',
  xiayu: '“画室楼下的咖喱包配白桃乌龙，是我写生本里最暖的底色。” —— 夏雨',
  laotang: '“凌晨四点半你我两家店的灯光遥遥呼应，这条街就永远热腾腾的。” —— 老唐',
  bingtang: '“🐾✨（一枚超大号蓬松梅花脚印，旁边画着一张笑眯眯的萨摩耶脸）” —— 冰糖',
  shiguang: '“愿你这一方柜台，常有暖风、好信与不散的萤火相伴。” —— 萤火婆婆',
  wenyan: '“毕业论文终于顺利过关啦！凌晨两点半那贴艾草暖颈贴和明太子饭卷功不可没。” —— 文晏',
  azhi: '“多肉熊童子在你们家窗台晒得胖嘟嘟的，每天路过看一眼心情都变好！” —— 阿枝',
  naicha: '“🐾🍀（一枚软绵绵的兔爪印，旁边压着一片新鲜的四叶三叶草）” —— 奶茶',
  chenxi: '“末班车平安归库，街角暖灯亮着，整座城市就可以放心睡个好觉啦。” —— 陈曦',
  shiyue: '“在天台数到了三十六颗流星，最亮的那一颗刚好落进你们家招牌后面！” —— 拾月',
  qinglan: '“风铃叮当一响，我把整条老街最温柔的灯火都画进了折扇里。” —— 青岚',
  shenqing: '“穹顶极光再绚烂，也不如凌晨街角这一口桂花冷萃配柚香巴斯克治愈。” —— 沈青',
  linmu: '“把便利店门铃和雨声刻进黑胶 A 面，是我今年修过最温柔的一张唱片。” —— 林木',
  suyan: '“洗衣房烘干机的暖风，和便利店关东煮的热气，一起守着整条夜街。” —— 苏砚',
  starlight_postman: '“所有迷路十年的旧信，最终都在这盏 24H 微光下找到了归途。” —— 星夜邮差',
  jianghe: '“凌晨渡轮靠岸前，远远望见你们家亮灯的玻璃窗，江风就没那么冷了。” —— 江河',
  zhixia: '“夹在泛黄诗集里的那张深夜关东煮小票，是旧书店最珍贵的书签。” —— 知夏',
  yoyo: '“🐾🌸（一枚精致的三花小爪印，旁边画着一条正在晃动的小鱼干）” —— 柚柚',
  clockmaker_wu: '“不必给时间上发条，只要这盏街角微光亮着，今夜便永远值得珍藏。” —— 钟表匠老吴',
  qingshan: '“穿越过最浓的海上平流雾，最想念的还是岸边便利店那碗黑松露滑蛋盖饭。” —— 青山',
  tangyuan: '“🐾📰（一枚圆润的银渐层肉垫印，压在折得整整齐齐的晚报一角）” —— 汤圆',
  yunshu: '“剧场落幕后的雪松香与抹茶生乳卷，是我针线盒里最温柔的灵感。” —— 云舒',
  lantern_keeper: '“长夜巡行百巷，唯独你这盏 24H 微光，让提灯人也想停下歇脚。” —— 提灯人·墨白',
  shiyu: '“电台收音最温柔的背景音，是推开玻璃门时的风铃与热汤冒泡声。” —— 时雨',
  zhima: '“🐾🔔（一枚黑白分明的大梅花肉垫印，旁边画着一颗圆滚滚的小红铃铛）” —— 芝麻',
  qinghe: '“古籍里的千年星辉，都比不上今夜掌心里这只滚烫的黄铜怀炉。” —— 清禾',
  star_cartographer: '“我在新版星图最温暖的经纬度上，悄悄标注了这间 24H 街角便利店。” —— 星图测绘师·南歌',
  chenxing: '“万顷海雾散尽时，最先映入望远镜的，仍是这间 24H 不眠灯塔。” —— 晨星旅人',
  doubao: '“🐾🌰（一枚迷你刺猬脚印，旁边盖着一枚工整的四叶草邮戳）” —— 豆包',
  qiaomu: '“胶片会旧，但街角露天电影和这杯蜜瓜苏打的味道永远鲜活。” —— 乔木',
  yutang: '“把剪成星星的旧站台票夹在小票旁，愿每一位夜归人都有车可乘、有灯可归。” —— 渔棠'
};

// ============================================================================
// 店铺成就徽章 (14 枚)
// ============================================================================

export const ACHIEVEMENTS = [
  {
    id: 'first_bell',
    name: '初开灯火',
    desc: '完成第 1 次柜台接待',
    check: (d) => d.servedCount >= 1
  },
  {
    id: 'rev_100',
    name: '百元暖光铺',
    desc: '累计营业额达到 ¥100',
    check: (d) => (d.totalRevenue || 0) >= 100
  },
  {
    id: 'rev_400',
    name: '城市小灯塔',
    desc: '累计营业额达到 ¥400',
    check: (d) => (d.totalRevenue || 0) >= 400
  },
  {
    id: 'perfect_5',
    name: '深夜知己',
    desc: '与 5 位不同顾客达成 ★★★ 正中下怀',
    check: (d) => Object.values(d.metCustomers || {}).filter((m) => m.bestMatch === 'perfect').length >= 5
  },
  {
    id: 'customers_10',
    name: '街角故事集',
    desc: '邂逅 10 位不同的奇妙顾客',
    check: (d) => Object.keys(d.metCustomers || {}).length >= 10
  },
  {
    id: 'customers_20',
    name: '整条街的熟人',
    desc: '邂逅 20 位不同的奇妙顾客',
    check: (d) => Object.keys(d.metCustomers || {}).length >= 20
  },
  {
    id: 'curio_5',
    name: '奇物收藏家',
    desc: '解锁 5 件及以上神秘特调奇物',
    check: (d) => (d.unlockedCurios || []).length >= 5
  },
  {
    id: 'upgrade_3',
    name: '装潢大师',
    desc: '购置 3 项及以上小店装潢设施',
    check: (d) => (d.ownedUpgrades || []).length >= 3
  },
  {
    id: 'focus_30',
    name: '静谧守夜人',
    desc: '累计专注值班达到 30 分钟',
    check: (d) => (d.focusMinutes || 0) >= 30
  },
  {
    id: 'combo_3',
    name: '黄金搭档师',
    desc: '发现 3 组及以上隐藏黄金套餐',
    check: (d) => (d.discoveredCombos || []).length >= 3
  },
  {
    id: 'heat_5',
    name: '微波暖心手',
    desc: '累计为客人提供 5 次微波加热服务',
    check: (d) => (d.heatedCount || 0) >= 5
  },
  {
    id: 'rare_visitor',
    name: '星光奇遇记',
    desc: '在柜台邂逅任意 1 位 ✨ 稀有访客',
    check: (d) => CUSTOMERS.filter((c) => c.isRare).some((c) => Boolean(d.metCustomers?.[c.id]))
  },
  {
    id: 'buff_master',
    name: '经营小能手',
    desc: '在「进货补给」购置并使用任意经营补给 2 次',
    check: (d) => (d.supplyUses || 0) >= 2
  },
  {
    id: 'story_arc_1',
    name: '街角编年史',
    desc: '完成任意 1 条「街角连载故事」终章',
    check: (d) => (d.claimedStoryArcs || []).length >= 1
  },
  {
    id: 'ice_5',
    name: '碎冰调饮师',
    desc: '累计为客人提供 5 次「🧊 现调加冰」服务',
    check: (d) => (d.icedCount || 0) >= 5
  },
  {
    id: 'event_3',
    name: '街角奇遇家',
    desc: '处理 3 次「街角随机小插曲」互动事件',
    check: (d) => (d.eventsResolved || 0) >= 3
  },
  {
    id: 'best_friend_3',
    name: '街角老友圈',
    desc: '与 3 位不同顾客达成「♥ 挚友」羁绊',
    check: (d) => Object.values(d.metCustomers || {}).filter((m) => (m.perfectCount || (m.bestMatch === 'perfect' ? 1 : 0)) >= 2 || (m.count || 0) >= 4).length >= 3
  },
  {
    id: 'combo_8',
    name: '套餐大满贯',
    desc: '发现 8 组及以上隐藏黄金套餐',
    check: (d) => (d.discoveredCombos || []).length >= 8
  },
  {
    id: 'rush_win_1',
    name: '高峰闪电手',
    desc: '成功完成 1 次「⚡ 三连单挑战」',
    check: (d) => (d.rushWins || 0) >= 1
  },
  {
    id: 'mail_reply_3',
    name: '街角回信人',
    desc: '在「📮 街角信箱」回复 3 封邻居来信',
    check: (d) => (d.repliedLetters || []).length >= 3
  },
  {
    id: 'customers_30',
    name: '街区百事通',
    desc: '邂逅 30 位不同的奇妙顾客',
    check: (d) => Object.keys(d.metCustomers || {}).length >= 30
  },
  {
    id: 'rev_1000',
    name: '千元传奇馆',
    desc: '累计营业额达到 ¥1000',
    check: (d) => (d.totalRevenue || 0) >= 1000
  },
  {
    id: 'capsule_3',
    name: '扭蛋初体验',
    desc: '在「🎴 街角扭蛋机」收集 3 枚不同挂件',
    check: (d) => (d.collectedCharms || []).length >= 3
  },
  {
    id: 'capsule_all',
    name: '街角扭蛋大满贯',
    desc: '集齐全部 12 枚扭蛋幸运挂件',
    check: (d) => (d.collectedCharms || []).length >= 12
  },
  {
    id: 'combo_12',
    name: '菜单全能王',
    desc: '发现 12 组及以上隐藏黄金套餐',
    check: (d) => (d.discoveredCombos || []).length >= 12
  },
  {
    id: 'customers_40',
    name: '全城老友记',
    desc: '邂逅全部 40 位奇妙顾客',
    check: (d) => Object.keys(d.metCustomers || {}).length >= 40
  },
  {
    id: 'upgrade_10',
    name: '街角美学馆',
    desc: '购置 10 项及以上小店永久装潢设施',
    check: (d) => (d.ownedUpgrades || []).length >= 10
  },
  {
    id: 'rush_hour_master',
    name: '深夜黄金档',
    desc: '成功触发「🔥 深夜微光高峰」热卖时段',
    check: (d) => (d.rushHoursTriggered || 0) >= 1
  },
  {
    id: 'guest_invite_1',
    name: '熟客之约',
    desc: '通过「顾客档案」预约并接待 1 位熟客',
    check: (d) => (d.invitedVisits || 0) >= 1
  },
  {
    id: 'upgrade_14',
    name: '全境美学殿堂',
    desc: '购置 14 项及以上小店永久装潢设施',
    check: (d) => (d.ownedUpgrades || []).length >= 14
  },
  {
    id: 'fortune_3',
    name: '夜班祈福师',
    desc: '累计抽取 3 次「🎋 今日运势」御神签',
    check: (d) => (d.fortuneDraws || 0) >= 3
  },
  {
    id: 'combos_20',
    name: '金牌搭配大师',
    desc: '累计发现 20 组及以上街角黄金套餐',
    check: (d) => (d.discoveredCombos || []).length >= 20
  },
  {
    id: 'customers_44',
    name: '不眠街区挚友',
    desc: '邂逅 44 位及以上奇妙顾客',
    check: (d) => Object.keys(d.metCustomers || {}).length >= 44
  },
  {
    id: 'milestone_3',
    name: '五单常胜掌柜',
    desc: '累计拆开 3 次「🎁 满5单营业礼盒」',
    check: (d) => (d.milestonesClaimed || 0) >= 3
  },
  {
    id: 'customers_48',
    name: '星夜街区全图鉴',
    desc: '邂逅 48 位及以上奇妙顾客',
    check: (d) => Object.keys(d.metCustomers || {}).length >= 48
  },
  {
    id: 'single_order_60',
    name: '深夜大单王',
    desc: '单笔结账实收达到 ¥60 及以上',
    check: (d) => (d.bestSingleOrder || 0) >= 60
  },
  {
    id: 'spotlight_5',
    name: '金牌带货店长',
    desc: '累计售出 5 次「✨ 今日特推」商品',
    check: (d) => (d.spotlightSold || 0) >= 5
  },
  {
    id: 'customers_54',
    name: '街角万象图鉴',
    desc: '邂逅 54 位及以上奇妙顾客',
    check: (d) => Object.keys(d.metCustomers || {}).length >= 54
  },
  {
    id: 'best_streak_8',
    name: '八连绝配传奇',
    desc: '达成连续 8 次完美绝配结账',
    check: (d) => (d.bestStreak || 0) >= 8
  },
  {
    id: 'combo_20',
    name: '星夜黄金套餐大师',
    desc: '累计发现 28 组及以上隐藏黄金套餐',
    check: (d) => (d.discoveredCombos || []).length >= 28
  },
  {
    id: 'customers_45',
    name: '街角传奇大掌柜',
    desc: '邂逅 45 位不同的奇妙顾客',
    check: (d) => Object.keys(d.metCustomers || {}).length >= 45
  },
  {
    id: 'story_arc_12',
    name: '街角史诗收藏家',
    desc: '完成 12 条及以上「街角连载故事」终章',
    check: (d) => (d.claimedStoryArcs || []).length >= 12
  },
  {
    id: 'craft_first',
    name: '深夜料理人',
    desc: '在「🧪 深夜研味工坊」研发并发现 1 道隐藏神仙吃法',
    check: (d) => (d.discoveredRecipes || []).length >= 1
  },
  {
    id: 'craft_5',
    name: '街角研发大师',
    desc: '累计发现 5 道及以上便利店隐藏神仙吃法',
    check: (d) => (d.discoveredRecipes || []).length >= 5
  },
  {
    id: 'commission_3',
    name: '街角团单王',
    desc: '累计交付 3 笔及以上「📋 街角限时团单」',
    check: (d) => (d.commissionsCompleted || 0) >= 3
  },
  {
    id: 'bag_first',
    name: '打包小能手',
    desc: '首次将 3 件跨货架小物打包成「🛍️ 深夜魔法袋」结账',
    check: (d) => (d.baggedCount || 0) >= 1
  },
  {
    id: 'bag_5',
    name: '惜食魔法师',
    desc: '累计售出 5 份及以上「🛍️ 深夜魔法袋」',
    check: (d) => (d.baggedCount || 0) >= 5
  },
  {
    id: 'craft_10',
    name: '深夜料理宗师',
    desc: '累计研发并发现 10 道及以上便利店隐藏神仙吃法',
    check: (d) => (d.discoveredRecipes || []).length >= 10
  },
  {
    id: 'craft_20',
    name: '传奇隐藏菜单',
    desc: '研发并集齐全部 20 道便利店深夜研味隐藏食谱',
    check: (d) => (d.discoveredRecipes || []).length >= 20
  },
  {
    id: 'commission_5',
    name: '街角金牌团长',
    desc: '累计完成 5 笔及以上街角限时团单委托',
    check: (d) => (d.commissionsCompleted || 0) >= 5
  },
  {
    id: 'magic_bag_5',
    name: '微光打包大师',
    desc: '累计使用深夜微光魔法袋打包结账 12 次及以上',
    check: (d) => (d.baggedCount || 0) >= 12
  },
  {
    id: 'serve_150',
    name: '不打烊传奇店长',
    desc: '累计接待满 150 人次街角访客，成为整座城的深夜灯塔',
    check: (d) => (d.servedCount || 0) >= 150
  },
  {
    id: 'craft_26',
    name: '深夜味觉炼金术师',
    desc: '研发并集齐全部 26 道便利店深夜研味隐藏食谱',
    check: (d) => (d.discoveredRecipes || []).length >= 26
  },
  {
    id: 'commission_12',
    name: '老街团购守护者',
    desc: '累计完成 12 笔及以上街角限时团单委托',
    check: (d) => (d.commissionsCompleted || 0) >= 12
  },
  {
    id: 'charm_20',
    name: '扭蛋陈列收藏家',
    desc: '在微光扭蛋机中集齐 20 枚及以上迷你挂件',
    check: (d) => (d.collectedCharms || []).length >= 20
  },
  {
    id: 'perfect_50',
    name: '五十次心有灵犀',
    desc: '累计达成 50 次及以上 ★★★ 正中下怀结账',
    check: (d) => Object.values(d.metCustomers || {}).reduce((n, m) => n + (m.perfectCount || 0), 0) >= 50
  },
  {
    id: 'night_first',
    name: '第一次打烊',
    desc: '完成 1 次「今夜营业」',
    check: (d) => (d.night?.runs || 0) >= 1
  },
  {
    id: 'night_rank_s',
    name: '今晚是谁当班',
    desc: '在「今夜营业」拿到 S 级印章',
    check: (d) => Object.values(d.night?.stamps || {}).includes('S')
  },
  {
    id: 'night_stamps_all',
    name: '六夜全勤',
    desc: '集齐「今夜营业」全部 6 枚主题印章',
    check: (d) => Object.keys(d.night?.stamps || {}).length >= 6
  },
  {
    id: 'cat_regular',
    name: '柜台上的重量',
    desc: '店猫小满亲近度达到 Lv.3「柜台常客」',
    check: (d) => (d.cat?.affection || 0) >= 40
  },
  {
    id: 'cat_finds_6',
    name: '半本街角见闻',
    desc: '小满巡逻带回 6 则街角见闻',
    check: (d) => (d.cat?.finds || []).length >= 6
  },
  {
    id: 'cat_finds_all',
    name: '整条街都认识它',
    desc: '集齐小满的全部 12 则街角见闻',
    check: (d) => (d.cat?.finds || []).length >= 12
  },
  {
    id: 'delivery_perfect_day',
    name: '一步都没多走',
    desc: '同一天把「末班外送」三张地图全部送到满星',
    check: (d) => (d.delivery?.perfectDays || 0) >= 1
  },
  {
    id: 'delivery_stars_60',
    name: '闭着眼也认路',
    desc: '「末班外送」累计拿到 60 颗星',
    check: (d) => (d.delivery?.totalStars || 0) >= 60
  },
  {
    id: 'simmer_master',
    name: '汤头师傅',
    desc: '「关东煮看火」单锅达到 40 分',
    check: (d) => (d.simmer?.bestScore || 0) >= 40
  },
  {
    id: 'simmer_combo_10',
    name: '十块都正好',
    desc: '「关东煮看火」连续 10 块火候正好',
    check: (d) => (d.simmer?.bestCombo || 0) >= 10
  },
  {
    id: 'weekly_first',
    name: '写满一页手账',
    desc: '完成一整周的「本周手账」',
    check: (d) => (d.weekly?.chests || 0) >= 1
  },
  {
    id: 'weekly_four',
    name: '一整月都亮着灯',
    desc: '累计完成 4 周「本周手账」',
    check: (d) => (d.weekly?.chests || 0) >= 4
  },
  {
    id: 'lost_first',
    name: '物归原主',
    desc: '在「失物招领」结 1 案',
    check: (d) => (d.lost?.solved || 0) >= 1
  },
  {
    id: 'lost_stories_all',
    name: '每件东西都记得',
    desc: '听完「失物招领」全部 18 件失物的故事',
    check: (d) => (d.lost?.stories || []).length >= 18
  },
  {
    id: 'songs_all',
    name: '街角曲目单',
    desc: '在「深夜点歌」学会全部 8 首曲子',
    check: (d) => Object.keys(d.songs?.stars || {}).length >= 8
  },
  {
    id: 'songs_perfect',
    name: '一个音都没错',
    desc: '「深夜点歌」全部 8 首拿到三星',
    check: (d) => Object.values(d.songs?.stars || {}).filter((n) => n === 3).length >= 8
  },
  {
    id: 'display_22',
    name: '看着很舒服',
    desc: '「橱窗陈列」达到 22 分',
    check: (d) => (d.display?.best || 0) >= 22
  },
  {
    id: 'display_45',
    name: '整条街都停下来看',
    desc: '「橱窗陈列」达到 45 分',
    check: (d) => (d.display?.best || 0) >= 45
  }
];

// ============================================================================
// 支持微波加热的商品 ID
// ============================================================================

export const HEATABLE_IDS = [
  'oden',
  'oden_rice',
  'onigiri',
  'sweet_potato',
  'ginger_cola',
  'hot_milk',
  'yuzu_tea',
  'corn_dog',
  'corn_cup',
  'bento',
  'ramen_cup',
  'takoyaki',
  'croissant',
  'dorayaki',
  'cheesecake',
  'apple_pie',
  'egg_tart',
  'hot_cocoa',
  'neon_bento',
  'curry_bun',
  'midnight_ramen_pot',
  'mentaiko_riceball',
  'taro_mochi_pie',
  'truffle_oden_skewer',
  'sakura_bento',
  'eel_tamago_sando',
  'midnight_sukiyaki_set',
  'truffle_tamago_rice',
  'aurora_ramen_banquet',
  'yuzu_tonkotsu_ramen',
  'starlight_sukiyaki_pot',
  'old_summer'
];

// 支持现调加冰摇匀的冷饮商品 ID
export const ICEABLE_IDS = [
  'peach_soda',
  'black_coffee',
  'mint_water',
  'plum_wine',
  'matcha_latte',
  'pudding_latte',
  'lychee_soda',
  'melon_soda',
  'oat_latte',
  'iced_yuzu_americano',
  'sparkling_plum',
  'white_peach_oolong',
  'jasmine_lemon_tea',
  'osmanthus_cold_brew',
  'matcha_tonic',
  'blood_orange_soda',
  'kyoho_grape_calpis'
];

// ============================================================================
// 10 组隐藏「街角黄金套餐」(托盘同时放入指定组合即触发 +¥5 ~ +¥6)
// ============================================================================

export const COMBOS = [
  {
    id: 'overtime_fuel',
    name: '深夜加班续命套餐',
    bonus: 5,
    quickItems: ['oden', 'black_coffee'],
    hint: '热食柜的滚烫主食 + 午夜冷萃黑咖啡（或饭团配关东煮）',
    desc: '打工人深夜里最默契的双向奔赴，胃暖了，思绪也跟着亮堂起来。',
    match: (ids) =>
      ((ids.includes('oden') || ids.includes('oden_rice')) && (ids.includes('black_coffee') || ids.includes('onigiri'))) ||
      (ids.includes('onigiri') && ids.includes('black_coffee'))
  },
  {
    id: 'rainy_shield',
    name: '雨夜归途暖身组',
    bonus: 5,
    quickItems: ['umbrella', 'ginger_cola'],
    hint: '晴雨伞配热姜汁可乐 / 柚子茶，或暖手贴配烤红薯 / 姜汁可乐 / 柚子茶',
    desc: '就算外头下着瓢泼大雨，揣着这份温暖也敢一头扎进夜风里。',
    match: (ids) =>
      (ids.includes('umbrella') && (ids.includes('ginger_cola') || ids.includes('yuzu_tea'))) ||
      (ids.includes('hand_warmer') && (ids.includes('sweet_potato') || ids.includes('ginger_cola') || ids.includes('yuzu_tea')))
  },
  {
    id: 'morning_bakery',
    name: '清晨现烤早餐组',
    bonus: 5,
    quickItems: ['croissant', 'black_coffee'],
    hint: '现烤黄油可颂 + 午夜冷萃黑咖啡（或温热北海道鲜奶）',
    desc: '黄油酥皮与咖啡奶香在清晨六点半的玻璃门里缓缓交汇。',
    match: (ids) =>
      ids.includes('croissant') && (ids.includes('black_coffee') || ids.includes('hot_milk'))
  },
  {
    id: 'sweet_teatime',
    name: '微光甜点下午茶',
    bonus: 5,
    quickItems: ['matcha_latte', 'dorayaki'],
    hint: '冰摇抹茶拿铁配铜锣烧，或草莓三明治配白桃气泡苏打',
    desc: '把一整天的小小疲惫，都轻轻揉进奶油与气泡的脆响里。',
    match: (ids) =>
      (ids.includes('matcha_latte') && (ids.includes('dorayaki') || ids.includes('daifuku') || ids.includes('matcha_parfait'))) ||
      (ids.includes('strawberry_sando') && (ids.includes('peach_soda') || ids.includes('white_peach_oolong'))) ||
      (ids.includes('berry_sundae') && (ids.includes('peach_soda') || ids.includes('plum_wine') || ids.includes('white_peach_oolong'))) ||
      (ids.includes('cheesecake') && (ids.includes('plum_wine') || ids.includes('peach_soda') || ids.includes('sparkling_plum')))
  },
  {
    id: 'goodnight_kit',
    name: '好梦安神晚安组',
    bonus: 5,
    quickItems: ['hot_milk', 'eye_mask'],
    hint: '温热北海道鲜奶 + 蒸汽热敷眼罩（或失眠者的云朵软糖）',
    desc: '52°C 的鲜奶配洋甘菊热雾，专治凌晨三点还在翻身的大脑。',
    match: (ids) =>
      ids.includes('hot_milk') && (ids.includes('eye_mask') || ids.includes('cloud_candy'))
  },
  {
    id: 'pet_feast',
    name: '毛孩双倍快乐餐',
    bonus: 5,
    quickItems: ['fish_snack', 'hot_milk'],
    hint: '低温柴鱼小鱼干 + 温热北海道鲜奶',
    desc: '街角所有四条腿小客人一致票选的五星级豪华宵夜。',
    match: (ids) => ids.includes('fish_snack') && ids.includes('hot_milk')
  },
  {
    id: 'chef_bento_set',
    name: '深夜主厨满汉便当组',
    bonus: 6,
    quickItems: ['bento', 'oden'],
    hint: '日式照烧鸡排便当 + 关东煮（或明太子烤玉米杯 / 海盐荔枝气泡）',
    desc: '热腾腾的照烧便当配上暖汤或冰气泡，把加班后的胃牢牢安抚住。',
    match: (ids) =>
      ids.includes('bento') && (ids.includes('oden') || ids.includes('corn_cup') || ids.includes('lychee_soda'))
  },
  {
    id: 'radio_voice_kit',
    name: '电台主播金嗓护航组',
    bonus: 5,
    quickItems: ['lozenge', 'yuzu_tea'],
    hint: '薄荷蜂蜜润喉糖盒 + 热蜂蜜柚子茶（或温热北海道鲜奶）',
    desc: '深夜电台主播与吉他乐手私藏的护嗓黄金搭档，唱到天亮都不怕哑。',
    match: (ids) =>
      ids.includes('lozenge') && (ids.includes('yuzu_tea') || ids.includes('hot_milk'))
  },
  {
    id: 'ramen_midnight_feast',
    name: '深夜屋台拉面双拼',
    bonus: 6,
    quickItems: ['ramen_cup', 'takoyaki'],
    hint: '深夜豚骨拉面杯 + 柴鱼花章鱼小丸子（或复古蜜瓜苏打 / 午夜黑咖啡）',
    desc: '像把整座热气腾腾的街角深夜屋台，直接端到了收银台前。',
    match: (ids) =>
      ids.includes('ramen_cup') &&
      (ids.includes('takoyaki') || ids.includes('melon_soda') || ids.includes('black_coffee'))
  },
  {
    id: 'retro_cafe_glow',
    name: '街角暖灯甜品盒',
    bonus: 5,
    quickItems: ['egg_tart', 'oat_latte'],
    hint: '焦糖酥皮葡式蛋挞 + 冰镇燕麦焦糖拿铁（或复古蜜瓜苏打 / 掌心暖光小灯）',
    desc: '刚出炉的蛋挞配冰拿铁或掌心小灯，夜归的每一步都甜丝丝亮堂堂。',
    match: (ids) =>
      (ids.includes('egg_tart') &&
        (ids.includes('oat_latte') || ids.includes('pudding_latte') || ids.includes('melon_soda') || ids.includes('mini_lantern'))) ||
      (ids.includes('pudding') && (ids.includes('oat_latte') || ids.includes('pudding_latte')))
  },
  {
    id: 'cocoa_winter_hug',
    name: '热可可暖冬拥抱组',
    bonus: 6,
    quickItems: ['hot_cocoa', 'apple_pie'],
    hint: '棉花糖海盐热可可 + 肉桂苹果派（或葡式蛋挞 / 宇治抹茶生巧大福杯 / 芋泥麻薯派）',
    desc: '融化的棉花糖香气混着酥脆肉桂与可可甜香，把整夜寒风都挡在玻璃门外。',
    match: (ids) =>
      ids.includes('hot_cocoa') &&
      (ids.includes('apple_pie') || ids.includes('egg_tart') || ids.includes('matcha_parfait') || ids.includes('taro_mochi_pie'))
  },
  {
    id: 'citrus_spark_set',
    name: '冰摇微风醒神组',
    bonus: 6,
    quickItems: ['iced_yuzu_americano', 'croissant'],
    hint: '冰摇柚子冷萃美式（或海盐紫苏冰梅饮）+ 现烤可颂 / 抹茶生巧大福杯 / 草莓三明治',
    desc: '果香冰萃与轻盈烘焙的清爽碰撞，从凌晨早班到午后赶稿都让人瞬间焕亮。',
    match: (ids) =>
      (ids.includes('iced_yuzu_americano') || ids.includes('sparkling_plum')) &&
      (ids.includes('croissant') || ids.includes('matcha_parfait') || ids.includes('strawberry_sando'))
  },
  {
    id: 'neon_hotpot_night',
    name: '霓虹深夜寿喜锅盛宴',
    bonus: 7,
    quickItems: ['neon_bento', 'sparkling_plum'],
    hint: '霓虹夜宵关东煮寿喜锅 + 海盐紫苏冰梅饮（或蜜瓜苏打 / 青梅气泡饮 / 冰摇柚子美式）',
    desc: '滚烫鲜甜的寿喜锅配一口冰爽解腻气泡饮，是街角深夜档的最高规格礼遇。',
    match: (ids) =>
      ids.includes('neon_bento') &&
      (ids.includes('sparkling_plum') || ids.includes('melon_soda') || ids.includes('plum_wine') || ids.includes('iced_yuzu_americano') || ids.includes('oden') || ids.includes('corn_cup') || ids.includes('lychee_soda'))
  },
  {
    id: 'cat_midnight_bar',
    name: '猫咪午夜小酒馆',
    bonus: 5,
    quickItems: ['fish_snack', 'daifuku'],
    hint: '低温柴鱼小鱼干 + 棉花糖热可可（或黑芝麻大福 / 芒果雪媚娘 / 抹茶大福杯）',
    desc: '街区猫猫巡逻队与值夜班人类共享的秘密宵夜菜单。',
    match: (ids) =>
      ids.includes('fish_snack') &&
      (ids.includes('hot_cocoa') || ids.includes('daifuku') || ids.includes('mochi') || ids.includes('matcha_parfait'))
  },
  {
    id: 'art_studio_supper',
    name: '画室深夜写生餐',
    bonus: 6,
    quickItems: ['curry_bun', 'white_peach_oolong'],
    hint: '芝士溏心咖喱包 + 冰摇白桃乌龙茶（或热柠檬姜汁可乐 / 冰摇柚子美式）',
    desc: '一口浓香爆浆咖喱配清冽茶韵，专治熬夜改画稿后的灵感枯竭。',
    match: (ids) =>
      ids.includes('curry_bun') &&
      (ids.includes('white_peach_oolong') || ids.includes('ginger_cola') || ids.includes('iced_yuzu_americano'))
  },
  {
    id: 'autumn_chestnut_tea',
    name: '晚秋栗香下午茶',
    bonus: 6,
    quickItems: ['chestnut_cake', 'white_peach_oolong'],
    hint: '糖炒栗子蒙布朗 + 冰摇白桃乌龙茶（或棉花糖热可可 / 冰摇抹茶拿铁）',
    desc: '绵密糖炒板栗与高山乌龙在唇齿间化开，仿佛整条街都飘起桂花香。',
    match: (ids) =>
      ids.includes('chestnut_cake') &&
      (ids.includes('white_peach_oolong') || ids.includes('hot_cocoa') || ids.includes('matcha_latte'))
  },
  {
    id: 'starlight_ramen_feast',
    name: '星光拉面镇店盛宴',
    bonus: 8,
    quickItems: ['midnight_ramen_pot', 'white_peach_oolong'],
    hint: '深夜暖心拉面小火锅 + 冰摇白桃乌龙茶（或海盐紫苏冰梅饮 / 复古蜜瓜苏打）',
    desc: '滚烫味增豚骨拉面小火锅配冰爽鲜茶，三连单高峰后的传奇满汉席。',
    match: (ids) =>
      ids.includes('midnight_ramen_pot') &&
      (ids.includes('white_peach_oolong') || ids.includes('sparkling_plum') || ids.includes('melon_soda') || ids.includes('takoyaki') || ids.includes('black_coffee'))
  },
  {
    id: 'osmanthus_care_kit',
    name: '桂花夜归呵护组',
    bonus: 5,
    quickItems: ['hand_cream', 'eye_mask'],
    hint: '桂花绵润护手霜 + 洋甘菊蒸汽眼罩（或 12小时暖手贴 / 掌心暖光小灯）',
    desc: '从指尖到眼眶都被温柔照料，让寒夜回家的路也变得松弛起来。',
    match: (ids) =>
      ids.includes('hand_cream') &&
      (ids.includes('eye_mask') || ids.includes('hand_warmer') || ids.includes('mini_lantern'))
  },
  {
    id: 'mentaiko_refresh_set',
    name: '深夜明太子醒神餐',
    bonus: 6,
    quickItems: ['mentaiko_riceball', 'jasmine_lemon_tea'],
    hint: '炙烤明太子海苔饭卷 + 暴打茉莉柠檬冰茶（或午夜冷萃黑咖啡 / 冰摇白桃乌龙）',
    desc: '微辣炙烤海苔饭卷配暴打茉莉柠檬冰茶，赶论文与夜班调度最爱的黄金搭档。',
    match: (ids) =>
      ids.includes('mentaiko_riceball') &&
      (ids.includes('jasmine_lemon_tea') || ids.includes('black_coffee') || ids.includes('white_peach_oolong'))
  },
  {
    id: 'taro_jasmine_tea',
    name: '花艺坊芋泥下午茶',
    bonus: 6,
    quickItems: ['taro_mochi_pie', 'jasmine_lemon_tea'],
    hint: '芋泥麻薯酥皮派 + 暴打茉莉柠檬冰茶（或温热北海道鲜奶 / 冰摇抹茶拿铁）',
    desc: '拉丝麻薯芋泥配双瓣茉莉茶香，连空气都变得软绵绵甜丝丝。',
    match: (ids) =>
      ids.includes('taro_mochi_pie') &&
      (ids.includes('jasmine_lemon_tea') || ids.includes('hot_milk') || ids.includes('matcha_latte'))
  },
  {
    id: 'late_night_thesis',
    name: '古籍灯下修稿套餐',
    bonus: 6,
    quickItems: ['mugwort_patch', 'mentaiko_riceball'],
    hint: '艾草暖颈舒缓贴 + 炙烤明太子饭卷（或洋甘菊眼罩 / 暴打茉莉柠檬冰茶）',
    desc: '护颈热敷配上一口暖胃饭卷或清冽花茶，让熬夜赶稿也能被温柔托住。',
    match: (ids) =>
      ids.includes('mugwort_patch') &&
      (ids.includes('mentaiko_riceball') || ids.includes('onigiri') || ids.includes('eye_mask') || ids.includes('hand_warmer') || ids.includes('jasmine_lemon_tea'))
  },
  {
    id: 'starry_tiramisu_feast',
    name: '屋顶观星甜点席',
    bonus: 8,
    quickItems: ['starry_tiramisu', 'hot_cocoa'],
    hint: '星夜海盐提拉米苏 + 棉花糖热可可（或暴打茉莉柠檬冰茶 / 冰摇柚子美式）',
    desc: '可可金粉提拉米苏配热可可，在天台吹着夜风等流星雨的顶配仪式感。',
    match: (ids) =>
      ids.includes('starry_tiramisu') &&
      (ids.includes('hot_cocoa') || ids.includes('jasmine_lemon_tea') || ids.includes('iced_yuzu_americano'))
  },
  {
    id: 'osmanthus_vinyl_night',
    name: '桂花黑胶夜听组',
    bonus: 6,
    quickItems: ['osmanthus_cold_brew', 'vinyl_coaster'],
    hint: '桂花蜜冷萃冰美式 + 黑胶唱片软木杯垫（或柚香流心巴斯克）',
    desc: '把桂花冷萃轻轻落在黑胶杯垫上，整条街的夜色都开始慢速旋转。',
    match: (ids) =>
      ids.includes('osmanthus_cold_brew') &&
      (ids.includes('vinyl_coaster') || ids.includes('yuzu_cheesecake'))
  },
  {
    id: 'truffle_winter_supper',
    name: '松露微醺暖胃席',
    bonus: 7,
    quickItems: ['truffle_oden_skewer', 'osmanthus_cold_brew'],
    hint: '黑松露溏心关东煮串 + 桂花冷萃冰美式（或青梅气泡饮 / 柚香流心巴斯克）',
    desc: '浓郁菌菇高汤与清冽桂花果香的深夜碰撞，暖胃又解腻。',
    match: (ids) =>
      ids.includes('truffle_oden_skewer') &&
      (ids.includes('osmanthus_cold_brew') || ids.includes('plum_wine') || ids.includes('yuzu_cheesecake'))
  },
  {
    id: 'sakura_aurora_banquet',
    name: '极光星夜御膳席',
    bonus: 9,
    quickItems: ['sakura_bento', 'osmanthus_cold_brew'],
    hint: '星光鳗鱼玉子烧御膳 + 桂花冷萃冰美式（或极光雪夜水晶球 / 柚香流心巴斯克）',
    desc: '镇店御膳配上一缕桂花冷萃与极光星雪，是街角 24H 最高规格的深夜盛宴。',
    match: (ids) =>
      ids.includes('sakura_bento') &&
      (ids.includes('osmanthus_cold_brew') || ids.includes('aurora_snowglobe') || ids.includes('yuzu_cheesecake'))
  },
  {
    id: 'bookshop_fig_tea',
    name: '旧书店无花果夜读组',
    bonus: 6,
    quickItems: ['fig_tart', 'brass_bookmark'],
    hint: '无花果焦糖酥皮塔 + 黄铜银杏叶书签（或宇治抹茶青柠汤力）',
    desc: '翻开泛黄诗集的沙沙声里，焦糖无花果与青柠抹茶正轻轻冒泡。',
    match: (ids) =>
      ids.includes('fig_tart') &&
      (ids.includes('brass_bookmark') || ids.includes('matcha_tonic'))
  },
  {
    id: 'ferry_midnight_toast',
    name: '渡轮甲板热压轻食组',
    bonus: 7,
    quickItems: ['eel_tamago_sando', 'matcha_tonic'],
    hint: '厚烧玉子鳗鱼热压吐司 + 宇治抹茶青柠汤力（或午夜冷萃黑咖啡）',
    desc: '江风微凉的凌晨码头，热压玉子鳗鱼吐司配清爽汤力最能提神暖胃。',
    match: (ids) =>
      ids.includes('eel_tamago_sando') &&
      (ids.includes('matcha_tonic') || ids.includes('black_coffee'))
  },
  {
    id: 'wagyu_nebula_feast',
    name: '星云和牛月见御宴',
    bonus: 10,
    quickItems: ['midnight_sukiyaki_set', 'matcha_tonic'],
    hint: '霜降和牛月见寿喜烧锅 + 宇治抹茶青柠汤力（或星云流沙沙漏 / 无花果塔）',
    desc: '金黄月见蛋拌开霜降和牛，配上一杯清冽抹茶汤力，堪称不眠街区满汉殿堂席。',
    match: (ids) =>
      ids.includes('midnight_sukiyaki_set') &&
      (ids.includes('matcha_tonic') || ids.includes('nebula_hourglass') || ids.includes('fig_tart'))
  },
  {
    id: 'harbor_truffle_set',
    name: '远洋气象暖胃组',
    bonus: 7,
    quickItems: ['truffle_tamago_rice', 'blood_orange_soda'],
    hint: '黑松露滑蛋盖饭 + 西西里血橙迷迭香苏打（或宇治抹茶生乳卷）',
    desc: '滚烫滑蛋松露香撞上酸甜血橙气泡，凌晨靠岸后的第一口人间烟火。',
    match: (ids) =>
      ids.includes('truffle_tamago_rice') &&
      (ids.includes('blood_orange_soda') || ids.includes('matcha_basque_roll'))
  },
  {
    id: 'theatre_embroidery_tea',
    name: '剧场后台抹茶夜茶',
    bonus: 6,
    quickItems: ['matcha_basque_roll', 'cedar_incense_cones'],
    hint: '宇治抹茶生乳卷 + 雪松檀香助眠线香（或西西里血橙苏打）',
    desc: '微苦抹茶生乳卷伴着袅袅雪松木香，把凌晨剧场后台的疲惫悄然抚平。',
    match: (ids) =>
      ids.includes('matcha_basque_roll') &&
      (ids.includes('cedar_incense_cones') || ids.includes('blood_orange_soda'))
  },
  {
    id: 'crab_aurora_feast',
    name: '极光蟹黄星夜御膳',
    bonus: 11,
    quickItems: ['aurora_ramen_banquet', 'blood_orange_soda'],
    hint: '极光蟹黄溏心拉面御膳 + 西西里血橙苏打（或街灯万花筒 / 宇治抹茶生乳卷）',
    desc: '金黄蟹黄高汤拉面配上一口西西里血橙气泡与万花筒星光，不眠夜巅峰御膳。',
    match: (ids) =>
      ids.includes('aurora_ramen_banquet') &&
      (ids.includes('blood_orange_soda') || ids.includes('prism_kaleidoscope') || ids.includes('matcha_basque_roll'))
  },
  {
    id: 'midnight_ramen_calpis',
    name: '电台深夜柚香套餐',
    bonus: 7,
    quickItems: ['yuzu_tonkotsu_ramen', 'kyoho_grape_calpis'],
    hint: '柚子猪骨浓汤拉面 + 巨峰葡萄乳酸气泡饮',
    desc: '滚烫浓香的柚子猪骨拉面配上一口酸甜气泡葡萄饮，深夜剪辑室与加班人的满分搭档。',
    match: (ids) =>
      ids.includes('yuzu_tonkotsu_ramen') && ids.includes('kyoho_grape_calpis')
  },
  {
    id: 'autumn_archive_set',
    name: '古籍暖手栗子茶歇',
    bonus: 6,
    quickItems: ['chestnut_mont_blanc', 'brass_pocket_warmer'],
    hint: '栗子蒙布朗小塔 + 复古黄铜怀炉暖手宝',
    desc: '一口甘甜绵密的蒙布朗栗子泥，掌心握着恒温黄铜怀炉，微凉深夜瞬间温柔起来。',
    match: (ids) =>
      ids.includes('chestnut_mont_blanc') && ids.includes('brass_pocket_warmer')
  },
  {
    id: 'starlight_feast_set',
    name: '观星台星夜和牛盛宴',
    bonus: 12,
    quickItems: ['starlight_sukiyaki_pot', 'kyoho_grape_calpis'],
    hint: '星夜和牛寿喜锅御膳 + 巨峰葡萄乳酸饮（或月光石风铃坠 / 栗子蒙布朗塔）',
    desc: '甜咸鲜嫩的霜降和牛寿喜锅配上清冽果香气泡与月光石星辉，街角便利店的终极深夜大赏。',
    match: (ids) =>
      ids.includes('starlight_sukiyaki_pot') &&
      (ids.includes('kyoho_grape_calpis') || ids.includes('moonstone_windbell') || ids.includes('chestnut_mont_blanc'))
  },
  {
    id: 'autumn_hedgehog_tea',
    name: '栗香暖绒下午茶',
    bonus: 6,
    quickItems: ['chestnut_cake', 'hot_milk'],
    hint: '糖炒栗子蒙布朗 + 温热北海道鲜奶（或冰皮芒果雪媚娘 / 复古星光贴纸手账包）',
    desc: '带着烤栗子甜香与柔和奶香的午后小茶点，毛孩和甜品控都会眼睛发亮。',
    match: (ids) =>
      ids.includes('chestnut_cake') &&
      (ids.includes('hot_milk') || ids.includes('mochi') || ids.includes('stickers'))
  },
  {
    id: 'cinema_night_pack',
    name: '露天电影夜宵盒',
    bonus: 6,
    quickItems: ['corn_cup', 'melon_soda'],
    hint: '明太子奶油烤玉米杯 + 复古蜜瓜冰淇淋苏打（或肉桂焦糖苹果派 / 海盐荔枝气泡）',
    desc: '胶片放映机哒哒转动时，一手捧着奶油烤玉米，一手举着冰蜜瓜苏打最惬意。',
    match: (ids) =>
      ids.includes('corn_cup') &&
      (ids.includes('melon_soda') || ids.includes('apple_pie') || ids.includes('lychee_soda'))
  },
  {
    id: 'clockwork_recharge',
    name: '旧时光续航补给包',
    bonus: 6,
    quickItems: ['battery', 'mint_water'],
    hint: '两节备用五号电池 + 青柠薄荷气泡水（或午夜冷萃黑咖啡 / 掌心暖光小灯 / 暂停沙漏）',
    desc: '老怀表、街区机器人与深夜维修师最信赖的万能续航套餐，一秒恢复满格活力。',
    match: (ids) =>
      ids.includes('battery') &&
      (ids.includes('mint_water') ||
        ids.includes('black_coffee') ||
        ids.includes('mini_lantern') ||
        ids.includes('old_summer') ||
        ids.includes('pause_hourglass'))
  }
];

// ============================================================================
// 18 位熟客「二段回访剧情」(光顾第 2 次及以上触发后续故事)
// ============================================================================

export const REVISIT_STORIES = {
  linchuan: {
    request: '“老地方我又来啦！上次那次版本发布零故障，团队今天提前下班。帮我照旧来点热乎的，或者加杯提神的吧，回家想写点自己的小游戏。”',
    perfectReply: '“热乎乎的真舒服！等我那个独立小游戏做好了，第一个把彩蛋便利店写进去！”'
  },
  tuanzi: {
    request: '“喵呜~（团子脖子上多了个新铃铛，看来已经和主人和好啦！它得意地把一片银杏叶拍在柜台上，眼里依然写满了对小鱼干和温牛奶的渴望。）”',
    perfectReply: '“呼噜呼噜——！（团子开心地用脑袋蹭了蹭你的掌心，决定把这家店封为街区第二御膳房。）”'
  },
  chronos: {
    request: '“我又顺着时间线绕回来了。怀表走得很稳，临出发去 1998 年之前，想再带一点你们这个年代独有的温暖或时间奇物留作纪念。”',
    perfectReply: '“谢谢你，店长。哪怕跨越三十年，我依然会记得这里凌晨三点的灯光。”'
  },
  suqing: {
    request: '“早安呀！今天夜班意外地很平静，大家都平平安安的。想挑点温和舒服的小物带回宿舍，睡个安稳的回笼觉。”',
    perfectReply: '“每次交完班能来你这儿歇两分钟，就觉得整座城市都在温柔运转着。”'
  },
  azhe: {
    request: '“老板！《街角24H》的小样已经录好啦，连路过的猫都在副歌那段停下来听了。嗓子唱得有点干，照旧给我来点润喉或暖身的吧！”',
    perfectReply: '“太合心意了！等周末出太阳，我在门口玻璃窗外给你现场弹完整版！”'
  },
  xiaoyu: {
    request: '“老板我回来报喜啦！那天鼓起勇气递出了信，她也点头笑了！今天想挑点甜甜的或有纪念意义的，带去和她一起分享。”',
    perfectReply: '“哇，太合适了！她说下次也要亲自来认识一下这位很厉害的便利店店长呢！”'
  },
  laozhou: {
    request: '“早啊小老板！今天顺风，比平时早到五分钟。老规矩，来份扎实顶饱又提神的早点，开启今天的二十八站！”',
    perfectReply: '“够劲儿！有你这口热乎早饭垫底，今天一路绿灯！”'
  },
  chenmo: {
    request: '“告诉你个好消息，第三章编辑夸写得极好！不过第四章的雨夜追逐戏又让我有点头疼，来点提神清爽的帮我续续灵感吧。”',
    perfectReply: '“绝了！一口下去画面感全出来了，等新书出版我一定给你寄签名本！”'
  },
  wanwan: {
    request: '“我已经彻底熟悉这条街啦，还认识了隔壁画廊的朋友。今晚画完一张大稿，想买点好看的小甜点或明信片奖励一下自己！”',
    perfectReply: '“好幸福呀！等我把这家的速写印成明信片，免费放你货架上卖好不好？”'
  },
  shenye: {
    request: '“小老板精神不错呀！老头子昨晚睡得比平时沉多了，清晨溜达过来转转，帮我拿点软糯温和的带回去配茶喝。”',
    perfectReply: '“嗯，火候和甜度都刚刚好。有空来我旧书店坐坐，给你留了一本绝版画册。”'
  },
  xinghe: {
    request: '“昨晚真的拍到一颗超亮的火流星！我把照片洗出来塞进包里了。今晚山风还是有点凉，再来补给点保暖或星空系的小物吧！”',
    perfectReply: '“完美装备！今晚要是有新流星划过，我一定替你的便利店许个愿。”'
  },
  huajuan: {
    request: '“汪汪！（花卷已经轻车熟路了，一进门就自己坐在木柜台前歪头微笑，脖上的帆布袋叮当作响，等着熟客专属的美味。）”',
    perfectReply: '“汪！（花卷欢快地摇着卷尾巴，叼着战利品像个凯旋的小骑士一样跑向门外。）”'
  },
  bailu: {
    request: '“今天没穿磨脚的高跟鞋，换了最舒服的帆布鞋来逛你家店！刚布完新展，来点微酸气泡饮或精致甜点庆祝开幕！”',
    perfectReply: '“干杯！顺便送你两张美术馆周末特展门票，打烊休息时记得来逛。”'
  },
  aman: {
    request: '“小老板，今天给你带了一小束刚剪的洋甘菊！收摊前顺路进来暖暖手，照旧拿点温润清甜的小吃吧。”',
    perfectReply: '“哎哟真贴心！店里被你打理得越来越暖和了，花儿插在这里肯定开得久。”'
  },
  qiyuan: {
    request: '“评图全票通过拿了高分！老师还夸我连模型里的街角小店都做出了暖光细节——其实那就是照着你这儿做的。来份夜宵庆祝一下！”',
    perfectReply: '“爽！今晚终于不用通宵切木板，可以光明正大地吃顿夜宵再睡个好觉啦！”'
  },
  xiaoli: {
    request: '“今晚谢幕时掌声响了足足两分钟！卸完妆顺着灯光走过来，想来点温润护嗓的热饮和一块绵密甜点收尾。”',
    perfectReply: '“真好呀，每一场演出的完美落幕，好像都离不开这一口街角甜意。”'
  },
  k09: {
    request: '“哔哔——早安/晚安，人类店长！今日电量 78%，但我专门绕路来听一声门铃，顺便采购备用电池或冰饮维护散热系统。”',
    perfectReply: '“叮咚！已将今日的温柔数据写入永久只读存储器，谢谢你，最好的人类朋友。”'
  },
  gucheng: {
    request: '“已经顺利转正啦！今天想大方一点，多挑两样有仪式感的烘焙甜点和好喝的饮品，带回去和合租室友一起分享！”',
    perfectReply: '“太赞了！每次走进来都觉得自己在这座大城市里又多了一个落脚点。”'
  },
  baiyu: {
    request: '“月光邮差准时返程啦！上次那三封旧信都平安送到收件人手里了。今晚顺路带张明信片或一缕雨声风铃继续上路吧。”',
    perfectReply: '“叮铃！谢谢你，店长，你这里已经成了我夜行路线里最亮的一站。”'
  },
  jiangtang: {
    request: '“老板我带粉丝二刷来啦！今天想拍一期《街角24H 必点组合》，给我来份热腾腾的招牌菜或黄金套餐吧，胶片已经装好啦！”',
    perfectReply: '“咔嚓！绝美特写！评论区肯定又要刷屏问店铺地址了！”'
  },
  mianmian: {
    request: '“呼哇~ 我又顺着风飘下来找你玩啦！今晚的云朵有点饿，最想念甜甜的软糖、鲜奶和亮晶晶的奇物呢！”',
    perfectReply: '“嘻嘻，整朵云都变成暖暖的蜂蜜色啦，谢谢温柔的店长！”'
  },
  heijiao: {
    request: '“老朋友，唱片店刚打烊！今晚放了一整晚 Bill Evans，特别想喝点冷萃黑咖、布丁拿铁或者青梅气泡饮回回神。”',
    perfectReply: '“对味！下次带张稀有的雨夜爵士胶片来放给你听！”'
  },
  chengche: {
    request: '“早安老板！今天在滨江遇到柴犬花卷陪我跑了两公里，太可爱了！帮我来点冰爽气泡饮和顶饱热饭补能吧！”',
    perfectReply: '“能量满格！下次我打算带花卷一起冲个十公里！”'
  },
  nanyin: {
    request: '“昨晚节目里念了关于街角便利店的来信，后台收到好多暖心留言呢。今晚嗓子还有点干，照旧来点润喉护嗓的小物吧。”',
    perfectReply: '“好舒服，感觉整座城市睡前听到的最后一道晚安，也有你的一份功劳。”'
  },
  douding: {
    request: '“老板我又来啦！今天美术课我画了这家亮黄灯的便利店，老师贴在教室黑板报上了！想挑点可爱的贴纸或甜甜的雪媚娘！”',
    perfectReply: '“耶！我要把今天的小票也贴在画纸右下角当印章！”'
  },
  yinhu: {
    request: '“又逢良夜，街角灯色愈发温润了。今夜老夫想品一品现烤肉桂苹果派或招牌拌饭，若再逢一件妙趣奇物，便再赠佳礼。”',
    perfectReply: '“极佳！难怪整条巷子里的旅人都把这里唤作心安之所。”'
  },
  yuzhe: {
    request: '“好消息老板！复试分数线稳稳过啦！今天专门绕路回来买杯热可可或抹茶生巧大福杯庆祝一下！”',
    perfectReply: '“太甜啦！等录取通知书寄到那天，我一定第一时间拿来给你看！”'
  },
  momo: {
    request: '“咪呜~（墨墨今天踩着优雅的猫步进来，还从门口叼来一片干净的梧桐叶放柜台上，似乎想换老规矩的小鱼干和热牛奶。）”',
    perfectReply: '“呼噜呼噜~（墨墨满意地蹭了蹭柜台木边，今晚这条街由它全权守护！）”'
  },
  shanshan: {
    request: '“刚从南方飞回来落地啦！机舱里空调吹得有点干，照旧来一杯冰摇柚子美式、热柚子茶或者现烤可颂解解乏吧。”',
    perfectReply: '“啊，就是这个熟悉的味道，落地后喝到这口才算真正回家了！”'
  },
  xingzhu: {
    request: '“老地方我又来串门啦！刚替这条街换完新灯管，饿得前胸贴后背，快给我来份寿喜锅、冰摇美式或者电池小灯补补血！”',
    perfectReply: '“绝配！等会儿我顺手帮你把屋檐下的暖光亮度再调温柔两度！”'
  },
  xiayu: {
    request: '“我那幅《便利店雨夜橱窗》被老师夸有故事感啦！今天心情超好，照旧来个芝士咖喱包、白桃乌龙或栗子蒙布朗吧！”',
    perfectReply: '“好幸福呀！等期末画展结束，我把画里最亮的那盏灯画成明信片送你！”'
  },
  laotang: {
    request: '“早啊小老板！今早面发得特别宣软，刚出第一笼就顺路来你这儿歇歇脚。来点热食或护手霜解解乏！”',
    perfectReply: '“舒坦！街角有你我这两盏不打烊的灯，早起的人就不怕冷咯！”'
  },
  bingtang: {
    request: '“汪汪！（冰糖一进门就熟门熟路地把下巴搁在柜台边，脖上的蓝铃铛叮当作响，期待地看着小鱼干、栗子蛋糕和温牛奶！）”',
    perfectReply: '“嗷呜~！（冰糖开心地摇起蓬松大尾巴，顺手把一根雪白小绒毛留在了柜台上当签名！）”'
  },
  shiguang: {
    request: '“又逢静夜，信箱里的字句都闪着光呢。老身今夜仍想讨一份拉面小火锅、糖炒栗子蒙布朗或萤火提灯瓶。”',
    perfectReply: '“好生妥帖。愿每一封落进街角信箱的心事，都能在这里得到温柔回音。”'
  },
  wenyan: {
    request: '“答辩初审过啦！导师还夸我古籍修复的细节写得特别细腻！今晚没那么赶了，老规矩来份明太子饭卷、暴打茉莉柠檬茶或艾草暖颈贴吧！”',
    perfectReply: '“呼，太惬意了！等拿到学位证那天，我第一个来你这儿买小蛋糕庆祝！”'
  },
  azhi: {
    request: '“早安老板！昨天那批熊童子多肉全都顺顺利利寄出去啦！今天想吃个芋泥麻薯酥皮派配茉莉柠檬茶，再涂点桂花护手霜！”',
    perfectReply: '“幸福感爆棚！明天我再顺路帮你检查一下窗台小盆栽的长势！”'
  },
  naicha: {
    request: '“咕噜噜~（垂耳兔奶茶今天自己叼着一只迷你小篮子溜达进门，圆眼睛一眨不眨盯着烤红薯、芋泥派和温热鲜奶！）”',
    perfectReply: '“噗咻~！（奶茶开心地抖了抖长耳朵，把刚捡来的漂亮银杏叶放在收银台当小费！）”'
  },
  chenxi: {
    request: '“今日末班车提前五分钟入库！路上风凉，照旧来份炙烤明太子饭卷、热关东煮和艾草暖颈贴舒缓一下肩颈！”',
    perfectReply: '“舒服到想叹气！明天早高峰我替老周看着点路口红绿灯！”'
  },
  shiyue: {
    request: '“今晚银河清晰得不得了！我把新画的猎户座星图带来啦，照旧想要星夜海盐提拉米苏、月光八音盒或一瓶流星余温！”',
    perfectReply: '“绝美！天台的风再冷，只要带着你们家的甜点和八音盒就一点也不孤单！”'
  },
  qinglan: {
    request: '“老街那面墙绘已经成了新打卡点呢！今晚路过听见屋檐风铃声特别清脆，想再来一份雨声风铃、月光八音盒或星夜提拉米苏！”',
    perfectReply: '“妙极！等我把这间 24H 小店也画进《老街百景图》里送给你！”'
  },
  shenqing: {
    request: '“今晚天文馆满座啦！有小朋友问我极光是不是甜的，我立刻想到你这里的柚香流心巴斯克和桂花冷萃美式！”',
    perfectReply: '“哈哈，就是这个清甜又明亮的味道！下回带他们来看穹顶极光！”'
  },
  linmu: {
    request: '“上次那张 1984 年老爵士修好啦，唱针一落简直像奇迹！今晚照旧来份黑胶杯垫配桂花冷萃或黑松露关东煮庆祝一下！”',
    perfectReply: '“漂亮！这杯放在黑胶杯垫上，连节奏都踩在拍点上了！”'
  },
  suyan: {
    request: '“今晚洗衣房来了一位刚赶完夜班的医生，我借了他一把伞。自己顺路来买串黑松露关东煮或柚香巴斯克犒劳一下！”',
    perfectReply: '“暖进心坎里啦！我们这条街的夜班同盟真是越来越暖了！”'
  },
  starlight_postman: {
    request: '“又在子夜铃声响起时重逢了，店长。今晚邮路格外漫长，请再为我备一份星光鳗鱼御膳、极光水晶球或空白明信片吧！”',
    perfectReply: '“善哉！有了这份人间暖意，今晚每一封迟到的思念都能准时抵达！”'
  },
  jianghe: {
    request: '“今晚江面起了薄雾，我特意早停了五分钟来赶热乎的！老规矩，厚烧玉子鳗鱼吐司或抹茶青柠汤力！”',
    perfectReply: '“就是这个味儿！明早首班渡轮我一定给岸边多鸣一声早安笛！”'
  },
  zhixia: {
    request: '“今天在旧书夹层里发现一张十年前的便利店小票，突然特别想吃无花果酥皮塔，再配一枚黄铜银杏书签！”',
    perfectReply: '“太美好啦，我要把今晚的小票也夹进诗集扉页里！”'
  },
  yoyo: {
    request: '“喵呜～（柚柚叼来一片干净的银杏叶放在收银台上，期待地望着小鱼干、温热鲜奶和热压玉子吐司！）”',
    perfectReply: '“呼噜噜～（柚柚满足地眯起眼睛，在柜台前踩起了温柔小奶糕！）”'
  },
  clockmaker_wu: {
    request: '“齿轮刚刚咬合，夜色恰到好处。今晚再请赐我一份星云流沙沙漏、霜降和牛寿喜烧或黄铜银杏书签吧！”',
    perfectReply: '“妙极！愿这间小店的时间永远停留在最温暖的一刻！”'
  },
  qingshan: {
    request: '“今晚雷达显示全城无风晴朗！趁靠岸休假，再来吃一碗心心念念的黑松露滑蛋盖饭和血橙苏打！”',
    perfectReply: '“满分晴空味！明天出海前我再顺路来买两份带去甲板！”'
  },
  tangyuan: {
    request: '“咪呜～（汤圆今天把街区早报整整齐齐码在柜台角，歪着银渐层大圆脸眼巴巴盯着小鱼干和抹茶生乳卷！）”',
    perfectReply: '“呼噜呼噜～（汤圆心满意足地打了个滚，尾巴把收银台扫得一尘不染！）”'
  },
  yunshu: {
    request: '“昨晚首演谢幕时，主戏服在聚光灯下美极了！今晚想点份抹茶生乳卷和雪松线香，好好犒劳一下自己！”',
    perfectReply: '“太舒心啦，下次把剧场首演的纪念票根送给你贴在柜台边！”'
  },
  lantern_keeper: {
    request: '“又逢子夜巡巷，今夜风轻月明。掌柜，可否再赐一份极光蟹黄拉面御膳、万花筒或雪松线香？”',
    perfectReply: '“善哉！有这碗热汤暖身，今夜长巷无一盏灯会孤单！”'
  },
  shiyu: {
    request: '“昨晚那期《街角微光》特辑收听率破纪录啦！今晚再来碗柚子猪骨拉面配巨峰葡萄乳酸饮庆功！”',
    perfectReply: '“太棒了，下期节目片尾我要把你家便利店的铃声当作彩蛋放进去！”'
  },
  zhima: {
    request: '“喵嗷～（芝麻巡逻完三条巷子，叼来一片落叶放在门口，眨巴着大眼睛讨要小鱼干和热拉面香气！）”',
    perfectReply: '“呼噜呼噜～（芝麻吃得肚皮圆滚滚，顺手替你赶跑了窗边一只飞蛾！）”'
  },
  qinghe: {
    request: '“那册明代星象古籍终于修补完一半啦！今晚想吃栗子蒙布朗塔，再带个黄铜怀炉暖暖手。”',
    perfectReply: '“甜味和温度都恰到好处，明天一定能把最后一卷装帧得漂漂亮亮！”'
  },
  star_cartographer: {
    request: '“今夜流星雨极大值刚过，顺路下山来讨一锅星夜和牛寿喜锅和月光石风铃坠，顺便给你看新绘的星图！”',
    perfectReply: '“真痛快！这锅暖意胜过整片冬夜银河！”'
  },
  chenxing: {
    request: '“海雾散去，又见此间暖灯如故。今夜靠岸稍作补给，想品一品星光鳗鱼御膳、桂花蜜冷萃，或携一枚极光水晶球继续航行。”',
    perfectReply: '“星海虽阔，唯此间微光最解乡愁。这枚远洋星币请务必收下！”'
  },
  doubao: {
    request: '“叽叽！（小刺猬今天自己背着邮差小包跑来啦，草帽上别着一颗亮晶晶的星星贴纸，伸出小爪子指向栗子蒙布朗和芒果雪媚娘！）”',
    perfectReply: '“叽叽~！（豆包满足地蹭了蹭草帽檐，把一枚印着小刺猬的纪念邮戳送给了你！）”'
  },
  qiaomu: {
    request: '“昨晚试放 1996 年老胶片效果超棒，好几个晚归街坊都站着看完了片尾字幕！帮我来份烤玉米杯配蜜瓜苏打或肉桂苹果派吧！”',
    perfectReply: '“香气配胶片声，简直像老电影院门口的黄金时代回来了！”'
  },
  yutang: {
    request: '“今天地铁老站来了位背胶片机的年轻人问路，我顺手把你家便利店指给了他！刚下夜班饿坏啦，照旧来碗热拉面、关东煮或暖光小灯吧。”',
    perfectReply: '“哈哈，果然每晚最期待的就是推开你家门听见门铃的那一刻！”'
  }
};

// ============================================================================
// 熟客三段连载剧情「老友记」(光顾第 3 次及以上触发跨角色联动故事!)
// ============================================================================

export const CHAPTER3_STORIES = {
  linchuan: {
    request: '“刚在门口遇见建筑系的齐远，我俩一拍即合准备联手做一款街角便利店模拟器！快给我们两位熬夜战友上点硬核夜宵吧！”',
    perfectReply: '“满血复活！齐远说他连你家收银机的暖光色号都记在速写本里了！”'
  },
  tuanzi: {
    request: '“喵呜~（团子今天领着柴犬花卷在门口排排坐！两只毛孩达成历史性同盟，眼神同步锁定冷柜里的小鱼干和温牛奶。）”',
    perfectReply: '“呼噜呼噜~（团子大方分了一半给门外的花卷，两只毛茸茸凑在一起晃起了尾巴！）”'
  },
  chronos: {
    request: '“店长，昨晚月光邮差白羽把一封 1998 年的无主信交给了我——落款竟是巷口沈爷爷的旧书店！启程送回过去前，最后来你这儿补给一次。”',
    perfectReply: '“怀表指针已经校准。谢谢你成了跨越三十年的街角中转站，我们终会重逢！”'
  },
  azhe: {
    request: '“大喜讯！晚晚帮我画完《街角24H》专辑封面，黑胶叔竟然愿意帮我们压十张限量黑胶！今晚先来润润嗓，第一张成品一定留给你！”',
    perfectReply: '“太感动了！等黑胶压好，就在你便利店门口办一场十人限定首唱会！”'
  },
  wanwan: {
    request: '“刚把给阿哲画的雨夜封面交稿啦！还认识了电台主播南音，她说想用我的插画做节目海报。今晚想吃点甜甜的犒劳一下！”',
    perfectReply: '“真像在做梦一样，搬来这座城市后所有美好的缘分，都是从推开你家门开始的。”'
  },
  xiaoyu: {
    request: '“周末我们约了天文迷陆星河和刚转正的顾澄一起上天台看流星雨！想在老地方提前买点好喝的和甜点带上去野餐！”',
    perfectReply: '“满分装备！等我们把今天的小票折成星星装进玻璃瓶，拍照片给你看！”'
  },
  shenye: {
    request: '“奇怪咧，今早开书店门，门缝里竟多了一封三十年前寄出的回信，还夹着一片新鲜的银杏叶……心里又惊又暖，来你这儿喝口热乎的压压惊。”',
    perfectReply: '“年轻时没来得及说出口的道别，竟在凌晨的街角收到了回音。小老板，谢谢你呀。”'
  },
  nanyin: {
    request: '“黑胶叔昨晚给电台送来一张写着《街角24H》的限量唱片，今晚我想把它当成《城市夜归人》的片尾曲！来点护嗓热饮陪我准备播音稿吧。”',
    perfectReply: '“好温暖的味道，今晚的电波一定会把这份微光传到每个晚归人的耳机里。”'
  },
  yinhu: {
    request: '“整条街的故事线都在你这方小小木柜台前悄然交汇，连老夫古董架上的风铃都跟着轻响。今夜随意招待，重礼早已备好！”',
    perfectReply: '“妙哉！你这家小店本身，已是这座城市最珍贵的无价奇物了。”'
  },
  yuzhe: {
    request: '“刚在门外和修灯的星筑师阿岚聊起来，他帮我把长椅旁熄了半年的路灯修亮了！今晚必须买份热可可和甜点敬这盏新灯！”',
    perfectReply: '“真好啊，以后不管走多远，我都会记得街角这盏替人照亮未来的灯。”'
  },
  momo: {
    request: '“咪嗷~（墨墨今天居然和胖橘猫团子并排蹲在门口，一左一右像两尊门神！看来街区猫盟正式扩容啦！）”',
    perfectReply: '“呼噜呼噜~（两只猫猫齐刷刷甩起尾巴，把小鱼干分得整整齐齐！）”'
  },
  xingzhu: {
    request: '“今晚整条街的灯牌全部修复完工啦！林川帮我写了调光程序，周予哲还来打下手。老板，上你最拿手的夜宵庆祝一下！”',
    perfectReply: '“干杯！这座城市最亮、最暖的一角，今晚正式点亮啦！”'
  },
  xiayu: {
    request: '“晚晚姐教我调出了最温柔的暖橙色，冰糖还乖乖蹲在画架旁当了半小时模特！快给我们庆功上点好吃的吧！”',
    perfectReply: '“耶！等这幅《微笑雪球与微光店》装裱好，第一时间挂到街角画廊展出！”'
  },
  bingtang: {
    request: '“汪呜~！（冰糖今天和画画的夏雨、晚晚一起散步路过，嘴里还叼着一张画着自己笑脸的小卡片，眼睛亮晶晶盯着柜台！）”',
    perfectReply: '“汪汪！（全街区最甜的微笑雪球心满意足地打了个滚，收获满堂掌声！）”'
  },
  shiguang: {
    request: '“今夜老唐刚掀开第一笼热包子，南音的电波也刚刚收尾。老身提灯走过整条长街，最亮的一盏灯仍是你们这里。”',
    perfectReply: '“千灯万火，不如街角长明。这盏永不熄灭的萤火祝福，便永远留给小店啦。”'
  },
  wenyan: {
    request: '“昨晚在屋顶撞见陆星河和拾月在架望远镜，顺手帮拾月辨认了一张古代星图残卷！今晚我们仨约好一起吃夜宵，来份明太子饭卷和花茶吧！”',
    perfectReply: '“太赞了！古籍星图和现代天文望远镜在便利店门口完成联动啦！”'
  },
  azhi: {
    request: '“阿满婆婆送了我一束新鲜洋甘菊，垂耳兔奶茶还跟团子、花卷凑在一起晒太阳！帮我拿份芋泥麻薯派和茉莉柠檬茶庆功！”',
    perfectReply: '“今天整条街都被绿植和毛孩子们治愈了，开心！”'
  },
  naicha: {
    request: '“噗咻~！（垂耳兔奶茶今天被阿枝抱在花篮里，旁边还跟着晃尾巴的萨摩耶冰糖，两只雪白软团子齐刷刷盯着柜台里的烤红薯和温鲜奶！）”',
    perfectReply: '“咕噜噜~！（奶茶和冰糖互相碰了碰鼻尖，成了整条街最受欢迎的毛茸茸组合！）”'
  },
  chenxi: {
    request: '“刚才末班车进站前，刚好看完林川写的地铁发车倒计时小插件，老周也准备发早班车了。来份热腾腾的饭卷和暖颈贴庆祝夜班交接！”',
    perfectReply: '“从凌晨末班到清晨首班，有这家 24H 小店在路口守着，整座城市都安稳！”'
  },
  shiyue: {
    request: '“陆星河把我的星图和文晏修复的古星图叠在一起，竟然真的对上了今晚流星雨的轨迹！快给我一份星夜提拉米苏和月光八音盒庆祝！”',
    perfectReply: '“宇宙、古籍与深夜便利店——今晚是我这辈子最难忘的观星夜！”'
  },
  qinglan: {
    request: '“晚晚替我的《老街百景图》添了水彩天空，萤火婆婆还借来旧铜提灯当参考光！今天必须来份八音盒和明信片，把这份感动寄给老友！”',
    perfectReply: '“风铃声、提灯光与画笔，全都汇集在这方温暖柜台前啦，谢谢你，店长！”'
  },
  shenqing: {
    request: '“我把拾月手绘的星图做进了天文馆新片头，林木还替我们配了黑胶原声！今晚必须点份极光水晶球和桂花冷萃举杯庆祝！”',
    perfectReply: '“抬头是星海，低头是微光便利店，这大概就是城市里最浪漫的坐标吧！”'
  },
  linmu: {
    request: '“我把便利店门铃、雨声和关东煮咕嘟声录进了一张纪念黑胶！快给我来份黑松露关东煮和黑胶杯垫，咱们一起试听 A 面！”',
    perfectReply: '“完美！这张《街角微光 24H》我要永远放在唱片店最显眼的展示架上！”'
  },
  suyan: {
    request: '“洗衣房和便利店之间的路灯终于修亮啦！今晚街坊们还凑钱送了我一束满天星，来份柚香巴斯克和温热鲜奶分享这份开心！”',
    perfectReply: '“甜丝丝的！只要我们两家店的灯还亮着，整条街就永远不会黑！”'
  },
  starlight_postman: {
    request: '“最后一封寄给十年前少年的信终于投递成功，他在回信里写：谢谢当年街角那盏亮着灯的便利店。今晚请赐我一份星光鳗鱼御膳吧！”',
    perfectReply: '“这便是人间最珍贵的邮戳——愿你与这间小店，永远照亮每一个深夜归途！”'
  },
  jianghe: {
    request: '“老吴帮我修好了渡轮驾驶舱里那块停了十年的船钟！今晚必须来份霜降和牛寿喜烧和厚烧鳗鱼吐司犒劳全船！”',
    perfectReply: '“江水汤汤，灯火长明，谢啦小老板！”'
  },
  zhixia: {
    request: '“林木在书店里搭了个黑胶角，我还把你的深夜小票集结成了《微光诗笺》！今晚来份无花果塔和抹茶汤力庆祝上架！”',
    perfectReply: '“书香、乐声与无花果甜香，这才是真正的深夜乌托邦呀！”'
  },
  yoyo: {
    request: '“喵呜！！（柚柚带着团子和奶茶一起蹲在门口合唱，眼睛齐刷刷盯着小鱼干和温热鲜奶！）”',
    perfectReply: '“呼噜呼噜～（三只毛孩围成一圈，把整间便利店都暖化了！）”'
  },
  clockmaker_wu: {
    request: '“我将整条街最温柔的深夜钟声都封进了一枚星云沙漏里。今晚最后一份夜宵，请为我端上霜降和牛寿喜烧与星云沙漏吧！”',
    perfectReply: '“滴答……不必担心天亮，因为明天夜里，这盏微光依然会如约亮起！”'
  },
  qingshan: {
    request: '“我把远洋星云照片借给云舒做戏服绣样，莫小梨穿着那件星空礼服演完谢幕啦！今晚必须点份极光蟹黄拉面御膳庆功！”',
    perfectReply: '“大海、剧场与深夜便利店——这趟航程最美的风景全都在这里啦！”'
  },
  tangyuan: {
    request: '“咪嗷～（银渐层汤圆今天带着三花柚柚和胖橘团子一起排排坐，三只毛孩齐刷刷盯着小鱼干和温热鲜奶！）”',
    perfectReply: '“呼噜呼噜～（汤圆大方分完小鱼干，街区猫猫报社正式在便利店挂牌成立！）”'
  },
  yunshu: {
    request: '“照着青山带回来的北境极光云图，我绣出了最得意的一件戏服披风！今晚来份抹茶生乳卷和雪松线香庆祝杀青！”',
    perfectReply: '“针脚里藏着星光，柜台里藏着暖意，谢谢你一直照亮我们的凌晨！”'
  },
  lantern_keeper: {
    request: '“萤火婆婆与我将老城最后一段无灯小巷也接上了暖光，汤圆还一路替我们带路！今夜请以极光蟹黄御膳与万花筒共庆长明！”',
    perfectReply: '“从此万家灯火连成银河，而你这座街角微光，永远是最温柔的起点！”'
  },
  shiyu: {
    request: '“我把清禾修好的古籍星象故事录成了深夜电台特别篇，听众留言刷屏了！今晚点星夜寿喜锅和葡萄乳酸饮一起庆祝！”',
    perfectReply: '“声音会穿过黑夜，而这碗热汤永远留住此刻的温暖！”'
  },
  zhima: {
    request: '“喵呜～（芝麻今天带着汤圆和团子组成了‘街角夜巡三剑客’，齐刷刷蹲在暖绒垫上等小鱼干和温鲜奶！）”',
    perfectReply: '“呼噜呼噜～（三只毛孩排排吃小鱼干，街角便利店正式荣膺全城最受猫猫欢迎地标！）”'
  },
  qinghe: {
    request: '“南歌把新绘的现代星图和我修复的古星图合展在美术馆了！今晚一定要吃栗子蒙布朗塔配黄铜怀炉纪念这一刻！”',
    perfectReply: '“跨越百年的星光在柜台前重逢，真好呀！”'
  },
  star_cartographer: {
    request: '“新版《城市夜光星图》正式付印，坐标原点就画在你的便利店！今晚请备上星夜和牛寿喜锅与月光石风铃！”',
    perfectReply: '“愿这盏 24H 的人间恒星，永远照耀每一位晚归的旅人！”'
  },
  suqing: {
    request: '“刚和洗衣房的苏砚交完夜班接力，她替我烘暖了外套，老周的早班车也刚好停在门口！来份热牛奶和蒸汽眼罩，庆祝我们整条街的守夜同盟！”',
    perfectReply: '“暖呼呼的真好呀，有这间 24H 小店在，连十二小时夜班都变得柔软起来了。”'
  },
  laozhou: {
    request: '“今天陈曦交完地铁末班车，特意跑来车站请我喝热茶！林川还帮我们写了个发车提醒牌。小老板，老规矩来份热饭团配黑咖啡，发车！”',
    perfectReply: '“地道！二十八个站台从头亮到尾，第一声早安永远留给你们家玻璃窗！”'
  },
  chenmo: {
    request: '“大新闻！莫小梨把我的便利店推理小说改成了话剧，白露还帮我们安排在美术馆首演！快给我来杯冷萃或抹茶拿铁，我要赶完谢幕彩蛋！”',
    perfectReply: '“灵感爆棚！首演第一排 VIP 门票已经留好你的名字，一定要来呀！”'
  },
  xinghe: {
    request: '“今晚拾月和文晏把古星图叠在了我的望远镜星表上，英仙座流星雨轨迹分毫不差！小屿和顾澄已经在天台占位了，快备上暖手贴和姜汁可乐！”',
    perfectReply: '“太完美了！等流星划过你家 24H 招牌上方，我一定拍一张最清晰的合影送你！”'
  },
  huajuan: {
    request: '“汪汪！（花卷脖子上别着阿满婆婆送的小雏菊，身后跟着胖橘团子和萨摩耶冰糖，三只毛孩整齐地把零钱袋拍在了柜台上！）”',
    perfectReply: '“汪呜~！（花卷骄傲地把小鱼干分给两位盟友，尾巴摇成了幸福的小螺旋桨！）”'
  },
  bailu: {
    request: '“我替陈默和莫小梨策划的《街角微光夜》沉浸式话剧大获成功！今天特意换上平底鞋来庆祝，照旧给我一份巴斯克蛋糕和青梅气泡饮！”',
    perfectReply: '“太畅快了！把糟糕相亲夜变成城市里最浪漫的剧场，这杯敬我们的小店！”'
  },
  aman: {
    request: '“今天巷口的栀子花被青岚画进了折扇里，花卷和团子还帮我守了一下午花摊！小老板，来个烤红薯和热柚子茶，婆婆顺便送你一束新鲜洋桔梗！”',
    perfectReply: '“哎哟甜到心坎里咯！有花香有热薯，咱们这条老街真是越活越年轻！”'
  },
  qiyuan: {
    request: '“好消息！我和林川合做的街角便利店互动模型拿了系里金奖，导师说你家暖灯比例绝佳！快给两位功臣来碗深夜拉面或冷萃黑咖庆祝！”',
    perfectReply: '“太爽啦！奖杯底座上我悄悄刻了你家小店的坐标，改天抱来给你看！”'
  },
  xiaoli: {
    request: '“我主演的《24H 街角密室》连演七场场场爆满！散场后大家全跑来这条街打卡呢。给我杯热蜂蜜柚子茶配铜锣烧，让我好好润润嗓子！”',
    perfectReply: '“谢幕后的这一口温润，比满场掌声还要让人心动，谢谢你一直在这里！”'
  },
  k09: {
    request: '“哔哔——街区巡逻第 1000 天纪念！刚才遇到星筑师阿岚帮我抛光了外壳，电量充沛！请求补充五号电池与薄荷冰饮作为庆典燃料！^_^”',
    perfectReply: '“叮咚！幸福指数突破 999%！K-09 宣布永久守护本便利店门口每一声门铃！”'
  },
  gucheng: {
    request: '“转正通知刚发下来啦！今晚约了小屿和陆星河上天台看星星，还想请大家吃巴斯克蛋糕和葡式蛋挞！老板，给我装满仪式感吧！”',
    perfectReply: '“满载幸福出发！从第一笔实习工资到正式转正，谢谢你见证我长大！”'
  },
  baiyu: {
    request: '“叮铃~ 季言把 1998 年的信顺利送回沈爷爷书店后，星夜邮差还送了我一枚镀金邮铃！今晚再出发前，给我来杯热柚子茶和空白明信片吧！”',
    perfectReply: '“一路顺风！只要这盏微光不灭，全城迷路的思念就永远找得到归途！”'
  },
  jiangtang: {
    request: '“老板！我拍到银狐老板和小云朵绵绵同框的绝美胶片啦！虽然答应他们不公开，但今晚必须用一份招牌热食或章鱼小丸子庆祝这期私藏神作！”',
    perfectReply: '“哇塞太绝了！我要把这张洗出来的宝藏拍立得贴在你收银机最显眼的位置！”'
  },
  mianmian: {
    request: '“呼哇~ 刚才在屋檐下和姜糖姐姐拍了亮晶晶的合照，银狐爷爷还请我闻了肉桂香！今晚想吃云朵软糖和温热鲜奶，把整朵云都泡得暖呼呼的！”',
    perfectReply: '“嘻嘻，幸福得要冒金色小泡泡啦！明天我也悄悄替你挡住门口的大雨！”'
  },
  heijiao: {
    request: '“哈哈，阿哲的《街角 24H》十张限量黑胶刚压完，林木又录了一张门铃雨声纪念盘！今晚唱片行大聚会，来份冷萃黑咖和蜜瓜冰淇淋苏打助兴！”',
    perfectReply: '“绝佳音色！改天搬台老唱机到你门口，整条街一起听着黑胶喝热汤！”'
  },
  chengche: {
    request: '“破个人最好成绩啦！今天沿着滨江跑完半马，花卷和奶茶在终点线摇着尾巴迎接我呢！快给我来份照烧鸡排便当配海盐荔枝气泡庆祝！”',
    perfectReply: '“满血登顶！下一场城市马拉松，我打算把便利店招牌印在号码布旁边！”'
  },
  douding: {
    request: '“老板！今天我和小刺猬豆包一起在乔木叔叔的露天电影摊帮忙发贴纸，全班同学都说这家便利店是秘密基地！我要葡式蛋挞和星光贴纸！”',
    perfectReply: '“太棒啦！！我要把今天的小票和电影票一起夹进我的探险日记本里！”'
  },
  shanshan: {
    request: '“刚落地就直奔巷口啦！这次把你们家小票拍进航线杂志专栏，好多机组同事都成了回头客！照旧来杯冰摇柚子美式配暖颈贴或饭团吧！”',
    perfectReply: '“跨越一万公里回到这盏暖灯前，这一口清爽就是最踏实的着陆信号！”'
  },
  laotang: {
    request: '“哈哈，今早我蒸的蟹黄包和你们家关东煮做了街角早餐联名，老周、陈曦和夏雨全来捧场！来份热食或护手霜歇口气，咱们两条街灯火长明！”',
    perfectReply: '“痛快！凌晨四点半的烟火气，有你这家 24H 小店搭伴真是越干越有劲！”'
  },
  chenxing: {
    request: '“远洋航线暂告一段落，我将北境极光胶片留在了乔木的放映机里，星夜邮差也替我捎来了回音。临别前，请再赐一份星光鳗鱼御膳或极光水晶球！”',
    perfectReply: '“灯塔长明，航路有归。无论驶向哪片星海，我都会循着你这缕暖光再度靠岸！”'
  },
  doubao: {
    request: '“叽叽！（豆包戴着崭新的草帽，领着垂耳兔奶茶和胖橘团子送来一篮热腾腾的栗子，圆眼睛亮晶晶地望着栗子蒙布朗和温热鲜奶！）”',
    perfectReply: '“叽叽~！（豆包抱着栗子甜点高兴地转了两个圈，送了你一枚小小的四叶草邮戳！）”'
  },
  qiaomu: {
    request: '“大成功！晨星旅人把远洋拍到的极光胶片交给了我，渔棠和豆包帮忙布置好了街角露天银幕！开映前快给我来份烤玉米杯和蜜瓜苏打！”',
    perfectReply: '“胶片转动起来啦！今晚街角墙壁上放的，就是整座城市最温柔的电影！”'
  },
  yutang: {
    request: '“昨晚把剪了星形孔的纪念站台票分给了乔木的露天电影观众，陈曦还顺路搭了末班车来捧场！快给我来碗热豚骨拉面和暖光小灯暖暖手！”',
    perfectReply: '“热乎乎的真安心！以后地铁老站出口的晚风，再也不会觉得清冷啦！”'
  }
};

// ============================================================================
// 26 位顾客「聊两句 💬」贴心互动提示 (每位客人结账前可聊 1 次)
// ============================================================================

export const CUSTOMER_CHATTER = {
  linchuan: '“其实刚写完代码肚子饿得咕咕叫，要是能捧着热关东煮、烤红薯或饭团，或者敷个蒸汽眼罩就太幸福了。”',
  tuanzi: '“喵呜~（它把小爪子拍在玻璃冷柜上，眼睛直勾勾盯着小鱼干和温牛奶。）”',
  chronos: '“说起来，我这只老怀表吃的是最普通的五号电池……当然，要是有关于旧夏天或时间的神秘奇物就更妙了。”',
  suqing: '“连站十二小时脚后跟都磨红了，真想要创可贴、热牛奶或者助眠的蒸汽眼罩和云朵软糖呀。”',
  azhe: '“外面雨还在下，没带晴雨伞的话回去又要淋透，再配杯热姜汁可乐、柚子茶或暖手贴就稳了。”',
  xiaoyu: '“我手心都在冒汗……要是有「未说出口的勇气」或者一张明信片、草莓三明治和白桃苏打，我肯定能说出口！”',
  laozhou: '“开早班车最怕犯困和饿肚子，饭团、可颂配午夜黑咖啡，或者热乎的关东煮都顶管用！”',
  chenmo: '“写推理最怕脑袋发昏，黑咖啡、青柠薄荷气泡水或者宇治抹茶拿铁配铜锣烧最能帮我理清线索。”',
  wanwan: '“刚搬来特别想给老友寄张带邮票的明信片，顺便吃块草莓三明治或焦糖布丁安慰一下自己。”',
  shenye: '“老头子牙口不太硬朗，温热的鲜奶、软糯黑芝麻大福或者云朵软糖正合胃口。”',
  xinghe: '“天台半夜只有几度呢，暖手贴、热姜汁可乐、烤红薯都是观星救命神器，要是有流星余温就太梦幻了！”',
  huajuan: '“汪！（它把下巴轻轻搭在柜台上，鼻尖朝低温小鱼干和热牛奶方向拱了拱。）”',
  bailu: '“高跟鞋磨破皮啦，急需创可贴救场！再给我来块巴斯克蛋糕、布丁或青梅气泡饮去去油腻感。”',
  aman: '“花露水冰冰的，捧个烤红薯、热蜂蜜柚子茶或暖手贴最暖手，软糯的大福婆婆也喜欢。”',
  qiyuan: '“离评图只剩六小时！午夜冷萃黑咖啡、芝士热狗棒、饭团，或者暂停时间的沙漏都能救我一命！”',
  xiaoli: '“连演两场独白嗓子都哑了，热蜂蜜柚子茶和温牛奶最润喉，配铜锣烧或布丁简直完美。”',
  k09: '“哔哔——自检提示：五号电池优先度 99%，其次为薄荷气泡水与冰黑咖辅助降温。”',
  gucheng: '“人生第一笔工资当然要挑精致的！半熟巴斯克蛋糕、草莓三明治、焦糖布丁或抹茶拿铁都好想吃！”',
  baiyu: '“车筐里还缺一张空白明信片和一杯热柚子茶，如果店里藏着时间车票、流星余温或雨声风铃那就太珍贵了！”',
  jiangtang: '“偷偷告诉你：端出招牌新品、关东煮或巴斯克蛋糕，再顺手点一下「♨ 微波加热」或配出「黄金套餐」，流量直接翻倍哦！”',
  mianmian: '“呼哇~ 云朵最喜欢同类啦！云朵软糖、温鲜奶、白桃苏打、黑芝麻大福，还有装满星光或雨声的奇物都超喜欢！”',
  heijiao: '“老规矩，冷萃黑咖、青梅气泡饮、布丁拿铁，或者给旧随身听准备两节五号电池和旧夏天都不赖。”',
  chengche: '“跑完十公里最馋海盐荔枝冰萃气泡和青柠薄荷水，再配一份照烧鸡排便当或饭团，碳水补满！”',
  nanyin: '“播完夜班节目喉咙紧绷绷的，薄荷蜂蜜润喉糖和热蜂蜜柚子茶最贴心，如果有晚风磁带或雨声风铃就更浪漫啦。”',
  douding: '“老师夸我进步超大！我最喜欢复古星光贴纸、芒果雪媚娘、海盐焦糖布丁和明太子烤玉米杯！”',
  yinhu: '“呵呵，肉桂焦糖苹果派、关东煮拌饭或草莓圣代最衬夜色；若有晚风磁带、月台车票或流星余温，老夫定当厚报。”',
  yuzhe: '“考完试最想喝棉花糖热可可或海盐紫苏冰梅饮，配宇治抹茶生巧大福杯、蛋挞，或者装满愿望的千纸鹤瓶！”',
  momo: '“咪呜~（奶牛猫眼神坚定地锁死冷柜里的柴鱼小鱼干、温热鲜奶和软糯黑芝麻大福。）”',
  shanshan: '“赶早班机最爱冰摇柚子冷萃美式、燕麦拿铁、热蜂蜜柚子茶，再配现烤黄油可颂或蒸汽眼罩在机舱补觉！”',
  xingzhu: '“刚修完霓虹灯，最馋霓虹夜宵寿喜锅和冰摇柚子美式；备用五号电池、掌心暖光小灯和千纸鹤愿望瓶我也很喜欢！”',
  xiayu: '“洗完油画笔最馋芝士溏心咖喱包、糖炒栗子蒙布朗配冰摇白桃乌龙茶，再涂点桂花护手霜就完美啦！”',
  laotang: '“凌晨开工最喜欢热乎的芝士咖喱包、深夜拉面小火锅、关东煮和姜汁可乐，桂花护手霜抹手背也特舒服！”',
  bingtang: '“汪！（雪白萨摩耶把爪子轻轻搭在冷柜边，眼睛一眨不眨看着柴鱼小鱼干、温热鲜奶和糖炒栗子蒙布朗！）”',
  shiguang: '“老身偏爱深夜暖心拉面小火锅、糖炒栗子蒙布朗与冰摇白桃乌龙；若遇萤火提灯玻璃瓶或千纸鹤愿望瓶，更添欢喜。”',
  wenyan: '“改论文脖子好僵……最想要艾草暖颈舒缓贴、炙烤明太子海苔饭卷和暴打茉莉柠檬冰茶，敷个蒸汽眼罩也很棒！”',
  azhi: '“搬了一早上花盆，最馋芋泥麻薯酥皮派配暴打茉莉柠檬冰茶，再涂点桂花护手霜就完美啦！”',
  naicha: '“咕噜噜~（奶咖色垂耳兔用软绵绵的长耳朵蹭了蹭柜台，最喜欢焦糖流心烤红薯、芋泥麻薯派和温热鲜奶！）”',
  chenxi: '“下夜班最爱炙烤明太子海苔饭卷或热关东煮，再贴上一片艾草暖颈舒缓贴，整个人立刻松快！”',
  shiyue: '“在屋顶吹风看星星时，最想念星夜海盐提拉米苏和热可可；如果店里有月光街角八音盒或流星余温，我一定重重回礼！”',
  qinglan: '“写生时最爱听着装满雨声的玻璃风铃或月光街角八音盒，配一张空白明信片、星夜提拉米苏或萤火提灯瓶，灵感源源不断！”',
  shenqing: '“值完天文馆夜场，最馋一杯桂花蜜冷萃冰美式配柚香流心巴斯克，若能捧着极光雪夜水晶球就更圆满了。”',
  linmu: '“修黑胶讲究仪式感：黑胶软木杯垫配桂花冷萃，饿了再来一串黑松露关东煮，简直无敌。”',
  suyan: '“守着洗衣房总想吃点热乎软糯的，黑松露关东煮串、柚香巴斯克或者温热北海道鲜奶都是我的心头好！”',
  starlight_postman: '“漫长星夜邮路上，星光鳗鱼御膳、极光雪夜水晶球、月光八音盒与空白明信片是最珍贵的同行之物。”',
  jianghe: '“下渡轮最想啃一口热腾腾的厚烧玉子鳗鱼吐司或霜降和牛寿喜烧，配宇治抹茶青柠汤力最解乏。”',
  zhixia: '“守着旧书店最爱无花果焦糖酥皮塔配抹茶汤力，黄铜银杏叶书签也永远不嫌多。”',
  yoyo: '“喵～（三花猫柚柚最偏爱低温柴鱼小鱼干、温热北海道鲜奶，闻到厚烧玉子吐司也会竖起耳朵！）”',
  clockmaker_wu: '“若能备齐星云流沙沙漏、霜降和牛月见寿喜烧、黄铜银杏书签或无花果塔，老朽必以重礼相谢。”',
  qingshan: '“下船后最馋热腾腾的黑松露滑蛋盖饭或极光蟹黄拉面御膳，配一杯西西里血橙迷迭香苏打就太爽了！”',
  tangyuan: '“咪～（银渐层汤圆最爱低温柴鱼小鱼干、温热北海道鲜奶，还有香喷喷的宇治抹茶生乳卷与滑蛋盖饭！）”',
  yunshu: '“熬夜刺绣最喜欢宇治抹茶生乳卷配西西里血橙苏打，回家点一支雪松檀香助眠线香立刻睡得香甜！”',
  lantern_keeper: '“巡夜途中若得极光蟹黄拉面御膳、装满街灯倒影的万花筒、雪松线香或黑松露滑蛋盖饭，便是无上慰藉。”',
  shiyu: '“熬夜剪电台音轨时，最爱柚子猪骨浓汤拉面配巨峰葡萄乳酸饮，偶尔犒劳自己一份星夜和牛寿喜锅！”',
  zhima: '“喵嗷～（黑白奶牛猫芝麻最偏爱低温柴鱼小鱼干、温热北海道鲜奶，闻到柚子猪骨拉面也会直摇尾巴！）”',
  qinghe: '“修完古籍指尖冰凉，吃一块栗子蒙布朗小塔再握着黄铜怀炉暖手宝，配巨峰葡萄乳酸饮简直满分！”',
  star_cartographer: '“从观星台下山后，若能遇上星夜和牛寿喜锅御膳、月光石星夜风铃坠或黄铜怀炉，必有丰厚星图谢礼。”',
  chenxing: '“破晓启航前，最愿带走一份星光鳗鱼玉子烧御膳、极光雪夜水晶球、留住晚风的磁带，或一杯桂花蜜冷萃冰美式。”',
  doubao: '“叽叽~（小刺猬举着小草帽，眼神亮晶晶地盯着糖炒栗子蒙布朗、冰皮芒果雪媚娘、温热鲜奶和复古星光贴纸！）”',
  qiaomu: '“放露天电影最配明太子烤玉米杯、复古蜜瓜冰淇淋苏打和肉桂焦糖苹果派，有黑胶软木杯垫就更有胶片味啦！”',
  yutang: '“坐了一整晚售票亭，最馋热乎的深夜豚骨拉面杯或关东煮，再捎一盏掌心暖光钥匙扣小灯或空白明信片就太暖心了！”',
};

// ============================================================================
// 4 条跨角色「街角连载故事」(邂逅对应邻居自动解锁章节，完结可领丰厚奖金)
// ============================================================================

export const STORY_ARCS = [
  {
    id: 'arc_rain_song',
    title: '连载一 · 《一首写给雨夜的歌》',
    cast: ['azhe', 'wanwan', 'heijiao'],
    castNames: '阿哲 × 晚晚 × 黑胶叔',
    reward: 30,
    chapters: [
      {
        need: ['azhe'],
        text: '第一幕：在天桥下淋湿的吉他乐手阿哲躲进便利店屋檐，捧着热姜汁可乐写下了《街角24H》第一段副歌。'
      },
      {
        need: ['azhe', 'wanwan'],
        text: '第二幕：刚搬来城市的插画师晚晚听见檐下琴声，用群青和水彩替阿哲画了一张泛着暖光的雨夜唱片封面。'
      },
      {
        need: ['azhe', 'wanwan', 'heijiao'],
        text: '终章：唱片行掌柜黑胶叔被这份默契打动，悄悄压制了 10 张限量 7 寸黑胶，把编号 01 的那张摆进了便利店收银台旁。'
      }
    ]
  },
  {
    id: 'arc_1998_letter',
    title: '连载二 · 《1998 年的未寄出信》',
    cast: ['chronos', 'baiyu', 'shenye'],
    castNames: '季言 × 白羽 × 沈爷爷',
    reward: 35,
    chapters: [
      {
        need: ['chronos'],
        text: '第一幕：时间旅人季言的旧铜怀表在 1998 年的夏夜停摆，他在街角微光便利店买下电池，重新听见时间的滴答声。'
      },
      {
        need: ['baiyu', 'shenye'],
        text: '第二幕：月光邮差白羽车筐里常年留着一封寄往 1998 年的无主信，仔细辨认邮戳，竟来自巷尾沈爷爷年轻时的旧书店。'
      },
      {
        need: ['chronos', 'baiyu', 'shenye'],
        text: '终章：季言带着这封信登上街角月台。次日清晨，沈爷爷推开书店木门，拾起了一封跨越三十年的温暖回信与新鲜银杏叶。'
      }
    ]
  },
  {
    id: 'arc_pet_alliance',
    title: '连载三 · 《街角毛孩同盟》',
    cast: ['tuanzi', 'huajuan', 'aman'],
    castNames: '团子 × 花卷 × 阿满婆婆',
    reward: 25,
    chapters: [
      {
        need: ['tuanzi', 'huajuan'],
        text: '第一幕：离家冷战的胖橘猫团子与独自买早点的晨跑柴犬花卷在玻璃门前狭路相逢，却因一包柴鱼小鱼干迅速结盟。'
      },
      {
        need: ['tuanzi', 'huajuan', 'aman'],
        text: '终章：卖花的阿满婆婆每天收摊都会替花卷的零钱袋别上一朵小雏菊，团子则趴在花篮旁充当全街最威风的小门卫。'
      }
    ]
  },
  {
    id: 'arc_rooftop_stars',
    title: '连载四 · 《毕业季后的星光约定》',
    cast: ['xiaoyu', 'xinghe', 'gucheng'],
    castNames: '小屿 × 陆星河 × 顾澄',
    reward: 30,
    chapters: [
      {
        need: ['xiaoyu', 'xinghe'],
        text: '第一幕：鼓起勇气送出毕业信的小屿，约上好朋友爬上天台，正好撞见架好三脚架守候英仙座流星雨的陆星河。'
      },
      {
        need: ['xiaoyu', 'xinghe', 'gucheng'],
        text: '终章：刚领到第一笔实习工资的顾澄提着巴斯克蛋糕加入聚会，三个年轻人把便利店小票折成纸星装进了玻璃瓶。'
      }
    ]
  },
  {
    id: 'arc_neon_repair',
    title: '连载五 · 《被点亮的旧街灯牌》',
    cast: ['xingzhu', 'yuzhe', 'linchuan'],
    castNames: '星筑师·阿岚 × 周予哲 × 林川',
    reward: 35,
    chapters: [
      {
        need: ['yuzhe'],
        text: '第一幕：考完研的周予哲坐在便利店斜对面的长椅上发呆，头顶那盏坏了半年的旧霓虹路灯一直在微微闪烁。'
      },
      {
        need: ['xingzhu', 'yuzhe'],
        text: '第二幕：背着工具箱的星筑师阿岚路过顺手梯子一架，周予哲帮他递扳手和热可可，两人把老灯管重新接通。'
      },
      {
        need: ['xingzhu', 'yuzhe', 'linchuan'],
        text: '终章：熬夜工程师林川给招牌写了一段柔和的呼吸调光代码，从此整条街的夜归人远远就能看见那抹不刺眼的暖光。'
      }
    ]
  },
  {
    id: 'arc_dawn_wings',
    title: '连载六 · 《凌晨四点的航线》',
    cast: ['shanshan', 'suqing', 'laozhou'],
    castNames: '林珊珊 × 苏晴 × 老周',
    reward: 30,
    chapters: [
      {
        need: ['shanshan', 'laozhou'],
        text: '第一幕：凌晨四点半，拖着登机箱的空乘林珊珊总在店门口遇上准备发首班车的老周，两人互相道一声「今天也一路平安」。'
      },
      {
        need: ['shanshan', 'suqing', 'laozhou'],
        text: '终章：刚下夜班的护士苏晴加入清晨三分钟茶话会——天上飞的、地上跑的与守夜的人，在便利店暖灯下完成了城市交接班。'
      }
    ]
  },
  {
    id: 'arc_snow_dog',
    title: '连载七 · 《雪白模特与速写本》',
    cast: ['bingtang', 'xiayu', 'wanwan'],
    castNames: '冰糖 × 夏雨 × 晚晚',
    reward: 32,
    chapters: [
      {
        need: ['xiayu', 'bingtang'],
        text: '第一幕：黄昏时分，油画生夏雨在便利店门口写生时，萨摩耶冰糖主动蹲在暖光玻璃前摆出了最标准微笑。'
      },
      {
        need: ['bingtang', 'xiayu', 'wanwan'],
        text: '终章：插画师晚晚路过一起帮忙上色，两人合力画成的《微笑雪球与24H暖灯》成了整条街最受欢迎的橱窗明信片。'
      }
    ]
  },
  {
    id: 'arc_firefly_night',
    title: '连载八 · 《守夜人的萤火提灯》',
    cast: ['shiguang', 'laotang', 'nanyin'],
    castNames: '萤火婆婆 × 老唐 × 南音',
    reward: 38,
    chapters: [
      {
        need: ['laotang', 'nanyin'],
        text: '第一幕：凌晨两点半电台下播的南音，常常和四点出摊生火的早餐师傅老唐在街角先后接力，把整夜的温柔连成一线。'
      },
      {
        need: ['shiguang', 'laotang', 'nanyin'],
        text: '终章：提着旧铜灯的萤火婆婆将两位守夜人的笑声与便利店门铃声收进玻璃瓶，化作整座老街永不熄灭的微光。'
      }
    ]
  },
  {
    id: 'arc_stargazer_thesis',
    title: '连载九 · 《古籍里的流星轨迹》',
    cast: ['shiyue', 'wenyan', 'xinghe'],
    castNames: '拾月 × 文晏 × 陆星河',
    reward: 36,
    chapters: [
      {
        need: ['wenyan', 'xinghe'],
        text: '第一幕：凌晨改完古籍修复论文的文晏带着明太子饭卷走上天台，恰巧遇见架起三脚架的陆星河。'
      },
      {
        need: ['shiyue', 'wenyan', 'xinghe'],
        text: '终章：观星少女拾月带来了手绘星图，文晏认出上面对应的古星宿名，三人在猎户座下分吃了一份星夜海盐提拉米苏。'
      }
    ]
  },
  {
    id: 'arc_morning_succulents',
    title: '连载十 · 《多肉、垂耳兔与晨露》',
    cast: ['azhi', 'naicha', 'aman'],
    castNames: '阿枝 × 奶茶 × 阿满婆婆',
    reward: 30,
    chapters: [
      {
        need: ['azhi', 'naicha'],
        text: '第一幕：花艺学徒阿枝每天清晨推着花车路过，花篮里的小垂耳兔奶茶总会探出圆脑袋跟便利店柜台打招呼。'
      },
      {
        need: ['azhi', 'naicha', 'aman'],
        text: '终章：阿满婆婆挑出几盆最饱满的熊童子多肉摆上便利店窗台，从此整条街的清晨都带着草木清香。'
      }
    ]
  },
  {
    id: 'arc_midnight_dispatcher',
    title: '连载十一 · 《零点四十五分的交接班》',
    cast: ['chenxi', 'laozhou', 'linchuan'],
    castNames: '陈曦 × 老周 × 林川',
    reward: 34,
    chapters: [
      {
        need: ['chenxi', 'linchuan'],
        text: '第一幕：送走末班地铁的调度员陈曦总在凌晨一点碰上刚加完班的林川，两人一起在热食柜前交流深夜最暖心的饭卷吃法。'
      },
      {
        need: ['chenxi', 'laozhou', 'linchuan'],
        text: '终章：清晨五点半发首班公交的老周加入早茶局，林川还替老街做了个「末班与首班接力倒计时」小摆件。'
      }
    ]
  },
  {
    id: 'arc_folk_windchime',
    title: '连载十二 · 《檐下风铃与百景图》',
    cast: ['qinglan', 'wanwan', 'shiguang'],
    castNames: '青岚 × 晚晚 × 萤火婆婆',
    reward: 38,
    chapters: [
      {
        need: ['qinglan', 'wanwan'],
        text: '第一幕：民俗画师青岚和插画师晚晚在便利店窗边并肩画速写，一个画老街檐角风铃，一个画雨夜暖黄灯光。'
      },
      {
        need: ['qinglan', 'wanwan', 'shiguang'],
        text: '终章：萤火婆婆提着旧铜灯走进画框，三人合绘的《街角微光百景图》被裱起来挂进了便利店最温暖的角落。'
      }
    ]
  },
  {
    id: 'arc_vinyl_bookshop',
    title: '《黑胶与旧诗集的午夜电台》',
    cast: ['linmu', 'zhixia', 'shenqing'],
    castNames: '林木 × 知夏 × 沈青',
    reward: 40,
    chapters: [
      {
        need: ['linmu', 'zhixia'],
        text: '第一幕：黑胶修复师林木把旧唱片借给旧书店的知夏当背景乐，两人竟在便利店里发现彼此最爱的都是桂花冷萃与无花果塔。'
      },
      {
        need: ['linmu', 'zhixia', 'shenqing'],
        text: '终章：天文馆讲解员沈青加入朗读，三人在深夜柜台前录下《北境极光与旧诗集》纪念黑胶，成了整条街最受欢迎的助眠彩蛋。'
      }
    ]
  },
  {
    id: 'arc_timeless_ferry',
    title: '《重走运转的午夜船钟》',
    cast: ['jianghe', 'clockmaker_wu', 'starlight_postman'],
    castNames: '江河 × 钟表匠老吴 × 星夜邮差',
    reward: 48,
    chapters: [
      {
        need: ['jianghe', 'clockmaker_wu'],
        text: '第一幕：轮机长江河捧着停摆十年的黄铜船钟来找老吴，老吴在便利店暖灯下拆开齿轮，发现里面夹着一张泛黄旧车票。'
      },
      {
        need: ['jianghe', 'clockmaker_wu', 'starlight_postman'],
        text: '终章：星夜邮差循着重新响起的钟声推门而入，替十年前的渡轮送达了那封迟到的平安回信，三人在霜降和牛寿喜烧的热气里举杯。'
      }
    ]
  },
  {
    id: 'arc_harbor_theatre',
    title: '《气象台与午夜戏服》',
    cast: ['qingshan', 'yunshu', 'xiaoli'],
    castNames: '青山 × 云舒 × 莫小梨',
    reward: 44,
    chapters: [
      {
        need: ['qingshan', 'yunshu'],
        text: '第一幕：远洋观测员青山把海上拍到的极光云图借给刺绣师云舒做配色参考，两人在便利店边喝血橙苏打边定下星空纹样。'
      },
      {
        need: ['qingshan', 'yunshu', 'xiaoli'],
        text: '终章：话剧演员莫小梨穿着这件缀满星辉暗纹的戏服完美谢幕，三人捧着抹茶生乳卷与滑蛋盖饭在街角暖灯下碰杯庆祝。'
      }
    ]
  },
  {
    id: 'arc_lantern_patrol',
    title: '《银渐层与巷尾提灯人》',
    cast: ['tangyuan', 'lantern_keeper', 'shiguang'],
    castNames: '汤圆 × 提灯人·墨白 × 萤火婆婆',
    reward: 52,
    chapters: [
      {
        need: ['tangyuan', 'lantern_keeper'],
        text: '第一幕：爱送晚报的银渐层汤圆每晚都会给提灯人墨白带路，一人一猫在便利店门口分吃小鱼干与热饭成了老巷秘密风景。'
      },
      {
        need: ['tangyuan', 'lantern_keeper', 'shiguang'],
        text: '终章：萤火婆婆提着旧铜灯加入巡巷队，从此整片老城最偏僻的石板路也亮起了永不熄灭的温暖微光。'
      }
    ]
  },
  {
    id: 'arc_radio_archive',
    title: '午夜电波与古籍星页',
    cast: ['shiyu', 'qinghe'],
    castNames: '时雨 × 清禾',
    reward: 46,
    chapters: [
      {
        need: ['shiyu', 'qinghe'],
        text: '第一幕：清禾在便利店翻看修复笔记时，巧遇正在找节目灵感的深夜电台剪辑师时雨，两人聊起古星图里的城市传说。'
      },
      {
        need: ['shiyu', 'qinghe', 'zhima'],
        text: '终章：奶牛猫芝麻在录音间外的一声清脆猫铃被剪进了片头，这期《街角古籍夜话》成了全城失眠者最爱的睡前电台。'
      }
    ]
  },
  {
    id: 'arc_star_map',
    title: '人间恒星坐标图',
    cast: ['star_cartographer', 'qinghe', 'zhima'],
    castNames: '星图测绘师·南歌 × 清禾 × 芝麻',
    reward: 56,
    chapters: [
      {
        need: ['star_cartographer', 'qinghe'],
        text: '第一幕：南歌下山避寒时看到清禾修补的古星图，惊喜发现百年前标注的驿站灯塔，竟与如今这间便利店在同一条经线上。'
      },
      {
        need: ['star_cartographer', 'qinghe', 'zhima'],
        text: '终章：新版《城市夜光星图》特展在街角开幕，芝麻踩下的梅花爪印被印在了星图扉页，见证人间灯火与星河同辉。'
      }
    ]
  },
  {
    id: 'arc_midnight_stage',
    title: '连载十三 · 《午夜推理与舞台幕后》',
    cast: ['chenmo', 'xiaoli', 'bailu'],
    castNames: '陈默 × 莫小梨 × 白露',
    reward: 35,
    chapters: [
      {
        need: ['chenmo', 'xiaoli'],
        text: '第一幕：悬疑小说家陈默在便利店喝冷萃找灵感时，偶遇刚卸妆的话剧演员莫小梨，聊着聊着竟碰撞出一部街角密室舞台剧剧本。'
      },
      {
        need: ['chenmo', 'xiaoli', 'bailu'],
        text: '终章：青年策展人白露替他们把剧场搬进老美术馆中庭，首演谢幕那天，三人把便利店小票印成了纪念场刊的彩蛋页。'
      }
    ]
  },
  {
    id: 'arc_open_air_dawn',
    title: '连载十六 · 《露天银幕与破晓航线》',
    cast: ['qiaomu', 'yutang', 'doubao', 'chenxing'],
    castNames: '乔木 × 渔棠 × 豆包 × 晨星旅人',
    reward: 45,
    chapters: [
      {
        need: ['qiaomu', 'yutang'],
        text: '第一幕：露天电影放映员乔木在巷口试机，地铁老站售票员渔棠送来一沓印着星形孔的怀旧观影票，吸引满街晚归人驻足。'
      },
      {
        need: ['qiaomu', 'yutang', 'doubao'],
        text: '第二幕：戴草帽的小刺猬豆包抱着满篮热栗子和明信片挨个递给观众，成了街角露天影院最受欢迎的检票小助手。'
      },
      {
        need: ['qiaomu', 'yutang', 'doubao', 'chenxing'],
        text: '终章：散场时天边泛起鱼肚白，破晓航海士晨星旅人把远洋拍到的极光胶片交给了乔木——下周五的街角银幕，将映出整片星海。'
      }
    ]
  },
  {
    id: 'arc_planetarium_vinyl',
    title: '连载十四 · 《球幕下的黑胶星夜》',
    cast: ['shenqing', 'linmu', 'suyan'],
    castNames: '沈青 × 林木 × 苏砚',
    reward: 36,
    chapters: [
      {
        need: ['shenqing', 'linmu'],
        text: '第一幕：天文馆讲解员沈青走进旧唱片店寻找极光放映配乐，黑胶修复师林木翻出一张 1984 年的北境夜曲测试盘。'
      },
      {
        need: ['shenqing', 'linmu', 'suyan'],
        text: '终章：洗衣房守夜姑娘苏砚送来刚烘暖的羊毛披肩，三人并肩坐在天文馆球幕下，听着便利店门铃采样与极光音乐缓缓响起。'
      }
    ]
  },
  {
    id: 'arc_silver_fox_vlog',
    title: '连载十五 · 《老巷银狐与探店奇谈》',
    cast: ['yinhu', 'jiangtang', 'mianmian'],
    castNames: '银狐老板 × 姜糖 × 绵绵',
    reward: 40,
    chapters: [
      {
        need: ['jiangtang', 'mianmian'],
        text: '第一幕：探店博主姜糖在雨夜抓拍便利店暖灯时，镜头里意外闯入了一朵发出柔光的小云朵精灵绵绵，照片美得像童话。'
      },
      {
        need: ['yinhu', 'jiangtang', 'mianmian'],
        text: '终章：古董铺掌柜银狐老板捧着肉桂苹果派现身合影，叮嘱姜糖只把这张照片留在街角便签墙，作为懂行旅人的秘密暗号。'
      }
    ]
  }
];

// ============================================================================
// 顾客「⭐ 特别心愿小委托」(偶发附加小考验，达成额外 +¥4)
// ============================================================================

export const SPECIAL_WISHES = [
  {
    id: 'wish_heat',
    label: '⭐ 希望顺手微波加热 (+¥4)',
    bonus: 4,
    check: ({ wasHeated }) => wasHeated
  },
  {
    id: 'wish_ice',
    label: '⭐ 希望冷饮现调加冰 (+¥4)',
    bonus: 4,
    check: ({ wasIced }) => wasIced
  },
  {
    id: 'wish_two_items',
    label: '⭐ 想带 2 件以上打包 (+¥4)',
    bonus: 4,
    check: ({ itemCount }) => itemCount >= 2
  },
  {
    id: 'wish_chat',
    label: '⭐ 想和店长聊两句解闷 (+¥4)',
    bonus: 4,
    check: ({ chatted }) => chatted
  },
  {
    id: 'wish_bag',
    label: '⭐ 想打包成「🛍️ 深夜魔法袋」(+¥5)',
    bonus: 5,
    check: ({ wasBagged }) => Boolean(wasBagged)
  }
];

// ============================================================================
// 每日营业 3 项小目标 (达成自动发放奖金到「可用零钱」)
// ============================================================================

export const DAILY_TASKS = [
  {
    id: 'serve_3',
    label: '今日接待 3 位客人',
    reward: 15,
    target: 3,
    progress: (daily) => daily.served || 0
  },
  {
    id: 'perfect_2',
    label: '达成 2 次 ★★★ 正中下怀',
    reward: 20,
    target: 2,
    progress: (daily) => daily.perfects || 0
  },
  {
    id: 'craft_1',
    label: '加热/加冰或触发黄金套餐',
    reward: 15,
    target: 1,
    progress: (daily) => (daily.heated || 0) + (daily.iced || 0) + (daily.combos || 0)
  },
  {
    id: 'bag_1',
    label: '打包 1 份深夜魔法袋',
    reward: 18,
    target: 1,
    progress: (daily) => daily.bagged || 0
  },
  {
    id: 'brew_1',
    label: '深夜研味工坊调制 1 次特调',
    reward: 20,
    target: 1,
    progress: (daily) => daily.crafted || 0
  }
];

// ============================================================================
// 街角进货补给 (可重复购买的经营策略 Buff)
// ============================================================================

export const SHOP_SUPPLIES = [
  {
    id: 'signboard',
    name: '手写街头招客立牌',
    price: 15,
    charges: 1,
    badge: '🪧 招客立牌',
    effect: '下一位进店客人必定为「未邂逅新客人」或「✨ 稀有访客」',
    desc: '在门口粉笔写下今日特供，总能吸引从未光顾过的奇妙路人推门而入。',
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M12 32l4-22h8l4 22" stroke="#f6efe2" stroke-width="1.6" stroke-linecap="round"/><rect x="12" y="13" width="16" height="12" rx="2" fill="#23362c" stroke="#e6a84f" stroke-width="1.4"/><path d="M15 18h10M16 21h8" stroke="#f3d58d" stroke-width="1.4" stroke-linecap="round"/></svg>`
  },
  {
    id: 'dashi_pack',
    name: '秘制昆布高汤精华包',
    price: 18,
    charges: 3,
    badge: '🍲 秘制高汤',
    effect: '接下来 3 笔结账总营收额外 +30%（可叠加小费与套餐）',
    desc: '北海道利尻昆布熬制的灵魂汤底，香气飘过整条斑马线。',
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="11" y="11" width="18" height="20" rx="4" fill="#c97d42" stroke="#f6efe2" stroke-width="1.5"/><circle cx="20" cy="21" r="4.5" fill="#f6efe2" opacity=".85"/><path d="M15 8h10" stroke="#e6a84f" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'gift_bag',
    name: '定制暖光手提礼袋',
    price: 20,
    charges: 3,
    badge: '🎁 暖光礼袋',
    effect: '接下来 3 笔结账额外 +¥4 包装心意费，小票加印礼袋标记',
    desc: '牛皮纸袋上印着微光小店剪影，客人们总舍不得扔掉。',
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M11 15h18l1.5 17h-21L11 15Z" fill="#d9a66c" stroke="#f6efe2" stroke-width="1.5"/><path d="M16 15v-3a4 4 0 0 1 8 0v3" stroke="#f6efe2" stroke-width="1.5"/><circle cx="20" cy="23" r="3" fill="#c94e35"/></svg>`
  },
  {
    id: 'lucky_bell',
    name: '街角祈愿铜风铃',
    price: 16,
    charges: 3,
    badge: '🎐 祈愿风铃',
    effect: '接下来 3 位客人必定附带「⭐ 特别心愿委托」且达成奖金翻倍 (+¥8)',
    desc: '挂在门楣上叮当轻响，客人们推门时总会忍不住多说出一点小心愿。',
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M20 7v4" stroke="#f6efe2" stroke-width="1.6"/><path d="M12 22a8 8 0 0 1 16 0H12Z" fill="#e6a84f" stroke="#f6efe2" stroke-width="1.5"/><path d="M20 22v5" stroke="#f6efe2" stroke-width="1.4"/><rect x="17" y="27" width="6" height="8" rx="1" fill="#c94e35"/></svg>`
  },
  {
    id: 'rush_bell_charm',
    name: '街角热卖高峰铜铃',
    price: 28,
    charges: 3,
    isInstantRush: true,
    badge: '🔥 高峰铜铃',
    effect: '立即点亮或延长 3 单「🔥 深夜微光高峰」（小费与套餐加成 +50%）',
    desc: '在柜台前轻轻一摇，暖灯骤亮如节庆夜市，可与高汤包和礼袋叠加打出超高单笔收益。',
    icon: `<svg viewBox="0 0 40 40" fill="none"><path d="M20 8c-5.5 0-9 4.2-9 10v5l-2.5 3h23L29 23v-5c0-5.8-3.5-10-9-10Z" fill="#f09c38" stroke="#f6efe2" stroke-width="1.5"/><circle cx="20" cy="29" r="3" fill="#ffe29e"/><path d="M10 10l-3-2M30 10l3-2" stroke="#ffe29e" stroke-width="1.5" stroke-linecap="round"/></svg>`
  }
];

// ============================================================================
// 街角随机小插曲 (营业间隙触发的 8 个二选一暖心奇遇)
// ============================================================================

export const COUNTER_EVENTS = [
  {
    id: 'stray_calico',
    kicker: '街角小插曲 · 屋檐来客',
    title: '躲雨的三花小猫在门外轻声喵喵叫',
    desc: '玻璃门外蜷着一只毛尖微湿的三花猫，正眨巴着琥珀色大眼睛往热食柜里张望。',
    choices: [
      {
        label: '倒一小碟温热鲜奶（免费）',
        sub: '获得 2 单「暖心口碑」每单 +¥4 小费',
        cost: 0,
        apply: (data) => {
          data.activeBuffs.event_tip_bonus = (data.activeBuffs.event_tip_bonus || 0) + 2;
          return '三花猫咕噜咕噜喝完牛奶，在门口招了招爪子——接下来 2 单每单额外 +¥4 暖心小费！';
        }
      },
      {
        label: '拆一包柴鱼小鱼干喂它（花费 ¥4）',
        sub: '获得 1 次「🪧 招客立牌」必定引来新客/稀有访客',
        cost: 4,
        apply: (data) => {
          data.activeBuffs.signboard = (data.activeBuffs.signboard || 0) + 1;
          return '三花猫叼着小鱼干开心跑进巷子，顺路替你领来了一位神秘客人（招客立牌 +1）！';
        }
      }
    ]
  },
  {
    id: 'midnight_radio',
    kicker: '街角小插曲 · 电波互动',
    title: '《城市夜归人》电台正在征集听众点歌',
    desc: '柜台收音机里传来主播南音的声音：“今晚想给仍在亮灯的街角小店点一首歌，或是留一句晚安吗？”',
    choices: [
      {
        label: '点播一首雨夜电钢琴爵士',
        sub: '获得 2 单「🍲 秘制高汤 +30%」氛围增益',
        cost: 0,
        apply: (data) => {
          data.activeBuffs.dashi_pack = (data.activeBuffs.dashi_pack || 0) + 2;
          return '温暖的爵士和弦飘满整间便利店，客人们胃口大开（接下来 2 单营收 +30%）！';
        }
      },
      {
        label: '替整条街的夜归人送出晚安祝福',
        sub: '立即收获 ¥12 听众暖心打赏零钱',
        cost: 0,
        apply: (data) => {
          data.balance = (data.balance || 0) + 12;
          return '热心听众听完广播顺路往零钱盒里投了 ¥12 咖啡基金，暖意满满！';
        }
      }
    ]
  },
  {
    id: 'mystery_crate',
    kicker: '街角小插曲 · 夜间补货',
    title: '批发大叔多送来一箱「神秘尾货盲箱」',
    desc: '送货大叔抹了把汗笑道：“仓库角落清出一箱精品补给，¥10 给你盲拆，或者我直接送你两只礼袋！”',
    choices: [
      {
        label: '¥10 盲拆神秘货箱',
        sub: '随机开出 ¥22 零钱或全套经营补给',
        cost: 10,
        apply: (data) => {
          if (Math.random() < 0.55) {
            data.balance = (data.balance || 0) + 24;
            return '拆箱大吉！里面竟藏着一叠限量纪念券，直接折现 +¥24（净赚 ¥14）！';
          }
          data.activeBuffs.dashi_pack = (data.activeBuffs.dashi_pack || 0) + 2;
          data.activeBuffs.gift_bag = (data.activeBuffs.gift_bag || 0) + 2;
          data.activeBuffs.lucky_bell = (data.activeBuffs.lucky_bell || 0) + 1;
          return '哇！箱子里装满了秘制高汤×2、暖光礼袋×2 与祈愿风铃×1，大丰收！';
        }
      },
      {
        label: '稳妥收下免费赠品',
        sub: '免费获得 2 次「🎁 暖光礼袋」',
        cost: 0,
        apply: (data) => {
          data.activeBuffs.gift_bag = (data.activeBuffs.gift_bag || 0) + 2;
          return '大叔爽快递来两只印着微光剪影的暖光手提礼袋（接下来 2 单各 +¥4）！';
        }
      }
    ]
  },
  {
    id: 'wind_chime_omen',
    kicker: '街角小插曲 · 奇遇预兆',
    title: '门口铜风铃忽然无风自响了三声',
    desc: '清脆的铃音在安静的街角回荡，橱窗玻璃上似乎闪过一道温柔的琥珀星光。',
    choices: [
      {
        label: '推开玻璃门往巷口张望一下',
        sub: '获得 1 次「🪧 招客立牌」+ 1 次「🎐 祈愿风铃」',
        cost: 0,
        apply: (data) => {
          data.activeBuffs.signboard = (data.activeBuffs.signboard || 0) + 1;
          data.activeBuffs.lucky_bell = (data.activeBuffs.lucky_bell || 0) + 1;
          return '巷口飘来一阵清风——下一位客人必为新客或稀有访客，且会带着双倍心愿来访！';
        }
      },
      {
        label: '趁热给关东煮锅加一勺秘制高汤',
        sub: '立即 +¥8 零钱，且下一单小费翻倍',
        cost: 0,
        apply: (data) => {
          data.balance = (data.balance || 0) + 8;
          data.activeBuffs.event_double_tip = (data.activeBuffs.event_double_tip || 0) + 1;
          return '锅盖掀开香气四溢！不仅检出 ¥8 找零，下一单客人的全部小费还将翻倍！';
        }
      }
    ]
  },
  {
    id: 'bakery_samples',
    kicker: '街角小插曲 · 邻里分享',
    title: '隔壁烘焙坊端来一盘刚出炉的试吃小块',
    desc: '老板娘笑着说：“今晚多烤了一盘黄油酥皮，送给你们店里值班的客人尝尝鲜吧！”',
    choices: [
      {
        label: '摆在收银台请进店客人免费品尝',
        sub: '接下来 3 单每单额外 +¥4 暖心小费',
        cost: 0,
        apply: (data) => {
          data.activeBuffs.event_tip_bonus = (data.activeBuffs.event_tip_bonus || 0) + 3;
          return '黄油香气飘满收银台，接下来 3 位进店客人都会开心地额外留下 +¥4 小费！';
        }
      },
      {
        label: '打包做成今日限定伴手礼售卖',
        sub: '立即获得 ¥14 零钱收入',
        cost: 0,
        apply: (data) => {
          data.balance = (data.balance || 0) + 14;
          return '路过的夜班族一口气买走了整盘伴手礼，零钱盒立刻进账 ¥14！';
        }
      }
    ]
  },
  {
    id: 'brief_blackout',
    kicker: '街角小插曲 · 停电十秒',
    title: '街区线路检修，店里短暂熄灯十秒',
    desc: '窗外的路灯同步暗了一瞬，整条街只剩下淡淡月光和冷柜缓缓停转的余音。',
    choices: [
      {
        label: '立刻点亮柜台备用的暖光香薰蜡烛',
        sub: '氛围浪漫拉满：接下来 1 单全部小费翻倍',
        cost: 0,
        apply: (data) => {
          data.activeBuffs.event_double_tip = (data.activeBuffs.event_double_tip || 0) + 1;
          return '摇曳烛光把便利店映得像童话小屋！下一单结账将触发双倍小费惊喜！';
        }
      },
      {
        label: '打着手电整理收银抽屉与货架',
        sub: '在抽屉角落找回 ¥11 遗落零钱',
        cost: 0,
        apply: (data) => {
          data.balance = (data.balance || 0) + 11;
          return '电力很快恢复！你在抽屉夹层里意外找回了 ¥11 幸运零钱！';
        }
      }
    ]
  },
  {
    id: 'street_busking',
    kicker: '街角小插曲 · 檐下吉他',
    title: '阿哲背着吉他问能否在门口唱五分钟',
    desc: '雨刚好停了，阿哲笑嘻嘻地探头：“老板，借你家橱窗暖光当舞台，唱两首新写的歌好不好？”',
    choices: [
      {
        label: '热情答应并请他喝杯热饮（花费 ¥6）',
        sub: '人气大涨：获得「🪧 招客立牌 ×2」与「暖心口碑 ×2」',
        cost: 6,
        apply: (data) => {
          data.activeBuffs.signboard = (data.activeBuffs.signboard || 0) + 2;
          data.activeBuffs.event_tip_bonus = (data.activeBuffs.event_tip_bonus || 0) + 2;
          return '轻快的吉他声引来了不少路人驻足！获得 2 次招客立牌与 2 单暖心小费加成！';
        }
      },
      {
        label: '把窗户推开一条缝当头号听众',
        sub: '心情舒畅：免费获得 ¥10 路人顺手买单收入',
        cost: 0,
        apply: (data) => {
          data.balance = (data.balance || 0) + 10;
          return '听歌的路人顺手带走了几瓶气泡水，轻松入账 ¥10！';
        }
      }
    ]
  },
  {
    id: 'lost_bookmark',
    kicker: '街角小插曲 · 失物招领',
    title: '在热食柜旁捡到一枚手绘银杏书签',
    desc: '书签背面写着一行隽秀小字：“今晚的关东煮很暖，希望下次还能遇到同频的人。”',
    choices: [
      {
        label: '夹在失物招领黑板显眼处等失主',
        sub: '获得 2 次「🎐 祈愿风铃」心愿委托双倍奖金',
        cost: 0,
        apply: (data) => {
          data.activeBuffs.lucky_bell = (data.activeBuffs.lucky_bell || 0) + 2;
          return '黑板角落因为这枚书签变得格外温馨——接下来 2 位客人必带双倍心愿委托！';
        }
      },
      {
        label: '贴上一张店长回信便利贴并留盏灯',
        sub: '立即 +¥10 零钱，且今日未完成目标更有干劲',
        cost: 0,
        apply: (data) => {
          data.balance = (data.balance || 0) + 10;
          return '失主悄悄留下一枚纪念硬币致谢，零钱盒 +¥10！';
        }
      }
    ]
  },
  {
    id: 'samoyed_smile',
    kicker: '街角小插曲 · 微笑大使',
    title: '萨摩耶冰糖在玻璃门外咧嘴歪头冲你笑',
    desc: '大雪球般的冰糖路过便利店门口，一屁股坐下就不肯走了，吸引来好几位路人举起手机拍照。',
    choices: [
      {
        label: '递出一小块温热无糖牛奶小饼干（免费）',
        sub: '人气爆棚：获得「🪧 招客立牌 ×1」与「暖心口碑 ×2」',
        cost: 0,
        apply: (data) => {
          data.activeBuffs.signboard = (data.activeBuffs.signboard || 0) + 1;
          data.activeBuffs.event_tip_bonus = (data.activeBuffs.event_tip_bonus || 0) + 2;
          return '冰糖开心得直转圈，围观路人纷纷进店打卡（招客立牌 +1、接下来 2 单各 +¥4）！';
        }
      },
      {
        label: '借冰糖和霓虹橱窗拍张今日宣传照',
        sub: '立即获得 ¥13 附近邻居慕名下单零钱',
        cost: 0,
        apply: (data) => {
          data.balance = (data.balance || 0) + 13;
          return '萌犬与暖灯合影刷屏街区群，邻居们顺手买走了几杯特调，入账 +¥13！';
        }
      }
    ]
  },
  {
    id: 'osmanthus_breeze',
    kicker: '街角小插曲 · 晚秋花香',
    title: '巷口老桂花树一阵晚风把花瓣吹进门',
    desc: '几朵细小的金黄桂花落在收银木柜台上，空气里顿时弥漫开甜丝丝的秋夜香气。',
    choices: [
      {
        label: '把桂花装进小玻璃碟摆在柜台边',
        sub: '心情愉悦：获得 2 次「🎁 暖光礼袋」+ 1 次「奇遇双倍小费」',
        cost: 0,
        apply: (data) => {
          data.activeBuffs.gift_bag = (data.activeBuffs.gift_bag || 0) + 2;
          data.activeBuffs.event_double_tip = (data.activeBuffs.event_double_tip || 0) + 1;
          return '桂花幽香让每位客人都不自觉放慢脚步——获得暖光礼袋×2 且下一单小费翻倍！';
        }
      },
      {
        label: '泡一壶免费桂花热茶摆在取餐口',
        sub: '邻里纷纷打赏：立即 +¥12 零钱',
        cost: 0,
        apply: (data) => {
          data.balance = (data.balance || 0) + 12;
          return '夜归的路人们喝完热茶赞不绝口，零钱罐多出 ¥12 暖心回礼！';
        }
      }
    ]
  },
  {
    id: 'midnight_delivery',
    kicker: '街角小插曲 · 深夜急单',
    title: '画室通宵赶展的同学们托人带一箱补给',
    desc: '夏雨气喘吁吁地推门探头：“老板，画室大家快饿晕了，能匀点热食和秘制高汤吗？我付双倍跑腿费！”',
    choices: [
      {
        label: '迅速打包一箱热食与热饮（免费支援）',
        sub: '收获 ¥16 团购零钱与 1 次「🍲 秘制高汤 +30%」',
        cost: 0,
        apply: (data) => {
          data.balance = (data.balance || 0) + 16;
          data.activeBuffs.dashi_pack = (data.activeBuffs.dashi_pack || 0) + 1;
          return '画室团购大成功！零钱 +¥16，大锅补汤后下一单营收再 +30%！';
        }
      },
      {
        label: '额外多送几贴暖手贴写上加油便签',
        sub: '收获 ¥10 零钱 + 2 次「🎐 祈愿风铃」',
        cost: 0,
        apply: (data) => {
          data.balance = (data.balance || 0) + 10;
          data.activeBuffs.lucky_bell = (data.activeBuffs.lucky_bell || 0) + 2;
          return '同学们感动得连连道谢！零钱 +¥10，且接下来 2 位客人必带双倍心愿！';
        }
      }
    ]
  },
  {
    id: 'old_vinyl_gift',
    kicker: '街角小插曲 · 唱片行来礼',
    title: '黑胶叔路过顺手递来一张试听白标唱片',
    desc: '黑胶叔晃了晃牛皮纸封套：“刚淘到的雨夜爵士测试盘，放你们店里试试音色？”',
    choices: [
      {
        label: '立刻放上唱机把温暖爵士流淌满屋',
        sub: '获得 2 单「🍲 秘制高汤 +30%」与 1 次「🪧 招客立牌」',
        cost: 0,
        apply: (data) => {
          data.activeBuffs.dashi_pack = (data.activeBuffs.dashi_pack || 0) + 2;
          data.activeBuffs.signboard = (data.activeBuffs.signboard || 0) + 1;
          return '绝美黑胶旋律飘出街角，引来新客驻足且接下来 2 单营收 +30%！';
        }
      },
      {
        label: '回赠一杯热饮请黑胶叔坐着歇五分钟',
        sub: '黑胶叔留下 ¥15 音乐基金回礼',
        cost: 0,
        apply: (data) => {
          data.balance = (data.balance || 0) + 15;
          return '黑胶叔笑呵呵喝完热饮，留下 ¥15 说下次继续带好唱片来串门！';
        }
      }
    ]
  },
  {
    id: 'gacha_capsule_jam',
    kicker: '街角小插曲 · 扭蛋奇遇',
    title: '门口复古扭蛋机的出蛋口卡住了两颗彩蛋',
    desc: '路过的小豆丁踮着脚晃了晃玻璃罩：“店长！里面好像有两颗亮晶晶的扭蛋一起卡在滑道口了！”',
    choices: [
      {
        label: '轻轻拍两下机身帮它顺出来',
        sub: '掉出一枚幸运币：立即 +¥14 零钱',
        cost: 0,
        apply: (data) => {
          data.balance = (data.balance || 0) + 14;
          return '「咔哒」两声清脆响！除了一颗空蛋壳，还滚出了 ¥14 幸运零钱！';
        }
      },
      {
        label: '送给小豆丁并借机宣传扭蛋机',
        sub: '人气大涨：获得「🪧 招客立牌 ×1」+「🎁 暖光礼袋 ×1」',
        cost: 0,
        apply: (data) => {
          data.activeBuffs.signboard = (data.activeBuffs.signboard || 0) + 1;
          data.activeBuffs.gift_bag = (data.activeBuffs.gift_bag || 0) + 1;
          return '小豆丁开心地跑去跟同学们炫耀，门口立刻聚起了人气（招客立牌×1、暖光礼袋×1）！';
        }
      }
    ]
  },
  {
    id: 'succulent_gift',
    kicker: '街角小插曲 · 晨露绿意',
    title: '阿枝端着一盆刚修剪好的熊童子多肉路过',
    desc: '阿枝笑着擦了擦额头：“今天多肉爆盆啦，留一盆胖嘟嘟的放你们收银台窗边吧？”',
    choices: [
      {
        label: '摆在收银台最显眼的暖灯下',
        sub: '客人心情舒畅：接下来 3 单每单 +¥4 暖心小费',
        cost: 0,
        apply: (data) => {
          data.activeBuffs.event_tip_bonus = (data.activeBuffs.event_tip_bonus || 0) + 3;
          return '毛茸茸的小肉爪叶片在暖灯下超治愈，接下来 3 位客人都会留下 +¥4 小费！';
        }
      },
      {
        label: '请阿枝喝杯冰茶交换花艺联名礼袋',
        sub: '获得「🎁 暖光礼袋 ×2」+「🎐 祈愿风铃 ×1」',
        cost: 0,
        apply: (data) => {
          data.activeBuffs.gift_bag = (data.activeBuffs.gift_bag || 0) + 2;
          data.activeBuffs.lucky_bell = (data.activeBuffs.lucky_bell || 0) + 1;
          return '获得阿枝手绘花草礼袋 ×2 与祈愿风铃 ×1，柜台瞬间充满春日气息！';
        }
      }
    ]
  },
  {
    id: 'roof_telescope',
    kicker: '街角小插曲 · 天台来信',
    title: '拾月和陆星河从楼顶放下一只吊篮',
    desc: '绳子晃晃悠悠垂到玻璃门前，篮子里一张纸条写着：“店长！今晚猎户座超亮，帮我们添点热汤气，或者收下这枚星图谢礼吧！”',
    choices: [
      {
        label: '往篮子里放一罐热可可（花费 ¥5）',
        sub: '收获「🕯 奇遇双倍小费 ×1」与「🍲 秘制高汤 ×1」',
        cost: 5,
        apply: (data) => {
          data.activeBuffs.event_double_tip = (data.activeBuffs.event_double_tip || 0) + 1;
          data.activeBuffs.dashi_pack = (data.activeBuffs.dashi_pack || 0) + 1;
          return '天台传来欢呼！收获奇遇双倍小费 ×1 与秘制高汤 ×1！';
        }
      },
      {
        label: '在纸条背面画颗星星祝福他们',
        sub: '篮子里留下 ¥13 观星纪念零钱',
        cost: 0,
        apply: (data) => {
          data.balance = (data.balance || 0) + 13;
          return '吊篮再次拉上去前，他们悄悄塞进了 ¥13 观星小费！';
        }
      }
    ]
  },
  {
    id: 'late_thesis_tea',
    kicker: '街角小插曲 · 凌晨自习角',
    title: '文晏抱着厚厚一叠古籍线装书在门口打盹',
    desc: '凌晨两点半，文晏刚修完一页古籍注释，揉着脖子问：“店长，还有能让人瞬间提神的茶香或热食吗？”',
    choices: [
      {
        label: '免费递上一杯温热的茉莉柠檬茶试饮',
        sub: '文晏帮你写了条好评：获得「🪧 招客立牌 ×1」+「🍲 高汤 ×1」',
        cost: 0,
        apply: (data) => {
          data.activeBuffs.signboard = (data.activeBuffs.signboard || 0) + 1;
          data.activeBuffs.dashi_pack = (data.activeBuffs.dashi_pack || 0) + 1;
          return '文晏瞬间满血复活！替小店写了推荐便签（招客立牌×1、秘制高汤×1）！';
        }
      },
      {
        label: '陪聊两句古籍里的便利店趣事',
        sub: '文晏留下 ¥12 夜宵基金',
        cost: 0,
        apply: (data) => {
          data.balance = (data.balance || 0) + 12;
          return '聊完古人夜游集市的故事，文晏笑着留下 ¥12 茶资！';
        }
      }
    ]
  },
  {
    id: 'vinyl_listening_night',
    kicker: '街角小插曲 · 午夜试听角',
    title: '林木抱着便携黑胶唱机在门廊试放新修的爵士盘',
    desc: '轻柔的萨克斯声顺着夜风飘进便利店，路过的行人都放慢了脚步，林木笑着问要不要顺便借他两杯热饮招待听众。',
    choices: [
      {
        label: '赞助两杯试饮暖茶，一起开一场 10 分钟门廊音乐会',
        sub: '花费 ¥10，收获「🪧 招客立牌 ×2」+「🔔 幸运摇铃 ×1」',
        cost: 10,
        apply: (data) => {
          data.activeBuffs.signboard = (data.activeBuffs.signboard || 0) + 2;
          data.activeBuffs.lucky_bell = (data.activeBuffs.lucky_bell || 0) + 1;
          return '门廊爵士音乐会大受欢迎！街坊留下一堆好评（招客立牌×2、幸运摇铃×1）！';
        }
      },
      {
        label: '把店里灯光调成暖琥珀色一起静静听完',
        sub: '林木送来 ¥15 唱片试听谢礼',
        cost: 0,
        apply: (data) => {
          data.balance = (data.balance || 0) + 15;
          return '一曲终了，林木开心地留下了 ¥15 暖灯茶资！';
        }
      }
    ]
  },
  {
    id: 'laundry_warm_steam',
    kicker: '街角小插曲 · 烘干机暖风',
    title: '苏砚抱来一叠刚烘干的温暖擦手巾',
    desc: '外面夜风渐冷，苏砚顺路帮店里烘干了收银台小毛巾，还带来一包刚冲好的桂花蜜糖浆。',
    choices: [
      {
        label: '收下桂花蜜糖浆并请她吃一串热腾腾关东煮',
        sub: '获得「🍲 秘制高汤 ×2」+「🎁 暖光礼袋 ×1」',
        cost: 0,
        apply: (data) => {
          data.activeBuffs.dashi_pack = (data.activeBuffs.dashi_pack || 0) + 2;
          data.activeBuffs.gift_bag = (data.activeBuffs.gift_bag || 0) + 1;
          return '店里瞬间飘满桂花与高汤香气（秘制高汤×2、暖光礼袋×1）！';
        }
      },
      {
        label: '顺手回赠一张便利店集点卡',
        sub: '心情大好，获得 ¥14 街坊谢礼',
        cost: 0,
        apply: (data) => {
          data.balance = (data.balance || 0) + 14;
          return '苏砚笑眯眯地把集点卡收好，留下一份 ¥14 夜宵基金！';
        }
      }
    ]
  },
  {
    id: 'bookshop_blind_book',
    kicker: '街角小插曲 · 盲盒旧书角',
    title: '知夏提来一篮用牛皮纸包好的深夜盲盒旧书',
    desc: '每本旧书封皮上都写着一句手写推荐语，知夏问要不要摆在收银台旁边和夜归人交换故事。',
    choices: [
      {
        label: '赞助 ¥8 买下牛皮纸签条，设立「微光换书角」',
        sub: '花费 ¥8，获得「🎁 暖光礼袋 ×2」+「🔔 幸运摇铃 ×1」',
        cost: 8,
        apply: (data) => {
          data.activeBuffs.gift_bag = (data.activeBuffs.gift_bag || 0) + 2;
          data.activeBuffs.lucky_bell = (data.activeBuffs.lucky_bell || 0) + 1;
          return '换书角一晚就被翻热了！收获暖光礼袋×2 与 幸运摇铃×1！';
        }
      },
      {
        label: '挑一本诗集摆在柜台边免费供客人翻阅',
        sub: '获得 ¥16 书友打赏零钱',
        cost: 0,
        apply: (data) => {
          data.balance = (data.balance || 0) + 16;
          return '几位夜归读者边看诗边买夜宵，留下了 ¥16 暖心小费！';
        }
      }
    ]
  },
  {
    id: 'yoyo_cat_patrol',
    kicker: '街角小插曲 · 毛孩巡逻队',
    title: '三花猫柚柚带着团子在玻璃门外齐声合唱',
    desc: '外面飘着细雨，两只毛茸茸的小家伙并排蹲在屋檐下，用湿漉漉的大眼睛望着热食柜。',
    choices: [
      {
        label: '倒两小碟温热牛奶与碎小鱼干招待它们',
        sub: '毛孩带来好运：获得「🪧 招客立牌 ×1」+「🍲 秘制高汤 ×2」',
        cost: 0,
        apply: (data) => {
          data.activeBuffs.signboard = (data.activeBuffs.signboard || 0) + 1;
          data.activeBuffs.dashi_pack = (data.activeBuffs.dashi_pack || 0) + 2;
          return '路过的小姐姐拍下猫咪合照发到社区，小店人气大涨（招客立牌×1、秘制高汤×2）！';
        }
      },
      {
        label: '拿干毛巾帮它们轻轻擦干雨滴',
        sub: '柚柚叼来一枚亮晶晶的 ¥15 幸运硬币',
        cost: 0,
        apply: (data) => {
          data.balance = (data.balance || 0) + 15;
          return '柚柚呼噜呼噜蹭了蹭你，留下一枚 ¥15 街角幸运币！';
        }
      }
    ]
  },
  {
    id: 'theatre_midnight_order',
    kicker: '街角小插曲 · 剧场夜宵急单',
    title: '云舒跑来替剧场后台彩排团队订一箱夜宵',
    desc: '离明晚首演只剩最后一次联排，剧组大家又饿又困，云舒问能不能帮忙急配几份甜点与冰饮。',
    choices: [
      {
        label: '迅速打包一箱抹茶生乳卷与血橙苏打（花费 ¥8 礼盒费）',
        sub: '收获 ¥26 剧组团购款 +「🎁 暖光礼袋 ×1」',
        cost: 8,
        apply: (data) => {
          data.balance = (data.balance || 0) + 26;
          data.activeBuffs.gift_bag = (data.activeBuffs.gift_bag || 0) + 1;
          return '剧组全员大赞美味！实收 ¥26（净赚 ¥18），并附赠暖光礼袋 ×1！';
        }
      },
      {
        label: '免费送两支雪松助眠线香祝他们首演顺利',
        sub: '收获「🪧 招客立牌 ×2」+「🔔 幸运摇铃 ×1」',
        cost: 0,
        apply: (data) => {
          data.activeBuffs.signboard = (data.activeBuffs.signboard || 0) + 2;
          data.activeBuffs.lucky_bell = (data.activeBuffs.lucky_bell || 0) + 1;
          return '剧场散场观众纷纷按节目单推荐来打卡（招客立牌×2、幸运摇铃×1）！';
        }
      }
    ]
  },
  {
    id: 'tangyuan_newspaper',
    kicker: '街角小插曲 · 猫咪送报员',
    title: '银渐层汤圆叼着一份还带着墨香的街区晚报推门而入',
    desc: '晚报角落竟登了一篇《整座城市最温暖的 24H 街角微光》小短评，汤圆正得意地甩着尾巴等你夸奖。',
    choices: [
      {
        label: '把这篇报道剪下来贴在橱窗最显眼的位置',
        sub: '口碑大涨：获得「🍲 秘制高汤 ×2」+「🪧 招客立牌 ×1」',
        cost: 0,
        apply: (data) => {
          data.activeBuffs.dashi_pack = (data.activeBuffs.dashi_pack || 0) + 2;
          data.activeBuffs.signboard = (data.activeBuffs.signboard || 0) + 1;
          return '路过行人纷纷驻足阅读进店消费（秘制高汤×2、招客立牌×1）！';
        }
      },
      {
        label: '赏汤圆两块小鱼干并合拍一张掌柜纪念照',
        sub: '获得 ¥18 街坊读者打赏零钱',
        cost: 0,
        apply: (data) => {
          data.balance = (data.balance || 0) + 18;
          return '萌猫送报员的照片萌翻街坊群，收获 ¥18 暖心咖啡打赏！';
        }
      }
    ]
  },
  {
    id: 'radio_tape_delivery',
    kicker: '🎙️ 深夜突发 · 电台连线',
    title: '深夜电台现场连线',
    desc: '时雨带着便携麦克风推门进来，想录一段便利店热汤冒泡与风铃叮当的现场原声放进今晚直播！',
    choices: [
      {
        label: '配合摇响风铃并请他喝一杯热饮',
        sub: '电台听众慕名而来：获 🪧立牌×1 + 🍲高汤×2',
        cost: 0,
        apply: (data) => {
          data.activeBuffs.signboard = (data.activeBuffs.signboard || 0) + 1;
          data.activeBuffs.dashi_pack = (data.activeBuffs.dashi_pack || 0) + 2;
          return '节目播出后半条街的夜猫子都寻着热汤味来了（招客立牌×1、秘制高汤×2）！';
        }
      },
      {
        label: '送上店铺限定贴纸换取节目口播酬劳',
        sub: '立刻获得 ¥26 电台采风合作费',
        cost: 0,
        apply: (data) => {
          data.balance = (data.balance || 0) + 26;
          return '电台台长爽快结了 ¥26 采风合作费，便利店上了深夜热搜！';
        }
      }
    ]
  },
  {
    id: 'zhima_nap_rush',
    kicker: '🐾 深夜突发 · 店猫时光',
    title: '奶牛猫芝麻的暖绒巡检',
    desc: '黑白奶牛猫芝麻带着一众街坊熟客来门口晒暖气，圆滚滚地躺在垫子上翻肚皮卖萌。',
    choices: [
      {
        label: '添一把柴鱼小鱼干办一场“猫猫茶话会”',
        sub: '收获 🔔摇铃×2 + 🎁礼袋×1',
        cost: 0,
        apply: (data) => {
          data.activeBuffs.lucky_bell = (data.activeBuffs.lucky_bell || 0) + 2;
          data.activeBuffs.gift_bag = (data.activeBuffs.gift_bag || 0) + 1;
          return '街坊们一边撸猫一边囤满夜宵，留下满满好运（祈愿风铃×2、暖光礼袋×1）！';
        }
      },
      {
        label: '拍下芝麻的巡逻勋章照片印成明信片',
        sub: '街坊抢购明信片：获得 ¥22 零钱',
        cost: 0,
        apply: (data) => {
          data.balance = (data.balance || 0) + 22;
          return '芝麻限定明信片五分钟被抢空，轻松入账 ¥22 零钱！';
        }
      }
    ]
  },
  {
    id: 'hedgehog_errand',
    kicker: '街角小插曲 · 毛孩求助',
    title: '戴草帽的小刺猬豆包抱着撒了一地的糖炒栗子跑来求助',
    desc: '豆包圆溜溜的眼睛里满是着急，小背包的纸袋破了个洞，几颗热乎乎的栗子滚到了便利店玻璃门边。',
    choices: [
      {
        label: '递给它一只结实的暖光手提袋重新打包',
        sub: '豆包开心地回赠「🎁 暖光礼袋 ×2」+「🍲 秘制高汤 ×1」',
        cost: 0,
        apply: (data) => {
          data.activeBuffs.gift_bag = (data.activeBuffs.gift_bag || 0) + 2;
          data.activeBuffs.dashi_pack = (data.activeBuffs.dashi_pack || 0) + 1;
          return '豆包郑重地鞠了一躬，把一袋幸运补给留在了柜台上（暖光礼袋×2、秘制高汤×1）！';
        }
      },
      {
        label: '帮它把多出来的热栗子做成试吃盘招待客人',
        sub: '香气扑鼻：接下来 2 单小费翻倍 + 立即 +¥10',
        cost: 0,
        apply: (data) => {
          data.balance = (data.balance || 0) + 10;
          data.activeBuffs.event_double_tip = (data.activeBuffs.event_double_tip || 0) + 2;
          return '热栗子香飘满半条街，豆包领了 ¥10 零花钱，接下来 2 单还能享双倍小费！';
        }
      }
    ]
  },
  {
    id: 'open_air_cinema',
    kicker: '街角小插曲 · 胶片夜场',
    title: '乔木在便利店侧墙挂起了一块白色露天电影幕布',
    desc: '老式胶片机哒哒转起来，路过的街坊们纷纷端着饮料停下脚步，乔木笑着冲你眨眨眼：“店长，要不要一起做个电影散场小摊？”',
    choices: [
      {
        label: '端出热玉米杯与蜜瓜苏打做联名观影套餐',
        sub: '影迷好评如潮，立即 +¥18 联名营业额',
        cost: 0,
        apply: (data) => {
          data.balance = (data.balance || 0) + 18;
          return '露天电影座无虚席，烤玉米与气泡水瞬间售罄，净赚 ¥18 零钱！';
        }
      },
      {
        label: '免费给观影街坊发几张微光手写明信片',
        sub: '街区口碑飙升：获得「🪧 招客立牌 ×1」+ 接下来 3 单每单 +¥4',
        cost: 0,
        apply: (data) => {
          data.activeBuffs.signboard = (data.activeBuffs.signboard || 0) + 1;
          data.activeBuffs.event_tip_bonus = (data.activeBuffs.event_tip_bonus || 0) + 3;
          return '电影散场后大家全涌进了便利店（招客立牌×1、接下来 3 单口碑 +¥4）！';
        }
      }
    ]
  },
  {
    id: 'midnight_bakery_warmth',
    kicker: '街角小插曲 · 余温试吃',
    title: '隔壁烘焙坊送来刚出炉的边角酥皮',
    desc: '巷口老面包师收摊前端来一盘还冒热气的焦糖可颂边角，说放在你柜台给夜班客当免费试吃最合适。',
    choices: [
      {
        label: '摆在收银台旁请下一波客人免费品尝',
        sub: '暖心口碑扩散：接下来 3 单每单额外 +¥4 小费',
        cost: 0,
        apply: (data) => {
          data.activeBuffs.event_tip_bonus = (data.activeBuffs.event_tip_bonus || 0) + 3;
          return '焦糖黄油香气溢满整间小店，接下来 3 单客人都会开心地额外留下 +¥4 小费！';
        }
      },
      {
        label: '回赠两杯热茶并收下烘焙联名券',
        sub: '立刻获得 ¥20 联名合作分红',
        cost: 0,
        apply: (data) => {
          data.balance = (data.balance || 0) + 20;
          return '老面包师高兴地结了 ¥20 联名券分红，还约好明天再送热司康！';
        }
      }
    ]
  },
  {
    id: 'florist_closing_bouquet',
    kicker: '街角小插曲 · 晚安花束',
    title: '花店打烊前送来一捧临期洋桔梗',
    desc: '花店女孩抱着一束微润露水的香槟洋桔梗推门进来，想寄放在便利店橱窗陪夜行客过今晚。',
    choices: [
      {
        label: '插进橱窗玻璃瓶并点亮暖灯',
        sub: '花香引客：获 🪧招客立牌×1 + 🔔祈愿风铃×1',
        cost: 0,
        apply: (data) => {
          data.activeBuffs.signboard = (data.activeBuffs.signboard || 0) + 1;
          data.activeBuffs.lucky_bell = (data.activeBuffs.lucky_bell || 0) + 1;
          return '橱窗瞬间像电影剧照一样温柔，收获招客立牌×1 与祈愿风铃×1！';
        }
      },
      {
        label: '包成迷你胸花随单赠送赚取花艺分成',
        sub: '立刻获得 ¥24 零钱收入',
        cost: 0,
        apply: (data) => {
          data.balance = (data.balance || 0) + 24;
          return '迷你晚安胸花大受欢迎，花店女孩爽快分给你 ¥24 零钱！';
        }
      }
    ]
  },
  {
    id: 'courier_soup_groupbuy',
    kicker: '街角小插曲 · 骑手拼单',
    title: '凌晨快递站长带队顺路来买热汤',
    desc: '刚分拣完夜班包裹的几名骑手停在门外，想拼单买一锅冒着白气的关东煮热汤暖暖手。',
    choices: [
      {
        label: '现熬秘制高汤免费多加两勺萝卜',
        sub: '骑手群口口相传：获 🍲高汤×2 + 🎁礼袋×1',
        cost: 0,
        apply: (data) => {
          data.activeBuffs.dashi_pack = (data.activeBuffs.dashi_pack || 0) + 2;
          data.activeBuffs.gift_bag = (data.activeBuffs.gift_bag || 0) + 1;
          return '骑手们在群里疯狂安利你家热汤，收获秘制高汤×2 与暖光礼袋×1！';
        }
      },
      {
        label: '火速打包整箱热汤按团购价结算',
        sub: '立刻入账 ¥28 团购货款',
        cost: 0,
        apply: (data) => {
          data.balance = (data.balance || 0) + 28;
          return '整箱热汤稳稳放进保温箱，零钱盒立刻进账 ¥28！';
        }
      }
    ]
  },
  {
    id: 'vinyl_rain_session',
    kicker: '街角小插曲 · 黑胶试听',
    title: '老唱片店主借放一张雨夜绝版黑胶',
    desc: '隔壁唱片店老板趁雨歇拿来一张 1994 年的萨克斯黑胶，问能不能借你的小音箱试播半小时。',
    choices: [
      {
        label: '调暗吊灯开启一场深夜黑胶小沙龙',
        sub: '氛围拉满：下一单结账小费翻倍',
        cost: 0,
        apply: (data) => {
          data.activeBuffs.event_double_tip = (data.activeBuffs.event_double_tip || 0) + 1;
          return '低沉萨克斯伴着窗外微光流淌，下一单结账将触发双倍小费惊喜！';
        }
      },
      {
        label: '帮他代售两张限量卡带赚取寄售佣金',
        sub: '立刻获得 ¥26 寄售佣金',
        cost: 0,
        apply: (data) => {
          data.balance = (data.balance || 0) + 26;
          return '路过的音乐生一眼相中了两张限量卡带，轻松进账 ¥26 佣金！';
        }
      }
    ]
  },
  {
    id: 'bakery_oven_aroma',
    kicker: '街角小插曲 · 烘焙香气',
    title: '凌晨黄油可颂刚出炉，香气飘出半条街',
    desc: '深夜电烤箱发出清脆“叮”的一声，焦糖黄油香顺着门缝溜进微凉的夜风里。',
    choices: [
      {
        label: '在橱窗贴上手写“刚出炉”小纸条招客',
        sub: '免费触发：获得 1 张招客立牌 Buff',
        cost: 0,
        apply: (data) => {
          data.activeBuffs.signboard = (data.activeBuffs.signboard || 0) + 1;
          return '暖黄橱窗贴上手写纸条，街角夜行人闻香而来，招客立牌 +1！';
        }
      },
      {
        label: '切好试吃盘招待刚路过的环卫大叔',
        sub: '暖心回馈：大叔送来 1 份秘制高汤料包',
        cost: 0,
        apply: (data) => {
          data.activeBuffs.dashi_pack = (data.activeBuffs.dashi_pack || 0) + 1;
          return '大叔笑着夸赞黄油可颂真香，回赠了一包自家熬制的昆布高汤！';
        }
      }
    ]
  },
  {
    id: 'stray_kitten_shelter',
    kicker: '街角小插曲 · 躲雨奶猫',
    title: '屋檐下缩着一只沾满露水的小橘猫',
    desc: '它贴着暖气玻璃门悄悄打量店里的芝麻和团子，尾巴尖湿漉漉的。',
    choices: [
      {
        label: '温一小碟北海道鲜奶端到门边（¥6）',
        sub: '花 ¥6 换来整夜好运：祈愿风铃 +1 且下笔双倍小费',
        cost: 6,
        apply: (data) => {
          data.balance = Math.max(0, (data.balance || 0) - 6);
          data.activeBuffs.lucky_bell = (data.activeBuffs.lucky_bell || 0) + 1;
          data.activeBuffs.event_double_tip = (data.activeBuffs.event_double_tip || 0) + 1;
          return '小橘猫喝完奶蹭了蹭门框，路人拍下暖心一幕，祈愿风铃 +1 且下笔小费翻倍！';
        }
      },
      {
        label: '垫上干净纸箱帮它挡风避露',
        sub: '爱心善举：获赠路过爱猫客人 ¥18 投喂赞助',
        cost: 0,
        apply: (data) => {
          data.balance = (data.balance || 0) + 18;
          return '一位爱猫姑娘见状感动不已，往罐子里放了 ¥18 猫粮基金！';
        }
      }
    ]
  },
  {
    id: 'midnight_radio_request',
    kicker: '街角小插曲 · 午夜点歌',
    title: '城市午夜电台读到了你店里的匿名来信',
    desc: '收音机里主持人温柔念出“老街口那家亮着暖灯的 24H 便利店，谢谢你接住每个晚归的人”。',
    choices: [
      {
        label: '顺势开启 2 单“电台听友专属高峰”',
        sub: '迎客热潮：获得 1 枚暖光礼袋并吸引听友光临',
        cost: 0,
        apply: (data) => {
          data.activeBuffs.gift_bag = (data.activeBuffs.gift_bag || 0) + 1;
          return '不少电台听友循着暖灯找上门，你备好了 1 份暖光礼袋迎接他们！';
        }
      },
      {
        label: '把电台纪念明信片装裱在柜台前',
        sub: '打卡热潮：听友合影留念并送上 ¥28 纪念打赏',
        cost: 0,
        apply: (data) => {
          data.balance = (data.balance || 0) + 28;
          return '装裱好的明信片成了新晋街角打卡点，收获 ¥28 暖心打赏！';
        }
      }
    ]
  },
  {
    id: 'lantern_festival_walk',
    kicker: '街角小插曲 · 提灯夜行',
    title: '街坊手工社提着纸灯笼路过店门',
    desc: '五六个邻居提着自制和纸灯笼散步，暖橙光晕把便利店门口照得像画一样。',
    choices: [
      {
        label: '借一盏纸灯笼挂在店门暖帘旁',
        sub: '花 ¥8 买下灯笼：永久增加好口碑，获得招客立牌 +1 与礼袋 +1',
        cost: 8,
        apply: (data) => {
          data.balance = Math.max(0, (data.balance || 0) - 8);
          data.activeBuffs.signboard = (data.activeBuffs.signboard || 0) + 1;
          data.activeBuffs.gift_bag = (data.activeBuffs.gift_bag || 0) + 1;
          return '纸灯笼在晚风里轻轻摇曳，招客立牌 +1、暖光礼袋 +1！';
        }
      },
      {
        label: '热心帮大家拍一张暖光合影',
        sub: '免费收获 ¥22 街坊谢礼',
        cost: 0,
        apply: (data) => {
          data.balance = (data.balance || 0) + 22;
          return '大家拿到照片开心极了，顺手买了些夜宵并留下 ¥22 谢礼！';
        }
      }
    ]
  }
];

// ============================================================================
// 📮 街角信箱 · 8 封可回信的邻居手写来信 (v11 新增互动系统)
// ============================================================================

export const MAILBOX_LETTERS = [
  {
    id: 'mail_welcome',
    from: '老街居委会 · 阿满婆婆',
    avatar: '🌼',
    title: '致新亮灯的 24H 街角店长',
    unlockDesc: '开店即可阅读',
    check: () => true,
    body: '孩子，听说巷口这间铺子终于重新亮起 24 小时暖灯啦！整条街夜归的年轻人、赶早班的师傅和爱溜达的小猫小狗，以后都有落脚地儿了。开张头几天要是忙不过来，记得常去进货补给备点好物呀。',
    replies: [
      {
        label: '回信：谢谢婆婆！随时欢迎来歇脚喝茶',
        rewardText: '+¥12 零钱',
        apply: (data) => {
          data.balance = (data.balance || 0) + 12;
          return '阿满婆婆收到回信开心极了，顺手托人送来 ¥12 开张红包！';
        }
      },
      {
        label: '回信：我会把门口招客立牌擦得亮亮的',
        rewardText: '🪧 招客立牌 ×1 + ¥6',
        apply: (data) => {
          data.balance = (data.balance || 0) + 6;
          data.activeBuffs.signboard = (data.activeBuffs.signboard || 0) + 1;
          return '婆婆夸你有干劲！获赠 ¥6 零钱与「🪧 招客立牌 ×1」！';
        }
      }
    ]
  },
  {
    id: 'mail_linchuan',
    from: '前端工程师 · 林川',
    avatar: '💻',
    title: '关于凌晨两点的热关东煮感谢信',
    unlockDesc: '累计接待 2 位客人后投递',
    check: (d) => (d.servedCount || 0) >= 2,
    body: '店长你好！前几天发完版本走出写字楼，差点以为整座城市都睡着了，幸好拐过街角看见你们家玻璃窗还亮着。我正和建筑系的齐远琢磨着把你家小店画进独立游戏里，你更希望彩蛋里加点什么？',
    replies: [
      {
        label: '回信：一定要加会咕嘟冒泡的关东煮铜锅！',
        rewardText: '🍲 秘制高汤 ×2',
        apply: (data) => {
          data.activeBuffs.dashi_pack = (data.activeBuffs.dashi_pack || 0) + 2;
          return '林川秒回“收到！马上写进代码”，并赞助了 2 份秘制高汤 (+30%)！';
        }
      },
      {
        label: '回信：把热敏纸小票的温柔金句也写进去吧',
        rewardText: '+¥15 零钱',
        apply: (data) => {
          data.balance = (data.balance || 0) + 15;
          return '林川直呼灵感爆棚，先预付了 ¥15 宵夜储值金！';
        }
      }
    ]
  },
  {
    id: 'mail_pets',
    from: '街角毛孩同盟 · 团子/花卷/冰糖',
    avatar: '🐾',
    title: '一封盖着三枚梅花肉垫印的来信',
    unlockDesc: '邂逅团子、花卷、墨墨或冰糖任意 1 位后投递',
    check: (d) => ['tuanzi', 'huajuan', 'momo', 'bingtang'].some((id) => Boolean(d.metCustomers?.[id])),
    body: '信封上沾着几根橘色与雪白的绒毛，里面是阿满婆婆代笔的留言：“三只毛孩子郑重宣布，你家便利店正式当选本年度街区五星级零食补给站！请店长继续保持低温柴鱼小鱼干与温鲜奶的稳定供应！”',
    replies: [
      {
        label: '回信：保证冷柜最下层永远留给毛孩子们！',
        rewardText: '🎁 暖光礼袋 ×2 + ¥8',
        apply: (data) => {
          data.balance = (data.balance || 0) + 8;
          data.activeBuffs.gift_bag = (data.activeBuffs.gift_bag || 0) + 2;
          return '毛孩主人们笑着送来 ¥8 零钱与 2 只定制暖光礼袋！';
        }
      },
      {
        label: '回信：欢迎带更多四条腿新朋友来串门',
        rewardText: '🪧 招客立牌 ×2',
        apply: (data) => {
          data.activeBuffs.signboard = (data.activeBuffs.signboard || 0) + 2;
          return '花卷和冰糖开心汪汪叫，替你招揽来更多新朋友（招客立牌 +2）！';
        }
      }
    ]
  },
  {
    id: 'mail_1998',
    from: '月光邮差 · 白羽',
    avatar: '🚲',
    title: '一枚盖着 1998 年旧邮戳的明信片',
    unlockDesc: '累计营业额达到 ¥80 后投递',
    check: (d) => (d.totalRevenue || 0) >= 80,
    body: '亲爱的店长：今晚骑车经过你的橱窗，车筐里那叠沉睡已久的旧信全都微微发起了光。谢谢你总在夜深时留着一盏不刺眼的灯，让迷路的时间旅人与邮差都能顺利找到方向。',
    replies: [
      {
        label: '回信：柜台永远为夜行邮差留一杯热柚子茶',
        rewardText: '🎐 祈愿风铃 ×2 + ¥10',
        apply: (data) => {
          data.balance = (data.balance || 0) + 10;
          data.activeBuffs.lucky_bell = (data.activeBuffs.lucky_bell || 0) + 2;
          return '白羽在门把手上挂了一串祈愿铜风铃（×2）并留下 ¥10 茶资！';
        }
      },
      {
        label: '回信：愿每一封迟到的心意都能平安抵达',
        rewardText: '+¥20 零钱',
        apply: (data) => {
          data.balance = (data.balance || 0) + 20;
          return '信封夹层里滑出一枚亮晶晶的月光纪念币，折现 +¥20！';
        }
      }
    ]
  },
  {
    id: 'mail_vinyl',
    from: '唱片行掌柜 · 黑胶叔',
    avatar: '💿',
    title: '关于《街角24H》限量黑胶试听邀请',
    unlockDesc: '发现 2 组黄金套餐或邂逅 8 位客人后投递',
    check: (d) => (d.discoveredCombos || []).length >= 2 || Object.keys(d.metCustomers || {}).length >= 8,
    body: '小老板，阿哲的吉他小样配晚晚的封面已经压出母盘啦！音色比我想象的还要温润。我想挑个雨夜，借你家便利店屋檐办一场十人限定试听会，顺便点几份你拿手的黄金套餐！',
    replies: [
      {
        label: '回信：太棒了！我把店里最拿手的套餐全备齐',
        rewardText: '🍲 高汤 ×2 + 双倍小费 ×1',
        apply: (data) => {
          data.activeBuffs.dashi_pack = (data.activeBuffs.dashi_pack || 0) + 2;
          data.activeBuffs.event_double_tip = (data.activeBuffs.event_double_tip || 0) + 1;
          return '黑胶叔大赞够义气！获得秘制高汤×2，且下一单小费翻倍！';
        }
      },
      {
        label: '回信：给我留一张编号 01 的签名黑胶就行',
        rewardText: '+¥22 零钱',
        apply: (data) => {
          data.balance = (data.balance || 0) + 22;
          return '黑胶叔爽快答应，还提前付了 ¥22 试听会茶点定金！';
        }
      }
    ]
  },
  {
    id: 'mail_jiangtang',
    from: '美食探店博主 · 姜糖',
    avatar: '📸',
    title: '《街角24H》探店特辑冲上同城热榜啦！',
    unlockDesc: '完成 1 次「⚡ 三连单挑战」或累计接待 10 位客人后投递',
    check: (d) => (d.rushWins || 0) >= 1 || (d.servedCount || 0) >= 10,
    body: '店长快看！我写的那篇深夜便利店探店图文评论区全在求地址，好多读者说隔着屏幕都被你的热食和冰饮治愈了！下一期我想拍「三连单高峰挑战」特辑，店长准备好接单了吗？',
    replies: [
      {
        label: '回信：随时欢迎！三连单高峰稳稳接住',
        rewardText: '📸 爆款双倍小费 ×2',
        apply: (data) => {
          data.activeBuffs.viral_double = (data.activeBuffs.viral_double || 0) + 2;
          return '姜糖立刻置顶推荐！接下来 2 位客人结账将享爆款双倍小费！';
        }
      },
      {
        label: '回信：替我谢谢大家，欢迎慢慢来逛',
        rewardText: '+¥25 零钱',
        apply: (data) => {
          data.balance = (data.balance || 0) + 25;
          return '热情粉丝们托姜糖转交了 ¥25 深夜咖啡应援金！';
        }
      }
    ]
  },
  {
    id: 'mail_xingzhu',
    from: '星筑师 · 阿岚',
    avatar: '✨',
    title: '老街屋檐灯光巡检备忘录',
    unlockDesc: '购置 2 项永久装潢或累计营业额达到 ¥250 后投递',
    check: (d) => (d.ownedUpgrades || []).length >= 2 || (d.totalRevenue || 0) >= 250,
    body: '昨晚顺手帮你把屋檐电路重新加固了一遍。你这家小店越装潢越有味道，连巷尾那排旧路灯都跟着暖和了不少。如果哪天装上星光投影灯，记得叫我来拍一张延时摄影！',
    replies: [
      {
        label: '回信：一言为定！到时候请你吃招牌热锅',
        rewardText: '+¥26 零钱',
        apply: (data) => {
          data.balance = (data.balance || 0) + 26;
          return '阿岚笑着留下 ¥26 招牌热锅预付款，约好星光夜再见！';
        }
      },
      {
        label: '回信：多亏你帮忙，今晚也来点新客流吧',
        rewardText: '🪧 招客立牌 ×2 + 🎐 风铃 ×1',
        apply: (data) => {
          data.activeBuffs.signboard = (data.activeBuffs.signboard || 0) + 2;
          data.activeBuffs.lucky_bell = (data.activeBuffs.lucky_bell || 0) + 1;
          return '阿岚把招牌调得格外醒目！获得招客立牌×2 与祈愿风铃×1！';
        }
      }
    ]
  },
  {
    id: 'mail_shiguang',
    from: '守夜老人 · 萤火婆婆',
    avatar: '🏮',
    title: '致认真回复每一封来信的守灯人',
    unlockDesc: '累计回复 3 封信箱来信或邂逅 15 位客人后投递',
    check: (d) => (d.repliedLetters || []).length >= 3 || Object.keys(d.metCustomers || {}).length >= 15,
    body: '孩子，你一笔一划写下的回信，像一粒粒落在夜色里的萤火，把整条街不相识的邻居们悄悄连在了一起。愿这盏 24H 暖灯长明，愿你自己在照亮别人的同时，也总被生活温柔相待。',
    replies: [
      {
        label: '回信：谢谢婆婆，我会一直守好这盏暖灯',
        rewardText: '+¥35 零钱 + 双倍小费 ×1',
        apply: (data) => {
          data.balance = (data.balance || 0) + 35;
          data.activeBuffs.event_double_tip = (data.activeBuffs.event_double_tip || 0) + 1;
          return '萤火婆婆留下 ¥35 暖心厚礼，并为你点亮下一单双倍小费祝福！';
        }
      },
      {
        label: '回信：也祝整条街的每位夜归人都有好梦',
        rewardText: '全套补给大礼包 ×1',
        apply: (data) => {
          data.activeBuffs.signboard = (data.activeBuffs.signboard || 0) + 1;
          data.activeBuffs.dashi_pack = (data.activeBuffs.dashi_pack || 0) + 2;
          data.activeBuffs.gift_bag = (data.activeBuffs.gift_bag || 0) + 2;
          data.activeBuffs.lucky_bell = (data.activeBuffs.lucky_bell || 0) + 1;
          return '萤火光影在门口流转——获得招客立牌、秘制高汤×2、暖光礼袋×2与祈愿风铃大礼包！';
        }
      }
    ]
  },
  {
    id: 'mail_shiyue',
    from: '屋顶观星少女 · 拾月',
    avatar: '🔭',
    title: '一幅画在牛皮纸背面的猎户座星图',
    unlockDesc: '邂逅拾月或集齐 4 枚扭蛋挂件后投递',
    check: (d) => Boolean(d.metCustomers?.shiyue) || (d.collectedCharms || []).length >= 4,
    body: '店长你好呀！前晚在天台吹风时，突然看见你们便利店屋檐下的灯火亮得像地面上的小星座。文晏帮我认出了几颗古星宿，我把它们一起画进了这张牛皮纸星图里送给你！',
    replies: [
      {
        label: '回信：谢谢拾月！屋檐暖灯随时欢迎观星队',
        rewardText: '+¥28 零钱 + 双倍小费 ×1',
        apply: (data) => {
          data.balance = (data.balance || 0) + 28;
          data.activeBuffs.event_double_tip = (data.activeBuffs.event_double_tip || 0) + 1;
          return '拾月开心地留下一枚观星纪念币（+¥28），并点亮下一单双倍小费！';
        }
      },
      {
        label: '回信：下次带陆星河和文晏一起来吃提拉米苏',
        rewardText: '🍲 高汤 ×2 + 🎐 风铃 ×2',
        apply: (data) => {
          data.activeBuffs.dashi_pack = (data.activeBuffs.dashi_pack || 0) + 2;
          data.activeBuffs.lucky_bell = (data.activeBuffs.lucky_bell || 0) + 2;
          return '观星三人组立刻预约宵夜！获得秘制高汤×2 与祈愿风铃×2！';
        }
      }
    ]
  },
  {
    id: 'mail_qinglan',
    from: '民俗画师 · 青岚',
    avatar: '🎐',
    title: '《老街二十四节气》折扇上的便利店角落',
    unlockDesc: '购置 5 项永久装潢或邂逅青岚后投递',
    check: (d) => Boolean(d.metCustomers?.qinglan) || (d.ownedUpgrades || []).length >= 5,
    body: '掌柜安好！这几日我沿着老街一路写生，发觉你家店窗台的绿植、屋檐灯笼与玻璃风铃最得烟火神韵。我特意在宣纸折扇的「立冬」一角，画上了亮着暖光的 24H 小店。',
    replies: [
      {
        label: '回信：能被画进百景图太荣幸啦！',
        rewardText: '+¥30 零钱',
        apply: (data) => {
          data.balance = (data.balance || 0) + 30;
          return '青岚托人送来装裱好的小店水墨明信片与 ¥30 润笔谢礼！';
        }
      },
      {
        label: '回信：欢迎常来窗边喝茉莉柠檬茶写生',
        rewardText: '🪧 立牌 ×2 + 🎁 礼袋 ×2',
        apply: (data) => {
          data.activeBuffs.signboard = (data.activeBuffs.signboard || 0) + 2;
          data.activeBuffs.gift_bag = (data.activeBuffs.gift_bag || 0) + 2;
          return '青岚把写生画夹摆在门口引来不少游人（招客立牌×2、暖光礼袋×2）！';
        }
      }
    ]
  },
  {
    id: 'letter_linmu',
    from: '林木 · 旧唱片店黑胶修复师',
    avatar: '💿',
    title: '《街角微光 24H》午夜黑胶精选单',
    unlockDesc: '邂逅林木或累计接待 25 位顾客后投递',
    check: (d) => Boolean(d.metCustomers?.linmu) || (d.servedCount || 0) >= 25,
    body: '店长好！昨晚把店里门铃声与雨滴敲窗的采样混进了一张私藏测试盘，听起来比任何白噪音都要安心。随信附上一张手写歌单，愿你的收银台永远有好歌相伴。',
    replies: [
      {
        label: '回信：太酷了，等我装好黑胶点唱机一起听！',
        rewardText: '+¥32 零钱',
        apply: (data) => {
          data.balance = (data.balance || 0) + 32;
          return '林木送来一张亲签黑胶内页与 ¥32 深夜茶资！';
        }
      },
      {
        label: '回信：下次来请你喝桂花冷萃配黑松露串',
        rewardText: '🔔 摇铃 ×2 + 🍲 高汤 ×2',
        apply: (data) => {
          data.activeBuffs.lucky_bell = (data.activeBuffs.lucky_bell || 0) + 2;
          data.activeBuffs.dashi_pack = (data.activeBuffs.dashi_pack || 0) + 2;
          return '林木替你在唱片店张贴了便利店推荐卡（幸运摇铃×2、秘制高汤×2）！';
        }
      }
    ]
  },
  {
    id: 'letter_postman',
    from: '星夜邮差 · 午夜邮路',
    avatar: '📮',
    title: '第 0 号未寄明信片 · 致永远亮灯的人',
    unlockDesc: '邂逅星夜邮差或累计营业额达到 ¥1500 后投递',
    check: (d) => Boolean(d.metCustomers?.starlight_postman) || (d.totalRevenue || 0) >= 1500,
    body: '见字如晤：我走过七座城市的午夜邮路，收过无数人写给未来的信。唯独这一张没有贴地址的明信片，风一吹就落在了你的铜信箱里——大概是因为，你就是整座城市最值得被寄托微光的人。',
    replies: [
      {
        label: '回信：这盏灯会一直为你和夜归人留着',
        rewardText: '+¥45 星夜邮资',
        apply: (data) => {
          data.balance = (data.balance || 0) + 45;
          return '星夜邮差在信箱里留下一枚镀金星辰邮票与 ¥45 谢礼！';
        }
      },
      {
        label: '回信：请把祝福带给每一位还在赶路的旅人',
        rewardText: '🪧 立牌 ×2 + 🔔 摇铃 ×2',
        apply: (data) => {
          data.activeBuffs.signboard = (data.activeBuffs.signboard || 0) + 2;
          data.activeBuffs.lucky_bell = (data.activeBuffs.lucky_bell || 0) + 2;
          return '邮差沿着夜路洒下星光请柬（招客立牌×2、幸运摇铃×2）！';
        }
      }
    ]
  },
  {
    id: 'letter_zhixia',
    from: '知夏 · 24H 旧书店',
    avatar: '📖',
    title: '夹在旧诗集里的微光便利店小票',
    unlockDesc: '邂逅知夏或累计接待 30 位顾客后投递',
    check: (d) => Boolean(d.metCustomers?.zhixia) || (d.servedCount || 0) >= 30,
    body: '店长晚安！整理旧书架时翻出一本 2019 年的诗集，里面夹着一张泛黄的关东煮热敏小票，背面写着“谢谢这碗热汤让我撑过最难的冬夜”。我把这句温柔抄寄给你。',
    replies: [
      {
        label: '回信：谢谢你替我们记住这段温暖故事',
        rewardText: '+¥36 零钱',
        apply: (data) => {
          data.balance = (data.balance || 0) + 36;
          return '知夏寄来一枚压花银杏书签与 ¥36 书友茶资！';
        }
      },
      {
        label: '回信：欢迎把旧书店的书友都介绍来吃夜宵',
        rewardText: '🪧 立牌 ×2 + 🎁 礼袋 ×2',
        apply: (data) => {
          data.activeBuffs.signboard = (data.activeBuffs.signboard || 0) + 2;
          data.activeBuffs.gift_bag = (data.activeBuffs.gift_bag || 0) + 2;
          return '知夏在旧书店门口挂上了联名推荐卡（招客立牌×2、暖光礼袋×2）！';
        }
      }
    ]
  },
  {
    id: 'letter_clockmaker',
    from: '钟表匠老吴 · 时光维修铺',
    avatar: '⏳',
    title: '致永不停摆的街角守夜人',
    unlockDesc: '邂逅钟表匠老吴或累计营业额达到 ¥2500 后投递',
    check: (d) => Boolean(d.metCustomers?.clockmaker_wu) || (d.totalRevenue || 0) >= 2500,
    body: '掌柜展信佳：我一生修过上千块怀表，却最佩服你这间 24H 不眠小店——不必上发条，也能让疲惫的城市在深夜重新找回心跳。特赠一枚金齿轮券，愿你岁岁平安。',
    replies: [
      {
        label: '回信：愿老吴修好每一块承载思念的怀表',
        rewardText: '+¥50 守时重谢',
        apply: (data) => {
          data.balance = (data.balance || 0) + 50;
          return '老吴托人送来一块迷你黄铜台钟与 ¥50 珍藏谢礼！';
        }
      },
      {
        label: '回信：今晚给你留一锅最滚烫的和牛寿喜烧',
        rewardText: '🔔 摇铃 ×3 + 🍲 高汤 ×2',
        apply: (data) => {
          data.activeBuffs.lucky_bell = (data.activeBuffs.lucky_bell || 0) + 3;
          data.activeBuffs.dashi_pack = (data.activeBuffs.dashi_pack || 0) + 2;
          return '老吴笑得合不拢嘴，回赠了幸运摇铃×3 与 秘制高汤×2！';
        }
      }
    ]
  },
  {
    id: 'letter_qingshan',
    from: '青山 · 远洋气象观测船',
    avatar: '🌊',
    title: '寄自北纬 31° 海面的晴空明信片',
    unlockDesc: '邂逅青山或拆开 1 次满5单营业礼盒后投递',
    check: (d) => Boolean(d.metCustomers?.qingshan) || (d.milestonesClaimed || 0) >= 1,
    body: '店长你好！这次出海遇上了难得一见的粉色朝霞，我立刻拍下来洗成明信片寄回港口。谢谢每次靠岸凌晨都有你那碗热气腾腾的黑松露滑蛋盖饭等着我。',
    replies: [
      {
        label: '回信：祝航程风平浪静，归港随时留热饭',
        rewardText: '+¥40 航海茶资',
        apply: (data) => {
          data.balance = (data.balance || 0) + 40;
          return '青山托港口邮差送来一枚贝壳书签与 ¥40 暖心茶资！';
        }
      },
      {
        label: '回信：下次带更多海面云朵照片贴在店里吧',
        rewardText: '🍲 高汤 ×2 + 🎁 礼袋 ×2',
        apply: (data) => {
          data.activeBuffs.dashi_pack = (data.activeBuffs.dashi_pack || 0) + 2;
          data.activeBuffs.gift_bag = (data.activeBuffs.gift_bag || 0) + 2;
          return '观测船队友们纷纷预约靠岸夜宵（秘制高汤×2、暖光礼袋×2）！';
        }
      }
    ]
  },
  {
    id: 'letter_lantern_keeper',
    from: '提灯人·墨白 · 老城长巷',
    avatar: '🏮',
    title: '致永不熄灭的街角守灯掌柜',
    unlockDesc: '邂逅提灯人·墨白或累计营业额达到 ¥3200 后投递',
    check: (d) => Boolean(d.metCustomers?.lantern_keeper) || (d.totalRevenue || 0) >= 3200,
    body: '掌柜展信安好：今夜我在钟楼顶俯瞰整座城市，发现巷口那盏 24H 微光比星河还要柔和。谢谢你把无数萍水相逢的夜归人，都酿成了这座城最暖的故事。',
    replies: [
      {
        label: '回信：愿提灯人步履所至皆有温柔回响',
        rewardText: '+¥55 琥珀灯礼',
        apply: (data) => {
          data.balance = (data.balance || 0) + 55;
          return '门楣上多了一缕暖金流光与 ¥55 提灯人珍藏厚礼！';
        }
      },
      {
        label: '回信：今晚备好蟹黄御膳等你巡巷归来',
        rewardText: '🪧 立牌 ×2 + 🔔 摇铃 ×3',
        apply: (data) => {
          data.activeBuffs.signboard = (data.activeBuffs.signboard || 0) + 2;
          data.activeBuffs.lucky_bell = (data.activeBuffs.lucky_bell || 0) + 3;
          return '提灯人沿巷洒下星光请柬（招客立牌×2、幸运摇铃×3）！';
        }
      }
    ]
  },
  {
    id: 'letter_shiyu',
    from: '时雨（深夜电台剪辑师）',
    avatar: '🎙️',
    title: '《街角微光》特别篇听众来信合集',
    unlockDesc: '邂逅深夜电台剪辑师时雨后投递',
    check: (d) => Boolean(d.metCustomers?.shiyu),
    body: '掌柜你好！昨晚把你在柜台煮柚子拉面和摇风铃的声音剪进节目后，后台收到了三百多条暖心留言。附上一张节目听众众筹的小额夜宵券，祝小店灯火长明！',
    replies: [
      {
        label: '回信：谢谢大家，随时欢迎来喝热汤',
        rewardText: '¥36 零钱 + 🍲 高汤 ×2',
        apply: (data) => {
          data.balance = (data.balance || 0) + 36;
          data.activeBuffs.dashi_pack = (data.activeBuffs.dashi_pack || 0) + 2;
          return '收下听众们的 ¥36 夜宵心意与 2 份秘制高汤！';
        }
      },
      {
        label: '回信：下期节目留一碗特推拉面给你',
        rewardText: '🪧 立牌 ×2 + 🎁 礼袋 ×2',
        apply: (data) => {
          data.activeBuffs.signboard = (data.activeBuffs.signboard || 0) + 2;
          data.activeBuffs.gift_bag = (data.activeBuffs.gift_bag || 0) + 2;
          return '电台粉丝自发来打卡支持（招客立牌×2、暖光礼袋×2）！';
        }
      }
    ]
  },
  {
    id: 'letter_star_cartographer',
    from: '星图测绘师·南歌',
    avatar: '🗺️',
    title: '寄自山顶观星台的蓝晒星图',
    unlockDesc: '邂逅星图测绘师南歌后投递',
    check: (d) => Boolean(d.metCustomers?.star_cartographer),
    body: '亲爱的街角守夜人：今夜山顶风清月朗，我用氰版蓝晒法印了一张最新星座图寄给你。图幅最温暖的角落里，标着你那盏 24H 不眠的便利店灯标。',
    replies: [
      {
        label: '回信：把蓝晒星图裱在收银台旁',
        rewardText: '¥58 星图稿费谢礼',
        apply: (data) => {
          data.balance = (data.balance || 0) + 58;
          return '裱好星图并收下南歌附赠的 ¥58 观星台珍藏谢礼！';
        }
      },
      {
        label: '回信：下次下山给你备好星夜寿喜锅',
        rewardText: '🔔 摇铃 ×3 + 🪧 立牌 ×2',
        apply: (data) => {
          data.activeBuffs.lucky_bell = (data.activeBuffs.lucky_bell || 0) + 3;
          data.activeBuffs.signboard = (data.activeBuffs.signboard || 0) + 2;
          return '观星台同好们纷纷循着星图坐标慕名而来（祈愿风铃×3、招客立牌×2）！';
        }
      }
    ]
  },
  {
    id: 'mail_chenxing',
    from: '候鸟航海士 · 晨星旅人',
    avatar: '🧭',
    title: '来自破晓海平线的航海日志残页',
    unlockDesc: '邂逅晨星旅人或完成 8 条街角连载后投递',
    check: (d) => Boolean(d.metCustomers?.chenxing) || (d.claimedStoryArcs || []).length >= 8,
    body: '掌舵者安好：我在远洋浓雾里航行时，总把罗盘刻度对准陆地上最暖的那一盏街角灯。如今潮声渐息，寄上一枚晒干的北境星贝与海风祝福，愿你的小店永远迎风长明。',
    replies: [
      {
        label: '回信：愿你下一次靠岸，依然闻到熟悉的暖灯香气',
        rewardText: '+¥48 远洋谢礼',
        apply: (data) => {
          data.balance = (data.balance || 0) + 48;
          return '晨星旅人在信箱里留下一枚镀金航海罗盘币与 ¥48 谢礼！';
        }
      },
      {
        label: '回信：请替我点亮今晚街角的双倍好运吧',
        rewardText: '🕯 双倍小费 ×2 + 🍲 高汤 ×2',
        apply: (data) => {
          data.activeBuffs.event_double_tip = (data.activeBuffs.event_double_tip || 0) + 2;
          data.activeBuffs.dashi_pack = (data.activeBuffs.dashi_pack || 0) + 2;
          return '破晓星光映照在玻璃橱窗上（奇遇双倍小费×2、秘制高汤×2）！';
        }
      }
    ]
  },
  {
    id: 'mail_qiaomu',
    from: '露天放映员 · 乔木',
    avatar: '🎞️',
    title: '本周五天台露天电影邀请函',
    unlockDesc: '邂逅乔木或累计营业额达到 ¥900 后投递',
    check: (d) => Boolean(d.metCustomers?.qiaomu) || (d.totalRevenue || 0) >= 900,
    body: '老朋友，本周五晚九点我打算在街角巷口挂起白色幕布，放映一部 1996 年修复版老胶片《雨夜街车》。随信留了前排最佳观影席，记得带上烤玉米杯和蜜瓜苏打一起看呀！',
    replies: [
      {
        label: '回信：我负责承包全场观众的烤玉米与热苹果派！',
        rewardText: '+¥34 放映分成',
        apply: (data) => {
          data.balance = (data.balance || 0) + 34;
          return '露天电影座无虚席，热食小食大卖，净赚 ¥34 零钱！';
        }
      },
      {
        label: '回信：在片头帮小店放一张 5 秒暖光片花吧',
        rewardText: '🪧 立牌 ×2 + 🎐 风铃 ×2',
        apply: (data) => {
          data.activeBuffs.signboard = (data.activeBuffs.signboard || 0) + 2;
          data.activeBuffs.lucky_bell = (data.activeBuffs.lucky_bell || 0) + 2;
          return '放映前暖光片花好评如潮（招客立牌×2、祈愿风铃×2）！';
        }
      }
    ]
  },
  {
    id: 'mail_yutang',
    from: '老站售票员 · 渔棠',
    avatar: '🎫',
    title: '一枚剪成星星形状的旧纸质站台票',
    unlockDesc: '邂逅渔棠或累计接待 20 位顾客后投递',
    check: (d) => Boolean(d.metCustomers?.yutang) || (d.servedCount || 0) >= 20,
    body: '店长你好呀！整理老地铁站旧票箱时，翻出一张印着「街角微光站」的纪念硬板票。我用打孔钳在票角剪了一颗小星星夹在信里，谢谢你每晚都在出站口替夜归人亮着暖灯。',
    replies: [
      {
        label: '回信：把这张星形车票贴在收银机旁当护身符！',
        rewardText: '+¥28 零钱',
        apply: (data) => {
          data.balance = (data.balance || 0) + 28;
          return '渔棠笑盈盈地回赠了 ¥28 晚班热汤基金！';
        }
      },
      {
        label: '回信：今晚下班来喝碗热豚骨拉面吧',
        rewardText: '🍲 高汤 ×2 + 🎁 礼袋 ×1',
        apply: (data) => {
          data.activeBuffs.dashi_pack = (data.activeBuffs.dashi_pack || 0) + 2;
          data.activeBuffs.gift_bag = (data.activeBuffs.gift_bag || 0) + 1;
          return '渔棠在地铁出站口安利了你们家热食柜（秘制高汤×2、暖光礼袋×1）！';
        }
      }
    ]
  }
];

// ============================================================================
// 🎴 街角扭蛋机 · 12 枚幸运挂件 (收集即永久生效被动增益)
// ============================================================================

export const CAPSULE_CHARMS = [
  {
    id: 'charm_oden_pin',
    name: '关东煮小萝卜徽章',
    icon: '🍢',
    rarity: '日常',
    perk: '「热食柜」每笔结账额外 +¥1 暖胃小费',
    desc: '圆滚滚的白萝卜徽章，别在围裙上仿佛能闻见昆布高汤香。'
  },
  {
    id: 'charm_croissant_key',
    name: '黄油可颂钥匙扣',
    icon: '🥐',
    rarity: '日常',
    perk: '「甜点烘焙」每笔结账额外 +¥1 酥香小费',
    desc: '捏起来软乎乎的仿真酥皮挂件，清晨阳光下会泛起金黄色。'
  },
  {
    id: 'charm_soda_cap',
    name: '白桃苏打拉环扣',
    icon: '🍑',
    rarity: '日常',
    perk: '「冷饮柜」每笔结账额外 +¥1 清爽小费',
    desc: '粉白渐变的小易拉罐挂饰，摇晃时还会发出轻微气泡声。'
  },
  {
    id: 'charm_bandaid_clip',
    name: '温柔创可贴发夹',
    icon: '🩹',
    rarity: '日常',
    perk: '「杂货架」每笔结账额外 +¥1 贴心小费',
    desc: '苏晴同款浅米色小夹子，专治所有奔波路上的小磕绊。'
  },
  {
    id: 'charm_tuanzi_bell',
    name: '胖橘团子小铜铃',
    icon: '🐱',
    rarity: '稀有',
    perk: '所有动物/毛孩顾客（团子、花卷、墨墨、冰糖、奶茶）光顾额外 +¥3',
    desc: '叮铃一响，整条街的小猫小狗小兔子都会记得你家冷柜的方向。'
  },
  {
    id: 'charm_microwave_magnet',
    name: '叮咚微波炉冰箱贴',
    icon: '♨️',
    rarity: '稀有',
    perk: '每次「♨ 微波加热」额外 +¥1 暖心补贴',
    desc: '迷你复古微波炉造型，小门还能轻轻拉开呢。'
  },
  {
    id: 'charm_ice_cube',
    name: '晶莹方冰小吊坠',
    icon: '🧊',
    rarity: '稀有',
    perk: '每次「🧊 现调加冰」额外 +¥1 沁爽补贴',
    desc: '在灯光下折射出淡蓝色微光的亚克力冰块挂件。'
  },
  {
    id: 'charm_chatter_mug',
    name: '深夜茶话会马克杯',
    icon: '💬',
    rarity: '稀有',
    perk: '每次点击「💬 聊两句」亲切寒暄小费翻倍（+¥2）',
    desc: '杯身上印着“今夜慢慢聊”，让每位客人都更愿意敞开心扉。'
  },
  {
    id: 'charm_golden_ticket',
    name: '黄金套餐纪念币',
    icon: '✨',
    rarity: '珍藏',
    perk: '每次触发任意「黄金套餐」额外 +¥2 菜单奖金',
    desc: '刻着双人份餐具花纹的黄铜纪念币，最懂搭配的灵魂。'
  },
  {
    id: 'charm_star_compass',
    name: '星夜观星指南针',
    icon: '🌟',
    rarity: '珍藏',
    perk: '邂逅「✨ 稀有访客」概率小幅提升，且稀有访客结账额外 +¥4',
    desc: '拾月与陆星河联名款小指南针，指针永远偏向最温暖的街角。'
  },
  {
    id: 'charm_focus_lamp',
    name: '守夜人暖灯挂坠',
    icon: '🕯️',
    rarity: '珍藏',
    perk: '「安静值班」专注打卡补贴额外 +¥4',
    desc: '像一盏微缩便利店吊灯，安静陪你熬过每一个专注的夜晚。'
  },
  {
    id: 'charm_konbini_crown',
    name: '24H 传奇店长徽章',
    icon: '👑',
    rarity: '传说',
    perk: '全部结账订单永久额外 +¥2 传奇光环小费',
    desc: '镀金的「24H」招牌微缩徽章，象征着整座城市最治愈的街角坐标。'
  },
  {
    id: 'charm_rush_bell',
    name: '黄金高峰摇铃挂坠',
    icon: '🔥',
    rarity: '珍藏',
    perk: '「🔥 深夜微光高峰」期间每单额外 +¥3 热卖小费',
    desc: '摇一摇会发出清亮铜铃声的微缩高峰铃，专为午夜热卖时段而生。'
  },
  {
    id: 'charm_aurora_prism',
    name: '极光棱镜挂坠',
    icon: '🌌',
    rarity: '传说',
    perk: '接待「预约熟客」或「稀有访客」时额外 +¥4 星辉小费',
    desc: '在柜台暖灯下会折射出北境极光色带的水晶棱镜，吸引珍贵重逢。'
  },
  {
    id: 'charm_ginkgo_leaf',
    name: '黄铜银杏书签挂坠',
    icon: '🍂',
    rarity: '珍藏',
    perk: '结账含「杂货」或「烘焙」商品时额外 +¥2 书香小费',
    desc: '旧书店知夏亲手打磨的迷你银杏叶挂坠，带着淡淡檀木与纸香。'
  },
  {
    id: 'charm_brass_gear',
    name: '黄金时光齿轮挂坠',
    icon: '⚙️',
    rarity: '传说',
    perk: '每次达成「绝配」结账时额外 +¥3 守时回响小费',
    desc: '钟表匠老吴留下的镀金微缩齿轮，转动时会发出细微清脆的滴答声。'
  },
  {
    id: 'charm_noren_badge',
    name: '和风暖帘布艺徽章',
    icon: '🏮',
    rarity: '珍藏',
    perk: '结账含「热食」或「冷饮」商品时额外 +¥2 烟火小费',
    desc: '手工靛蓝棉麻缝制的迷你暖帘胸针，别在围裙上格外有深夜食堂范儿。'
  },
  {
    id: 'charm_kaleidoscope_drop',
    name: '万花筒琉璃吊坠',
    icon: '🔮',
    rarity: '传说',
    perk: '触发「黄金套餐」或「连绝配」时额外 +¥3 幻彩小费',
    desc: '折射出七彩街灯倒影的微型琉璃吊坠，让每一笔默契成交都流光溢彩。'
  },
  {
    id: 'charm_spotlight_star',
    name: '星光特推手写牌',
    icon: '🌟',
    rarity: '传说',
    perk: '结账包含「✨ 今日特推」商品时额外 +¥3 人气小费',
    desc: '用荧光粉笔写着“店长力荐”的迷你亚克力星牌，挂在柜台前格外吸睛。'
  },
  {
    id: 'charm_paw_cushion',
    name: '奶牛猫肉垫挂坠',
    icon: '🐾',
    rarity: '珍藏',
    perk: '接待萌宠顾客或使用「加热」结账时额外 +¥2 软萌小费',
    desc: '软乎乎的黑白硅胶猫爪小挂坠，捏一捏仿佛能听见芝麻和团子的呼噜声。'
  },
  {
    id: 'charm_craft_shaker',
    name: '迷你星夜调酒雪克杯',
    icon: '🧪',
    rarity: '珍藏',
    perk: '招待「深夜手作特调」结账时额外 +¥4 手作小费',
    desc: '抛光不锈钢迷你雪克杯吊坠，轻轻一摇就能听见清脆冰块碰撞声。'
  },
  {
    id: 'charm_eco_ribbon',
    name: '惜食绸带蝴蝶结',
    icon: '🎀',
    rarity: '珍藏',
    perk: '使用「🛍️ 深夜魔法袋」打包结账时额外 +¥3 环保小费',
    desc: '印着微光星轨图案的环保棉布束带，系在魔法袋提手上温柔又体面。'
  },
  {
    id: 'charm_delivery_stamp',
    name: '街角团单火漆印章',
    icon: '📋',
    rarity: '传说',
    perk: '完成「街角限时团单」领奖时额外 +¥10 团购谢礼',
    desc: '刻着便利店暖灯徽记的迷你黄铜火漆印，盖在团单封口上仪式感拉满。'
  },
  {
    id: 'charm_dawn_bell',
    name: '拂晓金风铃吊坠',
    icon: '🌅',
    rarity: '传说',
    perk: '「凌晨 / 拂晓」时段结账时额外 +¥3 守夜小费',
    desc: '只有在凌晨微风里才会发出清亮泛音的鎏金小风铃，陪伴每位守夜人迎向晨光。'
  }
];

// ============================================================================
// 每日「🎋 街角御神签」运势系统（每日免费抽 1 签，当日全天生效）
// ============================================================================
export const DAILY_FORTUNES = [
  {
    id: 'daikichi_gold',
    rank: '大吉',
    title: '满月招财签',
    poem: '街角暖灯照十里，今夜来客皆带金风与好消息。',
    buffText: '今日每笔结账额外 +¥3 招财小费',
    tipFlat: 3
  },
  {
    id: 'daikichi_rare',
    rank: '大吉',
    title: '星海奇缘签',
    poem: '穿过薄雾与铃声，远道而来的稀有旅人正朝你走来。',
    buffText: '今日稀有访客概率 +12%，且每单额外 +¥2',
    rareBonusRate: 0.12,
    tipFlat: 2
  },
  {
    id: 'chukichi_hot',
    rank: '中吉',
    title: '热气腾腾签',
    poem: '关东煮锅咕嘟作响，每一口温热都能融化深夜寒意。',
    buffText: '今日热食与微波加热订单额外 +¥3',
    hotBonus: 3
  },
  {
    id: 'chukichi_cold',
    rank: '中吉',
    title: '清风冰萃签',
    poem: '碎冰与果香在杯壁轻响，灵感和好运一并醒来。',
    buffText: '今日冷饮加冰与烘焙甜点订单额外 +¥3',
    coldBakeryBonus: 3
  },
  {
    id: 'kichi_combo',
    rank: '吉',
    title: '天作之合签',
    poem: '两件看似平常的小物，今夜会碰撞出意想不到的默契。',
    buffText: '今日触发任意黄金套餐额外 +¥4 默契奖金',
    comboBonus: 4
  },
  {
    id: 'shokichi_warm',
    rank: '小吉',
    title: '细水长流签',
    poem: '不必着急赶路，慢慢亮着的微光总会被熟客记住。',
    buffText: '今日与熟客绝配结账额外 +¥3，且每单 +¥1',
    tipFlat: 1,
    perfectBonus: 3
  }
];

// ============================================================================
// 店铺氛围主题皮肤（可一键切换并持久保存，桌面端与手机端同步生效）
// ============================================================================
export const STORE_THEMES = [
  { id: 'classic', label: '经典暖灯', icon: '🏮' },
  { id: 'sakura_night', label: '夜樱微醺', icon: '🌸' },
  { id: 'aurora_blue', label: '北境极光', icon: '🌌' },
  { id: 'retro_amber', label: '昭和琥珀', icon: '🎞️' },
  { id: 'matcha_wood', label: '抹茶木屋', icon: '🍵' },
  { id: 'midnight_plum', label: '暮梅靛青', icon: '🌙' },
  { id: 'sakura_dawn', label: '樱雾晨光', icon: '🌅' },
  { id: 'amber_vinyl', label: '琥珀黑胶', icon: '🎷' }
];

// ============================================================================
// 🧪 v29 深夜研味工坊 · 便利店隐藏神仙吃法（10 道隐藏特调配方）
// ============================================================================

export const CRAFT_METHODS = [
  { id: 'bake', label: '微波炙烤', icon: '🔥', desc: '激出高汤鲜味与酥香焦边' },
  { id: 'shake', label: '碎冰摇匀', icon: '🧊', desc: '打出绵密奶泡与冰爽分层' },
  { id: 'drizzle', label: '桂花蜜淋酱', icon: '🍯', desc: '收尾淋上温润琥珀桂花蜜' }
];

export const SECRET_RECIPES = [
  {
    id: 'recipe_oden_ochazuke',
    name: '炙烤溏心饭团高汤泡饭',
    icon: '🍲',
    ingredients: ['oden', 'onigiri'],
    method: 'bake',
    bonus: 14,
    desc: '把炙烤饭团轻压进滚烫关东煮昆布高汤里，海苔与溏心蛋瞬间化开，深夜胃袋被温柔接住。',
    hint: '「关东煮」遇上「饭团」，再送进微波炉炙烤回温…'
  },
  {
    id: 'recipe_pudding_affogato',
    name: '冰火焦糖布丁厚乳拿铁',
    icon: '🍮',
    ingredients: ['black_coffee', 'pudding'],
    method: 'shake',
    bonus: 14,
    desc: '把整颗海盐焦糖布丁捣碎摇进冷萃黑咖啡，微苦咖啡与丝滑布丁在碎冰里化出阿芙佳朵般的厚乳香。',
    hint: '「午夜冷萃黑咖啡」摇入一颗甜丝丝的「焦糖布丁」…'
  },
  {
    id: 'recipe_peach_matcha_fizz',
    name: '桂花蜜白桃抹茶冰茶',
    icon: '🍑',
    ingredients: ['peach_soda', 'matcha_latte'],
    method: 'drizzle',
    bonus: 13,
    desc: '粉嫩白桃气泡与宇治抹茶在杯中划出双层夕阳渐变，收尾淋上一勺琥珀桂花蜜，清甜又解乏。',
    hint: '「白桃气泡苏打」撞色「宇治抹茶拿铁」，用桂花蜜收尾…'
  },
  {
    id: 'recipe_sweet_croissant_tart',
    name: '焦糖黄油烤红薯可颂塔',
    icon: '🥐',
    ingredients: ['sweet_potato', 'croissant'],
    method: 'drizzle',
    bonus: 14,
    desc: '剖开十六层酥皮可颂塞入滚烫流心红薯泥，淋上温热桂花焦糖蜜，咬下去外酥内糯香气炸开。',
    hint: '「烤红薯」夹进「黄油可颂」，再淋上一勺桂花蜜…'
  },
  {
    id: 'recipe_ginger_yuzu_brew',
    name: '热姜汁柚子双倍暖身饮',
    icon: '🍋',
    ingredients: ['ginger_cola', 'yuzu_tea'],
    method: 'bake',
    bonus: 13,
    desc: '姜汁微辛撞上晶莹蜂蜜柚子果肉，经微波加热收拢香气，雨夜喝一口从喉咙暖到指尖。',
    hint: '「热柠檬姜汁可乐」融合「热蜂蜜柚子茶」，微火炙烤升温…'
  },
  {
    id: 'recipe_berry_basque_cup',
    name: '巴斯克草莓奶油冻杯',
    icon: '🍓',
    ingredients: ['strawberry_sando', 'cheesecake'],
    method: 'shake',
    bonus: 15,
    desc: '半熟巴斯克奶酪与草莓鲜奶油在冰杯中摇出绵密冻霜，一口同时吃到焦香奶酪与酸甜果粒。',
    hint: '「草莓鲜奶油三明治」搭配「半熟巴斯克」，碎冰轻摇…'
  },
  {
    id: 'recipe_mentaiko_corn_ramen',
    name: '明太子玉米豚骨拌面',
    icon: '🍜',
    ingredients: ['ramen_cup', 'corn_cup'],
    method: 'bake',
    bonus: 15,
    desc: '倒出半碗浓汤，把奶油明太子烤玉米铺满豚骨拉面炙烤收汁，奶香咸鲜让人连碗底都不放过。',
    hint: '「豚骨拉面杯」遇上「明太子烤玉米杯」，微波炙烤收汁…'
  },
  {
    id: 'recipe_melon_cloud_float',
    name: '蜜瓜奶油云朵漂浮饮',
    icon: '🍈',
    ingredients: ['melon_soda', 'hot_milk'],
    method: 'shake',
    bonus: 13,
    desc: '将北海道鲜奶打发成轻盈奶云浮在翡翠蜜瓜苏打顶层，复古昭和咖啡馆里的梦幻口感瞬间复刻。',
    hint: '「蜜瓜冰淇淋苏打」与「北海道鲜奶」，碎冰摇出云朵层…'
  },
  {
    id: 'recipe_sesame_oat_latte',
    name: '黑芝麻大福燕麦热拿铁',
    icon: '🍡',
    ingredients: ['daifuku', 'oat_latte'],
    method: 'drizzle',
    bonus: 14,
    desc: '现磨黑芝麻大福浸润进醇厚燕麦焦糖拿铁，再淋一圈桂花蜜，谷物、坚果与糯香层层叠叠。',
    hint: '「黑芝麻大福」搭配「燕麦焦糖拿铁」，桂花蜜淋酱提香…'
  },
  {
    id: 'recipe_tako_teriyaki_don',
    name: '柴鱼照烧章鱼鸡排盖饭',
    icon: '🍱',
    ingredients: ['takoyaki', 'bento'],
    method: 'bake',
    bonus: 16,
    desc: '把会跳舞的柴鱼章鱼小丸子铺满照烧鸡排便当再炙烤一次，酱汁渗入热米饭，深夜饱腹感拉满！',
    hint: '「章鱼小丸子」盖在「照烧鸡排便当」上，微波炙烤融香…'
  },
  {
    id: 'recipe_cocoa_dorayaki',
    name: '热融棉花糖抹茶铜锣烧',
    icon: '🥞',
    ingredients: ['hot_cocoa', 'dorayaki'],
    method: 'bake',
    bonus: 15,
    desc: '把滚烫棉花糖热可可轻淋在微烤的抹茶红豆铜锣烧上，软绵饼皮吸满浓醇可可香，冬夜双倍治愈。',
    hint: '「棉花糖海盐热可可」搭配「抹茶红豆铜锣烧」，微波炙烤融化…'
  },
  {
    id: 'recipe_apple_yuzu_americano',
    name: '焦糖肉桂苹果柚子美式',
    icon: '🍎',
    ingredients: ['apple_pie', 'iced_yuzu_americano'],
    method: 'drizzle',
    bonus: 15,
    desc: '肉桂焦糖苹果派酥皮佐冰摇柚子冷萃美式，再淋一勺温润桂花蜜，果酸、焙烤咖啡与肉桂香层层绽放。',
    hint: '「肉桂焦糖苹果派」配「冰摇柚子冷萃美式」，淋上桂花蜜…'
  },
  {
    id: 'recipe_lychee_mochi_fizz',
    name: '海盐荔枝芒果雪媚娘冰杯',
    icon: '🍧',
    ingredients: ['lychee_soda', 'mochi'],
    method: 'shake',
    bonus: 15,
    desc: '把冰皮芒果雪媚娘轻摇入海盐荔枝冰萃气泡，果肉糯皮在碎冰里化作晶莹微光甜品冰杯！',
    hint: '「海盐荔枝气泡」遇上「芒果雪媚娘」，碎冰轻摇融合…'
  },
  {
    id: 'recipe_curry_cheese_dog',
    name: '拉丝芝士咖喱脆热狗堡',
    icon: '🌭',
    ingredients: ['curry_bun', 'corn_dog'],
    method: 'bake',
    bonus: 16,
    desc: '将芝士拉丝热狗棒嵌进溏心咖喱包一起微波炙烤，热辣咖喱遇上酥脆芝士丝，香得整条巷子都回头！',
    hint: '「芝士溏心咖喱包」夹入「芝士拉丝热狗棒」，微波炙烤拉丝…'
  },
  {
    id: 'recipe_egg_tart_latte',
    name: '焦糖蛋挞燕麦冰咖',
    icon: '🍮',
    ingredients: ['egg_tart', 'oat_latte'],
    method: 'drizzle',
    bonus: 15,
    desc: '把焦糖酥皮葡式蛋挞轻蘸冰镇燕麦焦糖拿铁，再淋一圈桂花蜜，酥脆奶香与冰爽咖啡绝妙平衡。',
    hint: '「焦糖酥皮葡式蛋挞」遇上「冰镇燕麦焦糖拿铁」，淋上桂花蜜…'
  },
  {
    id: 'recipe_plum_mint_cooler',
    name: '青梅薄荷碎冰莫吉托',
    icon: '🍸',
    ingredients: ['plum_wine', 'mint_water'],
    method: 'shake',
    bonus: 14,
    desc: '无酒精青梅气泡饮与青柠薄荷气泡水加碎冰摇匀，清爽酸甜瞬间驱散闷热与困意！',
    hint: '「无酒精青梅气泡饮」配「青柠薄荷气泡水」，碎冰摇匀…'
  },
  {
    id: 'recipe_chestnut_milk_pot',
    name: '栗香鲜奶热布蕾碗',
    icon: '🌰',
    ingredients: ['chestnut_cake', 'hot_milk'],
    method: 'bake',
    bonus: 16,
    desc: '糖炒栗子蒙布朗浸入温热北海道鲜奶微微炙烤，绵密栗泥在热奶中化开，宛如冬夜暖心甜汤。',
    hint: '「糖炒栗子蒙布朗」配「温热北海道鲜奶」，微波炙烤温润融化…'
  },
  {
    id: 'recipe_taro_oolong_shake',
    name: '芋泥白桃乌龙摇摇杯',
    icon: '🧋',
    ingredients: ['taro_mochi_pie', 'white_peach_oolong'],
    method: 'shake',
    bonus: 16,
    desc: '把软糯芋泥麻薯与冰摇白桃乌龙茶轻摇出绵密茶沫，一口喝到果茶清香与糯叽叽满足感。',
    hint: '「芋泥麻薯酥皮派」配「冰摇白桃乌龙茶」，碎冰摇匀…'
  },
  {
    id: 'recipe_mentaiko_udon_bake',
    name: '明太子炙烤豚骨拉面',
    icon: '🔥',
    ingredients: ['mentaiko_riceball', 'ramen_cup'],
    method: 'bake',
    bonus: 17,
    desc: '将炙烤明太子海苔饭卷扣进深夜豚骨拉面杯中一起炙烤收汁，咸鲜海苔与浓汤拉面双重暴击！',
    hint: '「炙烤明太子海苔饭卷」放进「深夜豚骨拉面杯」，微波炙烤…'
  },
  {
    id: 'recipe_osmanthus_fig_tart',
    name: '桂花冷萃无花果酥塔',
    icon: '🌼',
    ingredients: ['osmanthus_cold_brew', 'fig_tart'],
    method: 'drizzle',
    bonus: 17,
    desc: '无花果焦糖酥皮塔佐以桂花蜜冷萃冰美式，再收尾淋上琥珀桂花蜜，清雅花果香久久萦绕。',
    hint: '「桂花蜜冷萃冰美式」搭「无花果焦糖酥皮塔」，淋上桂花蜜…'
  },
  {
    id: 'recipe_yuzu_ramen_skewer',
    name: '松露柚子豚骨拉面串锅',
    icon: '🍲',
    ingredients: ['yuzu_tonkotsu_ramen', 'truffle_oden_skewer'],
    method: 'bake',
    bonus: 18,
    desc: '把黑松露溏心关东煮串浸入滚烫柚子豚骨浓汤一起炙烤收香，柑橘清香与松露菌香绝妙交融。',
    hint: '「柚子猪骨浓汤拉面」遇上「黑松露溏心关东煮串」，微波炙烤入味…'
  },
  {
    id: 'recipe_chestnut_matcha_tonic',
    name: '桂花栗香抹茶青柠特调',
    icon: '🌰',
    ingredients: ['chestnut_mont_blanc', 'matcha_tonic'],
    method: 'drizzle',
    bonus: 17,
    desc: '绵密栗子蒙布朗小塔配清冽宇治抹茶青柠汤力，再淋一圈琥珀桂花蜜，秋夜层次感直接拉满。',
    hint: '「栗子蒙布朗小塔」搭「宇治抹茶青柠汤力冰饮」，桂花蜜淋酱收尾…'
  },
  {
    id: 'recipe_kyoho_berry_parfait',
    name: '巨峰葡萄草莓星光圣代杯',
    icon: '🍇',
    ingredients: ['kyoho_grape_calpis', 'strawberry_sando'],
    method: 'shake',
    bonus: 18,
    desc: '将巨峰葡萄乳酸气泡与草莓鲜奶油碎冰轻摇出微光紫粉分层，每一口都是果香暴击！',
    hint: '「巨峰葡萄乳酸气泡饮」遇上「草莓鲜奶油三明治」，碎冰轻摇…'
  },
  {
    id: 'recipe_eel_truffle_don',
    name: '炙烤鳗鱼松露双蛋盖饭',
    icon: '🍱',
    ingredients: ['eel_tamago_sando', 'truffle_tamago_rice'],
    method: 'bake',
    bonus: 18,
    desc: '厚烧鳗鱼玉子铺在黑松露滑蛋盖饭上炙烤出焦香鱼脂，深夜犒劳自己的一碗满分豪华夜宵！',
    hint: '「厚烧玉子鳗鱼热压吐司」配「黑松露滑蛋盖饭」，微波炙烤融香…'
  },
  {
    id: 'recipe_blood_orange_tiramisu',
    name: '西西里血橙星夜提拉米苏',
    icon: '🍊',
    ingredients: ['blood_orange_soda', 'hot_cocoa'],
    method: 'drizzle',
    bonus: 17,
    desc: '海盐热可可浸出提拉米苏般的绵密夹层，点缀西西里血橙迷迭香苏打与桂花蜜，微苦可可与柑橘气泡在舌尖轻舞。',
    hint: '「西西里血橙迷迭香苏打」配「棉花糖海盐热可可」，淋上桂花蜜…'
  },
  {
    id: 'recipe_jasmine_curry_feast',
    name: '暴打茉莉冰茶佐爆浆咖喱',
    icon: '🍋',
    ingredients: ['jasmine_lemon_tea', 'curry_bun'],
    method: 'shake',
    bonus: 16,
    desc: '暴打茉莉柠檬冰茶碎冰摇出绵密茶沫，一口爆浆芝士咖喱包一口冰爽花茶，解腻又上头！',
    hint: '「暴打茉莉柠檬冰茶」配「芝士溏心咖喱包」，碎冰摇匀解腻…'
  }
];

export const CRAFT_POOL_IDS = SECRET_RECIPES.flatMap((r) => r.ingredients);

// ============================================================================
// 📋 v30 街角限时团单委托（街坊团购委托，循环接单赢奖金与经营补给）
// ============================================================================

export const STREET_COMMISSIONS = [
  {
    id: 'comm_cinema',
    icon: '🎬',
    title: '露天电影加餐团单',
    reward: 45,
    rewardLabel: '+¥45 · 🎁暖光礼袋×1',
    rewardSupply: { key: 'gift_bag', count: 1 },
    goals: [
      {
        label: '热食结账',
        target: 2,
        check: (e) => e.type === 'checkout' && Array.isArray(e.items) && e.items.some((i) => i.shelf === 'hot')
      },
      {
        label: '微波加热',
        target: 1,
        check: (e) => e.type === 'checkout' && Boolean(e.wasHeated)
      }
    ]
  },
  {
    id: 'comm_office',
    icon: '☕',
    title: '写字楼深夜提神外送',
    reward: 45,
    rewardLabel: '+¥45 · 🍲秘制高汤×1',
    rewardSupply: { key: 'dashi_pack', count: 1 },
    goals: [
      {
        label: '冷饮结账',
        target: 2,
        check: (e) => e.type === 'checkout' && Array.isArray(e.items) && e.items.some((i) => i.shelf === 'cold')
      },
      {
        label: '现调加冰',
        target: 1,
        check: (e) => e.type === 'checkout' && Boolean(e.wasIced)
      }
    ]
  },
  {
    id: 'comm_teaparty',
    icon: '🍰',
    title: '街坊茶话会甜点拼盘',
    reward: 50,
    rewardLabel: '+¥50 · 🪧招客立牌×1',
    rewardSupply: { key: 'signboard', count: 1 },
    goals: [
      {
        label: '甜点烘焙结账',
        target: 2,
        check: (e) => e.type === 'checkout' && Array.isArray(e.items) && e.items.some((i) => i.shelf === 'bakery')
      },
      {
        label: '触发黄金套餐',
        target: 1,
        check: (e) => e.type === 'checkout' && Boolean(e.hasCombo)
      }
    ]
  },
  {
    id: 'comm_wordofmouth',
    icon: '🐾',
    title: '街角暖心口碑团购',
    reward: 42,
    rewardLabel: '+¥42 · 🎐祈愿风铃×1',
    rewardSupply: { key: 'lucky_bell', count: 1 },
    goals: [
      {
        label: '正中下怀结账',
        target: 2,
        check: (e) => e.type === 'checkout' && e.matchType === 'perfect'
      },
      {
        label: '亲切聊两句',
        target: 1,
        check: (e) => e.type === 'checkout' && Boolean(e.chatted)
      }
    ]
  },
  {
    id: 'comm_craft_tasting',
    icon: '🧪',
    title: '深夜手作特调品鉴单',
    reward: 55,
    rewardLabel: '+¥55 · 🔥深夜高峰+2单',
    rewardSupply: { rushOrders: 2 },
    goals: [
      {
        label: '完成深夜研味',
        target: 1,
        check: (e) => e.type === 'craft'
      },
      {
        label: '接待任意客人',
        target: 2,
        check: (e) => e.type === 'checkout'
      }
    ]
  },
  {
    id: 'comm_late_supply',
    icon: '✨',
    title: '晚归补给综合小团单',
    reward: 48,
    rewardLabel: '+¥48 · 🕯奇遇双倍×1',
    rewardSupply: { key: 'event_double_tip', count: 1 },
    goals: [
      {
        label: '杂货或奇物结账',
        target: 1,
        check: (e) => e.type === 'checkout' && Array.isArray(e.items) && e.items.some((i) => i.shelf === 'sundries' || i.shelf === 'special')
      },
      {
        label: '单笔购满2件',
        target: 2,
        check: (e) => e.type === 'checkout' && Array.isArray(e.items) && e.items.length >= 2
      }
    ]
  },
  {
    id: 'comm_magic_bag',
    icon: '🛍️',
    title: '深夜惜食魔法袋专线',
    reward: 52,
    rewardLabel: '+¥52 · 🍲秘制高汤×1',
    rewardSupply: { key: 'dashi_pack', count: 1 },
    goals: [
      {
        label: '打包深夜魔法袋',
        target: 1,
        check: (e) => e.type === 'checkout' && Boolean(e.wasBagged)
      },
      {
        label: '单笔购满3件',
        target: 1,
        check: (e) => e.type === 'checkout' && Array.isArray(e.items) && e.items.length >= 3
      }
    ]
  },
  {
    id: 'comm_golden_pair',
    icon: '🌟',
    title: '街角连单金牌口碑单',
    reward: 58,
    rewardLabel: '+¥58 · 🔥深夜高峰+2单',
    rewardSupply: { rushOrders: 2 },
    goals: [
      {
        label: '正中下怀结账',
        target: 2,
        check: (e) => e.type === 'checkout' && e.matchType === 'perfect'
      },
      {
        label: '触发黄金套餐',
        target: 1,
        check: (e) => e.type === 'checkout' && Boolean(e.hasCombo)
      }
    ]
  },
  {
    id: 'comm_hospital_shift',
    icon: '🏥',
    title: '深夜值班站暖食团单',
    reward: 54,
    rewardLabel: '+¥54 · 🍲高汤×2',
    rewardSupply: { key: 'dashi_pack', count: 2 },
    goals: [
      {
        label: '微波加热出餐',
        target: 2,
        check: (e) => e.type === 'checkout' && Boolean(e.wasHeated)
      },
      {
        label: '接待街角访客',
        target: 2,
        check: (e) => e.type === 'checkout'
      }
    ]
  },
  {
    id: 'comm_band_rehearsal',
    icon: '🎸',
    title: '地下乐队排练冰饮单',
    reward: 52,
    rewardLabel: '+¥52 · 🎐风铃×2',
    rewardSupply: { key: 'lucky_bell', count: 2 },
    goals: [
      {
        label: '冷饮加冰出餐',
        target: 2,
        check: (e) => e.type === 'checkout' && Boolean(e.wasIced)
      },
      {
        label: '售出冷饮商品',
        target: 2,
        check: (e) => e.type === 'checkout' && Array.isArray(e.items) && e.items.some((it) => it.shelf === 'cold')
      }
    ]
  },
  {
    id: 'comm_midnight_craft_party',
    icon: '🧪',
    title: '街角隐藏菜单品鉴会',
    reward: 62,
    rewardLabel: '+¥62 · 🎁礼袋×2',
    rewardSupply: { key: 'gift_bag', count: 2 },
    goals: [
      {
        label: '研发深夜特调',
        target: 1,
        check: (e) => e.type === 'craft'
      },
      {
        label: '正中下怀结账',
        target: 1,
        check: (e) => e.type === 'checkout' && e.matchType === 'perfect'
      }
    ]
  },
  {
    id: 'comm_early_commuter_box',
    icon: '🥐',
    title: '清晨通勤烘焙分享盒',
    reward: 56,
    rewardLabel: '+¥56 · 🔥深夜高峰+2单',
    rewardSupply: { rushOrders: 2 },
    goals: [
      {
        label: '售出甜点烘焙',
        target: 2,
        check: (e) => e.type === 'checkout' && Array.isArray(e.items) && e.items.some((it) => it.shelf === 'bakery')
      },
      {
        label: '打包深夜魔法袋',
        target: 1,
        check: (e) => e.type === 'checkout' && Boolean(e.wasBagged)
      }
    ]
  },
  {
    id: 'comm_sundries_care',
    icon: '🧣',
    title: '夜归人杂货关怀补给箱',
    reward: 48,
    rewardLabel: '+¥48 · 🪧立牌×2',
    rewardSupply: { key: 'signboard', count: 2 },
    goals: [
      {
        label: '售出日用杂货',
        target: 2,
        check: (e) => e.type === 'checkout' && Array.isArray(e.items) && e.items.some((it) => it.shelf === 'sundries')
      },
      {
        label: '与客人聊两句',
        target: 1,
        check: (e) => e.type === 'checkout' && Boolean(e.chatted)
      }
    ]
  },
  {
    id: 'comm_magic_bag_eco',
    icon: '🛍️',
    title: '老街惜食盲盒环保计划',
    reward: 64,
    rewardLabel: '+¥64 · 🎁礼袋×2',
    rewardSupply: { key: 'gift_bag', count: 2 },
    goals: [
      {
        label: '打包深夜魔法袋',
        target: 2,
        check: (e) => e.type === 'checkout' && Boolean(e.wasBagged)
      },
      {
        label: '正中下怀结账',
        target: 1,
        check: (e) => e.type === 'checkout' && e.matchType === 'perfect'
      }
    ]
  },
  {
    id: 'comm_rare_night_salon',
    icon: '✨',
    title: '深夜珍稀星光品鉴席',
    reward: 66,
    rewardLabel: '+¥66 · 🔥深夜高峰+3单',
    rewardSupply: { rushOrders: 3 },
    goals: [
      {
        label: '研发深夜特调',
        target: 1,
        check: (e) => e.type === 'craft'
      },
      {
        label: '触发黄金套餐',
        target: 1,
        check: (e) => e.type === 'checkout' && Boolean(e.hasCombo)
      }
    ]
  },
  {
    id: 'comm_all_shelf_feast',
    icon: '🏮',
    title: '全货架街角夜宵大满贯',
    reward: 58,
    rewardLabel: '+¥58 · 🍲高汤×2',
    rewardSupply: { key: 'dashi_pack', count: 2 },
    goals: [
      {
        label: '接待街角访客',
        target: 3,
        check: (e) => e.type === 'checkout'
      },
      {
        label: '加热或加冰出餐',
        target: 2,
        check: (e) => e.type === 'checkout' && (Boolean(e.wasHeated) || Boolean(e.wasIced))
      }
    ]
  }
];

