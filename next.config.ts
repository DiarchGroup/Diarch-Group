import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Canonical host is www.diarchgroup.com — 301 the apex to it.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'diarchgroup.com' }],
        destination: 'https://www.diarchgroup.com/:path*',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
