"use client";

import { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/content/site-config";
import FadeUp from "@/components/motion/FadeUp";

/**
 * CT4 editorial contact — form column left, studio details right.
 */
export default function ContactForm() {
  const { company, socials } = siteConfig;
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    // Fullsite: no backend — we simulate submission. A real integration
    // would post to /api/contact or use a service like Resend/Formspree.
    await new Promise((r) => setTimeout(r, 600));
    setStatus("sent");
    (e.target as HTMLFormElement).reset();
  }

  return (
    <section id="contact-body" className="relative bg-bg section-pad-lg">
      <div className="container-wide">
        <div className="grid gap-14 md:gap-20 md:grid-cols-12 items-start">
          {/* Form column */}
          <div className="md:col-span-7">
            <FadeUp>
              <p className="eyebrow mb-5">Write to the studio</p>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h2 className="font-display text-3xl md:text-4xl text-ink tracking-tight leading-[1.1] max-w-[20ch] mb-10">
                Tell us what you have in mind.
              </h2>
            </FadeUp>

            <FadeUp delay={0.2}>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="block font-mono text-[10px] uppercase tracking-[0.28em] text-ink/60 mb-2"
                    >
                      Your name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      className="w-full bg-transparent border-b border-ink/25 focus:border-primary py-3 text-ink outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block font-mono text-[10px] uppercase tracking-[0.28em] text-ink/60 mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="w-full bg-transparent border-b border-ink/25 focus:border-primary py-3 text-ink outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="reason"
                    className="block font-mono text-[10px] uppercase tracking-[0.28em] text-ink/60 mb-2"
                  >
                    What&rsquo;s this about
                  </label>
                  <select
                    id="reason"
                    name="reason"
                    className="w-full bg-transparent border-b border-ink/25 focus:border-primary py-3 text-ink outline-none transition-colors"
                    defaultValue=""
                  >
                    <option value="" disabled>Choose one…</option>
                    <option value="appointment">Book a studio appointment</option>
                    <option value="sizing">A question about sizing</option>
                    <option value="press">Press or collaboration</option>
                    <option value="wholesale">Wholesale / stockist</option>
                    <option value="other">Something else</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block font-mono text-[10px] uppercase tracking-[0.28em] text-ink/60 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className="w-full bg-transparent border-b border-ink/25 focus:border-primary py-3 text-ink outline-none transition-colors resize-none"
                  />
                </div>

                <div className="flex items-center gap-6 pt-2">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn-primary disabled:opacity-60"
                  >
                    {status === "sending" ? "Sending…" : status === "sent" ? "Sent ·  Thank you" : "Send message"}
                    <span aria-hidden>&nbsp;→</span>
                  </button>
                  <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-ink/50">
                    We reply within one working day
                  </span>
                </div>
              </form>
            </FadeUp>
          </div>

          {/* Studio details column */}
          <div className="md:col-span-5 md:pt-2">
            <FadeUp delay={0.1}>
              <div className="bg-surface p-8 md:p-10">
                <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-primary mb-6">
                  The studio
                </p>

                <div className="space-y-8">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink/55 mb-2">
                      Address
                    </div>
                    <address className="not-italic text-ink leading-relaxed">
                      {company.address.street}<br />
                      {company.address.city}<br />
                      {company.address.country}
                    </address>
                  </div>

                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink/55 mb-2">
                      Get in touch
                    </div>
                    <div className="space-y-1">
                      <a
                        href={`mailto:${company.email}`}
                        className="block text-ink hover:text-primary transition-colors"
                      >
                        {company.email}
                      </a>
                      <a
                        href={`tel:${company.phone.replace(/\s/g, "")}`}
                        className="block text-ink hover:text-primary transition-colors"
                      >
                        {company.phone}
                      </a>
                    </div>
                  </div>

                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink/55 mb-2">
                      Hours
                    </div>
                    <ul className="space-y-1.5 text-sm">
                      {company.hours.map((h) => (
                        <li key={h.day} className="flex justify-between gap-4 text-ink/85">
                          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/60">
                            {h.day}
                          </span>
                          <span className="text-right">{h.time}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6 border-t border-ink/12">
                    <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink/55 mb-3">
                      Elsewhere
                    </div>
                    <div className="flex flex-wrap gap-4">
                      {socials.instagram && (
                        <Link href={socials.instagram} target="_blank" rel="noopener noreferrer" className="text-ink hover:text-primary transition-colors text-sm">
                          Instagram
                        </Link>
                      )}
                      {socials.tiktok && (
                        <Link href={socials.tiktok} target="_blank" rel="noopener noreferrer" className="text-ink hover:text-primary transition-colors text-sm">
                          TikTok
                        </Link>
                      )}
                      {socials.threads && (
                        <Link href={socials.threads} target="_blank" rel="noopener noreferrer" className="text-ink hover:text-primary transition-colors text-sm">
                          Threads
                        </Link>
                      )}
                      {socials.whatsapp && (
                        <Link href={socials.whatsapp} target="_blank" rel="noopener noreferrer" className="text-ink hover:text-primary transition-colors text-sm">
                          WhatsApp
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
