import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { LegalPageView } from "@/components/legal/LegalPageView";
import { buildMetadata } from "@/lib/seo";
import type { SiteLocale } from "@/lib/site";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "legal" });
  const meta = await getTranslations({ locale, namespace: "meta" });
  return buildMetadata({
    locale: locale as SiteLocale,
    title: t("privacyTitle"),
    description: meta("description"),
    path: "/privacy",
  });
}

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <LegalPageView
      documentId="privacy"
      locale={locale as SiteLocale}
      titleKey="privacyTitle"
    />
  );
}
