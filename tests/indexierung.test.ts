import { afterEach, describe, expect, it, vi } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { ALLOW_INDEXING, HAUPTADRESSE, meta } from "@/content/site";
import {
  indexierungErlaubt,
  istProduction,
  robotsRegeln,
  sitemapEintraege,
} from "@/lib/indexierung";
import {
  grundMetadaten,
  rechtsseiteMetadaten,
  startseiteMetadaten,
} from "@/lib/metadaten";

const PRODUCTION = { VERCEL_ENV: "production" };
const VORSCHAU = { VERCEL_ENV: "preview", VERCEL_URL: "beispiel-git-zweig.vercel.app" };
const ENTWICKLUNG = { VERCEL_ENV: "development" };
const LOKAL = {};
const AUSSERHALB = [VORSCHAU, ENTWICKLUNG, LOKAL];

/** Löst eine Angabe aus den Metadaten gegen die Metadaten-Basis auf, wie Next es tut. */
function aufgeloest(pfad: unknown, env: Record<string, string | undefined>): string {
  const basis = grundMetadaten(env).metadataBase;
  if (!(basis instanceof URL) || typeof pfad !== "string") {
    throw new Error("Metadaten-Basis oder Pfad fehlt");
  }
  return new URL(pfad, basis).href;
}

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("Hauptadresse und kanonische Adresse", () => {
  it("nutzt die Hauptadresse als Metadaten-Basis, in jeder Umgebung", () => {
    expect(HAUPTADRESSE).toBe("https://www.hygge-homes-academy.de");
    for (const env of [PRODUCTION, ...AUSSERHALB]) {
      expect(grundMetadaten(env).metadataBase?.toString()).toBe(
        "https://www.hygge-homes-academy.de/",
      );
    }
  });

  it("setzt die kanonische Adresse der Startseite auf die Hauptadresse", () => {
    const kanonisch = startseiteMetadaten().alternates?.canonical;
    expect(aufgeloest(kanonisch, PRODUCTION)).toBe("https://www.hygge-homes-academy.de/");
    expect(aufgeloest(kanonisch, VORSCHAU)).toBe("https://www.hygge-homes-academy.de/");
    // Auch die Adresse für geteilte Links zeigt auf die Hauptadresse.
    expect(aufgeloest(startseiteMetadaten().openGraph?.url, VORSCHAU)).toBe(
      "https://www.hygge-homes-academy.de/",
    );
  });

  it("gibt Impressum und Datenschutz eine eigene kanonische Adresse und immer noindex", () => {
    for (const [titel, pfad] of [
      [meta.impressumTitel, "/impressum"],
      [meta.datenschutzTitel, "/datenschutz"],
    ]) {
      const daten = rechtsseiteMetadaten(titel, pfad);
      expect(daten.title).toBe(titel);
      expect(aufgeloest(daten.alternates?.canonical, PRODUCTION)).toBe(
        `https://www.hygge-homes-academy.de${pfad}`,
      );
      // Die Angabe der Seite überschreibt die des Layouts, auch in Production.
      expect(daten.robots).toEqual({ index: false, follow: true });
    }
  });
});

describe("Freigabe für Suchmaschinen", () => {
  it("steht im Schalter auf true", () => {
    expect(ALLOW_INDEXING).toBe(true);
  });

  it("gilt nur in Production bei Vercel", () => {
    expect(istProduction(PRODUCTION)).toBe(true);
    expect(indexierungErlaubt(PRODUCTION)).toBe(true);
    for (const env of AUSSERHALB) {
      expect(istProduction(env)).toBe(false);
      expect(indexierungErlaubt(env)).toBe(false);
    }
    // NODE_ENV allein reicht nicht: Auch die Vorschau baut mit NODE_ENV=production.
    expect(indexierungErlaubt({ NODE_ENV: "production" })).toBe(false);
  });

  it("setzt das Meta-Tag robots in Production auf index, sonst auf noindex", () => {
    expect(grundMetadaten(PRODUCTION).robots).toEqual({ index: true, follow: true });
    for (const env of AUSSERHALB) {
      expect(grundMetadaten(env).robots).toEqual({ index: false, follow: false });
    }
  });
});

describe("robots.txt", () => {
  it("gibt in Production frei und nennt die Sitemap auf der Hauptadresse", () => {
    expect(robotsRegeln(PRODUCTION)).toEqual({
      rules: { userAgent: "*", allow: "/", disallow: "/api/" },
      sitemap: "https://www.hygge-homes-academy.de/sitemap.xml",
    });
  });

  it("sperrt außerhalb von Production alles und nennt keine Sitemap", () => {
    for (const env of AUSSERHALB) {
      expect(robotsRegeln(env)).toEqual({ rules: { userAgent: "*", disallow: "/" } });
    }
  });

  it("liefert über app/robots.ts dasselbe Verhalten", () => {
    vi.stubEnv("VERCEL_ENV", "production");
    expect(robots().rules).toEqual({ userAgent: "*", allow: "/", disallow: "/api/" });
    vi.stubEnv("VERCEL_ENV", "preview");
    expect(robots()).toEqual({ rules: { userAgent: "*", disallow: "/" } });
    vi.stubEnv("VERCEL_ENV", "");
    expect(robots()).toEqual({ rules: { userAgent: "*", disallow: "/" } });
  });
});

describe("Sitemap", () => {
  it("enthält keine andere Domain als die Hauptadresse", () => {
    for (const env of [PRODUCTION, ...AUSSERHALB]) {
      const eintraege = sitemapEintraege(env);
      expect(eintraege.length).toBeGreaterThan(0);
      for (const eintrag of eintraege) {
        const adresse = new URL(eintrag.url);
        expect(adresse.origin).toBe("https://www.hygge-homes-academy.de");
        expect(adresse.protocol).toBe("https:");
      }
    }
  });

  it("nennt nur die Startseite, nicht Impressum und Datenschutz", () => {
    expect(sitemapEintraege(PRODUCTION).map((eintrag) => eintrag.url)).toEqual([
      "https://www.hygge-homes-academy.de/",
    ]);
    vi.stubEnv("VERCEL_ENV", "production");
    expect(sitemap().map((eintrag) => eintrag.url)).toEqual([
      "https://www.hygge-homes-academy.de/",
    ]);
  });
});
