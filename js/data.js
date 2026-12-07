// ============================================================================
// 24H 街角微光便利店 · 内容与图鉴数据
// ============================================================================

export const PERIODS = {
  dawn: {
    id: 'dawn',
    label: '清晨',
    sampleTime: '06:30',
    whisper: '清晨六点半，刚蒸好的关东煮锅盖上凝着细密水珠。'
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
    whisper: '晚霞把街角染成柿子色，收银机旁的小灯刚好亮起。'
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

export const ITEMS = [
  // ---- 热食柜 (hot) ----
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

  // ---- 冷饮柜 (cold) ----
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
    tags: ['鲜香', '小零食', '猫咪最爱'],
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

  // ---- 杂货架 (sundries) ----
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
    desc: '给快没电的旧随身听、吉他调音器，或者偶尔卡顿的怀表。',
    tags: ['续航', '复古', '应急'],
    icon: `<svg viewBox="0 0 40 40" fill="none"><rect x="12" y="11" width="16" height="21" rx="2.5" fill="#4f6d5c" stroke="#f6efe2" stroke-width="1.5"/><rect x="17" y="8" width="6" height="3" rx="1" fill="#f6efe2"/><path d="M20 17v6M17 20h6" stroke="#e6a84f" stroke-width="1.8" stroke-linecap="round"/></svg>`
  },

  // ---- 神秘特调 (special / 5 curios, 2 unlocked initially + 3 unlockable) ----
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
  }
];

// ============================================================================
// 10 位奇妙顾客档案
// ============================================================================

