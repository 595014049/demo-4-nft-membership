"use client";

/**
 * Web3 Providers 配置层
 * 整合 Privy（钱包登录）+ Wagmi（链上交互）+ TanStack Query（数据获取）
 *
 * 参考 demo-3 的 Privy 集成方式：
 * - PrivyProvider 包裹最外层
 * - 内部依次是 QueryClientProvider、WagmiProvider
 */

import { createConfig, WagmiProvider } from "@privy-io/wagmi";
import { PrivyProvider } from "@privy-io/react-auth";
import { mainnet, sepolia } from "viem/chains";
import { http } from "viem";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";

/**
 * Wagmi 配置：使用 Privy 的 createConfig
 * 通过公共 RPC 节点连接以太坊主网和 Sepolia 测试网
 */
const wagmiConfig = createConfig({
  chains: [mainnet, sepolia],
  transports: {
    [mainnet.id]: http("https://ethereum-rpc.publicnode.com"),
    [sepolia.id]: http("https://ethereum-sepolia-rpc.publicnode.com"),
  },
});

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  const privyAppId = process.env.NEXT_PUBLIC_PRIVY_APP_ID?.trim();

  if (!privyAppId) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-red-50 p-8">
        <div className="text-center text-red-700">
          <h2 className="text-lg font-bold">配置缺失</h2>
          <p className="mt-2 text-sm">
            请在项目根目录创建 <code>.env.local</code> 文件，添加：
          </p>
          <pre className="mt-2 rounded bg-red-100 p-3 text-left text-xs">
            NEXT_PUBLIC_PRIVY_APP_ID=your-privy-app-id
          </pre>
        </div>
      </div>
    );
  }

  return (
    <PrivyProvider
      appId={privyAppId}
      config={{
        defaultChain: mainnet,
        supportedChains: [mainnet, sepolia],
        loginMethods: ["wallet"],
        appearance: {
          theme: "light",
          accentColor: "#18181b",
          walletChainType: "ethereum-only",
          walletList: ["metamask", "coinbase_wallet", "okx_wallet"],
          showWalletLoginFirst: true,
        },
      }}
    >
      <QueryClientProvider client={queryClient}>
        <WagmiProvider config={wagmiConfig}>
          {children}
        </WagmiProvider>
      </QueryClientProvider>
    </PrivyProvider>
  );
}