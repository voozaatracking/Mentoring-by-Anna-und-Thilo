/*
 * Freigabe für Suchmaschinen.
 *
 * Die Seite ist nur dann freigegeben, wenn der Schalter ALLOW_INDEXING in
 * content/site.ts auf true steht UND der Build in Production bei Vercel
 * läuft (VERCEL_ENV === "production"). Vorschau-Deployments und lokale
 * Builds bleiben ausgeschlossen, auch wenn der Schalter auf true steht.
 *
 * robots und Sitemap sind reine Funktionen, damit Tests sie mit einer
 * gesetzten Umgebung prüfen können.
 */

import type { MetadataRoute } from "next";
import { ALLOW_INDEXING } from "@/content/site";
import { siteUrl, type Umgebung } from "@/lib/site-url";

/** Wahr nur im Production-Deployment bei Vercel. */
export function istProduction(env: Umgebung = process.env): boolean {
  return env.VERCEL_ENV === "production";
}

/** Wahr, wenn Suchmaschinen die Seite aufnehmen dürfen. */
export function indexierungErlaubt(env: Umgebung = process.env): boolean {
  return ALLOW_INDEXING && istProduction(env);
}

/** Pfade, die in der Sitemap stehen. Impressum und Datenschutz bewusst nicht. */
export const SITEMAP_PFADE = ["/"] as const;

/** Absolute Adresse eines Pfads auf der Hauptadresse. */
export function absoluteAdresse(pfad: string, env: Umgebung = process.env): string {
  return new URL(pfad, siteUrl(env)).href;
}

/** robots.txt: Freigabe nur in Production, sonst alles gesperrt. */
export function robotsRegeln(env: Umgebung = process.env): MetadataRoute.Robots {
  if (!indexierungErlaubt(env)) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: absoluteAdresse("/sitemap.xml", env),
  };
}

/** Sitemap: nur Adressen auf der Hauptadresse. */
export function sitemapEintraege(env: Umgebung = process.env): MetadataRoute.Sitemap {
  return SITEMAP_PFADE.map((pfad) => ({ url: absoluteAdresse(pfad, env) }));
}
