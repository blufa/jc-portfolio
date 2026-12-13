import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Nécessaire pour l'image Docker de prod (build multi-étapes copiant .next/standalone +
  // .next/static), voir Dockerfile.
  output: "standalone",
  images: {
    remotePatterns: [
      { protocol: "http", hostname: "localhost", port: "8090" },
      { protocol: "https", hostname: "api.blufagroup.com" },
      { protocol: "https", hostname: "api-dev.blufagroup.com" },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
