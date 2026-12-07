/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
   transpilePackages: ['next-mdx-remote'],
  images: {
     localPatterns: [
       {
         pathname: '/assets/aadil.jpg',
         search: '?v=2',
       },
       {
         pathname: '/**',
         search: '',
       },
     ],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i.scdn.co',
      }
    ]
  },
  reactCompiler: true,
};

export default nextConfig;
