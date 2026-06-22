"use client";

import { ZODIAC_SIGNS } from "@/lib/data/zodiac";
import { cn } from "@/lib/utils";
import type { ZodiacSign } from "@/types";

interface ZodiacSelectorProps {
  value: ZodiacSign | null;
  onChange: (sign: ZodiacSign) => void;
  disabled?: boolean;
}

export function ZodiacSelector({ value, onChange, disabled }: ZodiacSelectorProps) {
  return (
    <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
      {ZODIAC_SIGNS.map((sign) => {
        const selected = value === sign.id;
        return (
          <button
            key={sign.id}
            type="button"
            disabled={disabled}
            onClick={() => onChange(sign.id)}
            className={cn(
              "flex flex-col items-center gap-1 rounded-lg border-2 px-1 py-2 text-xs transition-all",
              "bg-card/60 backdrop-blur-md disabled:cursor-not-allowed disabled:opacity-50",
              selected
                ? "border-neon-pink/60 bg-neon-pink/10 shadow-[0_0_12px_rgba(255,45,149,0.3)]"
                : "border-neon-cyan/20 hover:border-neon-cyan/40"
            )}
          >
            <span className="text-xl leading-none">{sign.emoji}</span>
            <span className={cn("font-medium", selected ? "text-neon-pink" : "text-foreground/80")}>
              {sign.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}
