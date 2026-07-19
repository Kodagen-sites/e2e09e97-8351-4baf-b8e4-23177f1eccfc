"use client";

import { motion } from "framer-motion";
import { siteConfig, img } from "@/content/site-config";
import FadeUp from "@/components/motion/FadeUp";
import TextReveal from "@/components/motion/TextReveal";
import { resolveImage } from "@/lib/image-fallback";

/**
 * WK1 editorial lookbook — asymmetric mosaic of 6 chapter tiles.
 */
export default function LookbookGallery() {
  const { work } = siteConfig;

  return (
    <section id="lookbook" className="relative bg-bg section-pad-lg">
      <div className="container-wide">
        <div className="mb-14 md:mb-20 grid gap-10 md:grid-cols-12 items-end">
          <div className="md:col-span-7">
            <FadeUp>
              <p className="eyebrow mb-5">Chapters</p>
            </FadeUp>
            <TextReveal
              as="h2"
              className="font-display text-display-lg text-ink max-w-[18ch] leading-[1.05]"
            >
              One afternoon, one woman, one drop.
            </TextReveal>
          </div>
          <FadeUp delay={0.2} className="md:col-span-5">
            <p className="text-ink/70 leading-relaxed">
              Every chapter is a single sitting — no re-shoots, no reprints.
              The image is the piece and the piece is the image.
            </p>
          </FadeUp>
        </div>

        <div className="grid gap-4 md:gap-6 md:grid-cols-12">
          {work.lookbook.map((tile, i) => {
            const image = resolveImage({
              src: img(tile.slot),
              keyword: `${tile.title} fashion editorial`,
              industry: "fashion",
              brandColor: "#B3542D",
            });

            // Asymmetric mosaic: alternating tall/wide tiles for editorial rhythm
            const layouts = [
              "md:col-span-7 aspect-[4/5]",
              "md:col-span-5 aspect-[4/5]",
              "md:col-span-5 aspect-[4/5]",
              "md:col-span-7 aspect-[4/5]",
              "md:col-span-6 aspect-[4/5]",
              "md:col-span-6 aspect-[4/5]",
            ];

            return (
              <FadeUp key={tile.slot} delay={i * 0.06} className={layouts[i]}>
                <figure className="group relative w-full h-full overflow-hidden bg-surface2">
                  {image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <motion.img
                      src={image}
                      alt={tile.title}
                      className="w-full h-full object-cover"
                      initial={{ scale: 1 }}
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <figcaption className="absolute bottom-0 left-0 right-0 p-6 md:p-8 flex flex-col gap-1">
                    <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-bg/90 opacity-0 group-hover:opacity-100 transition-opacity delay-100 duration-500">
                      {tile.subtitle}
                    </span>
                    <span className="font-display text-xl md:text-2xl text-bg leading-tight opacity-0 group-hover:opacity-100 transition-opacity delay-200 duration-500">
                      {tile.title}
                    </span>
                  </figcaption>
                </figure>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
