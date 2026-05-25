import { NextResponse } from "next/server";
import { DRINK_ITEMS } from "@/lib/data/drinks";
import { getRoastForItem } from "@/lib/data/roasts";
import { pickRandom } from "@/lib/utils";
import type { ApiResponse, RandomResult } from "@/types";

export async function GET() {
  const item = pickRandom(DRINK_ITEMS);
  const roast = getRoastForItem("drink", item.name, item.tags);

  const result: RandomResult = {
    item,
    roast,
    category: "drink",
    timestamp: new Date().toISOString(),
  };

  const response: ApiResponse<RandomResult> = {
    success: true,
    data: result,
    message: "今日喝啥已锁定",
  };

  return NextResponse.json(response);
}
