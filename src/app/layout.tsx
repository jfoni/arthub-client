import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import NavbarWrapper from "@/components/NavbarWrapper";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "ArtHub | Online Art Marketplace",
  description: "Discover and buy original artworks from talented artists worldwide.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${playfair.variable}`}>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#FAF9F6] text-[#141414] antialiased transition-colors duration-300 dark:bg-[#0F0F11] dark:text-[#F3F2EE]"
      >
        <ThemeProvider>
          <NavbarWrapper />
          <main>{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
