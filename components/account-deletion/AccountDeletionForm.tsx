"use client";

import { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import {
  cancelDeletionSession,
  confirmAccountDeletion,
  requestDeletionOtp,
  verifyDeletionOtp,
  type ActionResult,
} from "@/app/actions/account-deletion";

type Step = "email" | "otp" | "confirm" | "success";

function errorMessage(
  t: ReturnType<typeof useTranslations>,
  error: Extract<ActionResult, { ok: false }>["error"],
) {
  switch (error) {
    case "invalid_email":
      return t("errors.invalidEmail");
    case "invalid_otp":
      return t("errors.invalidOtp");
    case "rate_limited":
      return t("errors.rateLimited");
    case "unauthorized":
      return t("errors.unauthorized");
    case "delete_failed":
      return t("errors.deleteFailed");
    case "config":
      return t("errors.config");
    default:
      return t("errors.unknown");
  }
}

export function AccountDeletionForm() {
  const t = useTranslations("deleteAccount");
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [verifiedEmail, setVerifiedEmail] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function resetFeedback() {
    setError(null);
    setInfo(null);
  }

  function onRequestOtp(e: React.FormEvent) {
    e.preventDefault();
    resetFeedback();
    startTransition(async () => {
      const result = await requestDeletionOtp(email);
      if (!result.ok) {
        setError(errorMessage(t, result.error));
        return;
      }
      setInfo(t("neutralSent"));
      setStep("otp");
    });
  }

  function onVerifyOtp(e: React.FormEvent) {
    e.preventDefault();
    resetFeedback();
    startTransition(async () => {
      const result = await verifyDeletionOtp(email, otp);
      if (!result.ok) {
        setError(errorMessage(t, result.error));
        return;
      }
      setVerifiedEmail(result.email ?? email);
      setStep("confirm");
    });
  }

  function onConfirmDelete() {
    resetFeedback();
    startTransition(async () => {
      const result = await confirmAccountDeletion();
      if (!result.ok) {
        setError(errorMessage(t, result.error));
        return;
      }
      setStep("success");
    });
  }

  function onBackToEmail() {
    resetFeedback();
    setOtp("");
    startTransition(async () => {
      await cancelDeletionSession();
      setVerifiedEmail(null);
      setStep("email");
    });
  }

  function onResendOtp() {
    resetFeedback();
    startTransition(async () => {
      const result = await requestDeletionOtp(email);
      if (!result.ok) {
        setError(errorMessage(t, result.error));
        return;
      }
      setInfo(t("neutralSent"));
    });
  }

  const inputClass =
    "mt-2 w-full rounded-2xl border border-border-strong bg-surface-elevated px-4 py-3 text-base text-foreground outline-none transition-colors placeholder:text-muted-soft focus:border-accent";

  if (step === "success") {
    return (
      <div className="mt-10 space-y-4">
        <p className="text-lg font-medium tracking-[-0.02em] text-foreground">
          {t("successTitle")}
        </p>
        <p className="text-base leading-relaxed text-muted">{t("successBody")}</p>
        <Button href="/" variant="secondary">
          {t("backHome")}
        </Button>
      </div>
    );
  }

  return (
    <div className="mt-10 space-y-8">
      {step === "email" && (
        <form onSubmit={onRequestOtp} className="space-y-5" noValidate>
          <div>
            <label htmlFor="delete-email" className="text-sm font-medium text-foreground">
              {t("emailLabel")}
            </label>
            <input
              id="delete-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
              placeholder={t("emailPlaceholder")}
              disabled={pending}
            />
          </div>
          <Button type="submit" disabled={pending} className="w-full sm:w-auto">
            {pending ? t("sending") : t("sendCode")}
          </Button>
        </form>
      )}

      {step === "otp" && (
        <form onSubmit={onVerifyOtp} className="space-y-5" noValidate>
          <p className="text-sm leading-relaxed text-muted">
            {t("otpHint", { email })}
          </p>
          <div>
            <label htmlFor="delete-otp" className="text-sm font-medium text-foreground">
              {t("otpLabel")}
            </label>
            <input
              id="delete-otp"
              name="otp"
              inputMode="numeric"
              autoComplete="one-time-code"
              required
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className={inputClass}
              placeholder={t("otpPlaceholder")}
              disabled={pending}
            />
          </div>
          <div className="flex flex-wrap gap-3">
            <Button type="submit" disabled={pending}>
              {pending ? t("verifying") : t("verifyCode")}
            </Button>
            <Button
              type="button"
              variant="secondary"
              disabled={pending}
              onClick={onResendOtp}
            >
              {t("resendCode")}
            </Button>
            <Button
              type="button"
              variant="ghost"
              disabled={pending}
              onClick={onBackToEmail}
            >
              {t("changeEmail")}
            </Button>
          </div>
        </form>
      )}

      {step === "confirm" && (
        <div className="space-y-6">
          <div className="rounded-[1.5rem] border border-border bg-surface p-6 md:p-8">
            <p className="text-sm font-medium uppercase tracking-[0.1em] text-muted">
              {t("confirmEyebrow")}
            </p>
            <p className="mt-3 text-lg font-medium tracking-[-0.02em] text-foreground">
              {t("confirmTitle")}
            </p>
            <p className="mt-3 text-base leading-relaxed text-muted">
              {t("confirmBody", { email: verifiedEmail ?? email })}
            </p>
            <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
              <li>{t("confirmBulletPermanent")}</li>
              <li>{t("confirmBulletPersonal")}</li>
              <li>{t("confirmBulletShared")}</li>
            </ul>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              disabled={pending}
              onClick={onConfirmDelete}
              className="inline-flex h-11 items-center justify-center rounded-full bg-foreground px-5 text-[0.9375rem] font-medium text-background transition-opacity hover:opacity-90 disabled:pointer-events-none disabled:opacity-50"
            >
              {pending ? t("deleting") : t("confirmDelete")}
            </button>
            <Button
              type="button"
              variant="ghost"
              disabled={pending}
              onClick={onBackToEmail}
            >
              {t("cancel")}
            </Button>
          </div>
        </div>
      )}

      {info && (
        <p className="text-sm leading-relaxed text-muted" role="status">
          {info}
        </p>
      )}
      {error && (
        <p className="text-sm leading-relaxed text-red-600 dark:text-red-400" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
