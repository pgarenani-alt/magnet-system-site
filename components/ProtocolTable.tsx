"use client";

import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Table2, Shield, ExternalLink } from "lucide-react";
import { PROTOCOLS } from "@/data/protocols";
import { cn } from "@/lib/utils";

export function ProtocolTable() {
  const sorted = [...PROTOCOLS].sort((a, b) => a.riskScore - b.riskScore);

  return (
    <Card className="animate-slide-up">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Table2 className="h-4 w-4 text-brand-cyan" />
          <CardTitle>Protocol Comparison</CardTitle>
        </div>
      </CardHeader>

      <div className="overflow-x-auto -mx-1">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border-dim">
              {["Protocol", "Category", "TVL", "APY", "Risk", "Audited"].map((h) => (
                <th key={h} className="pb-2 text-left text-zinc-600 uppercase tracking-widest font-medium px-1">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border-dim">
            {sorted.map((protocol) => (
              <tr key={protocol.id} className="hover:bg-surface-3 transition-colors">
                <td className="py-2.5 px-1">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: protocol.color }} />
                    <span className="font-semibold text-zinc-200">{protocol.name}</span>
                  </div>
                </td>
                <td className="py-2.5 px-1">
                  <Badge variant="dim">{protocol.category.replace("-", " ")}</Badge>
                </td>
                <td className="py-2.5 px-1 font-mono text-zinc-300">{protocol.tvl}</td>
                <td className="py-2.5 px-1 font-mono text-emerald-400">{protocol.apy}</td>
                <td className="py-2.5 px-1">
                  <div className="flex items-center gap-1.5">
                    <div
                      className="h-1.5 w-10 rounded-full bg-surface-4 overflow-hidden"
                    >
                      <div
                        className={cn(
                          "h-full rounded-full",
                          protocol.riskScore < 25 ? "bg-emerald-500" :
                          protocol.riskScore < 50 ? "bg-amber-500" : "bg-red-500"
                        )}
                        style={{ width: `${protocol.riskScore}%` }}
                      />
                    </div>
                    <span className={cn(
                      "font-mono",
                      protocol.riskScore < 25 ? "text-emerald-400" :
                      protocol.riskScore < 50 ? "text-amber-400" : "text-red-400"
                    )}>
                      {protocol.riskScore}
                    </span>
                  </div>
                </td>
                <td className="py-2.5 px-1">
                  {protocol.audited
                    ? <Shield className="h-3.5 w-3.5 text-emerald-400" />
                    : <span className="text-zinc-600">—</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
