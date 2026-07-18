import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://thescottyb.github.io/Ampere-marketing/"),
  title: { default: "Ampere — Interactive Plasma Lab", template: "%s — Ampere" },
  description: "Interactive, offline plasma-physics simulations and transparent educational calculators for iPhone and iPad.",
  icons: {
    icon: "https://thescottyb.github.io/Ampere-marketing/favicon.png",
    shortcut: "https://thescottyb.github.io/Ampere-marketing/favicon.png",
  },
  openGraph: {
    title: "Ampere — Interactive Plasma Lab",
    description: "Plasma physics, made explorable.",
    type: "website",
    url: "https://thescottyb.github.io/Ampere-marketing/",
    siteName: "Ampere",
    images: [{ url: "https://thescottyb.github.io/Ampere-marketing/og.png", width: 1200, height: 630, alt: "Ampere — plasma physics, made explorable" }],
  },
  twitter: { card: "summary_large_image", title: "Ampere — Interactive Plasma Lab", description: "Plasma physics, made explorable.", images: ["https://thescottyb.github.io/Ampere-marketing/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
