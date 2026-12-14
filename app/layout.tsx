import type { Metadata } from "next";
import Link from "next/link";
import { Hanken_Grotesk, Newsreader } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({ variable: "--font-newsreader", subsets: ["latin"] });
const hanken = Hanken_Grotesk({ variable: "--font-hanken", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "StudySprint",
  description: "Flashcards with Leitner boxes",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${newsreader.variable} ${hanken.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <header className="mx-auto w-full max-w-2xl px-5 pt-6">
          <Link href="/" className="font-serif text-2xl font-semibold tracking-tight">
            Study<span className="text-accent">Sprint</span>
          </Link>
        </header>
        {children}
      </body>
    </html>
  );
}
