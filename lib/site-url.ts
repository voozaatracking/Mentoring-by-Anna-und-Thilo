import { HAUPTADRESSE } from "@/content/site";

/*
 * Basisadresse der Seite für absolute Verweise in den Metadaten.
 *
 * Standard ist die Hauptadresse aus content/site.ts. Sie gilt auf jedem
 * Deployment, auch in der Vorschau und lokal: Geteilte Links und ihr
 * Vorschaubild zeigen so immer auf die Hauptadresse. In Vercel ist dafür
 * kein Schritt nötig.
 *
 * SITE_URL bleibt als optionale Überschreibung, zum Beispiel für einen
 * Umzug der Domain. Ein ungültiger Wert wird ignoriert.
 */
export type Umgebung = Record<string, string | undefined>;

export function siteUrl(env: Umgebung = process.env): URL {
  const wert = env.SITE_URL?.trim();
  if (wert) {
    try {
      return new URL(wert.startsWith("http") ? wert : `https://${wert}`);
    } catch {
      // Ungültiger Wert: Es gilt die Hauptadresse.
    }
  }
  return new URL(HAUPTADRESSE);
}
