import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

const featureKeys = ["ai", "ocr", "stats", "insights"] as const;

export function PremiumSection() {
  const t = useTranslations("premium");

  return (
    <section id="premium" className="section-space">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0a0a0a] px-8 py-14 text-white sm:px-12 sm:py-20 lg:px-16 lg:py-24">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-accent/30 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-28 left-10 h-64 w-64 rounded-full bg-white/10 blur-3xl"
            />

            <p className="relative text-xs font-medium uppercase tracking-[0.14em] text-accent">
              {t("eyebrow")}
            </p>
            <h2 className="relative mt-5 max-w-2xl text-[clamp(2rem,4vw,3.75rem)] font-semibold tracking-[-0.04em] leading-[1.05] text-white">
              {t("title")}
            </h2>
            <p className="relative mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
              {t("subtitle")}
            </p>

            <ul className="relative mt-12 grid gap-8 sm:grid-cols-2">
              {featureKeys.map((key) => (
                <li key={key} className="max-w-sm">
                  <p className="text-lg font-medium tracking-[-0.02em] text-white">
                    {t(`features.${key}.title`)}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">
                    {t(`features.${key}.description`)}
                  </p>
                </li>
              ))}
            </ul>

            <div className="relative mt-12">
              <Button
                href="/premium"
                className="!bg-accent !text-accent-on hover:!bg-accent-hover"
                size="lg"
              >
                {t("cta")}
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
