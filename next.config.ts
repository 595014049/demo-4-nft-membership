import type { NextConfig } from "next";

/**
 * Next.js 配置文件
 * output: 'export' 生成纯静态文件，方便部署到任意 CDN
 * distDir: 'dist' 统一输出目录
 */
const nextConfig: NextConfig = {
  allowedDevOrigins: ["banyang.s7.tunnelfrp.com","localhost:3000"],
  output: "export",
  distDir: "dist",
  images: {
    // 静态导出模式下，Next/Image 需要关闭优化或使用自定义 loader
    unoptimized: true,
  },
};

export default nextConfig;
