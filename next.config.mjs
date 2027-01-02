/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  output: 'export',
  cacheComponents: false,
  partialPrefetching: false,
  basePath: '/professional-portfolio',
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
