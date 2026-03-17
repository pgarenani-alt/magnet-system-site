"use client";

import type { SimulationResult as SimResultType } from "@/types";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { CheckCircle2, Hash, TrendingUp, TrendingDown, Clock, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

interface SimulationResultProps {
  result: SimResultType;
}

export function SimulationResultPanel({ result }: SimulationResultProps) {
  const shortHash = `${result.txHash.slice(0, 10)}...${result.txHash.slice(-8)}`;
  const time = new Date(result.timestamp).toLocaleTimeString();

  return (
    <Card glow className="animate-slide-up">
      <CardHeader>
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          <CardTitle>Simulation Result</CardTitle>
        </div>
        <Badge variant="success">Simulated</Badge>
      </CardHeader>

      {/* Success banner */}
      <div className="mb-4 rounded-xl border border-emerald-800/40 bg-emerald-950/30 p-4">
        <p className="text-sm leading-relaxed text-emerald-300">{result.summary}</p>
      </div>

      {/* Transaction details */}
      <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
        <DetailRow label="Amount Out" value={result.amountOut} highlight />
        <DetailRow label="Effective Price" value={result.effectivePrice} />
        <DetailRow label="Price Impact" value={result.priceImpact} />
        <DetailRow label="Fee Paid" value={result.feePaid} />
        <DetailRow label="Block" value={`#${result.blockNumber.toLocaleString()}`} />
        <DetailRow label="Time" value={time} />
      </div>

      {/* Tx hash */}
      <div className="mb-4 flex items-center gap-2 rounded-xl bg-surface-3 px-3 py-2.5">
        <Hash className="h-3.5 w-3.5 flex-shrink-0 text-zinc-500" />
        <span className="font-mono text-xs text-zinc-400 truncate">{shortHash}</span>
        <ExternalLink className="ml-auto h-3.5 w-3.5 flex-shrink-0 text-zinc-600" />
        <span className="text-xs text-zinc-600">(mock)</span>
      </div>

      {/* Position summary */}
      <div className="mb-4 rounded-xl bg-surface-3 p-4">
        <p className="mb-3 text-xs uppercase tracking-widest text-zinc-500">Position Summary</p>
        <div className="grid grid-cols-2 gap-3">
          <DetailRow label="Protocol" value={result.positionSummary.protocol} />
          <DetailRow label="Asset" value={result.positionSummary.asset} />
          <DetailRow label="Amount" value={result.positionSummary.amount} highlight />
          <DetailRow label="Est. APY" value={result.positionSummary.estimatedApy} />
          <DetailRow label="Network" value={result.positionSummary.chain} />
          <DetailRow label="Exit Cost" value={result.positionSummary.exitCost} />
        </div>
      </div>

      {/* PnL scenarios */}
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-widest text-zinc-500">PnL Scenarios</p>
        {result.pnlScenarios.map((scenario) => (
          <div key={scenario.label} className="flex items-center gap-3 rounded-xl bg-surface-3 px-3 py-2.5">
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-zinc-200">{scenario.label}</span>
                <span className="text-xs text-zinc-600">{scenario.timeframe}</span>
              </div>
              <p className="mt-0.5 text-xs text-zinc-500">{scenario.outcome}</p>
            </div>
            <div className="flex items-center gap-1 flex-shrink-0">
              {scenario.positive
                ? <TrendingUp className="h-3.5 w-3.5 text-emerald-400" />
                : <TrendingDown className="h-3.5 w-3.5 text-red-400" />}
              <span className={cn("font-mono text-sm font-bold", scenario.positive ? "text-emerald-400" : "text-red-400")}>
                {scenario.delta}
              </span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function DetailRow({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="rounded-lg bg-surface-4 px-3 py-2">
      <div className="mb-0.5 text-xs text-zinc-600">{label}</div>
      <div className={cn("font-mono text-sm font-semibold truncate", highlight ? "text-brand-cyan" : "text-zinc-200")}>
        {value}
      </div>
    </div>
  );
}
