import { Analytics } from "@vercel/analytics/next";
import { besucherzaehlungAktiv } from "@/lib/besucherzaehlung";
import type { Umgebung } from "@/lib/site-url";

/**
 * Bindet das Zählskript von Vercel Web Analytics ein, nur in Production.
 *
 * Das Skript kommt von der eigenen Adresse (/_vercel/insights/script.js),
 * es entsteht keine Verbindung zu einem weiteren Anbieter. Es setzt keine
 * Cookies. Eigene Ereignisse und Kennungen für Besucher werden nicht
 * gesendet. Der Modus steht fest auf "production", damit nie das
 * Prüfskript von einer fremden Adresse geladen wird.
 */
export function Besucherzaehlung({ env = process.env }: { env?: Umgebung }) {
  if (!besucherzaehlungAktiv(env)) return null;
  return <Analytics mode="production" />;
}
