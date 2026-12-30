import type { NextConfig } from "next";

// Set by the GitHub Pages workflow: "/portal-marketing-site" on the default
// github.io URL, empty on a custom domain or in local dev.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // GitHub Pages only serves static files. cacheComponents and
  // partialPrefetching are not supported with static exports.
  output: "export",
  // Emit /pricing/index.html so every route resolves on a static host.
  trailingSlash: true,
  basePath,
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
