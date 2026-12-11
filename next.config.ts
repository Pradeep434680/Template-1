import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  allowedDevOrigins: ["127.0.0.1"],
  experimental: { useTypeScriptCli: false },
  images: { unoptimized: true },
};
export default config;
