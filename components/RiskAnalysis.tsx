"use client";

import type { RiskAnalysis as RiskAnalysisType } from "@/types";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { ShieldAlert, ShieldCheck, AlertTriangle, Info } from "lucide-react";
import { cn } from "@/lib/utils";

const SEVERITY_STYLES = {
  low:    { badge: "success" as const, icon: <ShieldCheck className="h-3.5 w-3.5" />, color: "text-emerald-400" },
  medium: { badge: "warning" as const, icon: <AlertTriangle className="h-3.5 w-3.5" />, color: "text-amber-400" },
  high:   { badge: "danger"  as const, icon: <ShieldAlert className="h-3.5 w-3.5" />, color: "text-red-400" },
};

const OVERALL_STYLES: Record<string, { badge: "success" | "warning" | "danger" | "info"; border: string }> = {
  Low:       { badge: "success", border: "border-emerald-800/40" },
  Moderate:  { badge: "warning", border: "border-amber-800/40" },
  High:      { badge: "danger",  border: "border-red-800/40" },
  "Very High": { badge: "danger", border: "border-red-700/60" },
};

interface RiskAnalysisProps {
  risk: RiskAnalysisType;
}

export function RiskAnalysisPanel({ risk }: RiskAnalysisProps) {
  const overall = OVERALL_STYLES[risk.overallLabel];

  return (
    <Card className={cn("animate-slide-up border", overall.border)}>
      <CardHeader>
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-4 w-4 text-brand-cyan" />
          <CardTitle>Risk Analysis</CardTitle>
        </div>
        <Badge variant={overall.badge}>{risk.overallLabel} Risk</Badge>
      </CardHeader>

      {/* Overall score */}
      <div className="mb-4 rounded-xl bg-surface-3 p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm text-zinc-400">Overall Risk Score</span>
          <span className={cn("font-mono text-2xl font-bold", risk.overallScore > 50 ? "text-red-400" : risk.overallScore > 25 ? "text-amber-400" : "text-emerald-400")}>
            {risk.overallScore}
          </span>
        </div>
        <ProgressBar value={risk.overallScore} showLabel={false} />
      </div>

      {/* Individual risk dimensions */}
      <div className="mb-4 space-y-3">
        <RiskDimension label="Smart Contract" value={risk.smartContractRisk} />
        <RiskDimension label="Bridge Risk" value={risk.bridgeRisk} />
        <RiskDimension label="Slippage" value={risk.slippageRisk} />
        <RiskDimension label="Liquidity" value={risk.liquidityRisk} />
        <RiskDimension label="Concentration" value={risk.concentrationRisk} />
      </div>

      {/* Risk flags */}
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-widest text-zinc-600">Risk Flags</p>
        {risk.flags.map((flag) => {
          const s = SEVERITY_STYLES[flag.severity];
          return (
            <div key={flag.type} className="rounded-xl bg-surface-3 p-3">
              <div className="flex items-center gap-2 mb-1">
                <span className={s.color}>{s.icon}</span>
                <span className="text-sm font-medium text-zinc-200">{flag.label}</span>
                <Badge variant={s.badge} className="ml-auto capitalize">{flag.severity}</Badge>
              </div>
              <p className="text-xs text-zinc-500 leading-relaxed">{flag.description}</p>
            </div>
          );
        })}
      </div>

      {/* Disclaimer */}
      <div className="mt-3 flex items-start gap-2 rounded-xl border border-border-dim bg-surface-1 p-3">
        <Info className="h-3.5 w-3.5 flex-shrink-0 text-zinc-600 mt-0.5" />
        <p className="text-xs text-zinc-600">Risk scores are simulated. Not financial advice. Always DYOR before executing real trades.</p>
      </div>
    </Card>
  );
}

function RiskDimension({ label, value }: { label: string; value: number }) {
  const color = value > 50 ? "text-red-400" : value > 25 ? "text-amber-400" : "text-emerald-400";
  return (
    <div className="flex items-center gap-3">
      <span className="w-32 flex-shrink-0 text-xs text-zinc-500">{label}</span>
      <div className="flex-1">
        <ProgressBar value={value} showLabel={false} />
      </div>
      <span className={cn("w-8 flex-shrink-0 text-right font-mono text-xs", color)}>{value}</span>
    </div>
  );
}
