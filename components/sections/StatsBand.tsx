"use client";

import FadeUp from "@/components/motion/FadeUp";

const marqueeWords = [
  "Small batches",
  "Made in Lagos",
  "Nigerian fabric",
  "Numbered editions",
  "By appointment",
  "Since 2021",
];

/**
 * A thin marquee-style hairline band that separates the manifesto from
 * the featured products — a "quiet interstitial" that punctuates the
 * scroll without adding a third heavy section back-to-back.
 */
export default function StatsBand() {
  return (
    <section
      className="relative bg-surface2 border-y border-ink/10 py-8 md:py-10 overflow-hidden"
      aria-label="Studio principles"
    >
      <FadeUp>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 px-6">
          {marqueeWords.map((word, i) => (
            <span
              key={word}
              className="flex items-center gap-6 font-mono text-[10px] md:text-[11px] uppercase tracking-[0.32em] text-ink/75"
            >
              {word}
              {i < marqueeWords.length - 1 && (
                <span className="inline-block h-1 w-1 rounded-full bg-primary" />
              )}
            </span>
          ))}
        </div>
      </FadeUp>
    </section>
  );
}
