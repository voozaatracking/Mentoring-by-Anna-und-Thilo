import { describe, expect, it, vi } from "vitest";

/*
 * Gegenprobe: Steht der Schalter ALLOW_INDEXING auf false, ist auch
 * Production von der Indexierung ausgeschlossen.
 */
vi.mock("@/content/site", async (original) => ({
  ...(await original<typeof import("@/content/site")>()),
  ALLOW_INDEXING: false,
}));

import { indexierungErlaubt, robotsRegeln } from "@/lib/indexierung";
import { grundMetadaten } from "@/lib/metadaten";

describe("Schalter ALLOW_INDEXING auf false", () => {
  it("sperrt auch Production", () => {
    const production = { VERCEL_ENV: "production" };
    expect(indexierungErlaubt(production)).toBe(false);
    expect(robotsRegeln(production)).toEqual({ rules: { userAgent: "*", disallow: "/" } });
    expect(grundMetadaten(production).robots).toEqual({ index: false, follow: false });
  });
});
