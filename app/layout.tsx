import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Fusszeile } from "@/components/Fusszeile";
import { Kopfzeile } from "@/components/Kopfzeile";
import {
  ALLOW_INDEXING,
  SITE_NAME,
  kopfzeile,
  meta,
  ui,
} from "@/content/site";
import { siteUrl } from "@/lib/site-url";

/*
 * Schriften lokal als variable WOFF2 (Subset Latin, SIL Open Font License,
 * siehe app/fonts/OFL.txt). Kein next/font/google, kein Abruf zur Laufzeit.
 */
const oswald = localFont({
  src: "./fonts/oswald-latin.woff2",
  variable: "--font-oswald",
  weight: "200 700",
  display: "swap",
});

const jost = localFont({
  src: "./fonts/jost-latin.woff2",
  variable: "--font-jost",
  weight: "100 900",
  display: "swap",
});

/*
 * Vorschaubild für geteilte Links: app/opengraph-image.jpg und
 * app/twitter-image.jpg mit den Alt-Texten in *.alt.txt. Next bindet die
 * Dateien über die Metadaten-Konventionen des App Routers ein. Die Adresse
 * des Bilds ist absolut und liegt auf der Hauptadresse (metadataBase).
 */
export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: meta.titel,
  description: meta.beschreibung,
  robots: ALLOW_INDEXING
    ? { index: true, follow: true }
    : { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: SITE_NAME,
    title: meta.titel,
    description: meta.beschreibung,
  },
  twitter: {
    card: "summary_large_image",
    title: meta.titel,
    description: meta.beschreibung,
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#f4efe6",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="de"
      data-scroll-behavior="smooth"
      className={`${oswald.variable} ${jost.variable}`}
    >
      <body className="antialiased">
        <a href="#inhalt" className="sprunglink">
          {ui.sprunglink}
        </a>
        <Kopfzeile
          wortmarke={kopfzeile.wortmarke}
          links={kopfzeile.links}
          cta={kopfzeile.cta}
          texte={{
            hauptnavigation: ui.hauptnavigation,
            menue: ui.menue,
            menueOeffnen: ui.menueOeffnen,
            menueSchliessen: ui.menueSchliessen,
            schliessen: ui.schliessen,
            zurStartseite: ui.zurStartseite,
          }}
        />
        <main id="inhalt" tabIndex={-1} className="seiteninhalt">
          {children}
        </main>
        <Fusszeile />
      </body>
    </html>
  );
}
