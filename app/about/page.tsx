import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import AboutValues from "@/components/sections/AboutValues";
import CtaSection from "@/components/sections/CtaSection";
import { siteConfig, img } from "@/content/site-config";
import { resolveImage } from "@/lib/image-fallback";

export const metadata: Metadata = {
  title: "Story",
  description: "The story of Diet Proof Atelier — a small Lagos womenswear studio cutting in editions of twenty or thirty.",
};

export default function AboutPage() {
  const { about } = siteConfig;
  const heroImage = resolveImage({
    src: img("section-about-hero"),
    keyword: "african fashion atelier studio",
    industry: "fashion",
    brandColor: "#B3542D",
  });

  return (
    <>
      <PageHero
        eyebrow={about.hero.eyebrow}
        title={about.hero.title}
        image={heroImage}
        intro={about.hero.intro}
      />
      <AboutValues />
      <CtaSection />
    </>
  );
}
