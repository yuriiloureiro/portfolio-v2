import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Links antigos dos projetos removidos vão para a lista de projetos
  async redirects() {
    return [
      {
        source: "/work/maiara-martins",
        destination: "/#work",
        permanent: true,
      },
      { source: "/work/auramax", destination: "/#work", permanent: true },
    ];
  },
};

export default nextConfig;
