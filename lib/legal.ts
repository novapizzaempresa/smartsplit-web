import { readFile } from "node:fs/promises";
import path from "node:path";
import type { SiteLocale } from "@/lib/site";

export type LegalDocumentId = "privacy" | "terms" | "premium";

const FILE_MAP: Record<LegalDocumentId, Record<"es" | "en", string>> = {
  privacy: {
    es: "privacy_policy.es.md",
    en: "privacy_policy.en.md",
  },
  terms: {
    es: "terms.es.md",
    en: "terms.en.md",
  },
  premium: {
    es: "premium.es.md",
    en: "premium.en.md",
  },
};

/** Locale chain: primary → fallback (same as SmartSplit legalLocale). */
function resolveLegalLocaleChain(locale: SiteLocale | string): Array<"es" | "en"> {
  const base = locale.toLowerCase().startsWith("es") ? "es" : "en";
  return base === "es" ? ["es", "en"] : ["en", "es"];
}

/**
 * Loads legal Markdown from content/legal — never duplicate body text in code.
 */
export async function loadLegalMarkdown(
  documentId: LegalDocumentId,
  locale: SiteLocale | string,
): Promise<{ markdown: string; resolvedLocale: "es" | "en" }> {
  const chain = resolveLegalLocaleChain(locale);
  const legalDir = path.join(process.cwd(), "content", "legal");

  for (const lng of chain) {
    const filename = FILE_MAP[documentId][lng];
    try {
      const markdown = await readFile(path.join(legalDir, filename), "utf8");
      return { markdown, resolvedLocale: lng };
    } catch {
      // try next locale in chain
    }
  }

  throw new Error(`Could not load legal document: ${documentId}`);
}
