"use client";

import { siteConfig } from "@/content/site-config";
import FadeUp from "@/components/motion/FadeUp";
import TextReveal from "@/components/motion/TextReveal";

/**
 * AB3 heritage — values grid + long story columns.
 */
export default function AboutValues() {
  const { about, story, storySection } = siteConfig;

  return (
    <>
      <section id="story-body" className="relative bg-bg section-pad-lg">
        <div className="container-wide">
          <div className="grid gap-14 md:gap-24 md:grid-cols-12 items-start">
            <div className="md:col-span-5">
              <FadeUp>
                <p className="eyebrow mb-6">{story.eyebrow}</p>
              </FadeUp>
              <TextReveal
                as="h2"
                className="font-display text-display-lg text-ink max-w-[14ch] leading-[1.05]"
              >
                {story.heading}
              </TextReveal>
            </div>
            <div className="md:col-span-7 space-y-8">
              {story.body.map((paragraph, i) => (
                <FadeUp key={i} delay={i * 0.1}>
                  <p className="text-ink/75 text-lg leading-relaxed">
                    {paragraph}
                  </p>
                </FadeUp>
              ))}
              <FadeUp delay={0.35}>
                <div className="mt-8 pt-8 border-t border-ink/12 flex flex-wrap gap-6">
                  {storySection.stats.map((s) => (
                    <div key={s.label} className="min-w-[100px]">
                      <div className="font-display text-3xl text-primary tracking-tight">
                        {s.value}
                      </div>
                      <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.24em] text-ink/60">
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>
              </FadeUp>
            </div>
          </div>
        </div>
      </section>

      <section id="values" className="relative bg-surface section-pad-lg">
        <div className="container-wide">
          <div className="mb-14 md:mb-20 max-w-3xl">
            <FadeUp>
              <p className="eyebrow mb-5">The house rules</p>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h2 className="font-display text-display-lg text-ink max-w-[16ch] leading-[1.05]">
                Four things we do not compromise.
              </h2>
            </FadeUp>
          </div>
          <div className="grid gap-6 md:gap-8 md:grid-cols-2">
            {about.values.map((value, i) => (
              <FadeUp key={value.title} delay={i * 0.08}>
                <div className="group relative bg-card border border-border p-8 md:p-10 h-full transition-colors hover:border-primary/60">
                  <div className="font-mono text-[10px] uppercase tracking-[0.32em] text-primary mb-5">
                    Rule {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl text-ink mb-4 tracking-tight leading-tight">
                    {value.title}
                  </h3>
                  <p className="text-ink/70 leading-relaxed">{value.body}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
