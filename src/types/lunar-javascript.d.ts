declare module "lunar-javascript" {
  export class Solar {
    static fromDate(date: Date): Solar;
    getLunar(): Lunar;
  }

  export class Lunar {
    getYearInGanZhi(): string;
    getYearShengXiao(): string;
    getMonthInChinese(): string;
    getDayInChinese(): string;
    getJieQi(): string | null;
    getPrevJieQi(): JieQi | null;
    getNextJieQi(): JieQi | null;
  }

  export class JieQi {
    getName(): string;
  }
}
