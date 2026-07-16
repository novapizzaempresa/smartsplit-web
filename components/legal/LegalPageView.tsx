import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { LegalMarkdown } from "@/components/legal/LegalMarkdown";
import {
  loadLegalMarkdown,
  type LegalDocumentId,
} from "@/lib/legal";
import type { SiteLocale } from "@/lib/site";

type LegalPageProps = {
  documentId: LegalDocumentId;
  locale: SiteLocale;
  titleKey: "privacyTitle" | "termsTitle";
};

export async function LegalPageView({
  documentId,
  locale,
  titleKey,
}: LegalPageProps) {
  const t = await getTranslations("legal");
  const { markdown } = await loadLegalMarkdown(documentId, locale);

  return (
    <main className="container-page py-16 md:py-24">
      <Link
        href="/"
        className="text-sm text-muted transition-colors hover:text-foreground"
      >
        ← {t("back")}
      </Link>
      <div className="mt-10">
        <h1 className="sr-only">{t(titleKey)}</h1>
        <LegalMarkdown markdown={markdown} />
      </div>
    </main>
  );
}
