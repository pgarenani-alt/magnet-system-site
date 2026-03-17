"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { Zap, ArrowLeft, FlaskConical, ChevronDown, ChevronUp } from "lucide-react";

import { IntentInput } from "@/components/IntentInput";
import { ParsedIntentPanel } from "@/components/ParsedIntent";
import { ExecutionPlanPanel } from "@/components/ExecutionPlan";
import { RiskAnalysisPanel } from "@/components/RiskAnalysis";
import { SimulationResultPanel } from "@/components/SimulationResult";
import { AgentTimeline } from "@/components/AgentTimeline";
import { WalletPanel } from "@/components/WalletPanel";
import { MarketOverview } from "@/components/MarketOverview";
import { SettingsPanel } from "@/components/SettingsPanel";
import { ProtocolTable } from "@/components/ProtocolTable";
import { LoadingState } from "@/components/LoadingState";
import { Badge } from "@/components/ui/Badge";

import { parseIntent } from "@/lib/intentParser";
import { buildExecutionPlan } from "@/lib/executionPlanner";
import { analyzeRisk } from "@/lib/riskAnalyzer";
import { simulate } from "@/lib/simulator";
import { sleep } from "@/lib/utils";

import type { AppSettings, TradeFlowState } from "@/types";

const DEFAULT_SETTINGS: AppSettings = {
  riskLevel: "balanced",
  preferredChains: ["ethereum", "base", "arbitrum"],
  preferredStablecoin: "USDC",
  autoRoute: true,
  simulationOnly: true,
  slippageTolerance: 50,
};

// ─── Simulated processing delays (ms) — reduce to speed up demo ──────────────
const PHASE_DELAYS = {
  parsing:    600,
  planning:   800,
  analyzing:  700,
  simulating: 900,
};

export default function TradePage() {
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [flowState, setFlowState] = useState<TradeFlowState>({
    phase: "idle",
    intent: null,
    plan: null,
    risk: null,
    result: null,
    error: null,
  });
  const [recentIntents, setRecentIntents] = useState<string[]>([]);
  const [showProtocols, setShowProtocols] = useState(false);

  const handleSubmit = useCallback(async (raw: string) => {
    // Add to history
    setRecentIntents((prev) => [raw, ...prev].slice(0, 5));

    // Reset state and start flow
    setFlowState({ phase: "parsing", intent: null, plan: null, risk: null, result: null, error: null });

    try {
      // Phase 1: Parse intent
      await sleep(PHASE_DELAYS.parsing);
      const intent = parseIntent(raw);
      setFlowState((s) => ({ ...s, phase: "planning", intent }));

      // Phase 2: Build execution plan
      await sleep(PHASE_DELAYS.planning);
      const plan = buildExecutionPlan(intent);
      setFlowState((s) => ({ ...s, phase: "analyzing", plan }));

      // Phase 3: Risk analysis
      await sleep(PHASE_DELAYS.analyzing);
      const risk = analyzeRisk(intent, plan);
      setFlowState((s) => ({ ...s, phase: "simulating", risk }));

      // Phase 4: Simulate
      await sleep(PHASE_DELAYS.simulating);
      const result = simulate(intent, plan, risk);
      setFlowState((s) => ({ ...s, phase: "done", result }));
    } catch (err) {
      setFlowState((s) => ({ ...s, phase: "error", error: String(err) }));
    }
  }, []);

  const isLoading = ["parsing", "planning", "analyzing", "simulating"].includes(flowState.phase);
  const isDone = flowState.phase === "done";

  return (
    <div className="min-h-screen bg-surface-0 grid-bg">
      {/* Top bar */}
      <header className="sticky top-0 z-30 border-b border-border-dim bg-surface-0/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-screen-2xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-1.5 text-zinc-500 hover:text-zinc-300 transition-colors">
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-cyan/10 border border-brand-cyan/20">
                <Zap className="h-3.5 w-3.5 text-brand-cyan" />
              </div>
              <span className="text-sm font-bold text-white">Magnet</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="warning">
              <FlaskConical className="h-3 w-3" />
              Simulation Mode
            </Badge>
            <div className="hidden sm:flex items-center gap-1.5 rounded-full bg-surface-2 border border-border-dim px-3 py-1">
              <div className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs text-zinc-400">demo.eth</span>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-screen-2xl px-4 py-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr_280px]">

          {/* ─── Left sidebar ──────────────────────────────────────────── */}
          <aside className="space-y-4 lg:order-1">
            <WalletPanel />
            <MarketOverview />
            {/* Recent intents */}
            {recentIntents.length > 0 && (
              <div className="rounded-xl border border-border-dim bg-surface-2 p-4">
                <p className="mb-3 text-xs uppercase tracking-widest text-zinc-600">Recent Intents</p>
                <div className="space-y-2">
                  {recentIntents.map((intent, i) => (
                    <button
                      key={i}
                      onClick={() => handleSubmit(intent)}
                      className="w-full text-left rounded-lg bg-surface-3 px-3 py-2 text-xs text-zinc-400 hover:text-zinc-200 hover:bg-surface-4 transition-colors truncate"
                    >
                      {intent}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </aside>

          {/* ─── Main content ───────────────────────────────────────────── */}
          <main className="min-w-0 space-y-4 lg:order-2">
            {/* Intent input */}
            <IntentInput onSubmit={handleSubmit} loading={isLoading} />

            {/* Loading state */}
            {isLoading && <LoadingState phase={flowState.phase} />}

            {/* Results */}
            {(isDone || flowState.intent) && !isLoading && (
              <div className="space-y-4">
                {flowState.intent && <ParsedIntentPanel intent={flowState.intent} />}
                {flowState.plan && <ExecutionPlanPanel plan={flowState.plan} />}
                {flowState.risk && <RiskAnalysisPanel risk={flowState.risk} />}
                {flowState.result && <SimulationResultPanel result={flowState.result} />}
                {flowState.result && <AgentTimeline entries={flowState.result.agentLog} />}
              </div>
            )}

            {/* Empty state */}
            {flowState.phase === "idle" && (
              <div className="rounded-2xl border border-dashed border-border-subtle bg-surface-1/50 p-12 text-center">
                <Zap className="mx-auto mb-4 h-10 w-10 text-zinc-700" />
                <p className="text-sm text-zinc-600">Enter a DeFi intent above to begin</p>
                <p className="mt-1 text-xs text-zinc-700">The agent will parse, plan, and simulate your strategy</p>
              </div>
            )}

            {/* Protocol comparison (collapsible) */}
            <div>
              <button
                onClick={() => setShowProtocols((v) => !v)}
                className="flex w-full items-center justify-between rounded-xl border border-border-dim bg-surface-2 px-4 py-3 text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
              >
                <span className="flex items-center gap-2">Protocol Comparison Table</span>
                {showProtocols ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
              </button>
              {showProtocols && (
                <div className="mt-2">
                  <ProtocolTable />
                </div>
              )}
            </div>
          </main>

          {/* ─── Right sidebar ─────────────────────────────────────────── */}
          <aside className="space-y-4 lg:order-3">
            <SettingsPanel settings={settings} onChange={setSettings} />
          </aside>
        </div>
      </div>
    </div>
  );
}
