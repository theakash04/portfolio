import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Support independent development",
  description:
    "Support Sky's independent software development with Bitcoin via Lightning or Nostr.",
  alternates: {
    canonical: "/zapme",
  },
  openGraph: {
    title: "Support independent development — Sky",
    description:
      "Support Sky's independent software development with Bitcoin via Lightning or Nostr.",
    url: "/zapme",
    type: "website",
  },
};

export default function ZapmeLayout({ children }: { children: ReactNode }) {
  return children;
}
