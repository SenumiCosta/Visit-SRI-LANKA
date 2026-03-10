import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // Prevent monorepo-style root inference warnings when multiple lockfiles exist.
    root: __dirname,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
