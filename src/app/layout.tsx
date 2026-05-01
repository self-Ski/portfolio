import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
