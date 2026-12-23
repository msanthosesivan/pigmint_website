import type { MetadataRoute } from "next";
const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://pigmint.in";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/work", "/what-we-make", "/services", "/about", "/contact"].map((p) => ({
    url: SITE + p, lastModified: new Date(), changeFrequency: "monthly", priority: p === "" ? 1 : 0.8,
  }));
}
