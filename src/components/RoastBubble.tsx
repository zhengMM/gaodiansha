"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Bot, MessageCircle } from "lucide-react";

interface RoastBubbleProps {
  roast: string | null;
  isVisible: boolean;
}

export function RoastBubble({ roast, isVisible }: RoastBubbleProps) {
  return (
    <AnimatePresence mode="wait">
      {isVisible && roast && (
        <motion.div
          key={roast}
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.95 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="relative mt-6"
        >
          <div className="absolute -left-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-neon-pink to-neon-purple shadow-[0_0_15px_rgba(255,45,149,0.5)]">
            <Bot className="h-4 w-4 text-white" />
          </div>
          <div className="rounded-2xl border border-neon-pink/30 bg-card/80 p-4 pl-8 backdrop-blur-md">
            <div className="mb-1 flex items-center gap-1 text-xs font-bold text-neon-pink">
              <MessageCircle className="h-3 w-3" />
              AI 毒舌时刻
            </div>
            <p className="text-sm leading-relaxed text-foreground/90 sm:text-base">
              {roast}
            </p>
          </div>
          <motion.div
            className="absolute -bottom-1 left-6 h-3 w-3 rotate-45 border-b border-r border-neon-pink/30 bg-card/80"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
