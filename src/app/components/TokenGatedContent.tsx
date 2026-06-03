"use client";

/**
 * Token-Gated 内容区域
 * 根据用户会员等级动态展示“已解锁”或“未解锁”的内容卡片
 */

import { MembershipTier } from "../hooks/useNFTMembership";

interface ContentItem {
  title: string;
  description: string;
  requiredTier: MembershipTier;
}

// 模拟的受保护内容列表
const CONTENTS: ContentItem[] = [
  {
    title: "Web3 入门指南",
    description: "为零基础用户准备的区块链与钱包基础教程。",
    requiredTier: "BRONZE",
  },
  {
    title: "会员专属周报",
    description: "每周精选行业动态、Alpha 机会与深度分析。",
    requiredTier: "BRONZE",
  },
  {
    title: "智能合约开发进阶",
    description: "Solidity 高级模式、安全审计与 Gas 优化实战。",
    requiredTier: "SILVER",
  },
  {
    title: "私密 AMA 回放",
    description: "与行业大咖的闭门问答录像，仅对高等级会员开放。",
    requiredTier: "GOLD",
  },
];

/**
 * 判断当前等级是否满足内容所需的最低等级
 * 等级顺序：NONE < BRONZE < SILVER < GOLD
 */
function tierSatisfies(current: MembershipTier, required: MembershipTier): boolean {
  const order = ["NONE", "BRONZE", "SILVER", "GOLD"];
  return order.indexOf(current) >= order.indexOf(required);
}

interface TokenGatedContentProps {
  tier: MembershipTier;
}

export function TokenGatedContent({ tier }: TokenGatedContentProps) {
  return (
    <section className="w-full">
      <h2 className="mb-4 text-xl font-bold">Token-Gated 内容</h2>
      <p className="mb-6 text-sm text-zinc-500">
        以下内容的访问权限由链上 NFT 持仓自动校验，无需人工审核。
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {CONTENTS.map((item) => {
          const unlocked = tierSatisfies(tier, item.requiredTier);
          return (
            <div
              key={item.title}
              className={`relative rounded-xl border p-5 transition-colors ${
                unlocked
                  ? "border-green-300 bg-green-50 dark:border-green-900 dark:bg-green-950"
                  : "border-zinc-200 bg-zinc-50 opacity-70 dark:border-zinc-800 dark:bg-zinc-900"
              }`}
            >
              {/* 状态徽章 */}
              <span
                className={`absolute right-3 top-3 rounded-full px-2 py-0.5 text-xs font-semibold ${
                  unlocked
                    ? "bg-green-200 text-green-800"
                    : "bg-zinc-200 text-zinc-600"
                }`}
              >
                {unlocked ? "已解锁" : "未解锁"}
              </span>

              <h3 className="mb-1 text-base font-semibold">{item.title}</h3>
              <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-400">
                {item.description}
              </p>
              <p className="text-xs text-zinc-400">
                所需等级：{item.requiredTier === "BRONZE" && "青铜会员"}
                {item.requiredTier === "SILVER" && "白银会员"}
                {item.requiredTier === "GOLD" && "黄金会员"}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
