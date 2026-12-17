import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://byhamdi.com", lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: "https://byhamdi.com/projects", lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: "https://byhamdi.com/domains", lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
  ];
}
