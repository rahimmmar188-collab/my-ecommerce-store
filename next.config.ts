import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" },
    ],
    unoptimized: true,
  },
  allowedDevOrigins: ["192.168.18.89", "smart-planets-share.loca.lt", "loca.lt", "rude-suits-fetch.loca.lt", "d7ca639dbeffada3-154-192-133-28.serveousercontent.com", "ranging-mulled-tapering.ngrok-free.dev"],
};

export default nextConfig;
