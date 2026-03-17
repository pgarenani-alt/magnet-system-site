import type { ChainId, StrategyCategory } from "@/types";

export interface ProtocolData {
  id: string;
  name: string;
  category: StrategyCategory;
  chains: ChainId[];
  tvl: string;
  apy: string;
  apyRange: [number, number]; // [min, max]
  audited: boolean;
  auditFirms: string[];
  riskScore: number; // 0-100, higher = riskier
  fee: string; // swap fee or protocol fee
  color: string;
  description: string;
  tags: string[];
}

// All data is mock/static — edit APYs and TVLs freely to tune the demo
export const PROTOCOLS: ProtocolData[] = [
  {
    id: "aave-v3",
    name: "Aave V3",
    category: "lending",
    chains: ["ethereum", "base", "arbitrum", "optimism", "polygon"],
    tvl: "$12.8B",
    apy: "4.2–8.7%",
    apyRange: [4.2, 8.7],
    audited: true,
    auditFirms: ["OpenZeppelin", "Trail of Bits", "Certik"],
    riskScore: 18,
    fee: "0.05%",
    color: "#b6509e",
    description: "Leading decentralized lending protocol with battle-tested smart contracts.",
    tags: ["lending", "stablecoin", "blue-chip"],
  },
  {
    id: "compound-v3",
    name: "Compound V3",
    category: "lending",
    chains: ["ethereum", "base", "arbitrum"],
    tvl: "$3.4B",
    apy: "3.8–6.2%",
    apyRange: [3.8, 6.2],
    audited: true,
    auditFirms: ["OpenZeppelin", "Trail of Bits"],
    riskScore: 20,
    fee: "0.04%",
    color: "#00d395",
    description: "Algorithmic interest rate protocol focused on USDC markets.",
    tags: ["lending", "stablecoin"],
  },
  {
    id: "uniswap-v3",
    name: "Uniswap V3",
    category: "dex-lp",
    chains: ["ethereum", "base", "arbitrum", "optimism", "polygon"],
    tvl: "$6.2B",
    apy: "8–40%",
    apyRange: [8, 40],
    audited: true,
    auditFirms: ["Trail of Bits", "ABDK"],
    riskScore: 35,
    fee: "0.05–1%",
    color: "#ff007a",
    description: "Concentrated liquidity AMM — highest capital efficiency in DeFi.",
    tags: ["dex", "lp", "concentrated-liquidity"],
  },
  {
    id: "yearn-v3",
    name: "Yearn V3",
    category: "stablecoin-yield",
    chains: ["ethereum", "arbitrum"],
    tvl: "$0.8B",
    apy: "6.1–12.4%",
    apyRange: [6.1, 12.4],
    audited: true,
    auditFirms: ["Certik", "Statemind"],
    riskScore: 28,
    fee: "2% mgmt + 20% perf",
    color: "#006ae3",
    description: "Auto-compounding yield aggregator routing funds to highest APY strategies.",
    tags: ["yield", "aggregator", "stablecoin"],
  },
  {
    id: "lido",
    name: "Lido",
    category: "liquid-staking",
    chains: ["ethereum"],
    tvl: "$28.7B",
    apy: "3.8–4.2%",
    apyRange: [3.8, 4.2],
    audited: true,
    auditFirms: ["OpenZeppelin", "Sigma Prime", "MixBytes"],
    riskScore: 22,
    fee: "10% of rewards",
    color: "#00a3ff",
    description: "Largest liquid staking protocol. Stake ETH, receive stETH.",
    tags: ["staking", "lst", "blue-chip"],
  },
  {
    id: "rocket-pool",
    name: "Rocket Pool",
    category: "liquid-staking",
    chains: ["ethereum"],
    tvl: "$4.1B",
    apy: "3.6–4.0%",
    apyRange: [3.6, 4.0],
    audited: true,
    auditFirms: ["Sigma Prime", "Trail of Bits"],
    riskScore: 24,
    fee: "14% of rewards",
    color: "#ff6b35",
    description: "Decentralized ETH staking with permissionless node operators.",
    tags: ["staking", "lst", "decentralized"],
  },
  {
    id: "gmx-v2",
    name: "GMX V2",
    category: "perpetuals",
    chains: ["arbitrum"],
    tvl: "$1.8B",
    apy: "15–35%",
    apyRange: [15, 35],
    audited: true,
    auditFirms: ["ABDK", "Certik"],
    riskScore: 62,
    fee: "0.05–0.1% per trade",
    color: "#4af6c3",
    description: "Decentralized perpetuals exchange with deep liquidity on Arbitrum.",
    tags: ["perps", "leverage", "hedging"],
  },
  {
    id: "stargate",
    name: "Stargate Finance",
    category: "bridge-transfer",
    chains: ["ethereum", "base", "arbitrum", "optimism", "polygon"],
    tvl: "$0.6B",
    apy: "4–8%",
    apyRange: [4, 8],
    audited: true,
    auditFirms: ["Quantstamp"],
    riskScore: 45,
    fee: "0.06%",
    color: "#9945ff",
    description: "LayerZero-based bridge with unified liquidity pools across chains.",
    tags: ["bridge", "cross-chain", "liquidity"],
  },
  {
    id: "curve",
    name: "Curve Finance",
    category: "stablecoin-yield",
    chains: ["ethereum", "arbitrum", "optimism", "polygon"],
    tvl: "$2.2B",
    apy: "2.1–9.8%",
    apyRange: [2.1, 9.8],
    audited: true,
    auditFirms: ["Trail of Bits", "Chainsecurity"],
    riskScore: 25,
    fee: "0.04%",
    color: "#ff0000",
    description: "StableSwap AMM optimized for low-slippage stablecoin and pegged-asset swaps.",
    tags: ["stablecoin", "lp", "low-slippage"],
  },
  {
    id: "morpho",
    name: "Morpho Blue",
    category: "lending",
    chains: ["ethereum", "base"],
    tvl: "$1.4B",
    apy: "5.2–11.3%",
    apyRange: [5.2, 11.3],
    audited: true,
    auditFirms: ["Certora", "Spearbit"],
    riskScore: 30,
    fee: "0%",
    color: "#9966ff",
    description: "Minimal lending protocol with isolated markets and permissionless deployment.",
    tags: ["lending", "modular", "isolated-markets"],
  },
];

export function getProtocolById(id: string): ProtocolData | undefined {
  return PROTOCOLS.find((p) => p.id === id);
}

export function getProtocolsByCategory(category: StrategyCategory): ProtocolData[] {
  return PROTOCOLS.filter((p) => p.category === category);
}

export function getProtocolsByChain(chain: ChainId): ProtocolData[] {
  return PROTOCOLS.filter((p) => p.chains.includes(chain));
}
