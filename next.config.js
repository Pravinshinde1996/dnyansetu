/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',        // Static HTML export — Hostinger वर deploy साठी
  trailingSlash: true,     // /books/id/ style URLs
  images: {
    unoptimized: true,     // Static export साठी required
  },
};

module.exports = nextConfig;
