import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: process.cwd(),
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "d4.maf.ae",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "www.ghafwoods.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
