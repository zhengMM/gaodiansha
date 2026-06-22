import type { ZodiacSign } from "@/types";

export function getDailySeed(date: Date, sign: ZodiacSign): number {
  const key = `${date.toISOString().slice(0, 10)}-${sign}`;
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash << 5) - hash + key.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

export function pickBySeed<T>(arr: T[], seed: number, offset = 0): T {
  return arr[(seed + offset) % arr.length];
}

export function ratingBySeed(seed: number, offset: number): number {
  return ((seed + offset * 7) % 5) + 1;
}
