import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: 'standalone',
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
  images: {
    domains: [],
    unoptimized: true,
  },
  // Enable static export for better performance
  trailingSlash: true,
  // Optimize for Vercel deployment
  compress: true,
  poweredByHeader: false,
  generateEtags: false,
  // Handle video and audio files
  async headers() {
    return [
      {
        source: '/flower.mp4',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/song.mp3',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

export default nextConfig;