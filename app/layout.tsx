import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Schibsted_Grotesk, Source_Serif_4 } from "next/font/google";
import { me } from "@/content/site";
import "./globals.css";

const sans = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-sans" });
const serif = Source_Serif_4({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });

const title = `${me.name} · Full-stack product engineer in Bangalore`;

export const metadata: Metadata = {
  metadataBase: new URL(me.site),
  title,
  description: me.summary,
  authors: [{ name: me.name, url: me.site }],
  alternates: { canonical: "/" },
  openGraph: { title, description: me.summary, type: "profile", url: "/", siteName: me.name },
  twitter: { card: "summary", title, description: me.summary },
};

export const viewport: Viewport = { themeColor: "#fdfdfc" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
