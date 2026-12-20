import type { NextConfig } from "next";

// "export" turns the site into plain HTML/CSS files in the `out/` folder,
// so it can be hosted for free anywhere (Vercel, Netlify, GitHub Pages).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
