/** @type {import('next').NextConfig} */
const nextConfig = {
  // Make sure Render fit build am well
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
}

module.exports = nextConfig
