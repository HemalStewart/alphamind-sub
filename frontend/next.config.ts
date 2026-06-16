import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: ['192.168.1.8', '192.168.1.11'],
  typescript: {
    ignoreBuildErrors: true,
  },

  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com', // 👈 Unsplash එකට අවසර දීම
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
