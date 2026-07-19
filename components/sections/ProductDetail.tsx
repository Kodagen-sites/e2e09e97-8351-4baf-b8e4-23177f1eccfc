"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { img, siteConfig } from "@/content/site-config";
import type { Product } from "@/content/site-config";
import { AddToCart } from "@/components/cart/AddToCart";
import FadeUp from "@/components/motion/FadeUp";
import { resolveImage } from "@/lib/image-fallback";

const format = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
});

type Props = { product: Product };

/**
 * PDP6 luxury/atelier — full-bleed image left, editorial info column right.
 */
export default function ProductDetail({ product }: Props) {
  const image = resolveImage({
    src: img(product.imageSlot),
    keyword: product.name,
    industry: "fashion",
    brandColor: "#B3542D",
  });

  const related = siteConfig.products
    .filter((p) => p.slug !== product.slug && p.category === product.category)
    .slice(0, 3);

  return (
    <>
      <section className="relative bg-bg pt-32 md:pt-40 pb-20">
        <div className="container-wide">
          <div className="mb-8 md:mb-12 font-mono text-[10px] uppercase tracking-[0.28em] text-ink/55 flex gap-2">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-primary transition-colors">Shop</Link>
            <span>/</span>
            <span className="text-primary">{product.category}</span>
          </div>

          <div className="grid gap-10 md:gap-16 md:grid-cols-12 items-start">
            <FadeUp className="md:col-span-7">
              <motion.div
                initial={{ opacity: 0, scale: 1.02 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true }}
                className="relative aspect-[4/5] overflow-hidden bg-surface2"
              >
                {image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                )}
                <div className="absolute top-6 left-6 px-3 py-1 bg-bg/95 font-mono text-[10px] uppercase tracking-[0.24em] text-ink">
                  {product.drop} · Edition
                </div>
              </motion.div>
            </FadeUp>

            <div className="md:col-span-5 md:pt-8">
              <FadeUp>
                <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-primary mb-5">
                  {product.category}
                </p>
              </FadeUp>
              <FadeUp delay={0.1}>
                <h1 className="font-display text-4xl md:text-5xl text-ink tracking-tight leading-[1.05] max-w-[16ch]">
                  {product.name}
                </h1>
              </FadeUp>
              <FadeUp delay={0.2}>
                <p className="mt-6 text-lg text-ink/75 leading-relaxed">
                  {product.description}
                </p>
              </FadeUp>
              <FadeUp delay={0.3}>
                <div className="mt-8 pt-6 border-t border-ink/12 flex items-baseline justify-between">
                  <span className="font-display text-3xl text-primary">
                    {format.format(product.price)}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink/55">
                    ₦ · Nigeria
                  </span>
                </div>
              </FadeUp>

              <FadeUp delay={0.4}>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <AddToCart
                    product={{
                      id: product.slug,
                      name: product.name,
                      priceCents: product.price * 100,
                      imageUrl: image,
                      variant: product.colorway,
                      href: `/services/${product.slug}`,
                    }}
                    className="btn-primary"
                  >
                    Add to cart <span aria-hidden>&nbsp;→</span>
                  </AddToCart>
                  <Link href="/contact" className="btn-ghost">
                    Ask about sizing
                  </Link>
                </div>
              </FadeUp>

              <FadeUp delay={0.5}>
                <ul className="mt-10 space-y-3">
                  {product.details.map((d, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-ink/70">
                      <span className="mt-2 h-px w-4 bg-primary flex-shrink-0" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </FadeUp>

              <FadeUp delay={0.6}>
                <div className="mt-10 pt-8 border-t border-ink/12 grid grid-cols-2 gap-6 text-sm">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink/55 mb-1.5">Fabric</div>
                    <div className="text-ink">{product.fabric ?? "In-studio"}</div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink/55 mb-1.5">Colorway</div>
                    <div className="text-ink">{product.colorway ?? "As shown"}</div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink/55 mb-1.5">Drop</div>
                    <div className="text-ink">{product.drop ?? "Studio"}</div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink/55 mb-1.5">Delivery</div>
                    <div className="text-ink">Lagos in 3 days · NG in 5</div>
                  </div>
                </div>
              </FadeUp>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="relative bg-surface section-pad">
          <div className="container-wide">
            <div className="mb-10 flex items-end justify-between">
              <h2 className="font-display text-2xl md:text-3xl text-ink tracking-tight">
                From the same edition
              </h2>
              <Link
                href="/services"
                className="font-mono text-[11px] uppercase tracking-[0.28em] text-primary hover:text-ink border-b border-primary/40 pb-1 transition-colors"
              >
                Shop all →
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {related.map((p) => {
                const relImage = resolveImage({
                  src: img(p.imageSlot),
                  keyword: p.name,
                  industry: "fashion",
                  brandColor: "#B3542D",
                });
                return (
                  <Link
                    key={p.slug}
                    href={`/services/${p.slug}`}
                    className="group flex flex-col bg-card border border-border overflow-hidden"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden bg-surface2">
                      {relImage && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={relImage}
                          alt={p.name}
                          className="w-full h-full object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-[1.04]"
                        />
                      )}
                    </div>
                    <div className="p-5">
                      <h3 className="font-display text-lg text-ink group-hover:text-primary transition-colors">{p.name}</h3>
                      <div className="mt-2 font-mono text-sm text-primary">{format.format(p.price)}</div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
