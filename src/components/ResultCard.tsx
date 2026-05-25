"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { FoodItem, DrinkItem } from "@/types";

interface ResultCardProps {
  item: FoodItem | DrinkItem | null;
  isSpinning: boolean;
  spinLabel?: string;
  invitee?: string | null;
}

export function ResultCard({ item, isSpinning, spinLabel, invitee }: ResultCardProps) {
  return (
    <Card className="relative overflow-hidden border-2 border-neon-cyan/20 bg-card/60 backdrop-blur-xl border-neon">
      <div className="absolute inset-0 bg-gradient-to-br from-neon-pink/5 via-transparent to-neon-cyan/5" />
      <CardContent className="relative flex min-h-[220px] flex-col items-center justify-center p-8 sm:min-h-[260px]">
        <AnimatePresence mode="wait">
          {isSpinning ? (
            <motion.div
              key="spinning"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-4"
            >
              <motion.span
                className="text-7xl sm:text-8xl"
                animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
                transition={{ duration: 0.3, repeat: Infinity }}
              >
                🎰
              </motion.span>
              <motion.p
                className="text-lg font-bold text-neon-cyan"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              >
                {spinLabel ?? "命运之轮转动中..."}
              </motion.p>
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="h-2 w-2 rounded-full bg-neon-pink"
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.15 }}
                  />
                ))}
              </div>
            </motion.div>
          ) : item ? (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.5, rotateY: 90 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="flex flex-col items-center gap-4 text-center"
            >
              <motion.span
                className="text-8xl sm:text-9xl"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                {item.emoji}
              </motion.span>
              <motion.h2
                className="text-3xl font-black text-gradient-neon sm:text-4xl"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                {item.name}
              </motion.h2>
              {invitee && (
                <motion.p
                  className="text-base font-bold text-neon-pink sm:text-lg"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                >
                  请{" "}
                  <span className="text-neon-cyan">{invitee}</span>{" "}
                  一起吃
                </motion.p>
              )}
              <motion.p
                className="text-sm text-muted-foreground"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                vibe: {item.vibe}
              </motion.p>
              <motion.div
                className="flex flex-wrap justify-center gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                {item.tags.map((tag) => (
                  <Badge key={tag} variant="neon">
                    #{tag}
                  </Badge>
                ))}
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center gap-3 text-center"
            >
              <span className="text-6xl opacity-50">🤔</span>
              <p className="text-muted-foreground">
                点击下方按钮，让宇宙帮你决定
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}
