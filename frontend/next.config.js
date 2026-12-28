/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [{ protocol:'https', hostname:'**' }],
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_API_URL:  process.env.NEXT_PUBLIC_API_URL  || 'https://scsi-academy-production.up.railway.app',
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || 'https://scsi-academy.vercel.app',
  },
}
module.exports = nextConfig
