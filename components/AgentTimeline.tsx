"use client";

import type { AgentLogEntry } from "@/types";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Terminal, CheckCircle2, AlertTriangle, Info } from "lucide-react";
import { cn } from "@/lib/utils";

const STATUS_ICON: Record<string, React.ReactNode> = {
  ok:   <CheckCircle2 className="h-3 w-3 text-emerald-400" />,
  warn: <AlertTriangle className="h-3 w-3 text-amber-400" />,
  info: <Info className="h-3 w-3 text-sky-400" />,
};

interface AgentTimelineProps {
  entries: AgentLogEntry[];
}

export function AgentTimeline({ entries }: AgentTimelineProps) {
  return (
    <Card className="animate-slide-up">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-brand-cyan" />
          <CardTitle>Agent Reasoning Log</CardTitle>
        </div>
      </CardHeader>

      <div className="space-y-1 font-mono text-xs">
        {entries.map((entry, i) => (
          <div key={i} className="flex items-start gap-2 rounded-lg px-2 py-1.5 hover:bg-surface-3 transition-colors">
            <span className="flex-shrink-0 text-zinc-700 w-20 truncate">{entry.timestamp}</span>
            <span className={cn("flex-shrink-0 w-12 font-bold", {
              "text-brand-cyan": entry.phase === "PARSE",
              "text-brand-purple": entry.phase === "ROUTE",
              "text-amber-400": entry.phase === "RISK" || entry.phase === "BRIDGE",
              "text-emerald-400": entry.phase === "SIM" || entry.phase === "DONE",
              "text-zinc-400": entry.phase === "INIT",
            })}>
              {entry.phase}
            </span>
            <span className="flex-1 text-zinc-400 leading-relaxed">{entry.message}</span>
            <span className="flex-shrink-0">{STATUS_ICON[entry.status]}</span>
          </div>
        ))}
        {/* Blinking cursor */}
        <div className="flex items-center gap-2 px-2 py-1.5">
          <span className="text-zinc-700 w-20" />
          <span className="text-zinc-600 animate-blink">█</span>
        </div>
      </div>
    </Card>
  );
}
