"use client";

import { useLocale, useTranslations } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { IPhoneFrame } from "@/components/mockups/IPhoneFrame";
import { AppScreen } from "@/components/mockups/AppScreen";

export function HeroSection() {
  const t = useTranslations("hero");
  const a11y = useTranslations("a11y");
  const locale = useLocale();
  const reduce = useReducedMotion();

  const enter = reduce
    ? undefined
    : { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <section
      id="download"
      className="relative flex min-h-[calc(100dvh-var(--header-h))] items-center overflow-hidden"
    >
      <div className="hero-atmosphere" aria-hidden />

      <div className="container-page relative grid w-full items-center gap-16 py-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10 lg:py-20">
        <div className="max-w-xl">
          <motion.div
            key={`logo-${locale}`}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={enter}
          >
            <Logo priority className="mb-10" />
          </motion.div>

          <motion.p
            key={`badge-${locale}`}
            className="mb-5 text-xs font-medium uppercase tracking-[0.14em] text-accent"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              reduce
                ? undefined
                : { duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }
            }
          >
            {t("badge")}
          </motion.p>

          <motion.h1
            key={`title-${locale}`}
            className="display-title"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              reduce
                ? undefined
                : { duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }
            }
          >
            {t("title")}
          </motion.h1>

          <motion.p
            key={`subtitle-${locale}`}
            className="mt-6 max-w-md text-lg leading-relaxed text-muted md:text-xl"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              reduce
                ? undefined
                : { duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }
            }
          >
            {t("subtitle")}
          </motion.p>

          <motion.div
            key={`cta-${locale}`}
            className="mt-10 flex flex-wrap items-center gap-3"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              reduce
                ? undefined
                : { duration: 0.65, delay: 0.26, ease: [0.22, 1, 0.36, 1] }
            }
          >
            <Button href="#download" size="lg">
              {t("ctaPrimary")}
            </Button>
            <Button href="#why" variant="secondary" size="lg">
              {t("ctaSecondary")}
            </Button>
          </motion.div>
        </div>

        <motion.div
          key={`phone-${locale}`}
          className="relative flex justify-center lg:justify-end"
          initial={reduce ? false : { opacity: 0, y: 28, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={
            reduce
              ? undefined
              : { duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }
          }
        >
          <div
            aria-hidden
            className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.12),transparent_65%)] blur-2xl"
          />
          <IPhoneFrame float label={a11y("phoneMockup")}>
            <AppScreen kind="home" />
          </IPhoneFrame>
        </motion.div>
      </div>
    </section>
  );
}
