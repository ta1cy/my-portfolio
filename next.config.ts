/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: {
    unoptimized: true, // <--- This fixes the error
  },
};

export default nextConfig;