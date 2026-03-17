import type { TokenSymbol, ChainId } from "@/types";

export interface WalletBalance {
  token: TokenSymbol;
  chain: ChainId;
  amount: number;
  valueUsd: number;
}

export interface WalletData {
  address: string;
  ensName: string;
  totalValueUsd: number;
  balances: WalletBalance[];
  recentIntents: string[];
}

// Mock wallet — customize these to change the demo wallet state
export const MOCK_WALLET: WalletData = {
  address: "0x7a2F...c4E9",
  ensName: "demo.eth",
  totalValueUsd: 48_231.5,
  balances: [
    { token: "ETH", chain: "ethereum", amount: 8.4, valueUsd: 28_665 },
    { token: "USDC", chain: "ethereum", amount: 10_000, valueUsd: 10_000 },
    { token: "stETH", chain: "ethereum", amount: 2.1, valueUsd: 7_157 },
    { token: "ARB", chain: "arbitrum", amount: 1_200, valueUsd: 1_488 },
    { token: "USDC", chain: "base", amount: 800, valueUsd: 800 },
    { token: "ETH", chain: "base", amount: 0.04, valueUsd: 136.5 },
  ],
  recentIntents: [
    "Swap 1 ETH for USDC on Arbitrum",
    "Deposit 5000 USDC into Aave",
    "Bridge 2 ETH from Ethereum to Base",
    "Stake 1 ETH with Lido",
  ],
};
