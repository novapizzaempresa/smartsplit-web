"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";

type ScreenKind = "home" | "groups" | "expense" | "chat" | "balances" | "splash";

type AppScreenProps = {
  kind: ScreenKind;
  labels?: Partial<Record<ScreenKind, string>>;
};

export function AppScreen({ kind, labels }: AppScreenProps) {
  const t = useTranslations("mock");

  switch (kind) {
    case "splash":
      return <SplashScreen />;
    case "home":
      return <HomeScreen t={t} />;
    case "groups":
      return <GroupsScreen title={labels?.groups} people={t("people")} />;
    case "expense":
      return <ExpenseScreen t={t} />;
    case "chat":
      return <ChatScreen t={t} />;
    case "balances":
      return <BalancesScreen t={t} />;
    default:
      return <HomeScreen t={t} />;
  }
}

type TFn = ReturnType<typeof useTranslations<"mock">>;

function StatusBar({ light = false }: { light?: boolean }) {
  return (
    <div
      className={[
        "flex items-center justify-between px-5 pb-1 pt-3 text-[10px] font-semibold",
        light ? "text-black/70" : "text-white/70",
      ].join(" ")}
    >
      <span>9:41</span>
      <span className="flex gap-1" aria-hidden>
        <span className="inline-block h-1.5 w-3 rounded-sm bg-current opacity-80" />
        <span className="inline-block h-1.5 w-2 rounded-sm bg-current opacity-60" />
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-current" />
      </span>
    </div>
  );
}

function SplashScreen() {
  return (
    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden bg-white">
      <StatusBar light />
      <div className="flex flex-1 flex-col items-center justify-center px-6">
        <Image
          src="/brand/app-icon.png"
          alt=""
          width={88}
          height={88}
          className="h-[88px] w-[88px] rounded-[22px] shadow-[0_12px_32px_-12px_rgba(99,102,241,0.45)]"
        />
        <p className="mt-5 text-[22px] font-semibold tracking-[-0.04em]">
          <span className="text-[#111]">Smart</span>
          <span className="bg-gradient-to-r from-[#22D3EE] via-[#818CF8] to-[#A855F7] bg-clip-text text-transparent">
            Split
          </span>
        </p>
        <p className="mt-2 text-center text-[11px] leading-relaxed text-black/45">
          Gastos compartidos.
          <br />
          Sin complicaciones.
        </p>
      </div>
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#C4B5FD]/50 via-[#67E8F9]/25 to-transparent"
        style={{
          clipPath: "ellipse(120% 100% at 50% 100%)",
        }}
      />
      <div className="relative z-10 mb-8 flex gap-1.5">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className={[
              "h-1.5 w-1.5 rounded-full",
              i === 1 ? "bg-[#A855F7]" : "bg-black/15",
            ].join(" ")}
          />
        ))}
      </div>
    </div>
  );
}

