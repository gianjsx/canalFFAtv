import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://www.ffaatvhonduras.com",

      lastModified: new Date(),
    },
  ];
}