export const CUSTOMERS = [
  {
    id: 'linchuan',
    name: '林川',
    role: '凌晨刚发完版本的前端工程师',
    periods: ['night', 'predawn'],
    request: '“呼……终于把最后一个线上 bug 修完了。胃里空得发慌，又有点冷，想吃点热乎、能捧在手里喘口气的东西。”',
    hints: ['胃里发空', '有点冷', '热乎慰藉'],
    perfectItems: ['oden', 'sweet_potato', 'onigiri'],
    warmItems: ['ginger_cola', 'hot_milk', 'hand_warmer', 'pause_hourglass'],
    responses: {
      perfect: '“哇，这口热汤下去整个人都活过来了！谢谢你，今晚的便利店比任何会议室都温柔。”',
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
    warmItems: ['hand_warmer', 'cloud_candy'],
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
    warmItems: ['plum_wine', 'postcard', 'black_coffee'],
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
    perfectItems: ['hot_milk', 'bandaid', 'cloud_candy'],
    warmItems: ['oden', 'sweet_potato', 'hand_warmer'],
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
    hints: ['淋了雨', '手指发冷', '驱寒挡雨'],
    perfectItems: ['umbrella', 'ginger_cola', 'hand_warmer'],
    warmItems: ['oden', 'battery', 'sweet_potato'],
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
    hints: ['毕业告白', '需要勇气', '纸笔心意'],
    perfectItems: ['courage_can', 'postcard', 'peach_soda'],
    warmItems: ['plum_wine', 'old_summer', 'mint_water'],
    responses: {
      perfect: '“嗯！握在手里突然不那么紧张了……明天我一定会好好说出口的，谢谢你！”',
      warm: '“喝一口好像心里亮堂了一点。就算明天结巴了，应该也没关系吧？”',
      curious: '“虽然有点出乎意料，但老板你这么淡定，我也跟着放松下来了。”'
    },
    bio: '书包挂着一只褪色的蓝鲸挂件。每次放学路过都会在玻璃窗外张望两秒。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="44" ry="26" fill="#2f3f58"/><path d="M55 125l15 16 15-16" fill="#f6efe2"/><circle cx="70" cy="76" r="32" fill="#f5dec8"/><path d="M38 74c0-24 14-38 32-38s32 14 32 38c-7-11-16-16-32-16s-25 5-32 16Z" fill="#2a2422"/><circle cx="58" cy="78" r="2.7" fill="#2a2422"/><circle cx="82" cy="78" r="2.7" fill="#2a2422"/><ellipse cx="51" cy="84" rx="4" ry="2.2" fill="#e89a8c" opacity=".6"/><ellipse cx="89" cy="84" rx="4" ry="2.2" fill="#e89a8c" opacity=".6"/><path d="M64 90c3.5 2.5 8.5 2.5 12 0" stroke="#8a5a4a" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'laozhou',
    name: '老周',
    role: '开第一班 05:30 公交车的老师傅',
    periods: ['dawn'],
    request: '“早啊小老板！还有二十分钟发首班车，路上风大，给我拿份顶饱又能提提神的早饭吧。”',
    hints: ['清晨早班', '顶饱扎实', '提神醒脑'],
    perfectItems: ['onigiri', 'black_coffee', 'oden'],
    warmItems: ['hot_milk', 'sweet_potato', 'hand_warmer'],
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
    request: '“脑子彻底打结了，第三章的密室怎么也推不下去……需要一点清爽、带气泡或者微苦的东西把思绪冲开。”',
    hints: ['灵感枯竭', '清爽提神', '气泡或黑咖'],
    perfectItems: ['black_coffee', 'mint_water', 'peach_soda'],
    warmItems: ['plum_wine', 'pause_hourglass', 'postcard'],
    responses: {
      perfect: '“咕嘟——啊，有了！凶手根本没离开过便利店！我先冲回去写完这一章！”',
      warm: '“嗯，稍微慢下来喘口气，反而想通了一个细节。谢谢你的招待。”',
      curious: '“有意思，或许我可以把这件东西写进下一章的伏笔里。”'
    },
    bio: '随身带一支墨水快用完的钢笔。每当写到转折点，就会来买一瓶冰镇气泡水。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="46" ry="26" fill="#4f5646"/><circle cx="70" cy="76" r="32" fill="#eed6be"/><path d="M36 78c0-28 15-43 34-43 18 0 34 15 34 43-8-14-18-20-34-20s-26 6-34 20Z" fill="#352d28"/><circle cx="57" cy="77" r="7" stroke="#2c241e" stroke-width="1.8"/><circle cx="83" cy="77" r="7" stroke="#2c241e" stroke-width="1.8"/><path d="M64 77h12" stroke="#2c241e" stroke-width="1.8"/><circle cx="57" cy="77" r="2" fill="#2c241e"/><circle cx="83" cy="77" r="2" fill="#2c241e"/><path d="M65 92h10" stroke="#7a5646" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'wanwan',
    name: '晚晚',
    role: '刚搬到这座城市第一周的插画师',
    periods: ['dusk', 'night'],
    request: '“刚把画箱拆完，新家还有点空荡荡的。想买点甜甜的、或者能寄给老朋友报平安的小物件。”',
    hints: ['初来乍到', '微甜陪伴', '思念老友'],
    perfectItems: ['postcard', 'peach_soda', 'sweet_potato'],
    warmItems: ['hot_milk', 'plum_wine', 'old_summer'],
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
    request: '“年纪大了，凌晨三点就醒，翻来覆去睡不踏实。给老头子找点温和安神、不折腾肠胃的小东西吧。”',
    hints: ['凌晨失眠', '温和安神', '怀旧安静'],
    perfectItems: ['hot_milk', 'cloud_candy', 'pause_hourglass'],
    warmItems: ['sweet_potato', 'oden', 'old_summer'],
    responses: {
      perfect: '“嗯，温和顺口，心里一下子静下来了。年轻人，今晚谢谢你陪老头子说说话。”',
      warm: '“热乎乎的，拿回去慢慢享用。白天路过巷口记得来我书店喝茶。”',
      curious: '“呵呵，你们年轻人的小店真有意思，带回去放在书架上当摆件也好。”'
    },
    bio: '巷子深处旧书店的掌柜，总能从蒙尘的书页里翻出夹了三十年的银杏叶。',
    portrait: `<svg viewBox="0 0 140 160" fill="none"><ellipse cx="70" cy="148" rx="48" ry="26" fill="#524a44"/><circle cx="70" cy="77" r="33" fill="#ebd2ba"/><path d="M38 68c4-20 16-32 32-32s28 12 32 32c-8-10-18-14-32-14s-24 4-32 14Z" fill="#d9d4ce"/><circle cx="58" cy="78" r="2.5" fill="#2e2722"/><circle cx="82" cy="78" r="2.5" fill="#2e2722"/><path d="M60 91c5 3 15 3 20 0" stroke="#7c5d4c" stroke-width="2" stroke-linecap="round"/><path d="M56 100c8 6 20 6 28 0" stroke="#d9d4ce" stroke-width="5" stroke-linecap="round"/></svg>`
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
  '“哪怕只是微小的一步，也值得打印一张小票纪念。”'
];
