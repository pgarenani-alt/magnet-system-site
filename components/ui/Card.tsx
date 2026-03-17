import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  glow?: boolean;
  glowColor?: "cyan" | "purple";
}

export function Card({ children, className, glow, glowColor = "cyan" }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border-dim bg-surface-2 p-4",
        glow && glowColor === "cyan" && "shadow-glow border-brand-cyan/20",
        glow && glowColor === "purple" && "shadow-glow-purple border-brand-purple/20",
        className
      )}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center justify-between mb-3", className)}>
      {children}
    </div>
  );
}

export function CardTitle({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h3 className={cn("text-xs font-semibold uppercase tracking-widest text-zinc-400", className)}>
      {children}
    </h3>
  );
}
