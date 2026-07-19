"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { siteConfig, img } from "@/content/site-config";
import { AddToCart } from "@/components/cart/AddToCart";
import FadeUp from "@/components/motion/FadeUp";
import CardTiltLayer from "@/components/motion/CardTiltLayer";
import { resolveImage } from "@/lib/image-fallback";

const format = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
});

/**
 * FP1 featured products — 3 curated pieces from the current drop.
 * Uses AddToCart to hook into the shipping cart flow.
 */
export default function FeaturedProducts() {
  // Pick 3 featured products from the catalog
  const featured = siteConfig.products.slice(0, 3);

  return (
    <section id="featured" className="relative bg-bg section-pad-lg">
      <div className="container-wide">
        <div className="mb-14 md:mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <FadeUp>
              <p className="eyebrow mb-5">The current drop</p>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h2 className="font-display text-display-lg text-ink max-w-[16ch]">
                Three pieces to hold before they&rsquo;re gone.
              </h2>
            </FadeUp>
          </div>
          <FadeUp delay={0.2}>
            <Link
              href="/services"
              className="font-mono text-[11px] uppercase tracking-[0.28em] text-primary border-b border-primary/40 pb-1 hover:text-ink hover:border-ink transition-colors self-start md:self-end"
            >
              See all pieces →
            </Link>
          </FadeUp>
        </div>

        <div className="grid gap-8 md:gap-10 md:grid-cols-3">
          {featured.map((product, i) => {
            const image = resolveImage({
              src: img(product.imageSlot),
              keyword: product.name,
              industry: "fashion",
              brandColor: "#B3542D",
            });
            return (
              <FadeUp key={product.slug} delay={i * 0.1}>
                <CardTiltLayer className="group h-full">
                  <div className="relative flex flex-col h-full bg-card border border-border overflow-hidden">
                    <Link href={`/services/${product.slug.startsWith("service-") ? product.slug : "dresses"}`} className="block relative aspect-[4/5] overflow-hidden bg-surface2">
                      {image && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <motion.img
                          src={image}
                          alt={product.name}
                          className="w-full h-full object-cover"
                          initial={{ scale: 1 }}
                          whileHover={{ scale: 1.04 }}
                          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        />
                      )}
                      <div className="absolute top-4 left-4 px-3 py-1 bg-bg/95 font-mono text-[10px] uppercase tracking-[0.24em] text-ink">
                        {product.drop} · Ed. {String(i + 1).padStart(3, "0")}
                      </div>
                    </Link>

                    <div className="p-6 md:p-7 flex flex-col flex-1">
                      <div className="flex items-baseline justify-between gap-3 mb-3">
                        <h3 className="font-display text-xl md:text-2xl text-ink tracking-tight">
                          {product.name}
                        </h3>
                        <span className="font-mono text-sm text-primary whitespace-nowrap">
                          {format.format(product.price)}
                        </span>
                      </div>
                      <p className="text-sm text-ink/70 leading-relaxed line-clamp-2 mb-6">
                        {product.description}
                      </p>
                      <div className="mt-auto pt-4 border-t border-border flex items-center justify-between gap-3">
                        <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink/55">
                          {product.colorway ?? product.fabric ?? "Studio"}
                        </span>
                        <AddToCart
                          product={{
                            id: product.slug,
                            name: product.name,
                            priceCents: product.price * 100,
                            imageUrl: image,
                            variant: product.colorway,
                            href: `/services/${product.slug}`,
                          }}
                          className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary hover:text-ink border-b border-primary/40 hover:border-ink pb-0.5 transition-colors"
                        >
                          Add to cart →
                        </AddToCart>
                      </div>
                    </div>
                  </div>
                </CardTiltLayer>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
