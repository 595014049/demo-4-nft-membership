"use client";

/**
 * 会员等级卡片组件
 * 展示四个等级（NONE / BRONZE / SILVER / GOLD），并根据用户当前等级高亮显示
 */

import { MembershipTier } from "../hooks/useNFTMembership";

interface MembershipTiersProps {
  currentTier: MembershipTier;
  balance: number;
}

// 每个等级的静态配置信息
const TIERS = [
  {
    key: "NONE" as MembershipTier,
    name: "访客",
    color: "border-zinc-300 bg-zinc-50 text-zinc-500",
    activeColor: "border-zinc-400 bg-zinc-100 text-zinc-800",
    perks: ["浏览公开页面"],
  },
  {
    key: "BRONZE" as MembershipTier,
    name: "青铜会员",
    color: "border-amber-200 bg-amber-50 text-amber-700",
    activeColor: "border-amber-400 bg-amber-100 text-amber-900",
    perks: ["浏览公开页面", "解锁会员专属文章", "进入 Discord #members 频道"],
  },
  {
    key: "SILVER" as MembershipTier,
    name: "白银会员",
    color: "border-slate-300 bg-slate-50 text-slate-600",
    activeColor: "border-slate-500 bg-slate-100 text-slate-900",
    perks: [
      "浏览公开页面",
      "解锁会员专属文章",
      "进入 Discord #members 频道",
      "Discord 专属身份组 @Silver",
      "解锁进阶视频教程",
    ],
  },
  {
    key: "GOLD" as MembershipTier,
    name: "黄金会员",
    color: "border-yellow-300 bg-yellow-50 text-yellow-700",
    activeColor: "border-yellow-500 bg-yellow-100 text-yellow-900",
    perks: [
      "浏览公开页面",
      "解锁会员专属文章",
      "进入 Discord #members 频道",
      "Discord 专属身份组 @Gold",
      "解锁进阶视频教程",
      "进入私密 #vip-lounge 频道",
      "优先参与线下活动",
    ],
  },
];

export function MembershipTiers({ currentTier, balance }: MembershipTiersProps) {
  return (
    <section className="w-full">
      <h2 className="mb-4 text-xl font-bold">会员等级体系</h2>
      <p className="mb-6 text-sm text-zinc-500">
        当前持仓：{balance} 枚 NFT · 当前等级：
        <span className="ml-1 font-semibold text-foreground">
          {TIERS.find((t) => t.key === currentTier)?.name}
        </span>
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TIERS.map((tier) => {
          const isActive = tier.key === currentTier;
          return (
            <div
              key={tier.key}
              className={`rounded-xl border-2 p-4 transition-shadow ${
                isActive ? tier.activeColor + " shadow-md" : tier.color
              }`}
            >
              <h3 className="mb-2 text-lg font-bold">{tier.name}</h3>
              <ul className="space-y-1 text-sm">
                {tier.perks.map((perk, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1.5 block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-current" />
                    {perk}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
