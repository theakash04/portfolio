import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://akashtwt.me"),
  title: {
    default: "Sky — Developer",
    template: "%s — Sky",
  },
  description:
    "Sky is a developer crafting well-designed, end-to-end products across React, Node.js, and PostgreSQL.",
  alternates: {
    canonical: "/",
  },
  authors: [{ name: "Sky", url: "https://akashtwt.me" }],
  creator: "Sky",
  openGraph: {
    type: "website",
    url: "/",
    title: "Sky — Developer",
    description:
      "Sky is a developer crafting well-designed, end-to-end products across React, Node.js, and PostgreSQL.",
    siteName: "Sky — Developer",
    images: [
      {
        url: "/photo.png",
        width: 2400,
        height: 2400,
        alt: "Sky — Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sky — Developer",
    description:
      "Sky is a developer crafting well-designed, end-to-end products across React, Node.js, and PostgreSQL.",
    images: ["/photo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

