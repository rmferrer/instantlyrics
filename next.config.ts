import type { NextConfig } from "next";

const config: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**.mxmcdn.net" },
      { protocol: "https", hostname: "**.musixmatch.com" },
    ],
  },
};

export default config;
