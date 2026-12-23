import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

/** Only pages meant for search. /strategy is marked noindex, so it stays out. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${siteUrl}/` }];
}
