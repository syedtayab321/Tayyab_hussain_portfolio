import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.tmap.net',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;