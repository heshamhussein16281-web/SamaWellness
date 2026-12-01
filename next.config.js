/** @type {import('next').NextConfig} */
const nextConfig = {
  staticPageGenerationTimeout: 180,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: '**' }
    ]
  },
  async redirects() {
    return [
      { source: '/faq', destination: '/ask', permanent: true, statusCode: 301 },
      { source: '/ar/faq', destination: '/ar/ask', permanent: true, statusCode: 301 },
    ]
  },
}
module.exports = nextConfig
