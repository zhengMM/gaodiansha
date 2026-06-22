import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  value: number;
  max?: number;
  label: string;
  className?: string;
}

export function StarRating({ value, max = 5, label, className }: StarRatingProps) {
  return (
    <div className={cn("flex items-center justify-between gap-2 text-sm", className)}>
      <span className="shrink-0 text-muted-foreground">{label}</span>
      <div className="flex items-center gap-0.5">
        {Array.from({ length: max }, (_, i) => (
          <Star
            key={i}
            className={cn(
              "h-3.5 w-3.5",
              i < value
                ? "fill-neon-pink text-neon-pink"
                : "fill-transparent text-muted-foreground/40"
            )}
          />
        ))}
      </div>
    </div>
  );
}
