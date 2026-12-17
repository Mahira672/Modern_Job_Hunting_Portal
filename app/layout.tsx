
import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HireLoop | Find Your Dream Job Today",
  description:
    "HireLoop connects top talent with world-class companies. Browse curated opportunities and land your next role faster.",
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#08080b] text-white">

        <Suspense
          fallback={<div className="h-16 bg-black" />}
        >
          <Navbar />
        </Suspense>

        {children}

      </body>
    </html>
  );
}
