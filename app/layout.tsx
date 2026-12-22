import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Besucherzaehlung } from "@/components/Besucherzaehlung";
import { Fusszeile } from "@/components/Fusszeile";
import { Kopfzeile } from "@/components/Kopfzeile";
import { kopfzeile, ui } from "@/content/site";
import { grundMetadaten } from "@/lib/metadaten";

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
 *
 * Titel, Beschreibung, robots und die Angaben für geteilte Links kommen aus
 * lib/metadaten.ts. Freigabe für Suchmaschinen nur in Production.
 */
export const metadata: Metadata = grundMetadaten();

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
        {/* Besucherzählung nur in Production, siehe lib/besucherzaehlung.ts */}
        <Besucherzaehlung />
      </body>
    </html>
  );
}
