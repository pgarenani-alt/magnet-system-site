"use client";

import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { BarChart3, TrendingUp, TrendingDown } from "lucide-react";
import { TOKENS, MARKET_OVERVIEW } from "@/data/tokens";
import { cn } from "@/lib/utils";

const FEATURED_TOKENS = ["ETH", "BTC", "SOL", "ARB"] as const;

export function MarketOverview() {
  return (
    <Card className="animate-slide-up">
      <CardHeader>
        <div className="flex items-center gap-2">
          <BarChart3 className="h-4 w-4 text-brand-cyan" />
          <CardTitle>Market Overview</CardTitle>
        </div>
        <span className="text-xs text-zinc-600">Live (mock)</span>
      </CardHeader>

      {/* Market stats */}
      <div className="mb-4 grid grid-cols-2 gap-2">
        {MARKET_OVERVIEW.map((stat) => (
          <div key={stat.label} className="rounded-xl bg-surface-3 px-3 py-2.5">
            <div className="text-xs text-zinc-500 mb-1">{stat.label}</div>
            <div className="font-mono text-sm font-bold text-zinc-100">{stat.value}</div>
            <div className={cn("text-xs font-mono mt-0.5", stat.positive ? "text-emerald-400" : "text-red-400")}>
              {stat.change}
            </div>
          </div>
        ))}
      </div>

      {/* Featured tokens */}
      <div className="space-y-1.5">
        {FEATURED_TOKENS.map((sym) => {
          const token = TOKENS[sym];
          const positive = token.change24h >= 0;
          return (
            <div key={sym} className="flex items-center gap-3 rounded-xl bg-surface-3 px-3 py-2.5">
              <div
                className="h-7 w-7 flex-shrink-0 rounded-full flex items-center justify-center text-sm font-bold"
                style={{ backgroundColor: `${token.color}22`, color: token.color }}
              >
                {token.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-zinc-100">{sym}</span>
                  <span className="font-mono text-sm text-zinc-100">
                    ${token.price.toLocaleString("en-US", { maximumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-0.5">
                  <span className="text-xs text-zinc-500">{token.name}</span>
                  <div className={cn("flex items-center gap-1 text-xs font-mono", positive ? "text-emerald-400" : "text-red-400")}>
                    {positive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                    {positive ? "+" : ""}{token.change24h.toFixed(1)}%
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
