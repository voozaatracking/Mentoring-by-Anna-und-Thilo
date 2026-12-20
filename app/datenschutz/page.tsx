import type { Metadata } from "next";
import { RechtsSeite } from "@/components/recht/RechtsSeite";
import { datenschutz, meta } from "@/content/site";
import { rechtsseiteMetadaten } from "@/lib/metadaten";

/* Erreichbar, aber mit noindex und nicht in der Sitemap. */
export const metadata: Metadata = rechtsseiteMetadaten(
  meta.datenschutzTitel,
  "/datenschutz",
);

export default function DatenschutzSeite() {
  return <RechtsSeite inhalt={datenschutz} />;
}
