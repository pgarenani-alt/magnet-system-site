/**
 * executionPlanner.ts
 * Rule-based execution plan generator.
 * Produces multi-step protocol routes from a ParsedIntent.
 */

import type { ParsedIntent, ExecutionPlan, ExecutionStep, AlternativeRoute, ChainId } from "@/types";
import { PROTOCOLS, getProtocolsByCategory } from "@/data/protocols";
import { CHAINS } from "@/data/chains";

// ─── Protocol Selector ────────────────────────────────────────────────────────

function selectPrimaryProtocols(intent: ParsedIntent): string[] {
  const { strategyCategory, riskPreference, targetChain } = intent;

  let candidates = getProtocolsByCategory(strategyCategory);

  // Filter by target chain if specified
  if (targetChain) {
    const onChain = candidates.filter((p) => p.chains.includes(targetChain));
    if (onChain.length > 0) candidates = onChain;
  }

  // Sort by risk score (ascending) for conservative, descending for aggressive
  candidates.sort((a, b) =>
    riskPreference === "aggressive" ? b.riskScore - a.riskScore : a.riskScore - b.riskScore
  );

  // Always surface at least one option
  if (candidates.length === 0) {
    // Fallback to a known protocol
    candidates = PROTOCOLS.filter((p) => p.id === "uniswap-v3" || p.id === "aave-v3");
  }

  return candidates.slice(0, 2).map((p) => p.name);
}

// ─── Step Builder ─────────────────────────────────────────────────────────────

function buildSteps(intent: ParsedIntent): ExecutionStep[] {
  const { action, tokenIn, tokenOut, targetChain, sourceChain, strategyCategory } = intent;
  const steps: ExecutionStep[] = [];
  const chain: ChainId = targetChain ?? sourceChain;
  const chainData = CHAINS[chain];

  let stepNum = 1;

  // Step: Approve token spend (almost always needed)
  if (tokenIn && action !== "buy") {
    steps.push({
      step: stepNum++,
      action: `Approve ${tokenIn} spend`,
      protocol: "ERC-20",
      chain: sourceChain,
      estimatedGas: `~$${(chainData.avgGasUsd * 0.3).toFixed(2)}`,
      estimatedTime: chainData.avgBlockTime,
      notes: "One-time approval required per token/protocol pair",
    });
  }

  // Step: Bridge if cross-chain
  if (targetChain && targetChain !== sourceChain) {
    steps.push({
      step: stepNum++,
      action: `Bridge ${tokenIn ?? "assets"} from ${CHAINS[sourceChain].name} to ${CHAINS[targetChain].name}`,
      protocol: "Stargate Finance",
      chain: sourceChain,
      estimatedGas: `~$${(chainData.avgGasUsd * 2.5).toFixed(2)}`,
      estimatedTime: "2–5 min",
      notes: "LayerZero cross-chain message relay",
    });
  }

  // Step: Main action
  const primaryProtocols = selectPrimaryProtocols(intent);
  const protocol = primaryProtocols[0] ?? "Uniswap V3";

  if (action === "swap" || action === "buy" || action === "sell") {
    steps.push({
      step: stepNum++,
      action: `Swap ${tokenIn ?? "token"} → ${tokenOut ?? "USDC"}`,
      protocol,
      chain,
      estimatedGas: `~$${(chainData.avgGasUsd * 1.8).toFixed(2)}`,
      estimatedTime: chainData.avgBlockTime,
      notes: `Optimal route via ${protocol}`,
    });
  } else if (action === "yield" || action === "move") {
    steps.push({
      step: stepNum++,
      action: `Deposit into ${strategyCategory.replace("-", " ")} vault`,
      protocol,
      chain,
      estimatedGas: `~$${(chainData.avgGasUsd * 2.0).toFixed(2)}`,
      estimatedTime: chainData.avgBlockTime,
    });
  } else if (action === "bridge") {
    // Already covered above
  } else if (action === "hedge") {
    steps.push({
      step: stepNum++,
      action: `Open short position on ${tokenIn ?? "ETH"}`,
      protocol: "GMX V2",
      chain: "arbitrum",
      estimatedGas: `~$0.12`,
      estimatedTime: "0.3s",
      notes: "2x leverage, isolated margin",
    });
  } else {
    steps.push({
      step: stepNum++,
      action: `Execute ${action} intent`,
      protocol,
      chain,
      estimatedGas: `~$${(chainData.avgGasUsd * 1.5).toFixed(2)}`,
      estimatedTime: chainData.avgBlockTime,
    });
  }

  // Step: Confirm / receive
  steps.push({
    step: stepNum++,
    action: `Confirm receipt of ${tokenOut ?? "output tokens"}`,
    protocol: "On-chain settlement",
    chain,
    estimatedGas: "$0",
    estimatedTime: chainData.avgBlockTime,
    notes: "Verify output amount matches estimate",
  });

  return steps;
}

