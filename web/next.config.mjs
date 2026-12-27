/** @type {import('next').NextConfig} */
const apiOrigin = (process.env.CARECOMPASS_API_URL || process.env.NEXT_PUBLIC_CARECOMPASS_API_URL || "http://127.0.0.1:8000").replace(/\/$/, "");

const nextConfig = {
  poweredByHeader: false,
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${apiOrigin}/api/:path*` }];
  },
};

export default nextConfig;
