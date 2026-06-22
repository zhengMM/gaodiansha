export type CategoryType = "eat" | "drink" | "horoscope";

export type ZodiacSign =
  | "aries"
  | "taurus"
  | "gemini"
  | "cancer"
  | "leo"
  | "virgo"
  | "libra"
  | "scorpio"
  | "sagittarius"
  | "capricorn"
  | "aquarius"
  | "pisces";

export interface HoroscopeDateInfo {
  weekday: string;
  weekdayEn: string;
  gregorian: string;
  lunar: string;
  solarTerm: string;
  quote: string;
  quoteEn: string;
}

export interface HoroscopeRatings {
  health: number;
  luck: number;
  love: number;
  overall: number;
}

export interface HoroscopeResult {
  sign: ZodiacSign;
  signName: string;
  signEmoji: string;
  date: HoroscopeDateInfo;
  ratings: HoroscopeRatings;
  lucky: {
    direction: string;
    sign: string;
    number: number;
    color: string;
  };
  fortune: {
    love: string;
    wealth: string;
    career: string;
    overall: string;
  };
  tip: string;
  chickenSoup: string;
  timestamp: string;
}

export interface FoodItem {
  id: string;
  name: string;
  emoji: string;
  tags: string[];
  vibe: string;
}

export interface DrinkItem {
  id: string;
  name: string;
  emoji: string;
  tags: string[];
  vibe: string;
}

export interface RandomResult {
  item: FoodItem | DrinkItem;
  roast: string;
  category: CategoryType;
  timestamp: string;
  /** 手动填写的「请谁吃」对象，仅 eat 时有值 */
  invitee?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
