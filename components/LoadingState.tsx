"use client";

import { cn } from "@/lib/utils";

const PHASES = [
  { id: "parsing",    label: "Parsing intent",      desc: "Extracting action, tokens, chain preferences..." },
  { id: "planning",   label: "Building route",       desc: "Evaluating protocols, liquidity, fees..." },
  { id: "analyzing",  label: "Analyzing risk",       desc: "Scoring smart contract, bridge, slippage risk..." },
  { id: "simulating", label: "Simulating execution", desc: "Running mock execution path..." },
];

interface LoadingStateProps {
  phase: string;
}

export function LoadingState({ phase }: LoadingStateProps) {
  const currentIdx = PHASES.findIndex((p) => p.id === phase);

  return (
    <div className="rounded-2xl border border-border-subtle bg-surface-1 p-6 animate-fade-in">
      {/* Header */}
      <div className="mb-6 flex items-center gap-3">
        <div className="relative h-8 w-8 flex-shrink-0">
          <div className="absolute inset-0 rounded-full border-2 border-brand-cyan/20" />
          <div className="absolute inset-0 rounded-full border-2 border-brand-cyan border-t-transparent animate-spin" />
        </div>
        <div>
          <div className="text-sm font-semibold text-zinc-100">
            {PHASES[currentIdx]?.label ?? "Processing..."}
          </div>
          <div className="text-xs text-zinc-500">
            {PHASES[currentIdx]?.desc}
          </div>
        </div>
      </div>

      {/* Phase steps */}
      <div className="space-y-3">
        {PHASES.map((p, i) => {
          const done = i < currentIdx;
          const active = i === currentIdx;
          const pending = i > currentIdx;

          return (
            <div key={p.id} className="flex items-center gap-3">
              {/* Status dot */}
              <div className={cn(
                "h-2 w-2 flex-shrink-0 rounded-full",
                done && "bg-emerald-500",
                active && "bg-brand-cyan animate-pulse",
                pending && "bg-surface-4"
              )} />
              <span className={cn(
                "text-sm transition-colors",
                done && "text-zinc-500 line-through decoration-zinc-700",
                active && "text-zinc-100 font-medium",
                pending && "text-zinc-700"
              )}>
                {p.label}
              </span>
              {done && <span className="ml-auto text-xs text-emerald-600">done</span>}
              {active && <span className="ml-auto text-xs text-brand-cyan animate-pulse">•••</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
