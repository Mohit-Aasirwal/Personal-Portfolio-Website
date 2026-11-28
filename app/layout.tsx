import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Schibsted_Grotesk, Source_Serif_4 } from "next/font/google";
import { me } from "@/content/site";
import "./globals.css";

const sans = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-sans" });
const serif = Source_Serif_4({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });

const title = `${me.name} · ${me.role}`;

export const metadata: Metadata = {
  metadataBase: new URL("https://mohitaasirwal.vercel.app"),
  title,
  description: me.headline,
  openGraph: { title, description: me.headline, type: "website", url: "/" },
  twitter: { card: "summary", title, description: me.headline },
};

export const viewport: Viewport = { themeColor: "#fdfdfc" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
