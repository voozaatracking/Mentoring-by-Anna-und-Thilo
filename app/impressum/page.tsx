import type { Metadata } from "next";
import { RechtsSeite } from "@/components/recht/RechtsSeite";
import { impressum, meta } from "@/content/site";
import { rechtsseiteMetadaten } from "@/lib/metadaten";

/* Erreichbar, aber mit noindex und nicht in der Sitemap. */
export const metadata: Metadata = rechtsseiteMetadaten(
  meta.impressumTitel,
  "/impressum",
);

export default function ImpressumSeite() {
  return <RechtsSeite inhalt={impressum} />;
}
