import type { Metadata } from "next";
import { Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({ variable: "--font-display", subsets: ["latin"] });
const mono = IBM_Plex_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "500", "600"] });

export const metadata: Metadata = {
  title: "RIPE_05 | Reparación de notebooks en Achao",
  description: "Servicio técnico de notebooks: mantenimiento preventivo, reparación correctiva, limpieza y mejoras en Achao, Quinchao.",
  icons: { icon: "/logo-ripe05.png", shortcut: "/logo-ripe05.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body className={`${display.variable} ${mono.variable}`}>{children}</body></html>;
}
