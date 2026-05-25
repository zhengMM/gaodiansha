import { NextRequest, NextResponse } from "next/server";
import { getRoastForItem } from "@/lib/data/roasts";
import type { ApiResponse } from "@/types";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { category, name, tags } = body as {
      category: "eat" | "drink";
      name: string;
      tags?: string[];
    };

    if (!category || !name) {
      return NextResponse.json(
        { success: false, message: "缺少 category 或 name" },
        { status: 400 }
      );
    }

    const roast = getRoastForItem(category, name, tags ?? []);

    const response: ApiResponse<{ roast: string }> = {
      success: true,
      data: { roast },
      message: "毒舌文案已生成",
    };

    return NextResponse.json(response);
  } catch {
    return NextResponse.json(
      { success: false, message: "请求格式错误" },
      { status: 400 }
    );
  }
}
