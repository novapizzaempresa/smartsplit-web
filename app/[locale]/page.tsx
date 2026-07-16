import { setRequestLocale } from "next-intl/server";
import { HeroSection } from "@/components/sections/HeroSection";
import { WhySection } from "@/components/sections/WhySection";
import { SplittySection } from "@/components/sections/SplittySection";
import { OcrSection } from "@/components/sections/OcrSection";
import { PremiumSection } from "@/components/sections/PremiumSection";
import { ScreenshotsSection } from "@/components/sections/ScreenshotsSection";
import { HowSection } from "@/components/sections/HowSection";
import { FaqSection } from "@/components/sections/FaqSection";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <HeroSection />
      <WhySection />
      <SplittySection />
      <OcrSection />
      <PremiumSection />
      <ScreenshotsSection />
      <HowSection />
      <FaqSection />
    </>
  );
}
