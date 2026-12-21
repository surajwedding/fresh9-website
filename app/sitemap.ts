import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://fresh9.co.in",
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
