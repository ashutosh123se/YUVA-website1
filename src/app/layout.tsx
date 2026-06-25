import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "YUVA — Driving Change as Leading NGO in Mauritius & India",
    template: "%s | YUVA",
  },
  description:
    "YUVA is one of the largest and most active award-winning NGOs operating in Mauritius and India, focused on the sustained well-being of children and young people.",
  metadataBase: new URL("https://yuva.info"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col font-body antialiased bg-paper text-ink">
        {children}
      </body>
    </html>
  );
}
