import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/rates-availability", destination: "/availability", permanent: true },
      { source: "/aframehome", destination: "/", permanent: true },
      {
        source: "/SummitHouse_Gary_Interactive.html",
        destination: "https://proposals.summithousenapa.com/SummitHouse_Gary_Interactive.html",
        permanent: true,
      },
    ];
  },
  // Telegraph House (San Francisco) is its own project, shown at /city.
  async rewrites() {
    return [
      { source: "/city", destination: "https://telegraph-house.vercel.app/city" },
      { source: "/city/:path*", destination: "https://telegraph-house.vercel.app/city/:path*" },
    ];
  },
};

export default nextConfig;
