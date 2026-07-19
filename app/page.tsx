import type { Metadata } from "next";
import { siteConfig, img, video } from "@/content/site-config";
import HomeHero from "@/components/sections/HomeHero";
import StorySection from "@/components/sections/StorySection";
import ServicesGrid from "@/components/sections/ServicesGrid";
import ManifestoSection from "@/components/sections/ManifestoSection";
import StatsBand from "@/components/sections/StatsBand";
import FeaturedProducts from "@/components/sections/FeaturedProducts";
import CtaSection from "@/components/sections/CtaSection";

export const metadata: Metadata = {
  title: siteConfig.seo.defaultTitle,
  description: siteConfig.seo.defaultDescription,
  openGraph: {
    images: [{ url: img("og-image"), width: 1200, height: 630 }],
  },
};

export default function HomePage() {
  return (
    <>
      <HomeHero
        heroVideoUrl={video("scene-1")}
        heroPosterUrl={img("scene-1-start")}
      />
      <StorySection />
      <ServicesGrid services={[...siteConfig.services]} />
      <ManifestoSection />
      <StatsBand />
      <FeaturedProducts />
      <CtaSection />
    </>
  );
}
