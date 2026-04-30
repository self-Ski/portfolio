import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yahya Allaoui — Video Editor & AI Workflows",
  description:
    "Freelance video editor based in Marrakech. Short-form, long-form, motion graphics, and AI-augmented workflows for creators and brands worldwide.",
  keywords: [
    "video editor",
    "freelance",
    "AI workflows",
    "motion graphics",
    "Marrakech",
    "short-form",
    "long-form",
  ],
  authors: [{ name: "Yahya Allaoui" }],
  openGraph: {
    title: "Yahya Allaoui — Video Editor & AI Workflows",
    description:
      "Freelance video editor based in Marrakech. Short-form, long-form, motion graphics, and AI-augmented workflows for creators and brands worldwide.",
    url: "https://yahyaallaoui.com",
    siteName: "Yahya Allaoui",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yahya Allaoui — Video Editor & AI Workflows",
    description:
      "Freelance video editor based in Marrakech. Short-form, long-form, motion graphics, and AI-augmented workflows for creators and brands worldwide.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
