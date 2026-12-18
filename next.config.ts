import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/build-with-us",
        destination: "/contact",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
