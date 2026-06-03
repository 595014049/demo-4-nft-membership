"use client";

/**
 * Discord 角色绑定面板
 * 演示流程：连接钱包 → 签名验证 → Bot 读取链上持仓 → 自动分配身份组
 *
 * 注意：本页仅为前端演示，真实的 Discord Bot 需要在服务端完成以下步骤：
 * 1. 接收用户的 Discord ID + 钱包地址 + 签名
 * 2. 在服务端用 viem 的 verifyMessage 校验签名
 * 3. 查询链上 balanceOf，计算对应等级
 * 4. 调用 Discord API 授予/撤销身份组
 */

import { useState } from "react";
import { useAccount, useSignMessage } from "wagmi";
import { MembershipTier } from "../hooks/useNFTMembership";

interface DiscordRolePanelProps {
  tier: MembershipTier;
}

export function DiscordRolePanel({ tier }: DiscordRolePanelProps) {
  const { isConnected } = useAccount();
  const { signMessageAsync } = useSignMessage();

  const [discordId, setDiscordId] = useState("");
  const [status, setStatus] = useState<"idle" | "signing" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  /**
   * 处理绑定流程
   * 用户输入 Discord ID 后，对固定消息进行签名，以证明钱包所有权
   */
  const handleBind = async () => {
    if (!discordId.trim()) {
      setMessage("请输入 Discord User ID");
      setStatus("error");
      return;
    }
    if (!isConnected) {
      setMessage("请先连接钱包");
      setStatus("error");
      return;
    }

    try {
      setStatus("signing");
      // 构造固定格式的签名消息，防止重放攻击
      const msg = `Link Discord ${discordId} to my wallet for NFT Membership verification. Timestamp: ${Date.now()}`;
      const signature = await signMessageAsync({ message: msg });

      // 实际项目中，这里应将 { discordId, msg, signature, address } 发送给后端 Bot API
      console.log("Signature:", signature);
      setMessage("签名成功！后端 Bot 将校验并分配 Discord 角色。");
      setStatus("success");
    } catch (err) {
      console.error(err);
      setMessage("签名失败或用户取消");
      setStatus("error");
    }
  };

  // 根据会员等级决定可获得的 Discord 身份组
  const roleName = tier === "GOLD" ? "@Gold" : tier === "SILVER" ? "@Silver" : tier === "BRONZE" ? "@Member" : "无";

  return (
    <section className="w-full rounded-xl border border-indigo-200 bg-indigo-50 p-6 dark:border-indigo-900 dark:bg-indigo-950">
      <h2 className="mb-2 text-xl font-bold text-indigo-900 dark:text-indigo-100">
        Discord 角色自动绑定
      </h2>
      <p className="mb-4 text-sm text-indigo-700 dark:text-indigo-300">
        连接钱包并签名后，Discord Bot 将根据链上持仓自动为你分配身份组。
      </p>

      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          value={discordId}
          onChange={(e) => setDiscordId(e.target.value)}
          placeholder="输入你的 Discord User ID"
          className="flex-1 rounded-lg border border-indigo-300 bg-white px-4 py-2 text-sm outline-none placeholder:text-indigo-300 focus:border-indigo-500 dark:bg-indigo-900"
        />
        <button
          onClick={handleBind}
          disabled={status === "signing" || tier === "NONE"}
          className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {status === "signing" ? "签名中..." : "验证并绑定"}
        </button>
      </div>

      {tier === "NONE" && (
        <p className="text-xs text-red-500">你当前未持有会员 NFT，无法绑定 Discord 角色。</p>
      )}

      {status !== "idle" && status !== "signing" && (
        <p
          className={`text-sm ${
            status === "success" ? "text-green-600" : "text-red-500"
          }`}
        >
          {message}
        </p>
      )}

      <div className="mt-4 rounded-lg bg-white/60 p-3 text-xs text-indigo-800 dark:bg-black/20 dark:text-indigo-200">
        <p className="font-semibold">预计获得身份组：{roleName}</p>
        <p className="mt-1">Bot 校验逻辑：读取链上 balanceOf → 映射等级 → 调用 Discord Guild API 修改 Member Roles</p>
      </div>
    </section>
  );
}
