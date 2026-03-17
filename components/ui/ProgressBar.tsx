import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number; // 0–100
  className?: string;
  color?: "cyan" | "purple" | "green" | "amber" | "red";
  showLabel?: boolean;
  label?: string;
}

const colorStyles: Record<string, string> = {
  cyan:   "bg-brand-cyan",
  purple: "bg-brand-purple",
  green:  "bg-emerald-500",
  amber:  "bg-amber-500",
  red:    "bg-red-500",
};

export function ProgressBar({ value, className, color = "cyan", showLabel, label }: ProgressBarProps) {
  const clampedValue = Math.min(100, Math.max(0, value));
  const barColor = clampedValue > 70 ? "red" : clampedValue > 40 ? "amber" : color;

  return (
    <div className={cn("space-y-1", className)}>
      {(showLabel || label) && (
        <div className="flex justify-between text-xs text-zinc-500">
          <span>{label}</span>
          <span className="font-mono">{clampedValue.toFixed(0)}</span>
        </div>
      )}
      <div className="h-1.5 w-full rounded-full bg-surface-4 overflow-hidden">
        <div
          className={cn("h-full rounded-full transition-all duration-700", colorStyles[barColor])}
          style={{ width: `${clampedValue}%` }}
        />
      </div>
    </div>
  );
}
