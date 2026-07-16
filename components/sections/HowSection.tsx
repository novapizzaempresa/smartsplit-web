import Image from "next/image";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/Reveal";

const steps = [
  { key: "one" as const, image: "/splitty/happy.webp", alt: "Splitty greeting" },
  { key: "two" as const, image: "/splitty/ticket.webp", alt: "Splitty with receipt" },
  { key: "three" as const, image: "/splitty/celebrating.webp", alt: "Splitty celebrating" },
];

export function HowSection() {
  const t = useTranslations("how");

  return (
    <section id="how" className="section-space bg-surface">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">{t("eyebrow")}</p>
          <h2 className="section-title mt-4">{t("title")}</h2>
        </Reveal>

        <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-8 lg:mt-20">
          {steps.map((step, index) => (
            <Reveal key={step.key} delay={0.08 * index} className="text-center">
              <div className="mx-auto mb-6 flex h-36 w-36 items-center justify-center">
                <Image
                  src={step.image}
                  alt={step.alt}
                  width={144}
                  height={144}
                  className="h-36 w-36 object-contain"
                />
              </div>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-accent">
                0{index + 1}
              </p>
              <h3 className="mt-3 text-xl font-medium tracking-[-0.025em]">
                {t(`steps.${step.key}.title`)}
              </h3>
              <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-muted">
                {t(`steps.${step.key}.description`)}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
