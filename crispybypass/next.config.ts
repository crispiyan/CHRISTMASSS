import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Vercel auto-handles output — don't use standalone */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