// ─── Fee Calculator ───────────────────────────────────────────────────────────

function estimateTotalFee(steps: ExecutionStep[], intent: ParsedIntent): string {
  const chain = CHAINS[intent.targetChain ?? intent.sourceChain];
  const base = chain.avgGasUsd * steps.length * 1.4;
  const protocolFee = intent.amountIn ? intent.amountIn * 0.0005 : 0.5; // ~0.05% of trade
  return `$${(base + protocolFee).toFixed(2)}`;
}

// ─── Alternative Routes ───────────────────────────────────────────────────────

function buildAlternatives(intent: ParsedIntent): AlternativeRoute[] {
  const { strategyCategory, riskPreference } = intent;

  const alternatives: AlternativeRoute[] = [];

  if (strategyCategory === "stablecoin-yield") {
    alternatives.push(
      {
        name: "High-Yield Route",
        protocols: ["Yearn V3", "Curve"],
        estimatedFee: "$3.20",
        pros: "Higher APY (10–14%)",
        cons: "More complex, slightly higher risk",
      },
      {
        name: "Safest Route",
        protocols: ["Aave V3"],
        estimatedFee: "$1.80",
        pros: "Battle-tested, lowest smart contract risk",
        cons: "Lower APY (4–6%)",
      }
    );
  } else if (strategyCategory === "liquid-staking") {
    alternatives.push(
      {
        name: "Decentralized Route",
        protocols: ["Rocket Pool"],
        estimatedFee: "$2.10",
        pros: "More decentralized, community-governed",
        cons: "Slightly lower APY vs Lido",
      },
      {
        name: "Liquid Route",
        protocols: ["Lido", "Curve"],
        estimatedFee: "$2.80",
        pros: "stETH instantly tradeable on Curve",
        cons: "Lido concentration risk",
      }
    );
  } else {
    alternatives.push(
      {
        name: "Gas-Optimized Route",
        protocols: ["Uniswap V3 (Base)"],
        estimatedFee: "$0.18",
        pros: "Near-zero gas on L2",
        cons: "Requires bridge step first",
      },
      {
        name: "Best Liquidity Route",
        protocols: ["Uniswap V3", "1inch"],
        estimatedFee: "$4.10",
        pros: "Deepest liquidity, best price",
        cons: "Higher gas on mainnet",
      }
    );
  }

  return alternatives;
}

// ─── Main Export ─────────────────────────────────────────────────────────────

export function buildExecutionPlan(intent: ParsedIntent): ExecutionPlan {
  const steps = buildSteps(intent);
  const protocols = selectPrimaryProtocols(intent);
  const totalFee = estimateTotalFee(steps, intent);
  const alternatives = buildAlternatives(intent);

  const chainTimes: Record<ChainId, string> = {
    ethereum: "30–60 sec",
    base: "5–10 sec",
    arbitrum: "5–10 sec",
    optimism: "5–10 sec",
    polygon: "5–10 sec",
    solana: "1–3 sec",
  };

  const chain = intent.targetChain ?? intent.sourceChain;
  const hasBridge = intent.targetChain && intent.targetChain !== intent.sourceChain;
  const totalTime = hasBridge ? "3–7 min (bridge)" : chainTimes[chain];

  const routeParts: string[] = [];
  if (intent.tokenIn) routeParts.push(intent.tokenIn);
  if (hasBridge) routeParts.push(`→ [Bridge to ${CHAINS[chain].name}]`);
  routeParts.push(`→ ${protocols[0]}`);
  if (intent.tokenOut) routeParts.push(`→ ${intent.tokenOut}`);

  return {
    steps,
    totalEstimatedFee: totalFee,
    totalEstimatedTime: totalTime,
    route: routeParts.join(" "),
    protocols,
    confidence: Math.min(intent.confidence * 1.05, 0.98),
    alternativeRoutes: alternatives,
  };
}
