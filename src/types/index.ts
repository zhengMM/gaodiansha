export type CategoryType = "eat" | "drink";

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
