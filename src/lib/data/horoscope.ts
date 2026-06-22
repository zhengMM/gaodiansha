import { getHoroscopeDateInfo } from "@/lib/horoscope/date";
import { pickBySeed, ratingBySeed, getDailySeed } from "@/lib/horoscope/seed";
import { getZodiacMeta, ZODIAC_SIGNS } from "@/lib/data/zodiac";
import type { HoroscopeResult, ZodiacSign } from "@/types";

const LOVE_FORTUNES = [
  "单身的你今天魅力在线，不妨多参加社交活动，缘分可能在不经意间出现。已有伴侣的，适合安排一次轻松约会，增进感情。",
  "感情方面宜主动表达，藏着掖着容易让对方猜不透。一句真诚的关心，比昂贵的礼物更打动人心。",
  "今日桃花运势平稳，不必刻意追求。把精力放在自我提升上，好的感情自然会靠近。",
  "适合与旧友叙旧，说不定能擦出新的火花。已有伴侣者，注意倾听对方的想法，少讲道理多共情。",
];

const WEALTH_FORTUNES = [
  "财运平稳，不宜冲动消费。看到心动的东西先放购物车冷静24小时。",
  "小有进账的可能，但别指望天上掉馅饼。稳健理财比冒险投机更靠谱。",
  "今日适合整理账目，搞清楚钱花哪儿了。记账是成年人最高级的自律。",
  "偏财运一般，正财尚可。认真搞钱的人，运气都不会太差。",
];

const CAREER_FORTUNES = [
  "工作上可能遇到小挑战，保持耐心，问题终会迎刃而解。同事间的协作比单打独斗更有效。",
  "适合推进搁置已久的项目，今日执行力在线。领导可能会注意到你的努力。",
  "不宜做重大决策，多收集信息、多请教前辈。稳中求进是今天的关键词。",
  "创意灵感不错，适合头脑风暴。提出的想法可能被采纳，记得大胆表达。",
];

const OVERALL_FORTUNES = [
  "整体运势不错，适合与人交流合作。团队合作能带来意想不到的收获，多听听他人的建议。",
  "今天是充满可能性的一天，保持开放心态。小事顺了，大事自然也会跟着顺。",
  "运势平稳向上，适合处理积压事务。别拖延，今日事今日毕。",
  "情绪管理是今天的课题，遇事不急不躁。好心态是最好的开运物。",
];

const TIPS = [
  "保持耐心，好事多磨。",
  "多喝水，少内耗。",
  "今日宜微笑，忌钻牛角尖。",
  "早点睡，比什么转运符都管用。",
  "遇事不决，先吃顿好的再说。",
];

const CHICKEN_SOUPS = [
  "你身上的每一寸赘肉，都是向生活妥协的标志。",
  "人生没有白走的路，每一步都算数——包括你去便利店买零食那几步。",
  "今天的你，配得上所有美好的事物，除了早八的闹钟。",
  "命运掌握在自己手中，但外卖掌握在骑手手中。",
  "星光不问赶路人，但闹钟会。",
  "生活不止眼前的苟且，还有明天的苟且。",
];

const LUCKY_DIRECTIONS = ["东方", "南方", "西方", "北方", "东南方向", "西南方向", "东北方向", "西北方向"];
const LUCKY_COLORS = ["珊瑚红", "钻石蓝", "翡翠绿", "琥珀黄", "薰衣草紫", "玫瑰金", "星空黑", "云朵白"];

export function buildHoroscope(sign: ZodiacSign, date: Date = new Date()): HoroscopeResult {
  const seed = getDailySeed(date, sign);
  const meta = getZodiacMeta(sign);
  const luckySignMeta = pickBySeed(ZODIAC_SIGNS.filter((s) => s.id !== sign), seed, 3);

  return {
    sign,
    signName: meta.name,
    signEmoji: meta.emoji,
    date: getHoroscopeDateInfo(date),
    ratings: {
      health: ratingBySeed(seed, 0),
      luck: ratingBySeed(seed, 1),
      love: ratingBySeed(seed, 2),
      overall: ratingBySeed(seed, 3),
    },
    lucky: {
      direction: pickBySeed(LUCKY_DIRECTIONS, seed, 0),
      sign: luckySignMeta.name,
      number: (seed % 9) + 1,
      color: pickBySeed(LUCKY_COLORS, seed, 1),
    },
    fortune: {
      love: pickBySeed(LOVE_FORTUNES, seed, 0),
      wealth: pickBySeed(WEALTH_FORTUNES, seed, 1),
      career: pickBySeed(CAREER_FORTUNES, seed, 2),
      overall: pickBySeed(OVERALL_FORTUNES, seed, 3),
    },
    tip: pickBySeed(TIPS, seed, 4),
    chickenSoup: pickBySeed(CHICKEN_SOUPS, seed, 5),
    timestamp: date.toISOString(),
  };
}
