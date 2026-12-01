import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://yahyaallaoui.com"),
  alternates: { canonical: "/" },
  title: "Yahya Allaoui - Video Editor & Creative Producer",
  description:
    "Video editor and creative producer based in Marrakech. Direct-response ads, VSLs, YouTube videos, and AI-assisted production. Recent work with Dealership Accelerator.",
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
    title: "Yahya Allaoui - Video Editor & Creative Producer",
    description:
      "Video editor and creative producer based in Marrakech. Direct-response ads, VSLs, YouTube videos, and AI-assisted production. Recent work with Dealership Accelerator.",
    url: "https://yahyaallaoui.com",
    siteName: "Yahya Allaoui",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yahya Allaoui - Video Editor & Creative Producer",
    description:
      "Video editor and creative producer based in Marrakech. Direct-response ads, VSLs, YouTube videos, and AI-assisted production. Recent work with Dealership Accelerator.",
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
