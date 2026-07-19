"use client";

import { siteConfig, img } from "@/content/site-config";
import FadeUp from "@/components/motion/FadeUp";
import TextReveal from "@/components/motion/TextReveal";
import { resolveImage } from "@/lib/image-fallback";

/**
 * MV8 manifesto — luxury retail. Dark ink section, oversized display quote,
 * full-bleed subtle texture behind, small signature line beneath.
 */
export default function ManifestoSection() {
  const { manifesto } = siteConfig;
  const textureUrl = resolveImage({
    src: img("section-manifesto"),
    keyword: "linen texture warm neutral",
    industry: "fashion",
    brandColor: "#3B2418",
  });

  return (
    <section
      id="manifesto"
      className="relative bg-ink text-bg overflow-hidden section-pad-lg"
    >
      {textureUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={textureUrl}
          alt=""
          aria-hidden
          className="absolute inset-0 w-full h-full object-cover opacity-[0.18]"
          style={{ filter: "contrast(1.2)" }}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/70 to-ink/85" />

      <div className="relative container-narrow text-center">
        <FadeUp>
          <p className="eyebrow mb-8" style={{ color: "#E5C9A8" }}>
            {manifesto.eyebrow}
          </p>
        </FadeUp>
        <TextReveal
          as="h2"
          className="font-display font-light text-bg leading-[1.05] tracking-[-0.02em] text-[clamp(2.25rem,5.5vw,4.5rem)] max-w-[22ch] mx-auto"
        >
          {manifesto.heading}
        </TextReveal>
        <FadeUp delay={0.3}>
          <p
            className="mt-10 md:mt-14 max-w-2xl mx-auto text-base md:text-lg leading-relaxed"
            style={{ color: "rgba(245,237,227,0.75)" }}
          >
            {manifesto.body}
          </p>
        </FadeUp>
        <FadeUp delay={0.5}>
          <p
            className="mt-10 font-mono text-[11px] uppercase tracking-[0.32em]"
            style={{ color: "rgba(229,201,168,0.8)" }}
          >
            {manifesto.signature}
          </p>
        </FadeUp>
      </div>
    </section>
  );
}
