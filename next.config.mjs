/** @type {import('next').NextConfig} */
const nextConfig = {
    output: "standalone",
    // server.js at the root of .next/standalone, also when a folder above
    // has a lockfile of its own
    outputFileTracingRoot: import.meta.dirname,
    compress: false,
    poweredByHeader: false,
};

export default nextConfig;
