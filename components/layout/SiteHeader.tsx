"use client";

import { useLocale, useTranslations } from "next-intl";
import { useState, useTransition } from "react";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";

const links = [
  { href: "/#why" as const, key: "features" as const },
  { href: "/#splitty" as const, key: "splitty" as const },
  { href: "/premium" as const, key: "premium" as const },
  { href: "/support" as const, key: "support" as const },
  { href: "/#faq" as const, key: "faq" as const },
];

export function SiteHeader() {
  const t = useTranslations("nav");
  const a11y = useTranslations("a11y");
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-transparent bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/70">
      <div className="container-page grid h-[var(--header-h)] grid-cols-[auto_auto] items-center gap-4 lg:grid-cols-[auto_1fr_auto]">
        <Link
          href="/"
          className="relative z-10 shrink-0"
          onClick={() => setOpen(false)}
        >
          <Logo priority />
        </Link>

        <nav
          className="hidden items-center justify-center gap-5 xl:gap-7 lg:flex"
          aria-label="Primary"
        >
          {links.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              className="whitespace-nowrap text-sm text-muted transition-colors hover:text-foreground"
            >
              {t(link.key)}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center justify-end gap-3 lg:flex">
          <LanguageSwitcher />
          <Button href="/#download" size="md" className="shrink-0">
            {t("download")}
          </Button>
        </div>

        <div className="flex items-center justify-end gap-2 lg:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-border"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? a11y("closeMenu") : a11y("openMenu")}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="flex w-4 flex-col gap-1.5" aria-hidden>
              <span
                className={[
                  "h-px w-full bg-foreground transition-transform duration-300",
                  open ? "translate-y-[3.5px] rotate-45" : "",
                ].join(" ")}
              />
              <span
                className={[
                  "h-px w-full bg-foreground transition-transform duration-300",
                  open ? "-translate-y-[3.5px] -rotate-45" : "",
                ].join(" ")}
              />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-border bg-background lg:hidden"
        >
          <nav
            className="container-page flex flex-col gap-1 py-4"
            aria-label="Mobile"
          >
            {links.map((link) => (
              <Link
                key={link.key}
                href={link.href}
                className="rounded-xl px-3 py-3 text-base text-foreground"
                onClick={() => setOpen(false)}
              >
                {t(link.key)}
              </Link>
            ))}
            <div className="mt-2 px-3 pb-2">
              <Button href="/#download" size="md" className="w-full">
                {t("download")}
              </Button>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

function LanguageSwitcher() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <div
      className="inline-flex shrink-0 items-center rounded-full border border-border p-0.5 text-xs"
      role="group"
      aria-label={t("language")}
      aria-busy={pending || undefined}
    >
      {(["es", "en"] as const).map((lng) => {
        const active = locale === lng;
        return (
          <button
            key={lng}
            type="button"
            disabled={active || pending}
            onClick={() => {
              startTransition(() => {
                router.replace(pathname || "/", { locale: lng });
              });
            }}
            className={[
              "rounded-full px-2.5 py-1.5 transition-colors",
              active
                ? "bg-foreground text-background"
                : "text-muted hover:text-foreground",
              pending && !active ? "opacity-60" : "",
            ].join(" ")}
            aria-current={active ? "true" : undefined}
            lang={lng}
          >
            {lng.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
