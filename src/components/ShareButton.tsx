"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Share2, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { formatInviteeShareLine } from "@/lib/invitee";
import type { RandomResult } from "@/types";

interface ShareButtonProps {
  result: RandomResult | null;
  disabled?: boolean;
}

export function ShareButton({ result, disabled }: ShareButtonProps) {
  const [copied, setCopied] = useState(false);
  const [canNativeShare, setCanNativeShare] = useState(false);

  useEffect(() => {
    setCanNativeShare(typeof navigator !== "undefined" && !!navigator.share);
  }, []);

  const getShareText = () => {
    if (!result) return "";
    const type = result.category === "eat" ? "吃" : "喝";
    const item = result.item;
    const inviteeLine = result.invitee
      ? `${formatInviteeShareLine(result.invitee)}\n`
      : "";
    return `【今天整点啥】今日${type}啥：${item.emoji} ${item.name}\n${inviteeLine}\nAI毒舌：${result.roast}\n\n#今天整点啥 #随机决定`;
  };

  const handleShare = async () => {
    if (!result) return;
    const text = getShareText();

    if (navigator.share) {
      try {
        await navigator.share({
          title: "今天整点啥",
          text,
        });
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
