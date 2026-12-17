import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Retired pages. Old YouTube end cards still point to /ai-sessions, so send those visitors home.
  async redirects() {
    return [
      { source: "/ai-sessions", destination: "/", permanent: true },
      { source: "/vibe-coding-help", destination: "/", permanent: true },
      { source: "/business", destination: "/", permanent: true },
      { source: "/products", destination: "/projects", permanent: true },
      { source: "/api/v1/services/:path*", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
