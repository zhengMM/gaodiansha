"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HoroscopeCard } from "@/components/HoroscopeCard";
import { HoroscopeShareButton } from "@/components/HoroscopeShareButton";
import { ZodiacSelector } from "@/components/ZodiacSelector";
import { buildHoroscope } from "@/lib/data/horoscope";
import type { ApiResponse, HoroscopeResult, ZodiacSign } from "@/types";

const STORAGE_KEY = "gaodiansha-zodiac-sign";

export function HoroscopePanel() {
  const [selectedSign, setSelectedSign] = useState<ZodiacSign | null>(null);
  const [result, setResult] = useState<HoroscopeResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setSelectedSign(saved as ZodiacSign);
  }, []);

  const handleSignChange = (sign: ZodiacSign) => {
    setSelectedSign(sign);
    setResult(null);
    localStorage.setItem(STORAGE_KEY, sign);
  };

  const handleFetch = async () => {
    if (!selectedSign || isLoading) return;

    setIsLoading(true);
    setResult(null);

    try {
      const res = await fetch(`/api/horoscope?sign=${selectedSign}`);
      if (!res.ok) throw new Error("API failed");
      const json: ApiResponse<HoroscopeResult> = await res.json();
      if (json.success) {
        setResult(json.data);
      }
    } catch {
      setResult(buildHoroscope(selectedSign));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-sm font-medium text-muted-foreground">选择你的星座</p>
        <ZodiacSelector
          value={selectedSign}
          onChange={handleSignChange}
          disabled={isLoading}
        />
      </div>

      <HoroscopeCard result={result} isLoading={isLoading} />

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
        <motion.div className="flex-1 sm:flex-none" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
          <Button
            variant="cyber"
            size="xl"
            onClick={handleFetch}
            disabled={!selectedSign || isLoading}
            className="w-full gap-3 text-lg"
          >
            <Sparkles className="h-5 w-5" />
            {isLoading ? "星象感应中..." : "查看今日运势"}
          </Button>
        </motion.div>

        <HoroscopeShareButton result={result} disabled={isLoading} />
      </div>
    </div>
  );
}
