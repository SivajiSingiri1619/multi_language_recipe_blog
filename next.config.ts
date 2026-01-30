import type { NextConfig } from "next";
import nextI18NextConfig from "./next-i18next.config.js";

const nextConfig: NextConfig = {
  reactCompiler: true,
  reactStrictMode: true,
  i18n: nextI18NextConfig.i18n,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
  output: "standalone",
};

export default nextConfig;
