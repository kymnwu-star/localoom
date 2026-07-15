/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  assetPrefix: ".",
  trailingSlash: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com"
      },
      {
        protocol: "https",
        hostname: "nengyishi.com"
      },
      {
        protocol: "https",
        hostname: "i3.ruliweb.com"
      }
    ]
  }
};

export default nextConfig;
