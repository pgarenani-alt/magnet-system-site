// ─── Core Domain Types ────────────────────────────────────────────────────────

export type ChainId = "ethereum" | "base" | "arbitrum" | "optimism" | "polygon" | "solana";
export type TokenSymbol = "ETH" | "BTC" | "USDC" | "USDT" | "DAI" | "SOL" | "WBTC" | "ARB" | "OP" | "MATIC" | "stETH" | "cbETH";
export type ActionType = "swap" | "bridge" | "yield" | "hedge" | "buy" | "sell" | "move" | "unknown";
export type RiskLevel = "conservative" | "balanced" | "aggressive";
export type StrategyCategory = "stablecoin-yield" | "liquid-staking" | "lending" | "dex-lp" | "perpetuals" | "spot-trade" | "bridge-transfer" | "unknown";

// ─── Parsed Intent ─────────────────────────────────────────────────────────

export interface ParsedIntent {
  raw: string;
  action: ActionType;
  tokenIn: TokenSymbol | null;
  tokenOut: TokenSymbol | null;
  amountIn: number | null;
  targetChain: ChainId | null;
  sourceChain: ChainId;
  slippageTolerance: number; // bps, e.g. 50 = 0.5%
  urgency: "low" | "medium" | "high";
  riskPreference: RiskLevel;
  strategyCategory: StrategyCategory;
  keywords: string[];
  confidence: number; // 0–1
}

// ─── Execution Plan ────────────────────────────────────────────────────────

export interface ExecutionStep {
  step: number;
  action: string;
  protocol: string;
  chain: ChainId;
  estimatedGas: string;
  estimatedTime: string;
  notes?: string;
}

export interface ExecutionPlan {
  steps: ExecutionStep[];
  totalEstimatedFee: string;
  totalEstimatedTime: string;
  route: string;
  protocols: string[];
  confidence: number;
  alternativeRoutes: AlternativeRoute[];
}

export interface AlternativeRoute {
  name: string;
  protocols: string[];
  estimatedFee: string;
  pros: string;
  cons: string;
}

// ─── Risk Analysis ─────────────────────────────────────────────────────────

export interface RiskFlag {
  type: "smart-contract" | "bridge" | "slippage" | "liquidity" | "concentration" | "counterparty";
  severity: "low" | "medium" | "high";
  label: string;
  description: string;
}

export interface RiskAnalysis {
  overallScore: number; // 0–100, higher = riskier
  overallLabel: "Low" | "Moderate" | "High" | "Very High";
  flags: RiskFlag[];
  smartContractRisk: number;
  bridgeRisk: number;
  slippageRisk: number;
  liquidityRisk: number;
  concentrationRisk: number;
}

// ─── Simulation Result ────────────────────────────────────────────────────

export interface SimulationResult {
  success: boolean;
  txHash: string;
  summary: string;
  amountOut: string;
  tokenOut: TokenSymbol;
  effectivePrice: string;
  priceImpact: string;
  feePaid: string;
  timestamp: string;
  blockNumber: number;
  positionSummary: PositionSummary;
  pnlScenarios: PnLScenario[];
  agentLog: AgentLogEntry[];
}

export interface PositionSummary {
  protocol: string;
  asset: string;
  amount: string;
  estimatedApy: string;
  chain: ChainId;
  exitCost: string;
}

export interface PnLScenario {
  label: string;
  timeframe: string;
  outcome: string;
  delta: string;
  positive: boolean;
}

export interface AgentLogEntry {
  timestamp: string;
  phase: string;
  message: string;
  status: "ok" | "warn" | "info";
}

// ─── App Settings ─────────────────────────────────────────────────────────

export interface AppSettings {
  riskLevel: RiskLevel;
  preferredChains: ChainId[];
  preferredStablecoin: "USDC" | "USDT" | "DAI";
  autoRoute: boolean;
  simulationOnly: boolean;
  slippageTolerance: number;
}

// ─── Trade Flow State ─────────────────────────────────────────────────────

export type TradePhase = "idle" | "parsing" | "planning" | "analyzing" | "simulating" | "done" | "error";

export interface TradeFlowState {
  phase: TradePhase;
  intent: ParsedIntent | null;
  plan: ExecutionPlan | null;
  risk: RiskAnalysis | null;
  result: SimulationResult | null;
  error: string | null;
}
