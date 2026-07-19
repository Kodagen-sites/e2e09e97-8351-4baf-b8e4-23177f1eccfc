"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { img } from "@/content/site-config";
import type { Product } from "@/content/site-config";
import FadeUp from "@/components/motion/FadeUp";
import { resolveImage } from "@/lib/image-fallback";

type Service = {
  slug: string;
  name: string;
  title: string;
  description: string;
  details: readonly string[] | string[];
  imageSlot: string;
};

type Props = {
  services: Service[];
};

/**
 * SV1 alternating full-bleed services block.
 * Each service = a wide row: image on one side, editorial copy on the other,
 * side alternates row-to-row. CV-agnostic (this is section layout).
 */
export default function ServicesGrid({ services }: Props) {
  return (
    <section id="services" className="relative bg-surface section-pad-lg">
      <div className="container-wide">
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <FadeUp>
              <p className="eyebrow mb-5">What we make</p>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h2 className="font-display text-display-lg text-ink max-w-[18ch]">
                Four things, cut carefully.
              </h2>
            </FadeUp>
          </div>
          <FadeUp delay={0.2}>
            <p className="max-w-md text-ink/70 leading-relaxed">
              Dresses, two-piece sets, headwraps and the seasonal drop — that is the studio&rsquo;s
              entire catalogue. Everything else was cut and never returned.
            </p>
          </FadeUp>
        </div>

        <div className="space-y-24 md:space-y-32">
          {services.map((svc, i) => {
            const flipped = i % 2 === 1;
            const image = resolveImage({
              src: img(svc.imageSlot),
              keyword: svc.name,
              industry: "fashion",
              brandColor: "#B3542D",
            });

            return (
              <div
                key={svc.slug}
                className={`grid gap-8 md:gap-14 md:grid-cols-12 items-center ${
                  flipped ? "md:[&>*:first-child]:order-2" : ""
                }`}
              >
                {/* Image column */}
                <FadeUp className="md:col-span-6">
                  <motion.div
                    initial={{ opacity: 0, scale: 1.03 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                    viewport={{ once: true, margin: "-15%" }}
                    className="group relative aspect-[4/5] overflow-hidden bg-surface2"
                  >
                    {image && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={image}
                        alt={svc.name}
                        className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
                      />
                    )}
                    <div className="absolute top-4 left-4 px-3 py-1 bg-bg/95 font-mono text-[10px] uppercase tracking-[0.24em] text-ink">
                      Chapter {String(i + 1).padStart(2, "0")}
                    </div>
                  </motion.div>
                </FadeUp>

                {/* Text column */}
                <div className="md:col-span-6 md:px-6">
                  <FadeUp>
                    <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-primary mb-4">
                      {String(i + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
                    </p>
                  </FadeUp>
                  <FadeUp delay={0.05}>
                    <h3 className="font-display text-3xl md:text-5xl text-ink tracking-tight leading-[1.05] max-w-[14ch]">
                      {svc.title}
                    </h3>
                  </FadeUp>
                  <FadeUp delay={0.15}>
                    <p className="mt-6 text-ink/75 leading-relaxed max-w-[52ch]">
                      {svc.description}
                    </p>
                  </FadeUp>
                  <ul className="mt-8 space-y-3">
                    {svc.details.slice(0, 4).map((d, j) => (
                      <FadeUp key={j} delay={0.25 + j * 0.06}>
                        <li className="flex items-start gap-3 text-sm text-ink/70">
                          <span className="mt-2 h-px w-4 bg-primary flex-shrink-0" />
                          <span>{d}</span>
                        </li>
                      </FadeUp>
                    ))}
                  </ul>
                  <FadeUp delay={0.5}>
                    <Link
                      href={`/services/${svc.slug}`}
                      className="mt-10 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.28em] text-primary hover:text-ink transition-colors border-b border-primary/40 hover:border-ink pb-1"
                    >
                      See the {svc.name.toLowerCase()} →
                    </Link>
                  </FadeUp>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export type { Product };
