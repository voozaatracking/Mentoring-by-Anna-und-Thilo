import type { MetadataRoute } from "next";
import { robotsRegeln } from "@/lib/indexierung";

/* robots.txt: Freigabe nur in Production, siehe lib/indexierung.ts. */
export default function robots(): MetadataRoute.Robots {
  return robotsRegeln();
}
