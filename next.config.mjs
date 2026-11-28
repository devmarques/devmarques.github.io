/** @type {import('next').NextConfig} */
const nextConfig = {
  // Export estático para GitHub Pages
  output: "export",
  images: {
    unoptimized: true,
  },
  // Se o repo NÃO for `usuario.github.io`, descomente e ajuste:
  // basePath: "/portfolio-willian",
  // assetPrefix: "/portfolio-willian/",
};

export default nextConfig;
