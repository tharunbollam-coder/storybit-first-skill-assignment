import type { Metadata } from "next";
import { Inter } from "next/font/google";

import Header from "@/components/Header";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "StoryBit Stream",
  description:
    "A curated streaming dashboard showcasing what to watch across categories.",
};

type Props = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: Props) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-black text-white`}>
        <Header />
        <main className="mx-auto max-w-6xl space-y-12 px-6 pb-16 pt-28">
          {children}
        </main>
      </body>
    </html>
  );
}

