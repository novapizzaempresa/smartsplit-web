import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Logo } from "@/components/ui/Logo";
import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  const links = [
    { href: "/privacy" as const, label: t("privacy"), id: "privacy" },
    { href: "/terms" as const, label: t("terms"), id: "terms" },
    { href: "/support" as const, label: t("support"), id: "support" },
    { href: "/contact" as const, label: t("contact"), id: "contact" },
    {
      href: "/eliminar-cuenta" as const,
      label: t("deleteAccount"),
      id: "deleteAccount",
    },
    { href: "/premium" as const, label: t("premium"), id: "premium" },
  ];

  return (
    <footer className="border-t border-border">
      <div className="container-page flex flex-col gap-10 py-14 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs">
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-muted">{t("tagline")}</p>
          <a
            href={`mailto:${siteConfig.email}`}
            className="mt-4 inline-block text-sm text-muted transition-colors hover:text-foreground"
          >
            {siteConfig.email}
          </a>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {links.map((link) => (
              <li key={link.id}>
                <Link
                  href={link.href}
                  className="text-sm text-muted transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="container-page border-t border-border py-6">
        <p className="text-sm text-muted-soft">
          {t("copyright", { year })}
        </p>
      </div>
    </footer>
  );
}
