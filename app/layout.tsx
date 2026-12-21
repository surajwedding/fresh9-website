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
  metadataBase: new URL("https://fresh9.co.in"),
  title: "Fresh 9 | Healthy Breakfast Delivery in Guwahati",
  description:
    "Fresh juices, fruit bowls & healthy breakfasts delivered before 9 AM in Guwahati. No refined sugar, prepared fresh every morning, Sunday off.",
  keywords: [
    "healthy breakfast delivery Guwahati",
    "fresh juice delivery Guwahati",
    "fruit bowl delivery Guwahati",
    "breakfast subscription Guwahati",
    "Fresh 9",
  ],
  openGraph: {
    title: "Fresh 9 | Healthy Breakfast Delivery in Guwahati",
    description:
      "Fresh juices, fruit bowls & healthy breakfasts delivered before 9 AM in Guwahati.",
    url: "https://fresh9.co.in",
    siteName: "Fresh 9",
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
