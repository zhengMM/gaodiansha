import type { ZodiacSign } from "@/types";

export interface ZodiacMeta {
  id: ZodiacSign;
  name: string;
  emoji: string;
  dateRange: string;
}

export const ZODIAC_SIGNS: ZodiacMeta[] = [
  { id: "aries", name: "白羊座", emoji: "♈", dateRange: "3.21-4.19" },
  { id: "taurus", name: "金牛座", emoji: "♉", dateRange: "4.20-5.20" },
  { id: "gemini", name: "双子座", emoji: "♊", dateRange: "5.21-6.21" },
  { id: "cancer", name: "巨蟹座", emoji: "♋", dateRange: "6.22-7.22" },
  { id: "leo", name: "狮子座", emoji: "♌", dateRange: "7.23-8.22" },
  { id: "virgo", name: "处女座", emoji: "♍", dateRange: "8.23-9.22" },
  { id: "libra", name: "天秤座", emoji: "♎", dateRange: "9.23-10.23" },
  { id: "scorpio", name: "天蝎座", emoji: "♏", dateRange: "10.24-11.22" },
  { id: "sagittarius", name: "射手座", emoji: "♐", dateRange: "11.23-12.21" },
  { id: "capricorn", name: "摩羯座", emoji: "♑", dateRange: "12.22-1.19" },
  { id: "aquarius", name: "水瓶座", emoji: "♒", dateRange: "1.20-2.18" },
  { id: "pisces", name: "双鱼座", emoji: "♓", dateRange: "2.19-3.20" },
];

export const ZODIAC_SIGN_IDS = ZODIAC_SIGNS.map((s) => s.id);

export function getZodiacMeta(sign: ZodiacSign): ZodiacMeta {
  return ZODIAC_SIGNS.find((s) => s.id === sign) ?? ZODIAC_SIGNS[0];
}

export function isValidZodiacSign(sign: string): sign is ZodiacSign {
  return ZODIAC_SIGN_IDS.includes(sign as ZodiacSign);
}
