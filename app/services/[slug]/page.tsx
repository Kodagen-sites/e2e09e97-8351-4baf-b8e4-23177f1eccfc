import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { siteConfig, img } from "@/content/site-config";
import { AddToCart } from "@/components/cart/AddToCart";
import PageHero from "@/components/PageHero";
import ProductDetail from "@/components/sections/ProductDetail";
import CtaSection from "@/components/sections/CtaSection";
import { resolveImage } from "@/lib/image-fallback";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const serviceSlugs = siteConfig.services.map((s) => ({ slug: s.slug }));
  const productSlugs = siteConfig.products.map((p) => ({ slug: p.slug }));
  return [...serviceSlugs, ...productSlugs];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = siteConfig.services.find((s) => s.slug === slug);
  const product = siteConfig.products.find((p) => p.slug === slug);
  const item = service ?? product;
  if (!item) return { title: "Not found" };
  const title = "name" in item ? item.name : "";
  const description = item.description;
  return { title, description };
}

export default async function ServiceOrProductPage({ params }: PageProps) {
  const { slug } = await params;
  const service = siteConfig.services.find((s) => s.slug === slug);
  const product = siteConfig.products.find((p) => p.slug === slug);

  if (product) {
    return <ProductDetail product={product} />;
  }

  if (!service) return notFound();

  const heroImage = resolveImage({
    src: img(service.imageSlot),
    keyword: service.name,
    industry: "fashion",
    brandColor: "#B3542D",
  });

  // Products in this category
  const categoryProducts = siteConfig.products.filter(
    (p) => p.category.toLowerCase() === service.name.split(" &")[0].toLowerCase() ||
           p.category.toLowerCase().includes(service.slug.replace(/-/g, " ").toLowerCase())
  );

  const format = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  });

  return (
    <>
      <PageHero
        eyebrow={service.title}
        title={`${service.title}, cut in small editions.`}
        image={heroImage}
        intro={service.description}
      />

      <section className="relative bg-bg section-pad-lg">
        <div className="container-wide">
          <div className="grid gap-12 md:grid-cols-12 md:gap-16">
            <div className="md:col-span-4">
              <p className="eyebrow mb-5">What&rsquo;s in this edition</p>
              <h2 className="font-display text-3xl md:text-4xl text-ink tracking-tight leading-[1.1] max-w-[16ch]">
                {service.title}
              </h2>
              <ul className="mt-8 space-y-3">
                {service.details.map((d, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-ink/70">
                    <span className="mt-2 h-px w-4 bg-primary flex-shrink-0" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/services"
                className="mt-10 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.28em] text-primary hover:text-ink border-b border-primary/40 hover:border-ink pb-1 transition-colors"
              >
                ← All categories
              </Link>
            </div>

            <div className="md:col-span-8">
              {categoryProducts.length > 0 ? (
                <div className="grid gap-8 sm:grid-cols-2">
                  {categoryProducts.map((product) => {
                    const image = resolveImage({
                      src: img(product.imageSlot),
                      keyword: product.name,
                      industry: "fashion",
                      brandColor: "#B3542D",
                    });
                    return (
                      <div key={product.slug} className="group flex flex-col bg-card border border-border overflow-hidden">
                        <Link
                          href={`/services/${product.slug}`}
                          className="relative aspect-[4/5] block overflow-hidden bg-surface2"
                        >
                          {image && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={image}
                              alt={product.name}
                              className="w-full h-full object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-[1.04]"
                            />
                          )}
                        </Link>
                        <div className="p-6 flex flex-col flex-1">
                          <Link href={`/services/${product.slug}`}>
                            <h3 className="font-display text-xl text-ink hover:text-primary transition-colors">
                              {product.name}
                            </h3>
                          </Link>
                          <div className="mt-auto pt-4 flex items-baseline justify-between">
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
                                href: `/services/${product.slug}`,
                              }}
                              className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink border-b border-ink/40 hover:border-primary hover:text-primary pb-0.5 transition-colors"
                            >
                              Add →
                            </AddToCart>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-ink/70">The next {service.name.toLowerCase()} drop is on the way. <Link href="/contact" className="text-primary underline">Get on the list</Link>.</p>
              )}
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
