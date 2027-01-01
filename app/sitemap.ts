import type { MetadataRoute } from "next";
import { me } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: me.site, lastModified: new Date(), changeFrequency: "weekly", priority: 1 }];
}
