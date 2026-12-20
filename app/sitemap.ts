import type { MetadataRoute } from "next";
import { sitemapEintraege } from "@/lib/indexierung";

/* Sitemap: nur die Startseite auf der Hauptadresse, siehe lib/indexierung.ts. */
export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapEintraege();
}
