import type { Metadata } from "next";
import { getTranslations, getMessages, setRequestLocale } from "next-intl/server";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site";
import { buildMetadata, faqJsonLd } from "@/lib/seo";
import type { SiteLocale } from "@/lib/site";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "support" });
  return buildMetadata({
    locale: locale as SiteLocale,
    title: t("title"),
    description: t("subtitle"),
    path: "/support",
  });
}

export default async function SupportPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("support");
  const messages = (await getMessages()) as {
    faq: { items: Array<{ question: string; answer: string }> };
  };
  const items = messages.faq.items;

  return (
    <main className="container-page py-20 md:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd(items)),
        }}
      />

      <Reveal className="max-w-2xl">
        <h1 className="section-title">{t("title")}</h1>
        <p className="section-lead mt-5">{t("subtitle")}</p>
      </Reveal>

      <Reveal delay={0.08} className="mx-auto mt-14 max-w-3xl">
        <Accordion items={items} />
      </Reveal>

      <Reveal delay={0.12} className="mt-16 max-w-xl rounded-[1.5rem] border border-border bg-surface p-8">
        <h2 className="text-xl font-medium tracking-[-0.025em]">
          {t("stillNeedHelp")}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          {t("stillNeedHelpBody")}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex h-11 items-center justify-center rounded-full bg-accent px-5 text-[0.9375rem] font-medium text-accent-on transition-colors hover:bg-accent-hover"
          >
            {siteConfig.email}
          </a>
          <Button href="/contact" variant="secondary" size="md">
            {t("contactCta")}
          </Button>
        </div>
      </Reveal>
    </main>
  );
}
