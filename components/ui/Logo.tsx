import Image from "next/image";

type LogoProps = {
  className?: string;
  priority?: boolean;
  showWordmark?: boolean;
};

export function Logo({
  className = "",
  priority = false,
  showWordmark = true,
}: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Image
        src="/brand/app-icon.png"
        alt=""
        width={32}
        height={32}
        priority={priority}
        className="h-8 w-8 shrink-0 rounded-[9px] shadow-[0_1px_2px_rgba(0,0,0,0.08)]"
      />
      {showWordmark ? (
        <span className="whitespace-nowrap text-[1.0625rem] font-semibold tracking-[-0.03em]">
          <span className="text-foreground">Smart</span>
          <span className="bg-gradient-to-r from-[#22D3EE] via-[#818CF8] to-[#A855F7] bg-clip-text text-transparent">
            Split
          </span>
        </span>
      ) : (
        <span className="sr-only">SmartSplit</span>
      )}
    </span>
  );
}
