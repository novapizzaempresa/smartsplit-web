"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/Reveal";
import { IPhoneFrame } from "@/components/mockups/IPhoneFrame";
import { AppScreen } from "@/components/mockups/AppScreen";

const kinds = ["home", "splash", "groups", "expense", "chat", "balances"] as const;

export function ScreenshotsSection() {
  const t = useTranslations("screenshots");
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: -1 | 1) => {
    scrollerRef.current?.scrollBy({
      left: dir * 280,
      behavior: "smooth",
    });
  };

  return (
    <section id="screens" className="section-space overflow-hidden">
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <p className="eyebrow">{t("eyebrow")}</p>
            <h2 className="section-title mt-4 max-w-2xl">{t("title")}</h2>
            <p className="section-lead mt-5">{t("subtitle")}</p>
          </Reveal>
          <div className="flex gap-2">
            <CarouselButton label="Previous" onClick={() => scrollBy(-1)} />
            <CarouselButton label="Next" onClick={() => scrollBy(1)} mirrored />
          </div>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="scrollbar-none mt-14 flex gap-8 overflow-x-auto px-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] pb-8 snap-x snap-mandatory"
      >
        {kinds.map((kind) => (
          <div key={kind} className="w-[260px] shrink-0 snap-center sm:w-[280px]">
            <IPhoneFrame label={t(`items.${kind}`)}>
              <AppScreen kind={kind} labels={{ groups: t("items.groups") }} />
            </IPhoneFrame>
            <p className="mt-5 text-center text-sm text-muted">
              {t(`items.${kind}`)}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function CarouselButton({
  label,
  onClick,
  mirrored = false,
}: {
  label: string;
  onClick: () => void;
  mirrored?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-surface"
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        className={mirrored ? "rotate-180" : ""}
        aria-hidden
      >
        <path
          d="M10 3L5 8l5 5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
