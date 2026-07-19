"use client";

import { motion } from "framer-motion";
import { siteConfig, img } from "@/content/site-config";
import FadeUp from "@/components/motion/FadeUp";
import TextReveal from "@/components/motion/TextReveal";
import { resolveImage } from "@/lib/image-fallback";

/**
 * SY4 luxury/atelier story teaser — split image/text with quiet stats trio.
 */
export default function StorySection() {
  const { storySection } = siteConfig;
  const imageUrl = resolveImage({
    src: img(storySection.imageSlot),
    keyword: "african seamstress atelier hands",
    industry: "fashion",
    brandColor: "#B3542D",
  });

  return (
    <section id="story" className="relative bg-bg section-pad-lg">
      <div className="container-wide">
        <div className="grid gap-12 md:grid-cols-12 md:gap-16">
          {/* Left column — image */}
          <FadeUp className="md:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 1.04 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true, margin: "-15%" }}
              className="relative aspect-[4/5] overflow-hidden bg-surface2"
            >
              {imageUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={imageUrl}
                  alt="Diet Proof studio"
                  className="w-full h-full object-cover"
                />
              )}
              <div className="absolute bottom-4 left-4 px-3 py-1 bg-bg/95 font-mono text-[10px] uppercase tracking-[0.28em] text-ink">
                Studio · Ikoyi
              </div>
            </motion.div>
          </FadeUp>

          {/* Right column — text */}
          <div className="md:col-span-7 md:pt-8">
            <FadeUp>
              <p className="eyebrow mb-6">{storySection.eyebrow}</p>
            </FadeUp>
            <TextReveal as="h2" className="font-display text-display-lg text-ink max-w-[16ch]">
              {storySection.heading}
            </TextReveal>
            <FadeUp delay={0.2}>
              <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-ink/75">
                {storySection.body}
              </p>
            </FadeUp>

            <div className="mt-12 grid grid-cols-3 gap-6 md:gap-10 max-w-2xl">
              {storySection.stats.map((s, i) => (
                <FadeUp key={s.label} delay={0.3 + i * 0.08}>
                  <div className="border-t border-ink/15 pt-4">
                    <div className="font-display text-3xl md:text-4xl text-primary tracking-tight">
                      {s.value}
                    </div>
                    <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.24em] text-ink/60">
                      {s.label}
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
