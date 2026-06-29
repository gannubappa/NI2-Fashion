import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Playfair_Display, Poppins } from "next/font/google";

import { siteConfig } from "@/config/site";
import { RootLayout } from "@/layouts/root-layout";
import "@/styles/globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap"
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`
  },
  description: siteConfig.description,
  keywords: [
    "luxury ethnic wear",
    "designer sarees",
    "bridal lehengas",
    "Indian wedding outfits",
    "festive wear for women",
    "NI2 Fashion"
  ],
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "en_IN",
    type: "website"
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function Layout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en-IN">
      <body className={`${playfair.variable} ${poppins.variable} font-sans antialiased`}>
        <RootLayout>{children}</RootLayout>
      </body>
    </html>
  );
}
