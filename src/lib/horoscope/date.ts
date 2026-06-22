import { Solar } from "lunar-javascript";
import { WEEKDAY_QUOTES } from "@/lib/data/quotes";
import type { HoroscopeDateInfo } from "@/types";

const WEEKDAYS_ZH = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];
const WEEKDAYS_EN = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY"];

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

export function getHoroscopeDateInfo(date: Date = new Date()): HoroscopeDateInfo {
  const solar = Solar.fromDate(date);
  const lunar = solar.getLunar();
  const weekday = date.getDay();
  const quote = WEEKDAY_QUOTES[weekday];

  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const hour = date.getHours();
  const minute = date.getMinutes();

  const ganZhiYear = lunar.getYearInGanZhi();
  const shengXiao = lunar.getYearShengXiao();
  const lunarMonth = lunar.getMonthInChinese();
  const lunarDay = lunar.getDayInChinese();

  const jieQi = lunar.getJieQi();
  const prevJie = lunar.getPrevJieQi();
  const nextJie = lunar.getNextJieQi();
  let solarTerm = "无";
  if (jieQi) {
    solarTerm = jieQi;
  } else if (prevJie) {
    solarTerm = `${prevJie.getName()}后`;
  } else if (nextJie) {
    solarTerm = `${nextJie.getName()}前`;
  }

  return {
    weekday: WEEKDAYS_ZH[weekday],
    weekdayEn: WEEKDAYS_EN[weekday],
    gregorian: `${year}年${pad(month)}月${pad(day)}日 ${pad(hour)}时${pad(minute)}分`,
    lunar: `今天是${ganZhiYear}（${shengXiao}）年 ${lunarMonth}${lunarDay}`,
    solarTerm: `节气：${solarTerm}`,
    quote: quote.zh,
    quoteEn: quote.en,
  };
}
