import Link from "next/link";
import { ArrowRight, Zap, Shield, BarChart3, Globe } from "lucide-react";

// ─── Landing page / Hero ──────────────────────────────────────────────────────
// Customize: HEADLINE, SUBHEADLINE, FEATURES below to rebrand.

const HEADLINE = "Your DeFi Intent,\nExecuted Intelligently";
const SUBHEADLINE =
  "Magnet translates natural language into optimized on-chain execution strategies. Swap, bridge, yield-farm, and hedge — just describe what you want.";

const FEATURES = [
  {
    icon: <Zap className="h-5 w-5" />,
    title: "Intent Parsing",
    desc: "Describe trades in plain English. Magnet extracts action, tokens, chains, and strategy automatically.",
  },
  {
    icon: <BarChart3 className="h-5 w-5" />,
    title: "Route Optimization",
    desc: "Multi-protocol route engine selects the best path across DEXs, bridges, and yield vaults.",
  },
  {
    icon: <Shield className="h-5 w-5" />,
    title: "Risk Intelligence",
    desc: "Every execution plan comes with a detailed risk breakdown: smart contract, bridge, slippage, liquidity.",
  },
  {
    icon: <Globe className="h-5 w-5" />,
    title: "Cross-Chain Native",
    desc: "Ethereum, Base, Arbitrum, Optimism, Polygon — route across chains in a single intent.",
  },
];

const EXAMPLE_INTENTS = [
  '"Swap 2 ETH into the best stablecoin yield"',
  '"Bridge to Base and buy the dip on ETH"',
  '"Hedge my ETH exposure with a short on GMX"',
  '"Rotate USDC into highest APY lending on Arb"',
];

export default function LandingPage() {
  return (
    <main className="relative min-h-screen overflow-hidden grid-bg">
      {/* Ambient glow blobs */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-96 w-96 rounded-full bg-brand-cyan/5 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 -left-20 h-64 w-64 rounded-full bg-brand-purple/8 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-brand-cyan/4 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6 py-20">
        {/* Nav */}
        <nav className="mb-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-cyan/10 border border-brand-cyan/20">
              <Zap className="h-4 w-4 text-brand-cyan" />
            </div>
            {/* ← Edit "Magnet" to rebrand */}
            <span className="text-lg font-bold tracking-tight text-white">Magnet</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="rounded-full border border-amber-800/60 bg-amber-950/40 px-3 py-1 text-xs text-amber-400">
              Prototype Demo
            </span>
            <Link
              href="/trade"
              className="flex items-center gap-2 rounded-xl bg-brand-cyan px-4 py-2 text-sm font-semibold text-surface-0 transition-all hover:bg-cyan-300 shadow-glow-sm"
            >
              Launch App <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </nav>

        {/* Hero */}
        <div className="mb-20 max-w-4xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface-2 px-4 py-1.5">
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-zinc-400">AI-powered · Zero paid APIs · Local-first</span>
          </div>

          <h1 className="mb-6 whitespace-pre-line text-5xl font-black leading-tight tracking-tight text-white glow-text sm:text-6xl lg:text-7xl">
            {HEADLINE}
          </h1>

          <p className="mb-10 max-w-2xl text-lg text-zinc-400 leading-relaxed">
            {SUBHEADLINE}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/trade"
              className="flex items-center gap-2 rounded-xl bg-brand-cyan px-6 py-3 text-base font-bold text-surface-0 transition-all hover:bg-cyan-300 shadow-glow"
            >
              Try the Demo <ArrowRight className="h-5 w-5" />
            </Link>
            <span className="text-sm text-zinc-600">No wallet required · Fully simulated</span>
          </div>
        </div>

        {/* Example intents ticker */}
        <div className="mb-20 rounded-2xl border border-border-dim bg-surface-1 p-6">
          <p className="mb-4 text-xs uppercase tracking-widest text-zinc-600">Example intents</p>
          <div className="space-y-2">
            {EXAMPLE_INTENTS.map((intent) => (
              <div key={intent} className="flex items-center gap-3 text-sm text-zinc-300">
                <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-cyan" />
                <span className="font-mono">{intent}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Features grid */}
        <div className="mb-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-border-dim bg-surface-1 p-5 transition-all hover:border-brand-cyan/20 hover:shadow-glow-sm"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-cyan/10 text-brand-cyan">
                {feature.icon}
              </div>
              <h3 className="mb-2 text-sm font-bold text-zinc-100">{feature.title}</h3>
              <p className="text-xs text-zinc-500 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA banner */}
        <div className="rounded-2xl border border-brand-cyan/20 bg-gradient-to-br from-surface-2 to-surface-3 p-8 text-center shadow-glow">
          <h2 className="mb-3 text-2xl font-bold text-white">Ready to see it in action?</h2>
          <p className="mb-6 text-zinc-400">Enter any DeFi intent and watch the agent parse, plan, analyze, and simulate in real time.</p>
          <Link
            href="/trade"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-cyan px-6 py-3 text-sm font-bold text-surface-0 transition-all hover:bg-cyan-300 shadow-glow-sm"
          >
            Open Trading Interface <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Footer */}
        <footer className="mt-16 flex items-center justify-between text-xs text-zinc-700">
          <span>Magnet — AI DeFi Prototype · For demo purposes only</span>
          <span>No real funds · No real execution</span>
        </footer>
      </div>
    </main>
  );
}
