import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://akashtwt.me/sitemap.xml",
    host: "https://akashtwt.me",
  };
}
