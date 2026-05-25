import { NextResponse } from "next/server";
import { FOOD_ITEMS } from "@/lib/data/food";
import { getRoastForItem } from "@/lib/data/roasts";
import { pickRandom } from "@/lib/utils";
import type { ApiResponse, RandomResult } from "@/types";

export async function GET() {
  const item = pickRandom(FOOD_ITEMS);
  const roast = getRoastForItem("eat", item.name, item.tags);

  const result: RandomResult = {
    item,
    roast,
    category: "eat",
    timestamp: new Date().toISOString(),
  };

  const response: ApiResponse<RandomResult> = {
    success: true,
    data: result,
    message: "今日吃啥已锁定",
  };

  return NextResponse.json(response);
}
