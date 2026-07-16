import { defineRouting } from "next-intl/routing";
import { siteConfig } from "@/lib/site";

export const routing = defineRouting({
  locales: [...siteConfig.locales],
  defaultLocale: siteConfig.localeDefault,
  // Spanish (default) → /privacy ; English → /en/privacy
  localePrefix: "as-needed",
  localeDetection: true,
});
