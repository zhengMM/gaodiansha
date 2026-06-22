import { NextResponse } from "next/server";
import { buildHoroscope } from "@/lib/data/horoscope";
import { isValidZodiacSign } from "@/lib/data/zodiac";
import type { ApiResponse, HoroscopeResult } from "@/types";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const sign = searchParams.get("sign");

  if (!sign || !isValidZodiacSign(sign)) {
    return NextResponse.json(
      { success: false, data: null, message: "请提供有效的星座参数" },
      { status: 400 }
    );
  }

  const result = buildHoroscope(sign);

  const response: ApiResponse<HoroscopeResult> = {
    success: true,
    data: result,
    message: "今日运势已生成",
  };

  return NextResponse.json(response);
}
