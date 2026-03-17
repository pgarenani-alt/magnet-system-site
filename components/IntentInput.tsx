"use client";

import { useState, useRef, type KeyboardEvent } from "react";
import { Send, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

const EXAMPLE_PROMPTS = [
  "Swap 2 ETH into the best stablecoin yield strategy",
  "Move my funds into the lowest-risk high-yield option",
  "Bridge to Base and buy the dip on ETH with tight slippage",
  "Hedge my ETH exposure with a 2x short on GMX",
  "Stake 5 ETH for liquid staking rewards",
  "Rotate USDC into the highest APY lending protocol on Arbitrum",
];

interface IntentInputProps {
  onSubmit: (intent: string) => void;
  loading: boolean;
}

export function IntentInput({ onSubmit, loading }: IntentInputProps) {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = () => {
    const trimmed = value.trim();
    if (!trimmed || loading) return;
    onSubmit(trimmed);
  };

  const handleKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleExample = (prompt: string) => {
    setValue(prompt);
    textareaRef.current?.focus();
  };

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Input box */}
      <div
        className={cn(
          "relative rounded-2xl border bg-surface-1 transition-all duration-300",
          value.length > 0
            ? "border-brand-cyan/40 shadow-glow"
            : "border-border-subtle"
        )}
      >
        {/* Scanning line animation when loading */}
        {loading && (
          <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
            <div className="h-full w-1/3 bg-gradient-to-r from-transparent via-brand-cyan/10 to-transparent animate-scan" />
          </div>
        )}

        <div className="flex items-start gap-3 p-4">
          <div className="mt-1 flex-shrink-0">
            <Zap className={cn("h-5 w-5 transition-colors", loading ? "text-brand-cyan animate-pulse" : "text-zinc-600")} />
          </div>
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Describe your DeFi intent in plain English..."
            rows={3}
            disabled={loading}
            className="flex-1 resize-none bg-transparent text-sm text-zinc-100 placeholder-zinc-600 outline-none leading-relaxed disabled:opacity-60"
          />
          <Button
            variant="primary"
            size="sm"
            onClick={handleSubmit}
            disabled={!value.trim() || loading}
            loading={loading}
            className="flex-shrink-0 mt-0.5"
          >
            {!loading && <Send className="h-3.5 w-3.5" />}
            {loading ? "Analyzing" : "Execute"}
          </Button>
        </div>

        {/* Character hint */}
        <div className="flex items-center justify-between px-4 pb-3">
          <span className="text-xs text-zinc-600">Press Enter to submit · Shift+Enter for newline</span>
          <span className="font-mono text-xs text-zinc-700">{value.length}</span>
        </div>
      </div>

      {/* Example prompts */}
      <div className="space-y-2">
        <p className="text-xs font-medium uppercase tracking-widest text-zinc-600">Example intents</p>
        <div className="flex flex-wrap gap-2">
          {EXAMPLE_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              onClick={() => handleExample(prompt)}
              disabled={loading}
              className="rounded-lg border border-border-dim bg-surface-1 px-3 py-1.5 text-xs text-zinc-400 transition-all hover:border-brand-cyan/40 hover:text-zinc-200 hover:bg-surface-2 disabled:opacity-40 text-left"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
