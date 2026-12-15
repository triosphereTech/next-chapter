/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/blog",
          destination:
            "https://blugin.cloud/api/hosted/h/next-chapter-mocha.vercel.app/",
        },
        {
          source: "/blog/:path*",
          destination:
            "https://blugin.cloud/api/hosted/h/next-chapter-mocha.vercel.app/:path*",
        },
      ],
    };
  },
  transpilePackages: ["@blugin/next", "@blugin/react"],
  reactCompiler: true,
};

export default nextConfig;
