/*
 * Metadaten der Seiten. Hier entstehen kanonische Adresse, robots und die
 * Angaben für geteilte Links. Die Texte kommen aus content/site.ts.
 *
 * Das Vorschaubild steht nicht hier: Next bindet app/opengraph-image.jpg
 * und app/twitter-image.jpg über die Dateikonvention ein.
 */

import type { Metadata } from "next";
import { SITE_NAME, meta } from "@/content/site";
import { indexierungErlaubt } from "@/lib/indexierung";
import { siteUrl, type Umgebung } from "@/lib/site-url";

const offenerGraph = {
  type: "website",
  locale: "de_DE",
  siteName: SITE_NAME,
  title: meta.titel,
  description: meta.beschreibung,
} as const;

/** Metadaten des Layouts. Sie gelten für alle Seiten, soweit eine Seite sie nicht überschreibt. */
export function grundMetadaten(env: Umgebung = process.env): Metadata {
  return {
    metadataBase: siteUrl(env),
    title: meta.titel,
    description: meta.beschreibung,
    robots: indexierungErlaubt(env)
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: offenerGraph,
    twitter: {
      card: "summary_large_image",
      title: meta.titel,
      description: meta.beschreibung,
    },
  };
}

/** Startseite: kanonische Adresse ist die Hauptadresse. */
export function startseiteMetadaten(): Metadata {
  return {
    alternates: { canonical: "/" },
    openGraph: { ...offenerGraph, url: "/" },
  };
}

/**
 * Impressum und Datenschutz: erreichbar, aber immer mit noindex und nicht
 * in der Sitemap. Links auf der Seite dürfen verfolgt werden.
 */
export function rechtsseiteMetadaten(titel: string, pfad: string): Metadata {
  return {
    title: titel,
    alternates: { canonical: pfad },
    robots: { index: false, follow: true },
  };
}
