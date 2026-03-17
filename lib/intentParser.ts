/**
 * intentParser.ts
 * Deterministic NLP parser — no LLM required.
 * Uses keyword extraction + pattern matching to produce structured ParsedIntent objects.
 */

import type { ParsedIntent, ActionType, TokenSymbol, ChainId, RiskLevel, StrategyCategory } from "@/types";

// ─── Keyword Maps ─────────────────────────────────────────────────────────────

const ACTION_KEYWORDS: Record<ActionType, string[]> = {
  swap:    ["swap", "exchange", "convert", "trade", "get", "buy the dip", "buy dip"],
  bridge:  ["bridge", "move to", "transfer to", "send to", "go to"],
  yield:   ["yield", "earn", "stake", "deposit", "lend", "supply", "apy", "apr", "strategy", "best return", "interest"],
  hedge:   ["hedge", "protect", "short", "reduce exposure", "offset"],
  buy:     ["buy", "purchase", "accumulate", "dca", "get some"],
  sell:    ["sell", "exit", "close", "offload", "dump"],
  move:    ["move", "rebalance", "rotate", "reallocate", "shift"],
  unknown: [],
};

const TOKEN_ALIASES: Record<string, TokenSymbol> = {
  eth: "ETH", ethereum: "ETH", ether: "ETH",
  btc: "BTC", bitcoin: "BTC",
  usdc: "USDC", "usd coin": "USDC",
  usdt: "USDT", tether: "USDT",
  dai: "DAI",
  sol: "SOL", solana: "SOL",
  wbtc: "WBTC", "wrapped bitcoin": "WBTC",
  arb: "ARB", arbitrum: "ARB",
  op: "OP", optimism: "OP",
  matic: "MATIC", polygon: "MATIC",
  steth: "stETH", "staked eth": "stETH", lido: "stETH",
  cbeth: "cbETH", "coinbase eth": "cbETH",
  stablecoin: "USDC",
  stable: "USDC",
};

const CHAIN_KEYWORDS: Record<ChainId, string[]> = {
  ethereum: ["ethereum", "mainnet", "eth mainnet", "layer 1", "l1"],
  base:     ["base", "base chain", "coinbase layer 2"],
  arbitrum: ["arbitrum", "arb", "arbitrum one"],
  optimism: ["optimism", "op", "optimism mainnet"],
  polygon:  ["polygon", "matic", "poly"],
  solana:   ["solana", "sol chain", "svm"],
};

const RISK_KEYWORDS: Record<RiskLevel, string[]> = {
  conservative: ["safe", "low risk", "conservative", "stable", "secure", "low-risk", "minimal risk", "protect"],
  balanced:     ["balanced", "moderate", "medium risk"],
  aggressive:   ["aggressive", "high yield", "risky", "max", "degen", "high apy", "maximum"],
};

const STRATEGY_KEYWORDS: Record<StrategyCategory, string[]> = {
  "stablecoin-yield": ["stablecoin", "stable yield", "usdc", "usdt", "dai", "yield strategy", "best yield"],
  "liquid-staking":   ["stake", "staking", "liquid staking", "lst", "steth", "cbeth", "rocket"],
  "lending":          ["lend", "lending", "supply", "deposit", "aave", "compound", "morpho"],
  "dex-lp":           ["lp", "liquidity", "pool", "provide liquidity", "uniswap", "curve"],
  "perpetuals":       ["perp", "perpetual", "short", "long", "leverage", "gmx", "hedge"],
  "spot-trade":       ["swap", "buy", "sell", "exchange", "convert"],
  "bridge-transfer":  ["bridge", "cross-chain", "transfer", "stargate", "hop"],
  "unknown":          [],
};

const URGENCY_KEYWORDS = {
  high: ["fast", "quick", "urgent", "asap", "immediately", "now", "instantly", "tight"],
  low:  ["slow", "patient", "no rush", "whenever", "optimal", "best price", "low gas"],
};

// ─── Amount Extractor ─────────────────────────────────────────────────────────

function extractAmount(text: string): number | null {
  // Match patterns like "2 ETH", "0.5 BTC", "$10000", "10k USDC"
  const patterns = [
    /(\d+(?:\.\d+)?)\s*k\b/i,   // 10k → 10000
    /\$(\d+(?:,\d{3})*(?:\.\d+)?)/,  // $10,000
    /(\d+(?:,\d{3})*(?:\.\d+)?)\s*(?:eth|btc|usdc|usdt|dai|sol|matic|arb)/i,
    /(\d+(?:\.\d+)?)/,  // fallback: any number
  ];

  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) {
      const raw = match[1].replace(/,/g, "");
      const multiplier = pattern.source.includes("k\\b") ? 1000 : 1;
      return parseFloat(raw) * multiplier;
    }
  }
  return null;
}

// ─── Classifier Helpers ──────────────────────────────────────────────────────

function classifyAction(lower: string): ActionType {
  // Score each action by how many of its keywords appear
  let bestAction: ActionType = "unknown";
  let bestScore = 0;

  for (const [action, keywords] of Object.entries(ACTION_KEYWORDS) as [ActionType, string[]][]) {
    if (action === "unknown") continue;
    const score = keywords.reduce((s, kw) => s + (lower.includes(kw) ? 1 : 0), 0);
    if (score > bestScore) { bestScore = score; bestAction = action; }
  }
  return bestAction;
}

