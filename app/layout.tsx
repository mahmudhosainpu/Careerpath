import type { Metadata } from "next";
import { Geist, Geist_Mono, Open_Sans } from "next/font/google";
import "./globals.css";

// ফন্ট কনফিগার করা
const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-open-sans", // ভেরিয়েবল নাম যোগ করা হলো
});

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: "AI Career Suggestion", // আপনার প্রজেক্টের নাম দিলাম
  description: "Discover your ideal career path with AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      {/* ফন্টের ভেরিয়েবলগুলো body ট্যাগে যুক্ত করা হলো */}
      <body
        className={`${openSans.variable} ${geistSans.variable} ${geistMono.variable} font-sans min-h-full flex flex-col`}
      >
        {children}
      </body>
    </html>
  );
}