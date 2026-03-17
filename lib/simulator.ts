/**
 * simulator.ts
 * Produces a realistic-looking mock simulation result.
 * All outputs are deterministic based on intent inputs — no randomness in the core path.
 */

import type { ParsedIntent, ExecutionPlan, RiskAnalysis, SimulationResult, AgentLogEntry, PnLScenario, PositionSummary } from "@/types";
import { TOKENS } from "@/data/tokens";
import { CHAINS } from "@/data/chains";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function mockTxHash(): string {
  const chars = "0123456789abcdef";
  let hash = "0x";
  for (let i = 0; i < 64; i++) {
    hash += chars[Math.floor(Math.random() * chars.length)];
  }
  return hash;
}

function formatAmount(amount: number, decimals: number = 4): string {
  return amount.toFixed(decimals).replace(/\.?0+$/, "");
}

// ─── Output Amount Estimator ─────────────────────────────────────────────────

function estimateOutput(intent: ParsedIntent): { amountOut: string; priceImpact: string; effectivePrice: string } {
  const { tokenIn, tokenOut, amountIn } = intent;

  if (!tokenIn || !amountIn) {
    return { amountOut: "—", priceImpact: "<0.01%", effectivePrice: "—" };
  }

  const inData = TOKENS[tokenIn];
  const outData = tokenOut ? TOKENS[tokenOut] : TOKENS["USDC"];

  if (!inData || !outData) {
    return { amountOut: "—", priceImpact: "<0.01%", effectivePrice: "—" };
  }

  const valueIn = amountIn * inData.price;
  // Apply small slippage simulation: 0.05% + slippage-based penalty
  const slippageBps = intent.slippageTolerance;
  const effectiveSlippage = Math.min(slippageBps / 10000, 0.005); // cap at 0.5%
  const valueOut = valueIn * (1 - effectiveSlippage - 0.0003); // protocol fee
  const amountOut = valueOut / outData.price;

  const priceImpact = (effectiveSlippage * 100).toFixed(3);
  const effectiveRate = outData.isStablecoin
    ? `1 ${tokenIn} ≈ $${(inData.price * (1 - effectiveSlippage)).toFixed(2)}`
    : `1 ${tokenIn} = ${formatAmount(inData.price / outData.price)} ${tokenOut}`;

  return {
    amountOut: `${formatAmount(amountOut)} ${tokenOut ?? "USDC"}`,
    priceImpact: `${priceImpact}%`,
    effectivePrice: effectiveRate,
  };
}

// ─── Position Summary ─────────────────────────────────────────────────────────

function buildPositionSummary(intent: ParsedIntent, plan: ExecutionPlan): PositionSummary {
  const chain = intent.targetChain ?? intent.sourceChain;
  const chainData = CHAINS[chain];
  const protocol = plan.protocols[0] ?? "Aave V3";

  // Determine APY from selected protocol
  const { PROTOCOLS } = require("@/data/protocols");
  const protocolData = PROTOCOLS.find((p: { name: string }) => p.name === protocol);
  const apy = protocolData ? protocolData.apy : "4–8%";

  const tokenOut = intent.tokenOut ?? "USDC";
  const amount = intent.amountIn
    ? `${formatAmount(intent.amountIn * (TOKENS[intent.tokenIn!]?.price ?? 1) / (TOKENS[tokenOut]?.price ?? 1))} ${tokenOut}`
    : "—";

  return {
    protocol,
    asset: tokenOut,
    amount,
    estimatedApy: apy,
    chain,
    exitCost: chainData ? `~$${(chainData.avgGasUsd * 1.5).toFixed(2)} gas` : "~$2.00 gas",
  };
}

// ─── PnL Scenarios ───────────────────────────────────────────────────────────

function buildPnlScenarios(intent: ParsedIntent): PnLScenario[] {
  const isYield = ["stablecoin-yield", "liquid-staking", "lending"].includes(intent.strategyCategory);
  const isHedge = intent.strategyCategory === "perpetuals";

  if (isYield) {
    return [
      { label: "Base Case", timeframe: "30 days", outcome: "Yield earned as expected", delta: "+1.1%", positive: true },
      { label: "Bull Case", timeframe: "30 days", outcome: "Protocol incentives boost APY", delta: "+2.4%", positive: true },
      { label: "Bear Case", timeframe: "30 days", outcome: "Utilization drops, APY decreases", delta: "+0.3%", positive: true },
      { label: "Worst Case", timeframe: "30 days", outcome: "Smart contract vulnerability detected", delta: "−95%", positive: false },
    ];
  }

  if (isHedge) {
    return [
      { label: "Hedge Works", timeframe: "7 days", outcome: "ETH drops 10%, short profits offset", delta: "+8.2%", positive: true },
      { label: "Hedge Neutral", timeframe: "7 days", outcome: "ETH sideways, funding costs erode", delta: "−0.4%", positive: false },
      { label: "Squeeze Risk", timeframe: "7 days", outcome: "ETH pumps, short position liquidated", delta: "−20%", positive: false },
    ];
  }

  // Default spot trade scenarios
  const tokenIn = intent.tokenIn ?? "ETH";
  return [
    { label: "Bull Market", timeframe: "30 days", outcome: `${tokenIn} appreciates post-swap`, delta: "+22%", positive: true },
    { label: "Flat Market", timeframe: "30 days", outcome: "Price action sideways", delta: "+0.1%", positive: true },
    { label: "Bear Market", timeframe: "30 days", outcome: `${tokenIn} drops after entry`, delta: "−18%", positive: false },
    { label: "Flash Crash", timeframe: "24 hours", outcome: "Liquidation cascade, stop triggered", delta: "−35%", positive: false },
  ];
}

