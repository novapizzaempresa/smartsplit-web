import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { LegalMarkdown } from "@/components/legal/LegalMarkdown";
import { loadLegalMarkdown } from "@/lib/legal";
import { buildMetadata } from "@/lib/seo";
import type { SiteLocale } from "@/lib/site";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "premiumPage" });
  return buildMetadata({
    locale: locale as SiteLocale,
    title: t("title"),
    description: t("subtitle"),
    path: "/premium",
  });
}

export default async function PremiumPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("premiumPage");
  const premium = await getTranslations("premium");
  const legal = await getTranslations("legal");
  const { markdown } = await loadLegalMarkdown("premium", locale);

  const featureKeys = ["ai", "ocr", "stats", "insights"] as const;

  return (
    <main>
      <section className="container-page py-20 md:py-28">
        <Reveal>
          <p className="eyebrow">{premium("eyebrow")}</p>
          <h1 className="section-title mt-4 max-w-3xl">{t("title")}</h1>
          <p className="section-lead mt-5">{t("subtitle")}</p>
          <div className="mt-10">
            <Button href="/#download" size="lg">
              {premium("cta")}
            </Button>
          </div>
        </Reveal>

        <div className="mt-20 grid gap-10 sm:grid-cols-2">
          {featureKeys.map((key, index) => (
            <Reveal key={key} delay={0.06 * index}>
              <h2 className="text-xl font-medium tracking-[-0.025em]">
                {premium(`features.${key}.title`)}
              </h2>
              <p className="mt-3 max-w-sm text-muted leading-relaxed">
                {premium(`features.${key}.description`)}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-surface">
        <div className="container-page py-16 md:py-20">
          <div className="mb-8 flex items-center justify-between gap-4">
            <h2 className="text-lg font-medium tracking-[-0.02em]">
              {premium("eyebrow")}
            </h2>
            <Link
              href="/"
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              ← {legal("back")}
            </Link>
          </div>
          <LegalMarkdown markdown={markdown} />
        </div>
      </section>
    </main>
  );
}
