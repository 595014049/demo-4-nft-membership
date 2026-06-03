"use client";

/**
 * 自定义 Hook：查询用户 NFT 持仓并计算会员等级
 *
 * 核心逻辑：
 * 1. 通过 wagmi 的 useReadContract 调用链上 balanceOf(address) 查询真实余额
 * 2. 将余额映射为会员等级（BRONZE / SILVER / GOLD）
 * 3. 提供 Demo 模式，让没有真实 NFT 的用户也能预览全部界面
 */

import { useState, useMemo } from "react";
import { useAccount, useReadContract } from "wagmi";

// ============================================
// 演示用 NFT 合约配置（Bored Ape Yacht Club）
// 实际落地时，请替换为你自己的 Membership NFT 合约地址与 ABI
// ============================================
const NFT_CONTRACT = {
  address: "0xBC4CA0EdA7647A8aB7C2061c2E118A18a936f13D" as `0x${string}`,
  abi: [
    {
      inputs: [{ name: "owner", type: "address" }],
      name: "balanceOf",
      outputs: [{ name: "", type: "uint256" }],
      stateMutability: "view",
      type: "function",
    },
  ] as const,
};

/**
 * 会员等级枚举
 * - NONE:   未持有 NFT，无任何权益
 * - BRONZE: 持有 1+  NFT，解锁基础内容与社区频道
 * - SILVER: 持有 3+  NFT，额外解锁进阶内容与 Discord 特殊身份组
 * - GOLD:   持有 5+  NFT，解锁全部独家权益与私密频道
 */
export type MembershipTier = "NONE" | "BRONZE" | "SILVER" | "GOLD";

export interface MembershipInfo {
  tier: MembershipTier;           // 当前会员等级
  balance: number;                // NFT 持仓数量
  isLoading: boolean;             // 是否正在查询链上数据
  isDemoMode: boolean;            // 是否处于演示模式
  setDemoMode: (v: boolean) => void;     // 切换演示模式
  setDemoBalance: (v: number) => void;   // 在演示模式下手动设置余额
}

export function useNFTMembership(): MembershipInfo {
  const { address, isConnected } = useAccount();

  // Demo 模式：本地模拟持仓，无需真实链上交互即可预览 UI
  const [isDemoMode, setDemoMode] = useState(false);
  const [demoBalance, setDemoBalance] = useState(1);

  // 通过 wagmi 读取链上 NFT 余额（仅在非 Demo 且已连接钱包时触发）
  const { data: rawBalance, isLoading } = useReadContract({
    ...NFT_CONTRACT,
    functionName: "balanceOf",
    args: address ? [address] : undefined,
    query: {
      enabled: !!address && !isDemoMode && isConnected,
    },
  });

  // 计算最终余额：Demo 模式下使用本地模拟值，否则使用链上真实值
  const balance = useMemo(() => {
    if (isDemoMode) return demoBalance;
    if (rawBalance === undefined) return 0;
    return Number(rawBalance);
  }, [isDemoMode, demoBalance, rawBalance]);

  // 根据余额数量映射会员等级
  const tier: MembershipTier = useMemo(() => {
    if (balance >= 5) return "GOLD";
    if (balance >= 3) return "SILVER";
    if (balance >= 1) return "BRONZE";
    return "NONE";
  }, [balance]);

  return {
    tier,
    balance,
    isLoading,
    isDemoMode,
    setDemoMode,
    setDemoBalance,
  };
}
