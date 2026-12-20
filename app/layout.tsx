import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, Noto_Serif_TC } from "next/font/google";
import { profile } from "@/content/site";
import "./globals.css";

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--fd" });
const body = Inter({ subsets: ["latin"], variable: "--fb" });
const seal = Noto_Serif_TC({ weight: ["700"], variable: "--fs", preload: false });

const description = `${profile.name}, ${profile.role} at ${profile.company}. Projects, the path that led here, and a little Ann Arbor food.`;

const site = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: `${profile.name} · ${profile.role}`,
  description,
  openGraph: {
    title: profile.name,
    description,
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
  },
};

export const viewport: Viewport = { themeColor: "#efe9de" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${seal.variable}`}>
      <body>{children}</body>
    </html>
  );
}
