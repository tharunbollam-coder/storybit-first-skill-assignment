import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "m.media-amazon.com",
      },
      {
        protocol: "https",
        hostname: "image.tmdb.org", // Keeping this for backward compatibility
      },
      {
        protocol: "https",
        hostname: "static.tvmaze.com", // TVmaze images
      },
    ],
  },
};

export default nextConfig;
