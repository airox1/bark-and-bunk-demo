import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bark & Bunk | Jacksonville Pet Resort",
  description: "Not a kennel. A second home. Mid-market dog daycare and overnight boarding facility in Jacksonville, FL.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable}`}>
      <head>
        <noscript>
          <style>{`
            .reveal {
              opacity: 1 !important;
              transform: none !important;
              transition: none !important;
            }
          `}</style>
        </noscript>
      </head>
      <body>
        <ScrollToTop />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
