import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Koopi — The Commerce Platform Built for Sri Lankan Brands",
  description:
    "Turn your Instagram & Facebook business into a high-converting online store in minutes. Built for Sri Lanka with COD, PayHere, Koko, bank transfers, and islandwide courier sync.",
  keywords: [
    "Koopi",
    "Sri Lanka ecommerce",
    "Shopify Sri Lanka alternative",
    "Instagram shop Sri Lanka",
    "Facebook business Sri Lanka",
    "Cash on Delivery Sri Lanka",
    "online store LKR",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-white text-[#1D1D1F] font-sans selection:bg-[#007A55]/15 selection:text-[#005C40] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
