import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BEDOUIN SEAS - Sustainable Clothing & Handcrafted Ceramics",
  description: "Sustainable clothing and ceramic company creating eco-friendly fashion and handcrafted pottery. Based in Palm Desert, CA serving customers globally.",
  keywords: ["sustainable fashion", "handcrafted ceramics", "eco-friendly clothing", "organic materials", "Palm Desert", "California"],
  authors: [{ name: "BEDOUIN SEAS" }],
  creator: "BEDOUIN SEAS",
  publisher: "BEDOUIN SEAS",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://bedouinseas.com",
    title: "BEDOUIN SEAS - Sustainable Clothing & Handcrafted Ceramics",
    description: "Sustainable clothing and ceramic company creating eco-friendly fashion and handcrafted pottery.",
    siteName: "BEDOUIN SEAS",
  },
  twitter: {
    card: "summary_large_image",
    title: "BEDOUIN SEAS - Sustainable Clothing & Handcrafted Ceramics",
    description: "Sustainable clothing and ceramic company creating eco-friendly fashion and handcrafted pottery.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
