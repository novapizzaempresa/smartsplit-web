"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";

export function SplittySection() {
  const t = useTranslations("splitty");
  const reduce = useReducedMotion();

  const bubbles = [
    { role: "user" as const, text: t("conversation.user1") },
    { role: "ai" as const, text: t("conversation.ai1") },
    { role: "user" as const, text: t("conversation.user2") },
    { role: "ai" as const, text: t("conversation.ai2") },
  ];

  const caps = ["voice", "context", "settle"] as const;

  return (
    <section id="splitty" className="section-space bg-surface">
      <div className="container-page">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">{t("eyebrow")}</p>
          <h2 className="section-title mt-4">{t("title")}</h2>
          <p className="section-lead mx-auto mt-5">{t("subtitle")}</p>
        </Reveal>

        <Reveal delay={0.12} className="mx-auto mt-16 max-w-2xl lg:mt-20">
          <div className="relative rounded-[2rem] border border-border bg-background px-5 py-8 shadow-[var(--shadow-soft)] sm:px-10 sm:py-12">
            <div className="mb-8 flex items-center gap-3">
              <Image
                src="/splitty/thinking.webp"
                alt="Splitty"
                width={48}
                height={48}
                className="h-12 w-12 object-contain"
              />
              <div>
                <p className="text-sm font-semibold tracking-[-0.02em]">Splitty</p>
                <p className="text-xs text-muted">AI</p>
              </div>
            </div>

            <div className="space-y-4">
              {bubbles.map((bubble, index) => (
                <motion.div
                  key={`${bubble.role}-${index}`}
                  className={[
                    "max-w-[88%] rounded-2xl px-4 py-3 text-[0.95rem] leading-relaxed",
                    bubble.role === "user"
                      ? "ml-auto rounded-br-md bg-foreground text-background"
                      : "rounded-bl-md bg-surface text-foreground",
                  ].join(" ")}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{
                    duration: 0.5,
                    delay: 0.12 * index,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {bubble.text}
                </motion.div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-3xl gap-8 sm:grid-cols-3">
          {caps.map((key, index) => (
            <Reveal key={key} delay={0.08 * index} className="text-center">
              <p className="text-sm font-medium tracking-[-0.01em] text-foreground">
                {t(`capabilities.${key}`)}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
