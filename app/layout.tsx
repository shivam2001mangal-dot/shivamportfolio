import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { person } from "@/lib/content";
import { googleVerification, siteDescription, siteTitle, siteUrl } from "@/lib/site";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteTitle, template: `%s | ${person.name}` },
  description: siteDescription,
  authors: [{ name: person.name, url: siteUrl }],
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  openGraph: { type: "profile", firstName: "Shivam", lastName: "Mangal", siteName: person.name, locale: "en_IN", title: siteTitle, description: siteDescription },
  twitter: { card: "summary_large_image" },
  ...(googleVerification && { verification: { google: googleVerification } }),
};

export const viewport: Viewport = { themeColor: "#0c1418" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={archivo.variable} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
