import type { Metadata, Viewport } from "next";
import {
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";

import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AIDrops Studio — AI Video Ads",
  description:
    "Studio-grade AI video commercials, product films and performance creative for TikTok, Instagram Reels and Meta Ads. From product link to finished ad in 48 hours.",
  applicationName: "AIDrops Studio",
  keywords: [
    "AI video advertising",
    "AI commercials",
    "product video production",
    "TikTok creative",
    "Instagram Reels ads",
    "AI video studio",
    "performance creative",
  ],
  openGraph: {
    title: "AIDrops Studio — AI Video Ads",
    description:
      "Scroll-stopping video ads engineered to convert.",
    type: "website",
    siteName: "AIDrops Studio",
  },
};

export const viewport: Viewport = {
  themeColor: "#070709",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${mono.variable} dark`}
    >
      <body>{children}</body>
    </html>
  );
}
