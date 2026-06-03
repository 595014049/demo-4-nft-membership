"use client";

/**
 * NFT Membership 主页面
 * 展示 Token-Gated 会员体系的完整交互：
 * 1. 钱包连接（Privy - 自定义连接按钮）
 * 2. Demo 模式控制（无真实 NFT 也能预览全部 UI）
 * 3. 链上余额查询 → 会员等级映射
 * 4. 会员权益展示、Token-Gated 内容解锁、Discord 角色绑定
 */

import { usePrivy } from "@privy-io/react-auth";
import { useAccount } from "wagmi";
import { useNFTMembership } from "./hooks/useNFTMembership";
import { MembershipTiers } from "./components/MembershipTiers";
import { TokenGatedContent } from "./components/TokenGatedContent";
import { DiscordRolePanel } from "./components/DiscordRolePanel";

function getShortAddress(addr: string) {
  return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
}

export default function Home() {
  const { ready, authenticated, login, logout: privyLogout } = usePrivy();
  const { address, isConnected } = useAccount();

  // 复用自定义 Hook，统一获取会员状态与 Demo 控制函数
  const {
    tier,
    balance,
    isLoading,
    isDemoMode,
    setDemoMode,
    setDemoBalance,
  } = useNFTMembership();

  return (
    <div className="flex min-h-screen flex-col items-center bg-zinc-50 dark:bg-zinc-950">
      {/* ========== 顶部导航栏 ========== */}
      <header className="flex w-full items-center justify-between border-b border-zinc-200 bg-white px-6 py-4 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold tracking-tight">
            NFT Membership
          </span>
          <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
            Demo
          </span>
        </div>

        {/* Privy 自定义钱包连接按钮（仿 demo-3 风格） */}
        <div className="flex items-center gap-3">
          {!authenticated ? (
            <button
              onClick={login}
              disabled={!ready}
              className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-zinc-700 disabled:opacity-60 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
            >
              {ready ? "连接钱包" : "加载中…"}
            </button>
          ) : (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 rounded-lg bg-zinc-100 px-3 py-1.5 text-sm font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                <span className="hidden h-2 w-2 rounded-full bg-green-500 sm:inline-block" />
                {address ? getShortAddress(address) : "已连接"}
              </div>
              <button
                onClick={privyLogout}
                className="text-sm font-medium text-red-500 transition-colors hover:text-red-700"
              >
                退出
              </button>
            </div>
          )}
        </div>
      </header>

      {/* ========== 主体内容区 ========== */}
      <main className="flex w-full max-w-5xl flex-col gap-8 px-6 py-10">
        {/* 页面标题 */}
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Token-Gated 会员体验
          </h1>
          <p className="mt-2 text-zinc-500 dark:text-zinc-400">
            持有 NFT 即可自动解锁内容、权限与 Discord 身份组
          </p>
        </div>

        {/* ========== Demo 模式控制台 ========== */}
        <section className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-base font-semibold">演示模式控制台</h3>
              <p className="text-sm text-zinc-500">
                无需真实 NFT，手动调节模拟持仓数量即可预览不同等级的界面。
              </p>
            </div>

            <div className="flex items-center gap-4">
              {/* Demo 开关 */}
              <label className="flex cursor-pointer items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={isDemoMode}
                  onChange={(e) => setDemoMode(e.target.checked)}
                  className="h-4 w-4 accent-zinc-900"
                />
                开启 Demo 模式
              </label>

              {/* 余额滑块（仅在 Demo 模式下可用） */}
              {isDemoMode && (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-zinc-500">模拟余额：</span>
                  <input
                    type="range"
                    min={0}
                    max={10}
                    value={balance}
                    onChange={(e) => setDemoBalance(Number(e.target.value))}
                    className="w-32 accent-zinc-900"
                  />
                  <span className="min-w-[1.5rem] text-sm font-bold">
                    {balance}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* 链上查询状态提示 */}
          {!isDemoMode && (
            <p className="mt-3 text-xs text-zinc-400">
              {isLoading
                ? "正在查询链上余额..."
                : "当前读取链上真实数据。若未连接钱包或持仓为 0，则等级显示为访客。"}
            </p>
          )}
        </section>

        {/* ========== 会员等级卡片 ========== */}
        <MembershipTiers currentTier={tier} balance={balance} />

        {/* ========== Token-Gated 内容 ========== */}
        <TokenGatedContent tier={tier} />

        {/* ========== Discord 角色绑定 ========== */}
        <DiscordRolePanel tier={tier} />
      </main>

      {/* ========== 页脚 ========== */}
      <footer className="mt-auto w-full border-t border-zinc-200 bg-white py-6 text-center text-xs text-zinc-400 dark:border-zinc-800 dark:bg-zinc-900">
        NFT Membership Demo · 基于 Next.js + Privy + Wagmi 构建
      </footer>
    </div>
  );
}