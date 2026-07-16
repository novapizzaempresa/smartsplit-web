export const siteConfig = {
  name: "SmartSplit",
  tagline: "Split expenses smarter.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://smartsplit.es",
  email: "support@smartsplit.es",
  twitter: "@smartsplit",
  localeDefault: "es" as const,
  locales: ["es", "en"] as const,
} as const;

export type SiteLocale = (typeof siteConfig.locales)[number];

export function absoluteUrl(path = "") {
  const base = siteConfig.url.replace(/\/$/, "");
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized === "/" ? "" : normalized}`;
}
