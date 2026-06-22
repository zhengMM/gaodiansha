"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Dices, RefreshCw, Utensils, Coffee, UserRound, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ResultCard } from "@/components/ResultCard";
import { RoastBubble } from "@/components/RoastBubble";
import { ShareButton } from "@/components/ShareButton";
import { FOOD_ITEMS } from "@/lib/data/food";
import { DRINK_ITEMS } from "@/lib/data/drinks";
import { enhanceEatResult } from "@/lib/invitee";
import { HoroscopePanel } from "@/components/HoroscopePanel";
import { cn, delay, pickRandom } from "@/lib/utils";
import type { ApiResponse, CategoryType, FoodItem, DrinkItem, RandomResult } from "@/types";

const SPIN_DURATION = 1800;
const SPIN_INTERVAL = 80;

export function RandomPicker() {
  const [category, setCategory] = useState<CategoryType>("eat");
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinLabel, setSpinLabel] = useState("");
  const [result, setResult] = useState<RandomResult | null>(null);
  const [previewItem, setPreviewItem] = useState<FoodItem | DrinkItem | null>(null);
  const [inviteeName, setInviteeName] = useState("");

  const items = category === "eat" ? FOOD_ITEMS : DRINK_ITEMS;
  const apiPath = category === "eat" ? "/api/random/eat" : "/api/random/drink";

  const runSpinAnimation = useCallback(async () => {
    const labels = ["翻翻菜单...", "问问肚子...", "感应宇宙中...", "命运洗牌中..."];
    let i = 0;
    const labelTimer = setInterval(() => {
      setSpinLabel(labels[i % labels.length]);
      i++;
    }, 400);

    const spinTimer = setInterval(() => {
      setPreviewItem(pickRandom(items));
    }, SPIN_INTERVAL);

    await delay(SPIN_DURATION);

    clearInterval(spinTimer);
    clearInterval(labelTimer);
  }, [items]);

  const handleRandom = async () => {
    if (isSpinning) return;

    setIsSpinning(true);
    setResult(null);
    setPreviewItem(null);

    const spinPromise = runSpinAnimation();

    try {
      const [res] = await Promise.all([
        fetch(apiPath),
        spinPromise,
      ]);

      if (!res.ok) throw new Error("API failed");

      const json: ApiResponse<RandomResult> = await res.json();

      if (json.success) {
        const finalResult = enhanceEatResult(json.data, inviteeName);
        setResult(finalResult);
        setPreviewItem(finalResult.item);
      }
    } catch {
      await spinPromise;
      const item = pickRandom(items);
      const fallback = enhanceEatResult(
        {
          item,
          roast: "网络开小差了，但本地命运之轮照样靠谱 🎲",
          category,
          timestamp: new Date().toISOString(),
        },
        inviteeName
      );
      setResult(fallback);
      setPreviewItem(fallback.item);
    } finally {
      setIsSpinning(false);
      setSpinLabel("");
    }
  };

  const handleTabChange = (value: string) => {
    setCategory(value as CategoryType);
    setResult(null);
    setPreviewItem(null);
  };

  const activeResult = result?.category === category ? result : null;
  const displayItem = isSpinning
    ? previewItem
    : activeResult?.item ?? null;

  return (
    <div className="w-full max-w-lg mx-auto">
      <Tabs value={category} onValueChange={handleTabChange} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="eat" className="gap-2">
            <Utensils className="h-4 w-4" />
            今天吃啥
          </TabsTrigger>
          <TabsTrigger value="drink" className="gap-2">
            <Coffee className="h-4 w-4" />
            今天喝啥
          </TabsTrigger>
          <TabsTrigger value="horoscope" className="gap-2">
            <Sparkles className="h-4 w-4" />
            今日运势
          </TabsTrigger>
        </TabsList>

        <TabsContent value="eat" className="mt-6">
          <PickerPanel
            category="eat"
            displayItem={category === "eat" ? displayItem : null}
            isSpinning={isSpinning && category === "eat"}
            spinLabel={spinLabel}
            result={activeResult}
            inviteeName={inviteeName}
            onInviteeChange={setInviteeName}
            onRandom={handleRandom}
          />
        </TabsContent>

        <TabsContent value="drink" className="mt-6">
          <PickerPanel
            category="drink"
            displayItem={category === "drink" ? displayItem : null}
            isSpinning={isSpinning && category === "drink"}
            spinLabel={spinLabel}
            result={activeResult}
            onRandom={handleRandom}
          />
        </TabsContent>

        <TabsContent value="horoscope" className="mt-6">
          <HoroscopePanel />
        </TabsContent>
      </Tabs>
    </div>
  );
}

interface PickerPanelProps {
  category: CategoryType;
  displayItem: FoodItem | DrinkItem | null;
  isSpinning: boolean;
  spinLabel: string;
  result: RandomResult | null;
  inviteeName?: string;
  onInviteeChange?: (value: string) => void;
  onRandom: () => void;
}

function PickerPanel({
  category,
  displayItem,
  isSpinning,
  spinLabel,
  result,
  inviteeName = "",
  onInviteeChange,
  onRandom,
}: PickerPanelProps) {
  const label = category === "eat" ? "帮我决定吃什么" : "帮我决定喝什么";
  const showInvitee = category === "eat" && onInviteeChange;

  return (
    <div className="space-y-6">
      {showInvitee && (
        <div className="space-y-2">
          <label
            htmlFor="invitee-name"
            className="flex items-center gap-2 text-sm font-medium text-muted-foreground"
          >
            <UserRound className="h-4 w-4 text-neon-cyan" />
            请谁吃（选填）
          </label>
          <input
            id="invitee-name"
            type="text"
            value={inviteeName}
            onChange={(e) => onInviteeChange(e.target.value)}
            placeholder="输入名字，如：张三、老板、冤种室友"
            maxLength={20}
            disabled={isSpinning}
            className={cn(
              "w-full rounded-lg border-2 border-neon-cyan/25 bg-card/60 px-4 py-3 text-sm backdrop-blur-md",
              "placeholder:text-muted-foreground/60 focus:border-neon-pink/50 focus:outline-none focus:ring-2 focus:ring-neon-pink/30",
              "disabled:cursor-not-allowed disabled:opacity-50"
            )}
          />
        </div>
      )}

      <ResultCard
        item={displayItem}
        isSpinning={isSpinning}
        spinLabel={spinLabel}
        invitee={result?.invitee}
      />

      <RoastBubble roast={result?.roast ?? null} isVisible={!!result && !isSpinning} />

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
        <motion.div
          className="flex-1 sm:flex-none"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          <Button
            variant="cyber"
            size="xl"
            onClick={onRandom}
            disabled={isSpinning}
            className="w-full gap-3 text-lg"
          >
            {isSpinning ? (
              <RefreshCw className="h-5 w-5 animate-spin" />
            ) : (
              <Dices className="h-5 w-5" />
            )}
            {isSpinning ? "命运转动中..." : label}
          </Button>
        </motion.div>

        <ShareButton result={result} disabled={isSpinning} />
      </div>
    </div>
  );
}
