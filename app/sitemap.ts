import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { localizedPath } from "@/lib/seo";

const paths = [
  "",
  "/privacy",
  "/terms",
  "/premium",
  "/contact",
  "/support",
  "/eliminar-cuenta",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return siteConfig.locales.flatMap((locale) =>
    paths.map((path) => {
      const locPath = localizedPath(locale, path);
      return {
        url: absoluteUrlSafe(locPath),
        lastModified: now,
        changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
        priority: path === "" ? 1 : path === "/privacy" ? 0.9 : 0.7,
        alternates: {
          languages: Object.fromEntries(
            siteConfig.locales.map((l) => [
              l,
              absoluteUrlSafe(localizedPath(l, path)),
            ]),
          ),
        },
      };
    }),
  );
}

function absoluteUrlSafe(path: string) {
  const base = siteConfig.url.replace(/\/$/, "");
  if (!path || path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
