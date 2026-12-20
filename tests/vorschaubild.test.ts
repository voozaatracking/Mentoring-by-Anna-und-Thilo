import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { HAUPTADRESSE, meta } from "@/content/site";
import { siteUrl } from "@/lib/site-url";

const app = path.resolve(__dirname, "../app");
const datei = (name: string) => readFileSync(path.join(app, name));

/** Liest Breite und Höhe aus dem Kopf einer JPEG-Datei (SOF-Marke). */
function jpegMasse(daten: Buffer): { breite: number; hoehe: number } {
  let position = 2;
  while (position < daten.length) {
    if (daten[position] !== 0xff) throw new Error("Keine gültige JPEG-Marke");
    const marke = daten[position + 1];
    const laenge = daten.readUInt16BE(position + 2);
    const istSof = marke >= 0xc0 && marke <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marke);
    if (istSof) {
      return {
        hoehe: daten.readUInt16BE(position + 5),
        breite: daten.readUInt16BE(position + 7),
      };
    }
    position += 2 + laenge;
  }
  throw new Error("Keine Maße gefunden");
}

describe("Vorschaubild für geteilte Links", () => {
  it("ist für Open Graph und Twitter 1200 mal 630 Pixel groß", () => {
    for (const name of ["opengraph-image.jpg", "twitter-image.jpg"]) {
      const daten = datei(name);
      // JPEG beginnt mit FF D8
      expect([daten[0], daten[1]]).toEqual([0xff, 0xd8]);
      expect(jpegMasse(daten)).toEqual({ breite: 1200, hoehe: 630 });
      // Grenzen laut Next: Twitter 5 MB, Open Graph 8 MB. Deutlich darunter bleiben.
      expect(daten.length).toBeLessThan(400_000);
    }
    expect(datei("opengraph-image.jpg").equals(datei("twitter-image.jpg"))).toBe(true);
  });

  it("hat denselben Alt-Text wie in content/site.ts", () => {
    expect(meta.vorschaubildAlt.length).toBeGreaterThan(20);
    for (const name of ["opengraph-image.alt.txt", "twitter-image.alt.txt"]) {
      expect(datei(name).toString("utf8")).toBe(meta.vorschaubildAlt);
    }
  });

  it("liegt mit absoluter Adresse auf der Hauptadresse", () => {
    expect(HAUPTADRESSE).toBe("https://www.hygge-homes-academy.de");
    // Ohne SITE_URL gilt die Hauptadresse, auch in Vorschau und lokal.
    for (const env of [
      {},
      { VERCEL_ENV: "preview", VERCEL_URL: "beispiel-git-zweig.vercel.app" },
      { VERCEL_ENV: "production", VERCEL_PROJECT_PRODUCTION_URL: "beispiel.vercel.app" },
      { SITE_URL: "  " },
      { SITE_URL: "http://[kaputt" },
    ]) {
      const basis = siteUrl(env);
      expect(new URL("/opengraph-image.jpg", basis).href).toBe(
        "https://www.hygge-homes-academy.de/opengraph-image.jpg",
      );
    }
  });

  it("lässt SITE_URL als optionale Überschreibung zu", () => {
    expect(siteUrl({ SITE_URL: "https://beispiel.de" }).origin).toBe(
      "https://beispiel.de",
    );
    expect(siteUrl({ SITE_URL: "beispiel.de" }).origin).toBe(
      "https://beispiel.de",
    );
  });
});
