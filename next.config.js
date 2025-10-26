const withNextIntl = require('next-intl/plugin')();

/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: config => {
    config.externals.push('pino-pretty', 'lokijs', 'encoding')
    return config
  },
  experimental: {
    optimizePackageImports: ['@floating-ui/react', 'chart.js', 'date-fns']
  },
  images: {
    formats: ['image/webp', 'image/avif']
  }
}

module.exports = withNextIntl(nextConfig);