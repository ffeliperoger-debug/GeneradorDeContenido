import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "GeneradorDeContenido",
    short_name: "Contenido",
    description: "Tu community manager inteligente para planificar y aprobar contenido.",
    start_url: "/",
    display: "standalone",
    background_color: "#f6f7fb",
    theme_color: "#7057e8",
    orientation: "portrait-primary",
    lang: "es-CL",
    categories: ["business", "productivity", "social"],
    icons: [
      { src: "/favicon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
      { src: "/favicon.svg", sizes: "any", type: "image/svg+xml", purpose: "maskable" },
    ],
  };
}
