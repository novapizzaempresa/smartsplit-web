import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("legal");

  return (
    <main className="container-page flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="text-sm font-medium uppercase tracking-[0.14em] text-accent">
        404
      </p>
      <h1 className="mt-4 text-3xl font-semibold tracking-[-0.04em]">
        SmartSplit
      </h1>
      <p className="mt-3 max-w-sm text-muted">
        <Link href="/" className="underline-offset-4 hover:underline">
          {t("back")}
        </Link>
      </p>
      <div className="mt-8">
        <Button href="/">{t("back")}</Button>
      </div>
    </main>
  );
}
