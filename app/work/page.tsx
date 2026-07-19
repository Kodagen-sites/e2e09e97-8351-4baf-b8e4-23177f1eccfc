import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import LookbookGallery from "@/components/sections/LookbookGallery";
import CtaSection from "@/components/sections/CtaSection";
import { siteConfig, img } from "@/content/site-config";
import { resolveImage } from "@/lib/image-fallback";

export const metadata: Metadata = {
  title: "Lookbook",
  description:
    "Four seasonal chapters, photographed in the Ikoyi studio — the Diet Proof Atelier lookbook.",
};

export default function WorkPage() {
  const heroImage = resolveImage({
    src: img("gallery-1"),
    keyword: "african fashion editorial studio",
    industry: "fashion",
    brandColor: "#B3542D",
  });

  return (
    <>
      <PageHero
        eyebrow={siteConfig.work.hero.eyebrow}
        title={siteConfig.work.hero.title}
        image={heroImage}
        intro={siteConfig.work.hero.intro}
      />
      <LookbookGallery />
      <CtaSection />
    </>
  );
}
