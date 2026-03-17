"use client";

import type { ParsedIntent as ParsedIntentType } from "@/types";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Brain, ArrowRight, Target, Zap, Shield } from "lucide-react";

const ACTION_LABELS: Record<string, string> = {
  swap: "Swap",
  bridge: "Bridge",
  yield: "Yield Strategy",
  hedge: "Hedge",
  buy: "Buy",
  sell: "Sell",
  move: "Rebalance",
  unknown: "Unknown",
};

const CHAIN_LABELS: Record<string, string> = {
  ethereum: "Ethereum",
  base: "Base",
  arbitrum: "Arbitrum One",
  optimism: "Optimism",
  polygon: "Polygon",
  solana: "Solana",
};

const STRATEGY_LABELS: Record<string, string> = {
  "stablecoin-yield": "Stablecoin Yield",
  "liquid-staking": "Liquid Staking",
  "lending": "Lending",
  "dex-lp": "DEX Liquidity",
  "perpetuals": "Perpetuals / Hedge",
  "spot-trade": "Spot Trade",
  "bridge-transfer": "Bridge Transfer",
  "unknown": "Unknown",
};

interface ParsedIntentProps {
  intent: ParsedIntentType;
}

export function ParsedIntentPanel({ intent }: ParsedIntentProps) {
  const confidencePct = Math.round(intent.confidence * 100);

  return (
    <Card className="animate-slide-up">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Brain className="h-4 w-4 text-brand-cyan" />
          <CardTitle>Parsed Intent</CardTitle>
        </div>
        <Badge variant={confidencePct > 80 ? "success" : "warning"}>
          {confidencePct}% confidence
        </Badge>
      </CardHeader>

      {/* Token flow */}
      <div className="mb-4 flex items-center gap-3 rounded-xl bg-surface-3 px-4 py-3">
        <TokenPill label={intent.amountIn ? `${intent.amountIn}` : "—"} token={intent.tokenIn ?? "?"} />
        <ArrowRight className="h-4 w-4 flex-shrink-0 text-zinc-500" />
        <TokenPill label="→" token={intent.tokenOut ?? "Best"} />
      </div>

      {/* Details grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <DataRow icon={<Zap className="h-3.5 w-3.5" />} label="Action" value={ACTION_LABELS[intent.action]} />
        <DataRow icon={<Target className="h-3.5 w-3.5" />} label="Strategy" value={STRATEGY_LABELS[intent.strategyCategory]} />
        <DataRow icon={<Shield className="h-3.5 w-3.5" />} label="Risk Pref" value={capitalize(intent.riskPreference)} />
        <DataRow label="Chain" value={intent.targetChain ? CHAIN_LABELS[intent.targetChain] : CHAIN_LABELS[intent.sourceChain]} />
        <DataRow label="Slippage" value={`${(intent.slippageTolerance / 100).toFixed(1)}%`} />
        <DataRow label="Urgency" value={capitalize(intent.urgency)} />
      </div>

      {/* Keywords */}
      {intent.keywords.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {intent.keywords.map((kw) => (
            <Badge key={kw} variant="dim">{kw}</Badge>
          ))}
        </div>
      )}
    </Card>
  );
}

function TokenPill({ label, token }: { label: string; token: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="font-mono text-xs text-zinc-500">{label}</span>
      <span className="rounded-lg bg-surface-4 px-3 py-1 font-mono text-sm font-bold text-white">
        {token}
      </span>
    </div>
  );
}

function DataRow({ icon, label, value }: { icon?: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-lg bg-surface-3 px-3 py-2.5">
      <div className="mb-1 flex items-center gap-1.5 text-zinc-500">
        {icon}
        <span className="text-xs uppercase tracking-wider">{label}</span>
      </div>
      <div className="text-sm font-semibold text-zinc-100">{value}</div>
    </div>
  );
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
