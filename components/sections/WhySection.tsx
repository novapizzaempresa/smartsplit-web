import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/Reveal";

const icons = {
  groups: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="9" cy="8" r="3" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="16" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M3.5 19c.6-3 2.8-4.5 5.5-4.5S14 16 14.5 19"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M14.5 14.5c1.7-.4 3.5.4 4.5 2.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  ),
  scanner: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect
        x="5"
        y="3.5"
        width="14"
        height="17"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M8 8h8M8 12h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M3 12h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  ai: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 3.5l1.2 4.2L17.5 9l-4.3 1.3L12 14.5l-1.2-4.2L6.5 9l4.3-1.3L12 3.5z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M18 14.5l.7 2.3L21 17.5l-2.3.7L18 20.5l-.7-2.3L15 17.5l2.3-.7.7-2.3z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  ),
};

const keys = ["groups", "scanner", "ai"] as const;

export function WhySection() {
  const t = useTranslations("why");

  return (
    <section id="why" className="section-space">
      <div className="container-page">
        <Reveal>
          <p className="eyebrow">{t("eyebrow")}</p>
          <h2 className="section-title mt-4 max-w-3xl">{t("title")}</h2>
          <p className="section-lead mt-5">{t("subtitle")}</p>
        </Reveal>

        <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-10 lg:mt-20 lg:gap-16">
          {keys.map((key, index) => (
            <Reveal key={key} delay={0.08 * index}>
              <article>
                <div className="mb-6 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                  {icons[key]}
                </div>
                <h3 className="text-xl font-medium tracking-[-0.025em] text-foreground md:text-2xl">
                  {t(`items.${key}.title`)}
                </h3>
                <p className="mt-3 max-w-sm text-[0.975rem] leading-relaxed text-muted">
                  {t(`items.${key}.description`)}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
