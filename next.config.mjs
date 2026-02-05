/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/api_proxy/:path*',
        destination: 'https://fbblsrv2.betterland.co.th/:path*', 
      },
    ];
  },
};

export default nextConfig;