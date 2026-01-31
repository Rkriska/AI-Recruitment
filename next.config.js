/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ["images.unsplash.com"],
  },
  // Fix lockfile warning
  experimental: {
    turbopack: {
      resolveAlias: {
        // Optional: Add alias if needed
      },
    },
  },
};

module.exports = nextConfig;
