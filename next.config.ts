import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  images: {
    domains: ['uploads.snapshophub.com'], 
  },
};

export default nextConfig;
