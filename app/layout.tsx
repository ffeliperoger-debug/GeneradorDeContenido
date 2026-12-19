import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";
import { PwaInitializer } from "./pwa";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });

export const viewport: Viewport = { width: "device-width", initialScale: 1, maximumScale: 5, themeColor: "#7057e8" };

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const base = new URL(`${protocol}://${host}`);
  const title = "GeneradorDeContenido | Tu community manager inteligente";
  const description = "Planifica, crea y aprueba el contenido de tu pyme desde un solo lugar.";
  return {
    metadataBase: base,
    title,
    description,
    icons: { icon: "/favicon.svg", apple: "/favicon.svg" },
    manifest: "/manifest.webmanifest",
    appleWebApp: { capable: true, statusBarStyle: "default", title: "Contenido" },
    openGraph: { title, description, images: [{ url: new URL("/og.png", base), width: 1536, height: 1024 }] },
    twitter: { card: "summary_large_image", title, description, images: [new URL("/og.png", base)] },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body className={`${geist.variable} ${geistMono.variable}`}>{children}<PwaInitializer /></body></html>;
}
