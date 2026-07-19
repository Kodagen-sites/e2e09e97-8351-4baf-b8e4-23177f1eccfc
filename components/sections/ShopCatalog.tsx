"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { siteConfig, img } from "@/content/site-config";
import { AddToCart } from "@/components/cart/AddToCart";
import FadeUp from "@/components/motion/FadeUp";
import { resolveImage } from "@/lib/image-fallback";

const format = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
});

export default function ShopCatalog() {
  return (
    <section id="catalog" className="relative bg-bg section-pad-lg">
      <div className="container-wide">
        <div className="mb-14 md:mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <FadeUp>
              <p className="eyebrow mb-5">The catalogue</p>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h2 className="font-display text-display-lg text-ink max-w-[16ch]">
                Every piece, sold as an edition.
              </h2>
            </FadeUp>
          </div>
          <FadeUp delay={0.2}>
            <p className="max-w-md text-ink/70 leading-relaxed">
              Prices in Nigerian Naira. Shipping across Nigeria; international by arrangement — write to us.
            </p>
          </FadeUp>
        </div>

        <div className="grid gap-8 md:gap-10 md:grid-cols-2 lg:grid-cols-3">
          {siteConfig.products.map((product, i) => {
            const image = resolveImage({
              src: img(product.imageSlot),
              keyword: product.name,
              industry: "fashion",
              brandColor: "#B3542D",
            });
            const detailHref = `/services/${product.slug}`;
            return (
              <FadeUp key={product.slug} delay={i * 0.05}>
                <div className="group flex flex-col h-full bg-card border border-border overflow-hidden">
                  <Link
                    href={detailHref}
                    className="relative aspect-[4/5] block overflow-hidden bg-surface2"
                  >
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
                      {product.drop ?? "In stock"}
                    </div>
                  </Link>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary mb-2">
                      {product.category}
                    </div>
                    <Link href={detailHref}>
                      <h3 className="font-display text-xl md:text-2xl text-ink tracking-tight leading-tight hover:text-primary transition-colors">
                        {product.name}
                      </h3>
                    </Link>
                    <p className="mt-3 text-sm text-ink/70 leading-relaxed line-clamp-2">
                      {product.description}
                    </p>
                    <div className="mt-auto pt-6 flex items-baseline justify-between gap-3">
                      <span className="font-mono text-sm text-primary">
                        {format.format(product.price)}
                      </span>
                      <AddToCart
                        product={{
                          id: product.slug,
                          name: product.name,
                          priceCents: product.price * 100,
                          imageUrl: image,
                          variant: product.colorway,
                          href: detailHref,
                        }}
                        className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink border-b border-ink/40 hover:border-primary hover:text-primary pb-0.5 transition-colors"
                      >
                        Add to cart →
                      </AddToCart>
                    </div>
                  </div>
                </div>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
