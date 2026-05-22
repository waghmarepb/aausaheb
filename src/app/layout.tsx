import type { Metadata } from "next";
import { Cormorant_Garamond, Playfair_Display, Tiro_Devanagari_Hindi } from "next/font/google";
import { AmbientBackground } from "@/components/AmbientBackground";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const tiroDevanagari = Tiro_Devanagari_Hindi({
  variable: "--font-tiro-devanagari",
  subsets: ["devanagari"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: {
    default: "रमाई — कविता",
    template: "%s | रमाई",
  },
  description:
    "A personal sanctuary of poems — words that carry emotion, in English and Devanagari.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="mr"
      className={`${cormorant.variable} ${playfair.variable} ${tiroDevanagari.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AmbientBackground />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
