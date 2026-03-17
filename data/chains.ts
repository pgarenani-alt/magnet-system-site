import type { ChainId } from "@/types";

export interface ChainData {
  id: ChainId;
  name: string;
  shortName: string;
  chainId: number;
  color: string;
  avgGasUsd: number;
  avgBlockTime: string;
  tvl: string;
  isEVM: boolean;
  rpcMock: string;
  icon: string;
}

export const CHAINS: Record<ChainId, ChainData> = {
  ethereum: {
    id: "ethereum",
    name: "Ethereum",
    shortName: "ETH",
    chainId: 1,
    color: "#627eea",
    avgGasUsd: 2.4,
    avgBlockTime: "12s",
    tvl: "$54.2B",
    isEVM: true,
    rpcMock: "https://mock-eth-rpc.local",
    icon: "⟠",
  },
  base: {
    id: "base",
    name: "Base",
    shortName: "BASE",
    chainId: 8453,
    color: "#0052ff",
    avgGasUsd: 0.04,
    avgBlockTime: "2s",
    tvl: "$3.8B",
    isEVM: true,
    rpcMock: "https://mock-base-rpc.local",
    icon: "⬡",
  },
  arbitrum: {
    id: "arbitrum",
    name: "Arbitrum One",
    shortName: "ARB",
    chainId: 42161,
    color: "#28a0f0",
    avgGasUsd: 0.08,
    avgBlockTime: "0.25s",
    tvl: "$18.6B",
    isEVM: true,
    rpcMock: "https://mock-arb-rpc.local",
    icon: "△",
  },
  optimism: {
    id: "optimism",
    name: "Optimism",
    shortName: "OP",
    chainId: 10,
    color: "#ff0420",
    avgGasUsd: 0.06,
    avgBlockTime: "2s",
    tvl: "$7.2B",
    isEVM: true,
    rpcMock: "https://mock-op-rpc.local",
    icon: "⬡",
  },
  polygon: {
    id: "polygon",
    name: "Polygon",
    shortName: "MATIC",
    chainId: 137,
    color: "#8247e5",
    avgGasUsd: 0.01,
    avgBlockTime: "2s",
    tvl: "$1.1B",
    isEVM: true,
    rpcMock: "https://mock-matic-rpc.local",
    icon: "⬡",
  },
  solana: {
    id: "solana",
    name: "Solana",
    shortName: "SOL",
    chainId: 0,
    color: "#9945ff",
    avgGasUsd: 0.001,
    avgBlockTime: "0.4s",
    tvl: "$4.9B",
    isEVM: false,
    rpcMock: "https://mock-sol-rpc.local",
    icon: "◎",
  },
};
