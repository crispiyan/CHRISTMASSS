import type { Metadata } from "next";
import { Geist, Geist_Mono, Orbitron, Caveat } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
});

// "Journal" handwritten brush-script font used for the brand wordmark.
const journal = Caveat({
  variable: "--font-journal",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "CrispyBypass — Bypass any supported service instantly",
  description:
    "Paste a link. Get the destination. Zero tracking, zero logging, instant.",
  authors: [{ name: "CrispyBypass" }],
  manifest: "/site.webmanifest",
  openGraph: {
    title: "CrispyBypass",
    description: "Bypass any supported service instantly. Zero tracking, zero logs.",
    siteName: "CrispyBypass",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CrispyBypass",
    description: "Bypass any supported service instantly.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${orbitron.variable} ${journal.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster theme="dark" />
      </body>
    </html>
  );
}
