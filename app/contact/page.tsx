import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/sections/ContactForm";
import { siteConfig, img } from "@/content/site-config";
import { resolveImage } from "@/lib/image-fallback";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Come to the Ikoyi studio by appointment, or write to us — Diet Proof Atelier.",
};

export default function ContactPage() {
  const heroImage = resolveImage({
    src: img("contact-hero"),
    keyword: "african fashion studio interior",
    industry: "fashion",
    brandColor: "#B3542D",
  });

  return (
    <>
      <PageHero
        eyebrow={siteConfig.contact.hero.eyebrow}
        title={siteConfig.contact.hero.title}
        image={heroImage}
        intro={siteConfig.contact.hero.intro}
      />
      <ContactForm />
    </>
  );
}
