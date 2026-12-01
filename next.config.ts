import type { NextConfig } from "next";
const nextConfig: NextConfig = { output: "export", images: { unoptimized: true }, devIndicators: false, distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next", trailingSlash: true };
export default nextConfig;
