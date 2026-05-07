import type { Metadata } from "next";
import { Source_Serif_4, DM_Sans } from "next/font/google";
import "./globals.css";

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Dave's Painters | Professional Painting in the Niagara Region",
  description:
    "Dave's Painters — Thorold, ON. Interior and exterior painting across the Niagara Region since 2019. Accent walls, trim work, stair and ceiling painting. 4.7 stars across 49 Google reviews.",
  openGraph: {
    title: "Dave's Painters | Niagara Region Painting",
    description:
      "Transformative results, precise colour work, and reliable communication. Serving Thorold, St. Catharines, and the Niagara Region.",
    url: "https://daves-painters.vercel.app",
    siteName: "Dave's Painters",
    locale: "en_CA",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sourceSerif.variable} ${dmSans.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
