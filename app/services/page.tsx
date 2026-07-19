import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ShopCatalog from "@/components/sections/ShopCatalog";
import ServicesGrid from "@/components/sections/ServicesGrid";
import { siteConfig, img } from "@/content/site-config";
import { resolveImage } from "@/lib/image-fallback";

export const metadata: Metadata = {
  title: "Shop",
  description: "Shop dresses, two-piece sets, headwraps and the current seasonal drop from Diet Proof Atelier.",
};

export default function ServicesPage() {
  const heroImage = resolveImage({
    src: img("section-services-hero"),
    keyword: "african fashion designer fabric",
    industry: "fashion",
    brandColor: "#B3542D",
  });

  return (
    <>
      <PageHero
        eyebrow="The Shop"
        title="Small batches, one drop at a time."
        image={heroImage}
        intro="Four categories, cut in numbered editions in the studio in Ikoyi. Add to cart to hold a size before the drop closes."
      />
      <ShopCatalog />
      <ServicesGrid services={[...siteConfig.services]} />
    </>
  );
}
