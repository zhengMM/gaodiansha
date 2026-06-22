"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Share2, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import type { HoroscopeResult } from "@/types";

interface HoroscopeShareButtonProps {
  result: HoroscopeResult | null;
  disabled?: boolean;
}

export function HoroscopeShareButton({ result, disabled }: HoroscopeShareButtonProps) {
  const [copied, setCopied] = useState(false);
  const [canNativeShare, setCanNativeShare] = useState(false);

  useEffect(() => {
    setCanNativeShare(typeof navigator !== "undefined" && !!navigator.share);
  }, []);

  const getShareText = () => {
    if (!result) return "";
    const r = result.ratings;
    return [
      `【今天整点啥 · 今日运势】${result.signEmoji} ${result.signName}`,
      `${result.date.weekday} ${result.date.gregorian}`,
      `综合${"★".repeat(r.overall)}${"☆".repeat(5 - r.overall)} | 爱情${"★".repeat(r.love)} | 幸运${"★".repeat(r.luck)}`,
      `幸运数字：${result.lucky.number} | 幸运色：${result.lucky.color}`,
      `整体运势：${result.fortune.overall}`,
      `【鸡汤】${result.chickenSoup}`,
      "",
      "#今天整点啥 #今日运势",
    ].join("\n");
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast.success("已复制到剪贴板，去发朋友圈吧！");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("复制失败，请手动复制");
    }
  };

  const handleShare = async () => {
    if (!result) return;
    const text = getShareText();

    if (navigator.share) {
      try {
        await navigator.share({ title: "今日运势", text });
        toast.success("分享成功！");
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          await copyToClipboard(text);
        }
      }
    } else {
      await copyToClipboard(text);
    }
  };

  return (
    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
      <Button
        variant="neon"
        size="lg"
        onClick={handleShare}
        disabled={disabled || !result}
        className="w-full sm:w-auto"
      >
        {copied ? (
          <Check className="h-4 w-4 text-neon-green" />
        ) : (
          <Share2 className="h-4 w-4" />
        )}
        {copied ? "已复制" : "分享给朋友"}
        {!canNativeShare && !copied && <Copy className="h-3 w-3 opacity-50" />}
      </Button>
    </motion.div>
  );
}
