import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [new URL("https://content.fabrary.net/cards/**")],
  },
};

export default nextConfig;
