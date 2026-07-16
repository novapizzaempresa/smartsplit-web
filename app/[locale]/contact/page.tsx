import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";
import type { SiteLocale } from "@/lib/site";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });
  return buildMetadata({
    locale: locale as SiteLocale,
    title: t("title"),
    description: t("subtitle"),
    path: "/contact",
  });
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");

  return (
    <main className="container-page py-20 md:py-28">
      <Reveal className="max-w-2xl">
        <h1 className="section-title">{t("title")}</h1>
        <p className="section-lead mt-5">{t("subtitle")}</p>

        <dl className="mt-14 space-y-10">
          <div>
            <dt className="text-xs font-medium uppercase tracking-[0.12em] text-muted">
              {t("emailLabel")}
            </dt>
            <dd className="mt-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-2xl font-medium tracking-[-0.03em] text-foreground transition-colors hover:text-accent-hover"
              >
                {siteConfig.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-[0.12em] text-muted">
              {t("supportLabel")}
            </dt>
            <dd className="mt-3 max-w-md text-base leading-relaxed text-muted">
              {t("note")}
            </dd>
            <div className="mt-5">
              <Button href="/support" variant="secondary">
                {t("supportCta")}
              </Button>
            </div>
          </div>
        </dl>
      </Reveal>
    </main>
  );
}
