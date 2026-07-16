import type { Metadata } from "next";
import { absoluteUrl, siteConfig, type SiteLocale } from "@/lib/site";

type BuildMetadataInput = {
  locale: SiteLocale;
  title: string;
  description: string;
  path?: string;
  noIndex?: boolean;
};

/** Default locale has no prefix (`/privacy`); others use `/en/privacy`. */
export function localizedPath(locale: SiteLocale, path = "") {
  const normalized = path === "/" ? "" : path;
  if (locale === siteConfig.localeDefault) {
    return normalized || "/";
  }
  return `/${locale}${normalized}`;
}

export function buildMetadata({
  locale,
  title,
  description,
  path = "",
  noIndex = false,
}: BuildMetadataInput): Metadata {
  const url = absoluteUrl(localizedPath(locale, path));
  const fullTitle =
    title === siteConfig.name ? title : `${title} · ${siteConfig.name}`;

  return {
    title: fullTitle,
    description,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: url,
      languages: {
        es: absoluteUrl(localizedPath("es", path)),
        en: absoluteUrl(localizedPath("en", path)),
        "x-default": absoluteUrl(localizedPath("es", path)),
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "es" ? "es_ES" : "en_US",
      url,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: absoluteUrl("/brand/app-icon.png"),
    email: siteConfig.email,
    sameAs: [],
  };
}

export function softwareApplicationJsonLd(description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: siteConfig.name,
    applicationCategory: "FinanceApplication",
    operatingSystem: "iOS, Android",
    description,
    url: siteConfig.url,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "EUR",
    },
  };
}

export function faqJsonLd(
  items: Array<{ question: string; answer: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
