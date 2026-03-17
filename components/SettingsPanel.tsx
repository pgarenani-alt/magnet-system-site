"use client";

import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Settings, FlaskConical } from "lucide-react";
import type { AppSettings } from "@/types";
import { cn } from "@/lib/utils";

interface SettingsPanelProps {
  settings: AppSettings;
  onChange: (settings: AppSettings) => void;
}

const RISK_LEVELS = [
  { value: "conservative", label: "Safe", color: "text-emerald-400", bg: "bg-emerald-950 border-emerald-800" },
  { value: "balanced", label: "Balanced", color: "text-amber-400", bg: "bg-amber-950 border-amber-800" },
  { value: "aggressive", label: "Max Yield", color: "text-red-400", bg: "bg-red-950 border-red-800" },
] as const;

const STABLECOINS = ["USDC", "USDT", "DAI"] as const;

const CHAINS = [
  { id: "ethereum", label: "ETH" },
  { id: "base", label: "BASE" },
  { id: "arbitrum", label: "ARB" },
  { id: "optimism", label: "OP" },
  { id: "polygon", label: "MATIC" },
] as const;

export function SettingsPanel({ settings, onChange }: SettingsPanelProps) {
  const update = (patch: Partial<AppSettings>) => onChange({ ...settings, ...patch });

  const toggleChain = (chainId: string) => {
    const cur = settings.preferredChains;
    const next = cur.includes(chainId as never)
      ? cur.filter((c) => c !== chainId)
      : [...cur, chainId as never];
    if (next.length > 0) update({ preferredChains: next });
  };

  return (
    <Card className="animate-slide-up">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Settings className="h-4 w-4 text-brand-cyan" />
          <CardTitle>Settings</CardTitle>
        </div>
        {settings.simulationOnly && (
          <Badge variant="warning">
            <FlaskConical className="h-3 w-3" />
            Sim Only
          </Badge>
        )}
      </CardHeader>

      <div className="space-y-5">
        {/* Risk mode */}
        <div>
          <label className="mb-2 block text-xs uppercase tracking-widest text-zinc-500">Risk Mode</label>
          <div className="flex gap-2">
            {RISK_LEVELS.map((level) => (
              <button
                key={level.value}
                onClick={() => update({ riskLevel: level.value })}
                className={cn(
                  "flex-1 rounded-lg border px-3 py-2 text-xs font-semibold transition-all",
                  settings.riskLevel === level.value
                    ? `${level.bg} ${level.color}`
                    : "border-border-dim bg-surface-3 text-zinc-500 hover:text-zinc-300"
                )}
              >
                {level.label}
              </button>
            ))}
          </div>
        </div>

        {/* Preferred chains */}
        <div>
          <label className="mb-2 block text-xs uppercase tracking-widest text-zinc-500">Preferred Chains</label>
          <div className="flex flex-wrap gap-2">
            {CHAINS.map((chain) => {
              const active = settings.preferredChains.includes(chain.id as never);
              return (
                <button
                  key={chain.id}
                  onClick={() => toggleChain(chain.id)}
                  className={cn(
                    "rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all",
                    active
                      ? "border-brand-cyan/40 bg-surface-3 text-brand-cyan"
                      : "border-border-dim bg-surface-3 text-zinc-500 hover:text-zinc-300"
                  )}
                >
                  {chain.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Preferred stablecoin */}
        <div>
          <label className="mb-2 block text-xs uppercase tracking-widest text-zinc-500">Preferred Stablecoin</label>
          <div className="flex gap-2">
            {STABLECOINS.map((sc) => (
              <button
                key={sc}
                onClick={() => update({ preferredStablecoin: sc })}
                className={cn(
                  "flex-1 rounded-lg border px-3 py-2 text-xs font-semibold transition-all",
                  settings.preferredStablecoin === sc
                    ? "border-brand-cyan/40 bg-surface-3 text-brand-cyan"
                    : "border-border-dim bg-surface-3 text-zinc-500 hover:text-zinc-300"
                )}
              >
                {sc}
              </button>
            ))}
          </div>
        </div>

        {/* Toggles */}
        <div className="space-y-2">
          <Toggle
            label="Auto-Route"
            description="Automatically select optimal protocol route"
            value={settings.autoRoute}
            onChange={(v) => update({ autoRoute: v })}
          />
          <Toggle
            label="Simulation Mode"
            description="Never submit real transactions"
            value={settings.simulationOnly}
            onChange={(v) => update({ simulationOnly: v })}
            alwaysOn
          />
        </div>

        {/* Slippage */}
        <div>
          <label className="mb-2 flex items-center justify-between text-xs uppercase tracking-widest text-zinc-500">
            <span>Max Slippage</span>
            <span className="font-mono text-brand-cyan">{(settings.slippageTolerance / 100).toFixed(1)}%</span>
          </label>
          <input
            type="range"
            min={10}
            max={300}
            step={5}
            value={settings.slippageTolerance}
            onChange={(e) => update({ slippageTolerance: Number(e.target.value) })}
            className="w-full accent-cyan-400"
          />
          <div className="flex justify-between text-xs text-zinc-700 mt-1">
            <span>0.1%</span>
            <span>3%</span>
          </div>
        </div>
      </div>
    </Card>
  );
}

function Toggle({
  label,
  description,
  value,
  onChange,
  alwaysOn,
}: {
  label: string;
  description: string;
  value: boolean;
  onChange: (v: boolean) => void;
  alwaysOn?: boolean;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-surface-3 px-3 py-2.5">
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium text-zinc-200">{label}</div>
        <div className="text-xs text-zinc-600 truncate">{description}</div>
      </div>
      <button
        onClick={() => !alwaysOn && onChange(!value)}
        className={cn(
          "relative h-5 w-9 flex-shrink-0 rounded-full transition-colors",
          value ? "bg-brand-cyan" : "bg-surface-4",
          alwaysOn && "opacity-60 cursor-default"
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform",
            value ? "left-4" : "left-0.5"
          )}
        />
      </button>
    </div>
  );
}
