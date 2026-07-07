import type { Metadata } from "next";
import { Playfair_Display, Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Fredo Sushi | Cocina de autor en Caracas",
  description:
    "Fredo Sushi: experiencia japonesa de autor en el corazón de Caracas. Rolls firma, cócteles de la casa y ambiente nocturno exclusivo. Reserva tu mesa.",
  keywords: [
    "Fredo Sushi",
    "sushi Caracas",
    "bar Caracas",
    "restaurante japonés Caracas",
    "rolls de autor",
    "cócteles Caracas",
    "reservar sushi Caracas",
  ],
  authors: [{ name: "Fredo Sushi" }],
  openGraph: {
    title: "Fredo Sushi | Cocina de autor en Caracas",
    description:
      "Rolls firma, cócteles de la casa y ambiente nocturno exclusivo en Caracas.",
    siteName: "Fredo Sushi",
    type: "website",
    locale: "es_VE",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fredo Sushi | Cocina de autor en Caracas",
    description:
      "Rolls firma, cócteles de la casa y ambiente nocturno exclusivo en Caracas.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${inter.variable} ${cormorant.variable} antialiased bg-background text-foreground min-h-screen flex flex-col`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
