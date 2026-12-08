import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://akashtwt.me",
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://akashtwt.me/zapme",
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];
}
