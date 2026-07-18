import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: isGitHubPages ? "export" : undefined,
  basePath: isGitHubPages ? "/Ampere-marketing" : undefined,
  assetPrefix: isGitHubPages ? "/Ampere-marketing" : undefined,
  trailingSlash: true,
};

export default nextConfig;
