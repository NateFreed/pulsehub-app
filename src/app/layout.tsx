import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PulseHub — Your Business Command Center",
  description: "One dashboard for all your Pulse products. See reviews, leads, clients, hiring, and support in one place.",
  openGraph: {
    title: "PulseHub - Business Command Center",
    description: "One dashboard for reviews, leads, clients, hiring, and support.",
    type: "website",
    siteName: "PulseHub",
  },
  twitter: {
    card: "summary_large_image",
    title: "PulseHub - Business Command Center",
    description: "One dashboard for reviews, leads, clients, hiring, and support.",
  },
  keywords: ["business dashboard", "all-in-one business tools", "SMB software", "business intelligence", "pulse suite"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
