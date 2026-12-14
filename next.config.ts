import type { NextConfig } from "next";

/**
 * Inner pages aren't rebuilt yet. Until they are, these routes send visitors
 * to the matching page on the live WordPress site. Delete an entry once its
 * page exists under src/app/.
 */
const LIVE = "https://sharmasthfilms.in";
const notBuiltYet: string[] = [];

const nextConfig: NextConfig = {
  async redirects() {
    return notBuiltYet.map((slug) => ({
      source: `/${slug}`,
      destination: `${LIVE}/${slug}/`,
      permanent: false,
    }));
  },
};

export default nextConfig;
