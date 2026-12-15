import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "https://pipicucu-backend.onrender.com/api/:path*",
      },
    ];
  },
};

export default nextConfig;