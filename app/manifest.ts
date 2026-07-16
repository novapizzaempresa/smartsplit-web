import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SmartSplit",
    short_name: "SmartSplit",
    description: "Split expenses smarter.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#F59E0B",
    lang: "es",
    icons: [
      {
        src: "/icons/icon-120.png",
        sizes: "120x120",
        type: "image/png",
      },
      {
        src: "/icons/icon-180.png",
        sizes: "180x180",
        type: "image/png",
      },
      {
        src: "/brand/app-icon.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
