import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Ensure ESM-only packages in the Three.js ecosystem are transpiled correctly.
  transpilePackages: ["three", "@react-three/fiber", "@react-three/drei"],
};

export default nextConfig;
