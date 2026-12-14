import type { Metadata } from "next";
import Link from "next/link";
import { Hanken_Grotesk, Newsreader } from "next/font/google";
import { THEME_KEY } from "@/lib/themes";
import { ThemeSwitcher } from "./theme-switcher";
import "./globals.css";

const newsreader = Newsreader({ variable: "--font-newsreader", subsets: ["latin"] });
const hanken = Hanken_Grotesk({ variable: "--font-hanken", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "StudySprint",
  description: "Flashcards with Leitner boxes",
};

// Runs before first paint so a saved theme never flashes the default one.
const themeScript = `try{var t=localStorage.getItem("${THEME_KEY}");if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${newsreader.variable} ${hanken.variable} h-full antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        <header className="mx-auto flex w-full max-w-2xl items-center justify-between gap-4 px-5 pt-6">
          <Link href="/" className="font-serif text-2xl font-semibold tracking-tight">
            Study<span className="text-accent">Sprint</span>
          </Link>
          <ThemeSwitcher />
        </header>
        {children}
      </body>
    </html>
  );
}
