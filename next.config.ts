import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.visitkortexperten.se',
      },
    ],
  },
};

export default nextConfig;
