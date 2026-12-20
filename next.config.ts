import type { NextConfig } from "next";
import { districtNames, districtSlugs, serviceSlugs } from "./lib/istanbul";

const nextConfig: NextConfig = {
  async redirects() {
    // Old links used the lowercased Turkish label, e.g. /istanbul/şişli/evde-serum.
    const services = serviceSlugs.join("|");
    return districtSlugs.flatMap((slug) => {
      const legacy = districtNames[slug].toLowerCase();
      if (legacy === slug) return [];
      return [{
        source: `/istanbul/${encodeURIComponent(legacy)}/:service(${services})`,
        destination: `/istanbul/${slug}/:service`,
        permanent: true,
      }];
    });
  },
};

export default nextConfig;