function extractTokens(lower: string): { tokenIn: TokenSymbol | null; tokenOut: TokenSymbol | null } {
  const found: TokenSymbol[] = [];

  for (const [alias, symbol] of Object.entries(TOKEN_ALIASES)) {
    if (lower.includes(alias) && !found.includes(symbol)) {
      found.push(symbol);
    }
  }

  // Heuristics: first token mentioned is usually "in", last is "out"
  const tokenIn = found[0] ?? null;
  const tokenOut = found.length > 1 ? found[found.length - 1] : null;
  return { tokenIn, tokenOut };
}

function extractChain(lower: string): ChainId | null {
  for (const [chain, keywords] of Object.entries(CHAIN_KEYWORDS) as [ChainId, string[]][]) {
    if (keywords.some((kw) => lower.includes(kw))) return chain;
  }
  return null;
}

function classifyRisk(lower: string, action: ActionType): RiskLevel {
  for (const [level, keywords] of Object.entries(RISK_KEYWORDS) as [RiskLevel, string[]][]) {
    if (keywords.some((kw) => lower.includes(kw))) return level;
  }
  // Infer from action
  if (action === "hedge" || action === "yield") return "conservative";
  if (action === "swap" || action === "bridge") return "balanced";
  return "balanced";
}

function classifyStrategy(lower: string, action: ActionType, tokenOut: TokenSymbol | null): StrategyCategory {
  let best: StrategyCategory = "unknown";
  let bestScore = 0;

  for (const [cat, keywords] of Object.entries(STRATEGY_KEYWORDS) as [StrategyCategory, string[]][]) {
    if (cat === "unknown") continue;
    const score = keywords.reduce((s, kw) => s + (lower.includes(kw) ? 1 : 0), 0);
    if (score > bestScore) { bestScore = score; best = cat; }
  }

  if (best !== "unknown") return best;

  // Fallback by action
  const fallback: Record<ActionType, StrategyCategory> = {
    swap: "spot-trade",
    buy: "spot-trade",
    sell: "spot-trade",
    bridge: "bridge-transfer",
    yield: "stablecoin-yield",
    hedge: "perpetuals",
    move: tokenOut && ["USDC","USDT","DAI"].includes(tokenOut) ? "stablecoin-yield" : "spot-trade",
    unknown: "unknown",
  };
  return fallback[action];
}

function classifyUrgency(lower: string): "low" | "medium" | "high" {
  if (URGENCY_KEYWORDS.high.some((kw) => lower.includes(kw))) return "high";
  if (URGENCY_KEYWORDS.low.some((kw) => lower.includes(kw))) return "low";
  return "medium";
}

function inferSlippage(urgency: "low" | "medium" | "high", risk: RiskLevel): number {
  const base: Record<string, number> = { low: 30, medium: 50, high: 100 };
  const riskMult: Record<RiskLevel, number> = { conservative: 0.6, balanced: 1, aggressive: 2 };
  return Math.round(base[urgency] * riskMult[risk]);
}

function computeConfidence(action: ActionType, tokenIn: TokenSymbol | null, amount: number | null): number {
  let score = 0.4;
  if (action !== "unknown") score += 0.25;
  if (tokenIn) score += 0.2;
  if (amount) score += 0.15;
  return Math.min(score, 0.98);
}

// ─── Main Export ─────────────────────────────────────────────────────────────

export function parseIntent(raw: string): ParsedIntent {
  const lower = raw.toLowerCase().trim();
  const action = classifyAction(lower);
  const { tokenIn, tokenOut: rawTokenOut } = extractTokens(lower);
  const amount = extractAmount(lower);
  const targetChain = extractChain(lower);
  const riskPreference = classifyRisk(lower, action);
  const urgency = classifyUrgency(lower);
  const slippageTolerance = inferSlippage(urgency, riskPreference);

  // If no tokenOut found but yield/stable context → default to USDC
  let tokenOut = rawTokenOut;
  if (!tokenOut && (action === "yield" || lower.includes("stablecoin") || lower.includes("stable"))) {
    tokenOut = "USDC";
  }

  const strategyCategory = classifyStrategy(lower, action, tokenOut);
  const confidence = computeConfidence(action, tokenIn, amount);

  // Extract notable keywords for display
  const keywords: string[] = [];
  const kw_sources = [...Object.values(ACTION_KEYWORDS).flat(), ...Object.values(URGENCY_KEYWORDS).flat()];
  for (const kw of kw_sources) {
    if (lower.includes(kw) && kw.length > 3) keywords.push(kw);
  }

  return {
    raw,
    action,
    tokenIn,
    tokenOut,
    amountIn: amount,
    targetChain,
    sourceChain: "ethereum",
    slippageTolerance,
    urgency,
    riskPreference,
    strategyCategory,
    keywords: Array.from(new Set(keywords)).slice(0, 6),
    confidence,
  };
}
