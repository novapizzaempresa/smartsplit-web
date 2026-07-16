"use client";

import { useEffect, useState } from "react";
import { useTranslations, useMessages } from "next-intl";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";

type Stage = 0 | 1 | 2;

export function OcrSection() {
  const t = useTranslations("ocr");
  const messages = useMessages();
  const reduce = useReducedMotion();
  const [stage, setStage] = useState<Stage>(0);

  const receipt = (messages as {
    ocr: {
      receipt: {
        merchant: string;
        date: string;
        total: string;
        items: Array<{ name: string; price: string }>;
      };
    };
  }).ocr.receipt;

  useEffect(() => {
    if (reduce) {
      setStage(2);
      return;
    }
    const id = window.setInterval(() => {
      setStage((prev) => ((prev + 1) % 3) as Stage);
    }, 2800);
    return () => window.clearInterval(id);
  }, [reduce]);

  return (
    <section id="ocr" className="section-space">
      <div className="container-page">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">{t("eyebrow")}</p>
          <h2 className="section-title mt-4">{t("title")}</h2>
          <p className="section-lead mt-5">{t("subtitle")}</p>
        </Reveal>

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="relative mx-auto w-full max-w-sm">
              <div className="rounded-[1.75rem] border border-border bg-surface-elevated p-6 shadow-[var(--shadow-soft)]">
                <div className="mb-6 flex items-start justify-between">
                  <div>
                    <p className="text-sm font-semibold tracking-[-0.02em]">
                      {receipt.merchant}
                    </p>
                    <p className="mt-1 text-xs text-muted">{receipt.date}</p>
                  </div>
                  <span className="rounded-full bg-accent-soft px-2.5 py-1 text-[11px] font-medium text-accent-hover">
                    OCR
                  </span>
                </div>

                <ul className="space-y-3">
                  {receipt.items.map((item, index) => (
                    <motion.li
                      key={item.name}
                      className="flex items-center justify-between border-b border-border pb-3 text-sm last:border-0"
                      initial={reduce ? false : { opacity: 0, x: -8 }}
                      animate={
                        stage >= 1 || reduce
                          ? { opacity: 1, x: 0 }
                          : { opacity: 0.25, x: 0 }
                      }
                      transition={{
                        delay: stage >= 1 ? index * 0.12 : 0,
                        duration: 0.45,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <span>{item.name}</span>
                      <span className="tabular-nums text-muted">€{item.price}</span>
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-4 flex items-center justify-between pt-2">
                  <span className="text-sm text-muted">Total</span>
                  <span className="text-lg font-semibold tracking-[-0.03em]">
                    €{receipt.total}
                  </span>
                </div>
              </div>

              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-6 top-[28%] h-px overflow-hidden"
              >
                <motion.div
                  className="h-full w-full origin-left bg-accent"
                  animate={
                    reduce || stage !== 0
                      ? { scaleX: 0, opacity: 0 }
                      : { scaleX: [0, 1, 0], opacity: [0, 1, 0] }
                  }
                  transition={{ duration: 2.2, ease: "easeInOut", repeat: Infinity }}
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-6">
              <StageLabel active={stage === 0} label={t("stages.scan")} step="01" />
              <StageLabel active={stage === 1} label={t("stages.items")} step="02" />
              <StageLabel active={stage === 2} label={t("stages.expense")} step="03" />

              <AnimatePresence mode="wait">
                {stage === 2 || reduce ? (
                  <motion.div
                    key="expense-card"
                    initial={reduce ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.4 }}
                    className="mt-8 rounded-2xl border border-border bg-background p-5 shadow-[var(--shadow-soft)]"
                  >
                    <p className="text-xs uppercase tracking-[0.12em] text-accent">
                      SmartSplit
                    </p>
                    <p className="mt-2 text-xl font-semibold tracking-[-0.03em]">
                      {t("expenseTitle")}
                    </p>
                    <p className="mt-1 text-sm text-muted">{t("expenseMeta")}</p>
                    <p className="mt-4 text-2xl font-semibold tracking-[-0.04em]">
                      €{receipt.total}
                    </p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function StageLabel({
  active,
  label,
  step,
}: {
  active: boolean;
  label: string;
  step: string;
}) {
  return (
    <div className="flex items-center gap-4">
      <span
        className={[
          "flex h-9 w-9 items-center justify-center rounded-full text-xs font-medium transition-colors duration-300",
          active
            ? "bg-accent text-accent-on"
            : "bg-surface text-muted",
        ].join(" ")}
      >
        {step}
      </span>
      <span
        className={[
          "text-base transition-colors duration-300",
          active ? "text-foreground" : "text-muted",
        ].join(" ")}
      >
        {label}
      </span>
    </div>
  );
}
