/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**' }, // allows purchase-link product images from any store
    ],
  },
};

export default nextConfig;
