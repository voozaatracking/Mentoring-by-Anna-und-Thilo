/*
 * Besucherzählung über Vercel Web Analytics.
 *
 * Gezählt wird nur im Production-Deployment bei Vercel
 * (VERCEL_ENV === "production"). Vorschau-Deployments und lokale Builds
 * laden das Zählskript nicht. Die Datenschutzerklärung beschreibt die
 * Zählung in Abschnitt 4 (docs/rechtstexte/datenschutz.md). Wer hier etwas
 * ändert, prüft den Text dort.
 */

import { istProduction } from "@/lib/indexierung";
import type { Umgebung } from "@/lib/site-url";

/** Wahr, wenn Besuche gezählt werden. */
export function besucherzaehlungAktiv(env: Umgebung = process.env): boolean {
  return istProduction(env);
}
