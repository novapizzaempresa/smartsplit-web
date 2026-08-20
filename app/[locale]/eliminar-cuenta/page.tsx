import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Reveal } from "@/components/ui/Reveal";
import { AccountDeletionForm } from "@/components/account-deletion/AccountDeletionForm";
import { buildMetadata } from "@/lib/seo";
import type { SiteLocale } from "@/lib/site";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "deleteAccount" });
  return buildMetadata({
    locale: locale as SiteLocale,
    title: t("title"),
    description: t("subtitle"),
    path: "/eliminar-cuenta",
  });
}

export default async function DeleteAccountPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("deleteAccount");

  return (
    <main className="container-page py-20 md:py-28">
      <Reveal className="max-w-2xl">
        <h1 className="section-title">{t("title")}</h1>
        <p className="section-lead mt-5">{t("subtitle")}</p>

        <ul className="mt-10 space-y-3 text-base leading-relaxed text-muted">
          <li className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
            <span>{t("bulletPermanent")}</span>
          </li>
          <li className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
            <span>{t("bulletPersonal")}</span>
          </li>
          <li className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
            <span>{t("bulletShared")}</span>
          </li>
          <li className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
            <span>{t("bulletVerify")}</span>
          </li>
        </ul>

        <AccountDeletionForm />
      </Reveal>
    </main>
  );
}
