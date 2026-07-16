import { useTranslations, useMessages } from "next-intl";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { faqJsonLd } from "@/lib/seo";

export function FaqSection() {
  const t = useTranslations("faq");
  const messages = useMessages() as {
    faq: { items: Array<{ question: string; answer: string }> };
  };
  const items = messages.faq.items;

  return (
    <section id="faq" className="section-space">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd(items)),
        }}
      />
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">{t("eyebrow")}</p>
          <h2 className="section-title mt-4">{t("title")}</h2>
        </Reveal>
        <Reveal delay={0.1} className="mx-auto mt-14 max-w-3xl">
          <Accordion items={items} />
        </Reveal>
      </div>
    </section>
  );
}
