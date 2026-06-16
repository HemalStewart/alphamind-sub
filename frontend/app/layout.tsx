import type { Metadata } from "next";
import localFont from "next/font/local";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const CustomFont = localFont({
  src: [
    {
      path: "../public/fonts/Swiss721HeavyBT.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/Swiss721HeavyItalicBT.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-custom",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Alpha Mind",
  description: "Web Portal",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${CustomFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-custom">
        {children}
      </body>
    </html>
  );
}