// ─── Agent Log ────────────────────────────────────────────────────────────────

function buildAgentLog(intent: ParsedIntent, plan: ExecutionPlan): AgentLogEntry[] {
  const now = new Date();
  const ts = (offsetMs: number) => new Date(now.getTime() - offsetMs).toISOString().split("T")[1].slice(0, 12);

  const logs: AgentLogEntry[] = [
    { timestamp: ts(6000), phase: "INIT", message: "Received natural language intent", status: "info" },
    { timestamp: ts(5800), phase: "PARSE", message: `Detected action: ${intent.action.toUpperCase()} · confidence ${(intent.confidence * 100).toFixed(0)}%`, status: "ok" },
    { timestamp: ts(5600), phase: "PARSE", message: `Token routing: ${intent.tokenIn ?? "?"} → ${intent.tokenOut ?? "?"}`, status: "ok" },
    { timestamp: ts(5400), phase: "ROUTE", message: `Selected chain: ${intent.targetChain ?? intent.sourceChain}`, status: "ok" },
    { timestamp: ts(5200), phase: "ROUTE", message: `Protocol match: ${plan.protocols.join(", ")}`, status: "ok" },
    { timestamp: ts(5000), phase: "RISK", message: `Risk analysis complete · slippage ${(intent.slippageTolerance / 100).toFixed(1)}%`, status: "ok" },
    { timestamp: ts(4800), phase: "SIM", message: "Simulating execution path...", status: "info" },
    { timestamp: ts(4600), phase: "SIM", message: `Estimated fee: ${plan.totalEstimatedFee}`, status: "ok" },
    { timestamp: ts(4400), phase: "SIM", message: "Simulation complete — all checks passed", status: "ok" },
    { timestamp: ts(200), phase: "DONE", message: "Ready for execution (simulation mode)", status: "ok" },
  ];

  if (intent.targetChain && intent.targetChain !== intent.sourceChain) {
    logs.splice(5, 0, {
      timestamp: ts(4900),
      phase: "BRIDGE",
      message: `Cross-chain route detected — adding bridge step via Stargate`,
      status: "warn",
    });
  }

  return logs;
}

// ─── Summary Text Generator ───────────────────────────────────────────────────

function buildSummary(intent: ParsedIntent, plan: ExecutionPlan): string {
  const { action, tokenIn, tokenOut, amountIn, targetChain } = intent;
  const chain = targetChain ?? intent.sourceChain;
  const protocol = plan.protocols[0];

  const amtStr = amountIn ? `${amountIn} ` : "";
  const chainStr = targetChain ? ` on ${chain.charAt(0).toUpperCase() + chain.slice(1)}` : "";

  const templates: Record<string, string> = {
    swap: `Successfully swapped ${amtStr}${tokenIn ?? "tokens"} into ${tokenOut ?? "USDC"} via ${protocol}${chainStr}. Best available route selected with minimal price impact.`,
    yield: `Deposited ${amtStr}${tokenIn ?? "assets"} into ${protocol}'s ${tokenOut ?? "USDC"} yield vault${chainStr}. Position is now actively earning yield.`,
    bridge: `Bridged ${amtStr}${tokenIn ?? "assets"} from Ethereum to ${chain.charAt(0).toUpperCase() + chain.slice(1)} via Stargate. Funds confirmed on destination chain.`,
    hedge: `Opened a hedge position on ${protocol} using ${amtStr}${tokenIn ?? "ETH"} as collateral. Downside exposure partially protected.`,
    buy: `Purchased ${tokenOut ?? "ETH"} using ${amtStr}${tokenIn ?? "USDC"} via ${protocol}${chainStr}. Order filled at best available price.`,
    sell: `Exited ${amtStr}${tokenIn ?? "token"} position via ${protocol}${chainStr}. Proceeds settled in ${tokenOut ?? "USDC"}.`,
    move: `Rotated ${amtStr}${tokenIn ?? "assets"} into ${protocol}'s ${intent.strategyCategory.replace("-", " ")} strategy${chainStr}.`,
  };

  return templates[action] ?? `Executed ${action} intent via ${protocol}${chainStr}. Simulation complete.`;
}

// ─── Main Export ─────────────────────────────────────────────────────────────

export function simulate(intent: ParsedIntent, plan: ExecutionPlan, risk: RiskAnalysis): SimulationResult {
  const { amountOut, priceImpact, effectivePrice } = estimateOutput(intent);
  const agentLog = buildAgentLog(intent, plan);
  const pnlScenarios = buildPnlScenarios(intent);
  const positionSummary = buildPositionSummary(intent, plan);
  const summary = buildSummary(intent, plan);

  // Mock block number (realistic-ish for recent Ethereum)
  const blockNumber = 21_800_000 + Math.floor(Math.random() * 50_000);

  return {
    success: true,
    txHash: mockTxHash(),
    summary,
    amountOut,
    tokenOut: intent.tokenOut ?? "USDC",
    effectivePrice,
    priceImpact,
    feePaid: plan.totalEstimatedFee,
    timestamp: new Date().toISOString(),
    blockNumber,
    positionSummary,
    pnlScenarios,
    agentLog,
  };
}
