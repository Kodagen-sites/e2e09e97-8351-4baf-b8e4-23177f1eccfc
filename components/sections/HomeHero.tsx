"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { siteConfig } from "@/content/site-config";
import MagneticButton from "@/components/motion/MagneticButton";
import ScrollHint from "@/components/motion/ScrollHint";

type Props = {
  heroVideoUrl: string;
  heroPosterUrl: string;
};

/**
 * Archetype G Mode 1 (loop) hero.
 * HO5 big-stack overlay: eyebrow + display headline stacked top-left.
 * H5 pattern: multi-line serif with italic 2nd line for weight mix.
 * E4 entrance: weight-flip word cascade.
 */
export default function HomeHero({ heroVideoUrl, heroPosterUrl }: Props) {
  const { hero } = siteConfig;

  return (
    <section className="relative w-full h-[100svh] min-h-[640px] overflow-hidden bg-ink">
      {/* Media layer */}
      <div className="absolute inset-0">
        {heroVideoUrl ? (
          <video
            src={heroVideoUrl}
            poster={heroPosterUrl || undefined}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
        ) : heroPosterUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={heroPosterUrl}
            alt=""
            className="w-full h-full object-cover"
          />
        ) : (
          <div
            className="w-full h-full"
            style={{
              background:
                "radial-gradient(120% 100% at 70% 55%, #B3542D 0%, #7a3a1c 45%, #3B2418 100%)",
            }}
          />
        )}
      </div>

      {/* Text scrim — dark→transparent gradient over left half so overlay reads */}
      <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-ink/30 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-transparent to-ink/50" />

      {/* HO5 big-stack overlay — top-left anchor */}
      <div className="relative z-10 h-full flex flex-col justify-between px-6 md:px-12 pt-32 md:pt-40 pb-16 md:pb-24 container-wide mx-auto">
        <div className="max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="eyebrow text-bg/80 mb-6 md:mb-8"
            style={{ color: "rgba(245,237,227,0.8)" }}
          >
            {hero.eyebrow}
          </motion.p>

          <h1 className="font-display font-light text-bg leading-[0.98] tracking-[-0.02em] text-[clamp(3rem,8vw,7rem)]">
            {hero.h1Lines.map((line, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 40, rotate: -1 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{
                  delay: 0.35 + i * 0.15,
                  duration: 0.9,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`block ${i === 1 ? "italic font-normal text-primary" : ""}`}
                style={i === 1 ? { color: "#E5C9A8" } : undefined}
              >
                {line}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.7 }}
            className="mt-8 md:mt-10 max-w-xl text-bg/80 text-base md:text-lg leading-relaxed"
            style={{ color: "rgba(245,237,227,0.85)" }}
          >
            {hero.subline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.7 }}
            className="mt-10 md:mt-12 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              as="a"
              href={hero.primaryCta.href}
              className="btn-primary"
            >
              {hero.primaryCta.label} <span aria-hidden>&nbsp;→</span>
            </MagneticButton>
            <Link
              href={hero.secondaryCta.href}
              className="text-bg/85 font-mono text-[11px] uppercase tracking-[0.28em] pb-1 border-b border-bg/40 hover:border-bg transition-colors"
              style={{ color: "rgba(245,237,227,0.9)" }}
            >
              {hero.secondaryCta.label} →
            </Link>
          </motion.div>
        </div>

        {/* Bottom row — meta line + scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="flex items-end justify-between gap-8"
        >
          <div
            className="font-mono text-[10px] md:text-[11px] uppercase tracking-[0.32em] text-bg/60"
            style={{ color: "rgba(245,237,227,0.6)" }}
          >
            Est. 2021 · Ikoyi, Lagos · Edition of thirty
          </div>
          <div className="hidden md:block">
            <ScrollHint />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
