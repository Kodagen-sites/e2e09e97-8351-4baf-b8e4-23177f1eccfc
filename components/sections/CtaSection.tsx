"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { siteConfig, img } from "@/content/site-config";
import MagneticButton from "@/components/motion/MagneticButton";
import FadeUp from "@/components/motion/FadeUp";
import { resolveImage } from "@/lib/image-fallback";

/**
 * CTA1 magnetic — full-bleed warm section, big serif prompt, magnetic primary CTA.
 */
export default function CtaSection() {
  const { cta } = siteConfig;
  const bg = resolveImage({
    src: img("section-cta"),
    keyword: "warm terracotta linen texture",
    industry: "fashion",
    brandColor: "#B3542D",
  });

  return (
    <section
      id="cta"
      className="relative overflow-hidden bg-primary section-pad-lg"
      style={{ background: "#B3542D" }}
    >
      {bg && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={bg}
          alt=""
          aria-hidden
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
      )}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(179,84,45,0.85) 0%, rgba(59,36,24,0.85) 100%)",
        }}
      />

      <div className="relative container-narrow text-center">
        <FadeUp>
          <p
            className="font-mono text-[11px] uppercase tracking-[0.32em] mb-8"
            style={{ color: "rgba(245,237,227,0.75)" }}
          >
            {cta.eyebrow}
          </p>
        </FadeUp>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, margin: "-15%" }}
          className="font-display font-light leading-[1.02] tracking-[-0.02em] text-[clamp(2.5rem,6vw,5rem)] max-w-[18ch] mx-auto"
          style={{ color: "#F5EDE3" }}
        >
          {cta.heading}
        </motion.h2>
        <FadeUp delay={0.2}>
          <p
            className="mt-8 max-w-xl mx-auto text-base md:text-lg leading-relaxed"
            style={{ color: "rgba(245,237,227,0.85)" }}
          >
            {cta.body}
          </p>
        </FadeUp>
        <FadeUp delay={0.35}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-5">
            <MagneticButton
              as="a"
              href={cta.primary.href}
              className="btn-primary"
            >
              {cta.primary.label} <span aria-hidden>&nbsp;→</span>
            </MagneticButton>
            <Link
              href={cta.secondary.href}
              className="font-mono text-[11px] uppercase tracking-[0.28em] border-b pb-1 transition-colors"
              style={{
                color: "rgba(245,237,227,0.85)",
                borderColor: "rgba(245,237,227,0.5)",
              }}
            >
              {cta.secondary.label} →
            </Link>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
