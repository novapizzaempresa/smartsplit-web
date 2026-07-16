import type { ReactNode } from "react";

type IPhoneFrameProps = {
  children: ReactNode;
  className?: string;
  float?: boolean;
  label?: string;
};

export function IPhoneFrame({
  children,
  className = "",
  float = false,
  label,
}: IPhoneFrameProps) {
  return (
    <div
      className={[
        "relative mx-auto w-[min(100%,280px)] sm:w-[300px] md:w-[320px]",
        float ? "phone-float" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      role="img"
      aria-label={label}
    >
      <div
        className="relative aspect-[9/19.5] overflow-hidden rounded-[2.6rem] border border-border-strong bg-[#0a0a0a] p-[10px] shadow-[var(--shadow-phone)]"
        style={{ boxShadow: "var(--shadow-phone)" }}
      >
        <div className="absolute left-1/2 top-[14px] z-20 h-[22px] w-[88px] -translate-x-1/2 rounded-full bg-black" />
        <div className="relative h-full overflow-hidden rounded-[2.1rem] bg-[#f7f7f5] text-black dark:bg-[#111]">
          {children}
        </div>
      </div>
    </div>
  );
}