function HomeScreen({ t }: { t: TFn }) {
  return (
    <div className="flex h-full flex-col bg-[#0B0E14] text-white">
      <StatusBar />
      <div className="flex items-start justify-between px-5 pt-4">
        <div>
          <p className="text-[17px] font-semibold tracking-[-0.03em]">
            {t("greetingAna")}
          </p>
          <p className="mt-0.5 text-[11px] text-white/45">{t("allGood")}</p>
        </div>
        <Image
          src="/splitty/happy.webp"
          alt=""
          width={40}
          height={40}
          className="h-10 w-10 object-contain"
        />
      </div>

      <div className="mt-5 px-5">
        <p className="text-[34px] font-semibold tracking-[-0.05em] leading-none">
          {t("balanceTotal")}
        </p>
        <p className="mt-2 text-[11px] font-medium text-emerald-400">
          {t("balanceMonth")}
        </p>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2.5 px-5">
        <div className="rounded-2xl border border-white/8 bg-[#12161F] p-3.5">
          <p className="text-[10px] text-white/45">{t("owedToYou")}</p>
          <p className="mt-1.5 text-[18px] font-semibold tracking-[-0.03em] text-emerald-400">
            {t("owedAmount")}
          </p>
        </div>
        <div className="rounded-2xl border border-white/8 bg-[#12161F] p-3.5">
          <p className="text-[10px] text-white/45">{t("youOweLabel")}</p>
          <p className="mt-1.5 text-[18px] font-semibold tracking-[-0.03em] text-rose-400">
            {t("oweAmount")}
          </p>
        </div>
      </div>

      <div className="mt-5 px-5">
        <p className="mb-2.5 text-[11px] font-medium text-white/40">
          {t("quickActions")}
        </p>
        <div className="grid grid-cols-4 gap-2">
          {[
            { label: t("actionExpense"), icon: "+" },
            { label: t("actionScan"), icon: "⌘" },
            { label: t("actionPay"), icon: "€" },
            { label: t("actionSplitty"), icon: "✦" },
          ].map((a) => (
            <div key={a.label} className="flex flex-col items-center gap-1.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[14px] text-[#C4B5FD]">
                {a.icon}
              </span>
              <span className="text-center text-[8px] leading-tight text-white/45">
                {a.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 flex-1 overflow-hidden px-5">
        <p className="mb-2 text-[11px] font-medium text-white/40">
          {t("recent")}
        </p>
        <div className="space-y-2">
          {[
            { title: t("activityDinner"), meta: t("activityDinnerMeta"), amount: "−36,00 €" },
            { title: t("activityUber"), meta: t("activityUberMeta"), amount: "−12,40 €" },
          ].map((row) => (
            <div
              key={row.title}
              className="flex items-center gap-2.5 rounded-xl border border-white/6 bg-[#12161F] px-3 py-2.5"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#22D3EE] to-[#A855F7] text-[10px] font-bold">
                {row.title.slice(0, 1)}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[12px] font-medium">{row.title}</p>
                <p className="truncate text-[10px] text-white/40">{row.meta}</p>
              </div>
              <p className="text-[12px] font-semibold tracking-[-0.02em]">
                {row.amount}
              </p>
            </div>
          ))}
        </div>
      </div>

      <BottomNav active="home" t={t} />
    </div>
  );
}

function BottomNav({
  active,
  t,
}: {
  active: "home" | "groups" | "activity" | "profile";
  t: TFn;
}) {
  const items = [
    { id: "home" as const, label: t("tabHome") },
    { id: "groups" as const, label: t("tabGroups") },
    { id: "fab" as const, label: "" },
    { id: "activity" as const, label: t("tabActivity") },
    { id: "profile" as const, label: t("tabProfile") },
  ];

  return (
    <div className="mt-auto border-t border-white/6 bg-[#0B0E14]/95 px-3 pb-3 pt-2 backdrop-blur">
      <div className="relative flex items-end justify-between px-1">
        {items.map((item) =>
          item.id === "fab" ? (
            <span
              key="fab"
              className="mb-1 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#F472B6] to-[#A855F7] text-lg font-light text-white shadow-[0_8px_20px_-8px_rgba(168,85,247,0.8)]"
              aria-hidden
            >
              +
            </span>
          ) : (
            <span
              key={item.id}
              className={[
                "flex w-12 flex-col items-center gap-0.5 text-[8px]",
                active === item.id ? "text-[#F472B6]" : "text-white/35",
              ].join(" ")}
            >
              <span
                className={[
                  "h-1 w-1 rounded-full",
                  active === item.id ? "bg-[#F472B6]" : "bg-transparent",
                ].join(" ")}
              />
              {item.label}
            </span>
          ),
        )}
      </div>
    </div>
  );
}

function GroupsScreen({ title, people }: { title?: string; people: string }) {
  const t = useTranslations("mock");

  return (
    <div className="flex h-full flex-col bg-[#0B0E14] text-white">
      <StatusBar />
      <div className="px-5 pt-5">
        <h2 className="text-[22px] font-semibold tracking-[-0.03em]">
          {title ?? t("tabGroups")}
        </h2>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-2.5 px-5">
        {[
          { name: "Weekend", from: "#22D3EE", to: "#A855F7" },
          { name: "Flat 4B", from: "#A855F7", to: "#F472B6" },
          { name: "Ski 26", from: "#34D399", to: "#22D3EE" },
          { name: "Team", from: "#818CF8", to: "#C084FC" },
        ].map((g) => (
          <div
            key={g.name}
            className="aspect-square rounded-2xl border border-white/8 bg-[#12161F] p-3.5"
          >
            <span
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-[13px] font-semibold text-white"
              style={{
                background: `linear-gradient(135deg, ${g.from}, ${g.to})`,
              }}
            >
              {g.name.slice(0, 1)}
            </span>
            <p className="mt-8 text-[13px] font-medium">{g.name}</p>
            <p className="text-[11px] text-white/40">{people}</p>
          </div>
        ))}
      </div>
      <BottomNav active="groups" t={t} />
    </div>
  );
}

function ExpenseScreen({ t }: { t: TFn }) {
  return (
    <div className="flex h-full flex-col bg-[#0B0E14] text-white">
      <StatusBar />
      <div className="px-5 pt-8 text-center">
        <p className="text-[11px] uppercase tracking-[0.12em] text-white/40">
          {t("expense")}
        </p>
        <h2 className="mt-2 text-[26px] font-semibold tracking-[-0.04em]">
          Café Nord
        </h2>
        <p className="mt-1 text-[32px] font-semibold tracking-[-0.05em]">
          19,90 €
        </p>
      </div>
      <div className="mt-8 space-y-2 px-5">
        {["Espresso", "Croissant", "Avocado toast", "Orange juice"].map(
          (item, i) => (
            <div
              key={item}
              className="flex items-center justify-between rounded-xl border border-white/6 bg-[#12161F] px-3.5 py-3"
            >
              <span className="text-[13px]">{item}</span>
              <span className="text-[12px] text-white/45">
                {["2,40 €", "3,80 €", "9,50 €", "4,20 €"][i]}
              </span>
            </div>
          ),
        )}
      </div>
      <div className="mt-auto px-5 pb-8">
        <div className="rounded-2xl bg-gradient-to-r from-[#F472B6] to-[#A855F7] px-4 py-3 text-center text-[13px] font-medium text-white">
          {t("splitEqually")}
        </div>
      </div>
    </div>
  );
}

function ChatScreen({ t }: { t: TFn }) {
  return (
    <div className="flex h-full flex-col bg-[#0B0E14] text-white">
      <StatusBar />
      <div className="flex items-center gap-2.5 border-b border-white/8 px-5 py-3">
        <Image
          src="/splitty/thinking.webp"
          alt=""
          width={32}
          height={32}
          className="h-8 w-8 object-contain"
        />
        <div>
          <p className="text-[13px] font-semibold">Splitty</p>
          <p className="text-[10px] text-white/40">{t("online")}</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 px-4 py-5">
        <div className="ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-gradient-to-br from-[#F472B6] to-[#A855F7] px-3.5 py-2.5 text-[12px] leading-relaxed text-white">
          {t("chatUser")}
        </div>
        <div className="max-w-[85%] rounded-2xl rounded-bl-md border border-white/8 bg-[#12161F] px-3.5 py-2.5 text-[12px] leading-relaxed">
          {t("chatAi")}
        </div>
      </div>
    </div>
  );
}

function BalancesScreen({ t }: { t: TFn }) {
  return (
    <div className="flex h-full flex-col bg-[#0B0E14] text-white">
      <StatusBar />
      <div className="px-5 pt-6">
        <h2 className="text-[22px] font-semibold tracking-[-0.03em]">
          {t("balances")}
        </h2>
        <p className="mt-1 text-[12px] text-white/45">{t("weekendTrip")}</p>
      </div>
      <div className="mt-6 space-y-3 px-5">
        {[
          { name: "Ana", amount: t("owesYou"), positive: true },
          { name: "Leo", amount: t("youOwe"), positive: false },
          { name: "Maya", amount: t("settled"), positive: true },
        ].map((row) => (
          <div
            key={row.name}
            className="flex items-center gap-3 rounded-2xl border border-white/6 bg-[#12161F] p-3.5"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#22D3EE] to-[#A855F7] text-[12px] font-semibold">
              {row.name[0]}
            </span>
            <div className="flex-1">
              <p className="text-[13px] font-medium">{row.name}</p>
              <p
                className={[
                  "text-[11px]",
                  row.positive ? "text-emerald-400" : "text-white/45",
                ].join(" ")}
              >
                {row.amount}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
