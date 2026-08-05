/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // cPanel Node.js hosting usually can't run the "sharp" image optimizer.
  // Turning this off avoids the most common cPanel build/runtime crash.
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
