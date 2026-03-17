"use client";

import type { ExecutionPlan as ExecutionPlanType } from "@/types";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Route, Clock, DollarSign, ChevronRight, GitBranch } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const CHAIN_COLORS: Record<string, string> = {
  ethereum: "text-[#627eea]",
  base:     "text-[#0052ff]",
  arbitrum: "text-[#28a0f0]",
  optimism: "text-[#ff0420]",
  polygon:  "text-[#8247e5]",
  solana:   "text-[#9945ff]",
};

interface ExecutionPlanProps {
  plan: ExecutionPlanType;
}

export function ExecutionPlanPanel({ plan }: ExecutionPlanProps) {
  const [showAlts, setShowAlts] = useState(false);
  const confidencePct = Math.round(plan.confidence * 100);

  return (
    <Card className="animate-slide-up">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Route className="h-4 w-4 text-brand-cyan" />
          <CardTitle>Execution Plan</CardTitle>
        </div>
        <Badge variant="info">{confidencePct}% optimal</Badge>
      </CardHeader>

      {/* Route summary bar */}
      <div className="mb-4 rounded-xl bg-surface-3 px-4 py-2.5">
        <div className="mb-1 text-xs text-zinc-500 uppercase tracking-widest">Route</div>
        <div className="font-mono text-xs text-zinc-200 break-all">{plan.route}</div>
      </div>

      {/* Stats row */}
      <div className="mb-4 grid grid-cols-3 gap-2">
        <StatCard icon={<DollarSign className="h-3.5 w-3.5" />} label="Est. Fee" value={plan.totalEstimatedFee} />
        <StatCard icon={<Clock className="h-3.5 w-3.5" />} label="Est. Time" value={plan.totalEstimatedTime} />
        <StatCard icon={<GitBranch className="h-3.5 w-3.5" />} label="Protocols" value={plan.protocols.length.toString()} />
      </div>

      {/* Steps */}
      <div className="space-y-2">
        {plan.steps.map((step, i) => (
          <div
            key={step.step}
            className={cn(
              "flex gap-3 rounded-xl bg-surface-3 p-3 transition-all",
              i === plan.steps.length - 1 && "opacity-70"
            )}
          >
            {/* Step number */}
            <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-surface-4 text-xs font-bold text-zinc-400">
              {step.step}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-medium text-zinc-200 truncate">{step.action}</p>
                <span className="font-mono text-xs text-zinc-500 flex-shrink-0">{step.estimatedGas}</span>
              </div>
              <div className="mt-1 flex items-center gap-2">
                <span className="text-xs text-zinc-500">{step.protocol}</span>
                <span className="text-zinc-700">·</span>
                <span className={cn("text-xs font-mono", CHAIN_COLORS[step.chain] ?? "text-zinc-400")}>
                  {step.chain}
                </span>
                {step.notes && (
                  <>
                    <span className="text-zinc-700">·</span>
                    <span className="text-xs text-zinc-600 truncate">{step.notes}</span>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Alternative routes toggle */}
      <div className="mt-4">
        <button
          onClick={() => setShowAlts(!showAlts)}
          className="flex w-full items-center justify-between rounded-lg px-1 py-2 text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
        >
          <span className="flex items-center gap-1">
            <GitBranch className="h-3 w-3" />
            {plan.alternativeRoutes.length} alternative routes
          </span>
          <ChevronRight className={cn("h-3 w-3 transition-transform", showAlts && "rotate-90")} />
        </button>

        {showAlts && (
          <div className="mt-2 space-y-2 animate-fade-in">
            {plan.alternativeRoutes.map((alt) => (
              <div key={alt.name} className="rounded-xl border border-border-dim bg-surface-1 p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-zinc-300">{alt.name}</span>
                  <span className="font-mono text-xs text-zinc-400">{alt.estimatedFee}</span>
                </div>
                <div className="flex gap-1 flex-wrap mb-2">
                  {alt.protocols.map((p) => (
                    <Badge key={p} variant="dim">{p}</Badge>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="text-emerald-400"><span className="text-zinc-600">+ </span>{alt.pros}</div>
                  <div className="text-red-400"><span className="text-zinc-600">- </span>{alt.cons}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Card>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-xl bg-surface-3 px-3 py-2.5">
      <div className="mb-1 flex items-center gap-1 text-xs text-zinc-500">
        {icon}
        <span>{label}</span>
      </div>
      <div className="font-mono text-sm font-bold text-zinc-100">{value}</div>
    </div>
  );
}
