import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    const destination = "https://www.allenwellnesscare.com/:path*";
    return [
      { source: "/:path*", has: [{ type: "host", value: "allenwellnesscare\\.com" }], destination, permanent: true },
      { source: "/:path*", has: [{ type: "header", key: "x-forwarded-proto", value: "http" }], destination, permanent: true },
    ];
  },
  async headers() {
    return [{
      source: "/:path*",
      headers: [{ key: "Strict-Transport-Security", value: "max-age=31536000" }],
    }];
  },
  cacheComponents: true,
  partialPrefetching: true,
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
