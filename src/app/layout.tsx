import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "D1 Kustomz & Restorationz — Selma Auto Body, Paint & Restoration",
  description:
    "Selma's custom auto body shop, serving Selma and the surrounding areas. Paint match, paint corrections, restoration body work, fiberglass, welding, brakes, exhaust and more. Real work. Real metal.",
  metadataBase: new URL("https://d1kustomz.com"),
  openGraph: {
    title: "D1 Kustomz & Restorationz",
    description:
      "Selma's custom auto body, paint, and restoration shop. Serving Selma and the surrounding areas. Built in Selma. Dialed in right.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${anton.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-bg text-text font-body antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
