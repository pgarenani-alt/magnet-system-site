# Magnet — AI DeFi Trading Agent Prototype

A visually polished, fully local prototype of an AI-powered intent-based DeFi trading interface. Type natural language DeFi intents; the app parses, plans, risk-scores, and simulates execution — no real trades, no paid APIs, no blockchain connection required.

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run locally
npm run dev

# 3. Open in browser
# http://localhost:3000
```

That's it. No `.env` file, no API keys, no external services.

---

## What's Inside

| Layer | Files | Purpose |
|-------|-------|---------|
| **Parser** | `lib/intentParser.ts` | Regex + keyword NLP → ParsedIntent |
| **Planner** | `lib/executionPlanner.ts` | Rule-based protocol route generator |
| **Risk Engine** | `lib/riskAnalyzer.ts` | Weighted risk scoring across 5 dimensions |
| **Simulator** | `lib/simulator.ts` | Mock execution output + PnL scenarios |
| **Mock Data** | `data/` | Tokens, protocols, chains, wallet balances |
| **UI** | `components/` | All React components |
| **Pages** | `app/` | Landing (`/`) + Trade interface (`/trade`) |

---

## Mocked Systems

| System | How It's Mocked |
|--------|----------------|
| LLM/AI | Deterministic keyword parser in `intentParser.ts` |
| Wallet | Static balances in `data/mockWallet.ts` |
| Market data | Hardcoded prices/APYs in `data/tokens.ts` |
| Protocols | Static TVL/fee/risk data in `data/protocols.ts` |
| Execution | Rule-based step generator — no real calls |
| Risk scores | Weighted formula, no oracle or on-chain query |

---

## Customization Guide

### Rebrand
- **App name**: `app/layout.tsx` (title) and `app/page.tsx` (HEADLINE, SUBHEADLINE)
- **Colors**: `tailwind.config.ts` → `theme.extend.colors.brand.*` and `surface.*`
- **Logo**: Replace the `<Zap>` icon in nav with your own SVG/component

### Tune mock data
- **Token prices**: `data/tokens.ts` → `TOKENS[symbol].price`
- **Protocol APYs**: `data/protocols.ts` → `protocol.apy` and `apyRange`
- **Wallet balances**: `data/mockWallet.ts` → `MOCK_WALLET.balances`
- **Market stats**: `data/tokens.ts` → `MARKET_OVERVIEW`

### Tune behavior
- **Processing speed**: `app/trade/page.tsx` → `PHASE_DELAYS` object
- **Example intents**: `components/IntentInput.tsx` → `EXAMPLE_PROMPTS`
- **Default settings**: `app/trade/page.tsx` → `DEFAULT_SETTINGS`

---

## Next 3 Upgrades (When You're Ready)

### 1. Connect a Real LLM (Free Tier)
Replace `lib/intentParser.ts` with a call to a free local model via **Ollama** (runs entirely on your machine):
```bash
ollama pull llama3.2
```
Then POST to `http://localhost:11434/api/generate` — zero API cost.

### 2. Add Real Price Feeds
Replace static prices in `data/tokens.ts` with a free API:
- **CoinGecko Free**: `https://api.coingecko.com/api/v3/simple/price` (no key required, rate-limited)
- **DeFiLlama**: `https://coins.llama.fi/prices/current/...` (free, no key)

### 3. Real Protocol Data (TVL / APY)
- **DeFiLlama Yields API**: `https://yields.llama.fi/pools` — real APY data across 2000+ pools, completely free, no key required
- Drop the results into `data/protocols.ts` or fetch on-demand in a server component

---

## Architecture Decisions

- **No database** — all state is in-memory React (`useState`). Reset on refresh.
- **No auth** — prototype only, no user accounts.
- **No blockchain** — no ethers.js, no viem, no RPC calls.
- **No paid APIs** — 100% free to run indefinitely.
- **CSS animations** — no framer-motion to keep bundle small.
- **App Router** — Next.js 14 with `"use client"` only where needed.

---

## File Structure

```
magnet-system-site/
├── app/
│   ├── globals.css          ← base styles + animations
│   ├── layout.tsx           ← root layout + metadata
│   ├── page.tsx             ← landing hero page
│   └── trade/
│       └── page.tsx         ← main trading interface
├── components/
│   ├── ui/                  ← Button, Card, Badge, ProgressBar
│   ├── IntentInput.tsx      ← text input + example prompts
│   ├── ParsedIntent.tsx     ← intent parse output panel
│   ├── ExecutionPlan.tsx    ← route + steps panel
│   ├── RiskAnalysis.tsx     ← risk scoring panel
│   ├── SimulationResult.tsx ← mock tx result + PnL
│   ├── AgentTimeline.tsx    ← terminal-style reasoning log
│   ├── WalletPanel.tsx      ← mock portfolio sidebar
│   ├── MarketOverview.tsx   ← market data sidebar
│   ├── SettingsPanel.tsx    ← risk/chain/slippage settings
│   ├── ProtocolTable.tsx    ← protocol comparison table
│   └── LoadingState.tsx     ← animated processing phases
├── lib/
│   ├── intentParser.ts      ← core NLP engine
│   ├── executionPlanner.ts  ← route builder
│   ├── riskAnalyzer.ts      ← risk scoring engine
│   ├── simulator.ts         ← mock result generator
│   └── utils.ts             ← cn(), sleep(), formatUsd()
├── data/
│   ├── tokens.ts            ← token + market data
│   ├── protocols.ts         ← DeFi protocol data
│   ├── chains.ts            ← chain metadata
│   └── mockWallet.ts        ← demo wallet balances
├── types/
│   └── index.ts             ← all TypeScript types
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```
