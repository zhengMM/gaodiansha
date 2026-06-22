"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative z-10 text-center"
    >
      <motion.div
        className="mb-2 inline-flex items-center gap-2 rounded-full border border-neon-cyan/30 bg-neon-cyan/5 px-4 py-1 text-xs font-medium text-neon-cyan"
        animate={{ boxShadow: ["0 0 10px rgba(0,245,255,0.2)", "0 0 20px rgba(0,245,255,0.4)", "0 0 10px rgba(0,245,255,0.2)"] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <Sparkles className="h-3 w-3" />
        AI 毒舌 · 随机决策 · 告别选择困难
      </motion.div>

      <h1 className="font-display text-4xl font-black tracking-tight sm:text-5xl md:text-6xl">
        <span className="text-gradient-neon glow-pink">今天</span>
        <span className="mx-1 text-foreground">整点</span>
        <span className="text-gradient-neon glow-cyan">啥</span>
      </h1>

      <p className="mt-3 text-sm text-muted-foreground sm:text-base">
        吃什么？喝什么？运势如何？交给命运，顺便挨顿骂
      </p>
    </motion.header>
  );
}
