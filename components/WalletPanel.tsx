"use client";

import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Wallet, TrendingUp } from "lucide-react";
import { MOCK_WALLET } from "@/data/mockWallet";
import { TOKENS } from "@/data/tokens";
import { formatUsd } from "@/lib/utils";

const CHAIN_SHORT: Record<string, string> = {
  ethereum: "ETH",
  base: "BASE",
  arbitrum: "ARB",
  optimism: "OP",
  polygon: "MATIC",
  solana: "SOL",
};

export function WalletPanel() {
  return (
    <Card className="animate-slide-up">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Wallet className="h-4 w-4 text-brand-cyan" />
          <CardTitle>Portfolio</CardTitle>
        </div>
        <Badge variant="dim">{MOCK_WALLET.ensName}</Badge>
      </CardHeader>

      {/* Total value */}
      <div className="mb-4 rounded-xl bg-gradient-to-br from-surface-3 to-surface-4 p-4">
        <div className="text-xs text-zinc-500 mb-1">Total Value</div>
        <div className="font-mono text-2xl font-bold text-white">
          {formatUsd(MOCK_WALLET.totalValueUsd)}
        </div>
        <div className="mt-1 font-mono text-xs text-zinc-500">{MOCK_WALLET.address}</div>
      </div>

      {/* Balances */}
      <div className="space-y-1.5">
        {MOCK_WALLET.balances.map((bal, i) => {
          const token = TOKENS[bal.token];
          const pctOfPortfolio = (bal.valueUsd / MOCK_WALLET.totalValueUsd) * 100;
          return (
            <div key={i} className="flex items-center gap-3 rounded-xl bg-surface-3 px-3 py-2.5 hover:bg-surface-4 transition-colors">
              <div
                className="h-7 w-7 flex-shrink-0 rounded-full flex items-center justify-center text-sm font-bold"
                style={{ backgroundColor: `${token?.color ?? "#888"}22`, color: token?.color ?? "#888" }}
              >
                {token?.icon ?? bal.token[0]}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-zinc-100">{bal.token}</span>
                  <span className="font-mono text-sm text-zinc-100">{formatUsd(bal.valueUsd)}</span>
                </div>
                <div className="flex items-center justify-between mt-0.5">
                  <span className="text-xs text-zinc-500">{bal.amount} · {CHAIN_SHORT[bal.chain]}</span>
                  <span className="text-xs text-zinc-600">{pctOfPortfolio.toFixed(1)}%</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
