"use server";

import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { clientIpFromHeaders, rateLimit } from "@/lib/rate-limit";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const OTP_WINDOW_MS = 15 * 60 * 1000;
const OTP_LIMIT_PER_IP = 8;
const OTP_LIMIT_PER_EMAIL = 5;
const VERIFY_LIMIT_PER_IP = 20;
const DELETE_LIMIT_PER_IP = 10;

export type ActionResult =
  | { ok: true }
  | {
      ok: false;
      error:
        | "invalid_email"
        | "invalid_otp"
        | "rate_limited"
        | "unauthorized"
        | "delete_failed"
        | "config"
        | "unknown";
    };

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

async function getSupabaseOrConfigError(): Promise<
  { supabase: Awaited<ReturnType<typeof createClient>> } | { error: "config" }
> {
  try {
    return { supabase: await createClient() };
  } catch {
    return { error: "config" };
  }
}

export async function requestDeletionOtp(emailRaw: string): Promise<ActionResult> {
  const email = normalizeEmail(emailRaw);
  if (!EMAIL_RE.test(email)) {
    return { ok: false, error: "invalid_email" };
  }

  const headerStore = await headers();
  const ip = clientIpFromHeaders(headerStore);

  const ipLimit = rateLimit(`otp:ip:${ip}`, OTP_LIMIT_PER_IP, OTP_WINDOW_MS);
  if (!ipLimit.ok) return { ok: false, error: "rate_limited" };

  const emailLimit = rateLimit(
    `otp:email:${email}`,
    OTP_LIMIT_PER_EMAIL,
    OTP_WINDOW_MS,
  );
  if (!emailLimit.ok) return { ok: false, error: "rate_limited" };

  const client = await getSupabaseOrConfigError();
  if ("error" in client) return { ok: false, error: client.error };

  // Always return a neutral success to avoid account enumeration.
  // shouldCreateUser: false prevents creating accounts from this form.
  await client.supabase.auth.signInWithOtp({
    email,
    options: {
      shouldCreateUser: false,
    },
  });

  return { ok: true };
}

export async function verifyDeletionOtp(
  emailRaw: string,
  tokenRaw: string,
): Promise<ActionResult & { email?: string }> {
  const email = normalizeEmail(emailRaw);
  const token = tokenRaw.trim();

  if (!EMAIL_RE.test(email) || !token) {
    return { ok: false, error: "invalid_otp" };
  }

  const headerStore = await headers();
  const ip = clientIpFromHeaders(headerStore);
  const limit = rateLimit(`verify:ip:${ip}`, VERIFY_LIMIT_PER_IP, OTP_WINDOW_MS);
  if (!limit.ok) return { ok: false, error: "rate_limited" };

  const client = await getSupabaseOrConfigError();
  if ("error" in client) return { ok: false, error: client.error };

  const { data, error } = await client.supabase.auth.verifyOtp({
    email,
    token,
    type: "email",
  });

  if (error || !data.session || !data.user) {
    return { ok: false, error: "invalid_otp" };
  }

  return { ok: true, email: data.user.email ?? email };
}

export async function confirmAccountDeletion(): Promise<ActionResult> {
  const headerStore = await headers();
  const ip = clientIpFromHeaders(headerStore);
  const limit = rateLimit(`delete:ip:${ip}`, DELETE_LIMIT_PER_IP, OTP_WINDOW_MS);
  if (!limit.ok) return { ok: false, error: "rate_limited" };

  const client = await getSupabaseOrConfigError();
  if ("error" in client) return { ok: false, error: client.error };

  const supabase = client.supabase;

  // Validate JWT with Auth (do not trust cookie contents alone).
  const { data: userData, error: userError } = await supabase.auth.getUser();
  if (userError || !userData.user) {
    return { ok: false, error: "unauthorized" };
  }

  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session?.access_token) {
    return { ok: false, error: "unauthorized" };
  }

  // Identity is derived only from the session JWT inside delete-account.
  // Do not send user_id or email in the body.
  const { data, error: fnError } = await supabase.functions.invoke(
    "delete-account",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${session.access_token}`,
      },
      body: {},
    },
  );

  await supabase.auth.signOut();

  if (fnError) {
    return { ok: false, error: "delete_failed" };
  }

  if (
    data &&
    typeof data === "object" &&
    "error" in data &&
    data.error != null
  ) {
    return { ok: false, error: "delete_failed" };
  }

  return { ok: true };
}

export async function cancelDeletionSession(): Promise<void> {
  const client = await getSupabaseOrConfigError();
  if ("error" in client) return;
  await client.supabase.auth.signOut();
}
