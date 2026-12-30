import type { MetadataRoute } from "next";
import { siteUrl } from "../src/lib/siteUrl";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/products", "/cases", "/blog", "/contacts", "/offer", "/payment"].map(
    (path) => ({ url: new URL(path, siteUrl).href })
  );
}
