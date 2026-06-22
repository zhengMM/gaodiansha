"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { StarRating } from "@/components/StarRating";
import type { HoroscopeResult } from "@/types";

interface HoroscopeCardProps {
  result: HoroscopeResult | null;
  isLoading?: boolean;
}

export function HoroscopeCard({ result, isLoading }: HoroscopeCardProps) {
  return (
    <Card className="relative overflow-hidden border-2 border-neon-cyan/20 bg-card/60 backdrop-blur-xl border-neon">
      <div className="absolute inset-0 bg-gradient-to-br from-neon-pink/5 via-transparent to-neon-cyan/5" />
      <CardContent className="relative p-0">
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex min-h-[320px] flex-col items-center justify-center gap-4 p-8"
            >
              <motion.span
                className="text-6xl"
                animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
                transition={{ duration: 0.5, repeat: Infinity }}
              >
                ✨
              </motion.span>
              <p className="text-lg font-bold text-neon-cyan">星象感应中...</p>
            </motion.div>
          ) : result ? (
            <motion.div
              key={result.sign}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="divide-y divide-border/50"
            >
              {/* 顶部：星期 + 名言 */}
              <div className="bg-gradient-to-r from-neon-pink/20 via-neon-pink/10 to-transparent px-5 py-4 text-center">
                <h2 className="text-2xl font-black text-foreground sm:text-3xl">
                  {result.date.weekday}
                </h2>
                <p className="mt-0.5 text-xs tracking-widest text-muted-foreground">
                  {result.date.weekdayEn}
                </p>
                <p className="mt-3 text-sm font-medium text-foreground/90">{result.date.quote}</p>
                <p className="mt-1 text-xs italic text-muted-foreground">{result.date.quoteEn}</p>
              </div>

              {/* 日期信息 */}
              <div className="space-y-1 px-5 py-3 text-xs text-muted-foreground">
                <div className="flex flex-wrap items-center justify-between gap-1">
                  <span>{result.date.lunar}</span>
                  <span>{result.date.solarTerm}</span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-1">
                  <span>{result.date.gregorian}</span>
                  <span>{result.date.weekday}</span>
                </div>
              </div>

              {/* 星座 + 星级 */}
              <div className="px-5 py-4">
                <div className="mb-4 flex items-center gap-2">
                  <span className="text-3xl">{result.signEmoji}</span>
                  <h3 className="text-xl font-black text-gradient-neon">
                    星座：{result.signName}
                  </h3>
                </div>
                <div className="space-y-2 rounded-lg border border-neon-cyan/15 bg-background/30 p-3">
                  <StarRating label="健康" value={result.ratings.health} />
                  <StarRating label="幸运" value={result.ratings.luck} />
                  <StarRating label="爱情" value={result.ratings.love} />
                  <StarRating label="综合" value={result.ratings.overall} />
                </div>
              </div>

              {/* 幸运项 */}
              <div className="grid grid-cols-2 gap-x-4 gap-y-2 px-5 py-3 text-sm">
                <LuckyItem label="贵人方位" value={result.lucky.direction} />
                <LuckyItem label="贵人星座" value={result.lucky.sign} />
                <LuckyItem label="幸运数字" value={String(result.lucky.number)} />
                <LuckyItem label="幸运颜色" value={result.lucky.color} />
              </div>

              {/* 运势正文 */}
              <div className="space-y-3 px-5 py-4 text-sm leading-relaxed">
                <FortuneSection title="爱情运势" content={result.fortune.love} />
                <FortuneSection title="财富运势" content={result.fortune.wealth} />
                <FortuneSection title="事业运势" content={result.fortune.career} />
                <FortuneSection title="整体运势" content={result.fortune.overall} highlight />
              </div>

              {/* 提示 + 鸡汤 */}
              <div className="space-y-2 px-5 py-4 text-sm">
                <p>
                  <span className="font-bold text-neon-cyan">提示：</span>
                  <span className="text-muted-foreground">{result.tip}</span>
                </p>
                <p className="rounded-lg border border-neon-pink/20 bg-neon-pink/5 px-3 py-2 text-muted-foreground">
                  <span className="font-bold text-neon-pink">【鸡汤】</span>
                  {result.chickenSoup}
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex min-h-[220px] flex-col items-center justify-center gap-3 p-8 text-center"
            >
              <span className="text-6xl opacity-50">🔮</span>
              <p className="text-muted-foreground">选择你的星座，查看今日运势</p>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}

function LuckyItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-2">
      <span className="shrink-0 text-muted-foreground">{label}：</span>
      <span className="font-medium text-foreground/90">{value}</span>
    </div>
  );
}

function FortuneSection({
  title,
  content,
  highlight,
}: {
  title: string;
  content: string;
  highlight?: boolean;
}) {
  return (
    <div className={highlight ? "rounded-lg border border-neon-pink/20 bg-neon-pink/5 p-3" : ""}>
      <p className="mb-1 font-bold text-foreground/90">{title}</p>
      <p className="text-muted-foreground">{content}</p>
    </div>
  );
}
