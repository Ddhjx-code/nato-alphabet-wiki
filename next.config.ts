import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        // The old slug of the homepage: it was the main page in the earliest
        // draft of this site. Keep it working in case anything links to it.
        source: "/nato-phonetic-alphabet",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
