import type { Metadata } from "next";
import { Playfair_Display, Noto_Serif_Devanagari, Inter, Cormorant_Garamond, Cinzel, Amita, Tiro_Devanagari_Hindi } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const notoSerifDevanagari = Noto_Serif_Devanagari({
  weight: ["400", "700"],
  subsets: ["devanagari"],
  variable: "--font-noto-serif-devanagari",
});

const amita = Amita({
  weight: ["400", "700"],
  subsets: ["devanagari"],
  variable: "--font-amita",
});

const tiroDevanagari = Tiro_Devanagari_Hindi({
  weight: ["400"],
  subsets: ["devanagari"],
  variable: "--font-tiro",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const cormorant = Cormorant_Garamond({
  weight: ["300", "400", "600", "700"],
  subsets: ["latin"],
  variable: "--font-cormorant",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
});

const calligraphy = localFont({
  src: [
    {
      path: "../../public/fonts/MonsieurLaDoulaise-Regular.ttf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-english",
  display: "swap",
});

const amsUttar = localFont({
  src: "../fonts/ams-uttar.ttf",
  variable: "--font-ams-uttar",
  display: "swap",
});

const kruti = localFont({
  src: "../fonts/kruti.ttf",
  variable: "--font-kruti",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Anjana & Somesh — Wedding Celebration",
  description: "You are cordially invited to the wedding celebrations of Anjana & Somesh — December 9, 2026",
  openGraph: {
    title: "Anjana & Somesh — Vivah",
    description: "You are cordially invited to the wedding celebrations of Anjana & Somesh",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${notoSerifDevanagari.variable} ${amita.variable} ${tiroDevanagari.variable} ${inter.variable} ${calligraphy.variable} ${cormorant.variable} ${cinzel.variable} ${amsUttar.variable} ${kruti.variable}`}>
      <body className="font-body antialiased selection:bg-rose-500/30 selection:text-red-900 relative bg-[#FDFBF7] text-[#4A0A0C]">
        {children}
      </body>
    </html>
  );
}
