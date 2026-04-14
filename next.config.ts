import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/996-trainer',
  images: {
    unoptimized: true, // required for static export
  },
};

export default nextConfig;
