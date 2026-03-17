/**
 * riskAnalyzer.ts
 * Rule-based risk scoring engine.
 * Produces a RiskAnalysis from a ParsedIntent + ExecutionPlan.
 */

import type { ParsedIntent, ExecutionPlan, RiskAnalysis, RiskFlag } from "@/types";
import { PROTOCOLS } from "@/data/protocols";

// ─── Individual Risk Scorers ──────────────────────────────────────────────────

function scoreSmartContractRisk(plan: ExecutionPlan): number {
  // Average risk scores of involved protocols
  const protocolScores = plan.protocols.map((name) => {
    const p = PROTOCOLS.find((p) => p.name === name);
    return p ? p.riskScore : 40; // default medium if unknown
  });
  const avg = protocolScores.reduce((a, b) => a + b, 0) / (protocolScores.length || 1);
  return Math.min(avg, 100);
}

function scoreBridgeRisk(intent: ParsedIntent): number {
  if (!intent.targetChain || intent.targetChain === intent.sourceChain) return 0;
  // Bridge risk is inherently elevated
  const bridgeBaseRisk = 45;
  // Penalize if bridging to a newer / lower TVL chain
  const newChainPenalty = intent.targetChain === "base" ? 10 : 0;
  return Math.min(bridgeBaseRisk + newChainPenalty, 100);
}

function scoreSlippageRisk(intent: ParsedIntent): number {
  const { amountIn, slippageTolerance, urgency } = intent;
  let risk = 10;
  if (slippageTolerance > 100) risk += 20; // >1% slippage tolerance
  if (urgency === "high") risk += 15;
  if (amountIn && amountIn > 10) risk += 10; // large trades
  if (amountIn && amountIn > 50) risk += 15;
  return Math.min(risk, 100);
}

function scoreLiquidityRisk(intent: ParsedIntent): number {
  const { tokenIn, tokenOut, amountIn } = intent;
  let risk = 5;

  // Low-liquidity tokens
  const lowLiquidityTokens = ["ARB", "OP", "MATIC"];
  if (tokenIn && lowLiquidityTokens.includes(tokenIn)) risk += 20;
  if (tokenOut && lowLiquidityTokens.includes(tokenOut)) risk += 20;

  // Large amounts relative to market
  if (amountIn && amountIn > 20) risk += 15;

  return Math.min(risk, 100);
}

function scoreConcentrationRisk(intent: ParsedIntent): number {
  const { strategyCategory, tokenIn } = intent;
  let risk = 0;

  // Single-protocol concentration
  if (strategyCategory === "liquid-staking") risk += 20; // Lido dominant
  if (strategyCategory === "lending") risk += 10;

  // Single-asset concentration
  if (tokenIn === "ETH" && ["liquid-staking", "perpetuals"].includes(strategyCategory)) risk += 15;

  return Math.min(risk, 100);
}

// ─── Flag Builder ─────────────────────────────────────────────────────────────

function buildFlags(
  intent: ParsedIntent,
  plan: ExecutionPlan,
  scores: { sc: number; bridge: number; slip: number; liq: number; conc: number }
): RiskFlag[] {
  const flags: RiskFlag[] = [];

  // Smart contract
  if (scores.sc > 50) {
    flags.push({
      type: "smart-contract",
      severity: scores.sc > 70 ? "high" : "medium",
      label: "Protocol Risk",
      description: `${plan.protocols.join(", ")} ${scores.sc > 60 ? "have limited audit history" : "carry inherent smart contract risk"}. Always verify audits before committing capital.`,
    });
  } else {
    flags.push({
      type: "smart-contract",
      severity: "low",
      label: "Protocol Risk",
      description: `${plan.protocols.join(", ")} are audited by top firms and have long track records. Smart contract risk is low.`,
    });
  }

  // Bridge
  if (scores.bridge > 0) {
    flags.push({
      type: "bridge",
      severity: scores.bridge > 50 ? "high" : "medium",
      label: "Bridge Risk",
      description: "Cross-chain bridges introduce relay risk and potential message delivery failures. Funds may be temporarily locked during congestion.",
    });
  }

  // Slippage
  if (scores.slip > 25) {
    flags.push({
      type: "slippage",
      severity: scores.slip > 50 ? "high" : "medium",
      label: "Slippage Exposure",
      description: `Current slippage tolerance of ${(intent.slippageTolerance / 100).toFixed(1)}% may result in unfavorable fills on volatile assets.`,
    });
  } else {
    flags.push({
      type: "slippage",
      severity: "low",
      label: "Slippage Exposure",
      description: `Slippage tolerance of ${(intent.slippageTolerance / 100).toFixed(1)}% is within safe range for current market conditions.`,
    });
  }

  // Liquidity
  if (scores.liq > 20) {
    flags.push({
      type: "liquidity",
      severity: scores.liq > 45 ? "medium" : "low",
      label: "Liquidity Depth",
      description: "Large order size relative to pool depth may cause significant price impact. Consider splitting into multiple transactions.",
    });
  }

  // Concentration
  if (scores.conc > 15) {
    flags.push({
      type: "concentration",
      severity: "medium",
      label: "Concentration Risk",
      description: "Single-protocol or single-asset exposure concentrates risk. Consider diversifying across multiple protocols.",
    });
  }

  return flags;
}

// ─── Overall Score ────────────────────────────────────────────────────────────

function computeOverallScore(scores: Record<string, number>, hasBridge: boolean): number {
  const weights = { sc: 0.35, bridge: 0.25, slip: 0.2, liq: 0.1, conc: 0.1 };
  const weighted =
    scores.sc * weights.sc +
    scores.bridge * weights.bridge +
    scores.slip * weights.slip +
    scores.liq * weights.liq +
    scores.conc * weights.conc;

  // Penalize bridge scenarios
  return Math.min(Math.round(weighted + (hasBridge ? 5 : 0)), 100);
}

function scoreLabel(score: number): "Low" | "Moderate" | "High" | "Very High" {
  if (score < 25) return "Low";
  if (score < 50) return "Moderate";
  if (score < 75) return "High";
  return "Very High";
}

// ─── Main Export ─────────────────────────────────────────────────────────────

export function analyzeRisk(intent: ParsedIntent, plan: ExecutionPlan): RiskAnalysis {
  const hasBridge = !!intent.targetChain && intent.targetChain !== intent.sourceChain;
  const sc = scoreSmartContractRisk(plan);
  const bridge = scoreBridgeRisk(intent);
  const slip = scoreSlippageRisk(intent);
  const liq = scoreLiquidityRisk(intent);
  const conc = scoreConcentrationRisk(intent);

  const scores = { sc, bridge, slip, liq, conc };
  const overall = computeOverallScore(scores, hasBridge);

  // Apply risk preference adjustment
  const riskAdjust: Record<string, number> = { conservative: -5, balanced: 0, aggressive: 10 };
  const adjustedScore = Math.max(0, Math.min(100, overall + (riskAdjust[intent.riskPreference] ?? 0)));

  return {
    overallScore: adjustedScore,
    overallLabel: scoreLabel(adjustedScore),
    flags: buildFlags(intent, plan, scores),
    smartContractRisk: sc,
    bridgeRisk: bridge,
    slippageRisk: slip,
    liquidityRisk: liq,
    concentrationRisk: conc,
  };
}
