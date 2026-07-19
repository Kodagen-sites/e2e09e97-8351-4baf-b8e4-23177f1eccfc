/**
 * Diet Proof Atelier — Site Config
 * Locked variation manifest fingerprint:
 *   archetype G · render_mode "loop" · style S6 fashion-editorial
 *   color burnt-sienna · type Fraunces + Inter · header center-logo-split
 *   footer FT2 asymmetric editorial · card CV2 oversized number minimal
 *   hero overlay HO5 big-stack · hero text pattern H5 · entrance E4
 *   about AB3 heritage · contact CT4 · story SY4 · manifesto MV8
 *   services SV1 alternating-full-bleed · cta CTA1 magnetic
 *   engine catalog · cart flow C1 drawer  (fullsite: NO admin)
 */

import assetManifest from "@/content/asset-manifest.json";

const _images = (assetManifest as { images?: Record<string, string> }).images ?? {};
const _videos = (assetManifest as { videos?: Record<string, string> }).videos ?? {};

export const img = (slot: string, fallback = ""): string => _images[slot] || fallback;
export const video = (slot: string, fallback = ""): string => _videos[slot] || fallback;

export type Product = {
  slug: string;
  name: string;
  category: string;
  price: number; // in NGN
  description: string;
  details: string[];
  imageSlot: string;
  colorway?: string;
  fabric?: string;
  drop?: string;
};

export const siteConfig = {
  company: {
    name: "Diet Proof Atelier",
    shortName: "Diet Proof",
    tagline: "Contemporary African womenswear, cut in small batches in Lagos.",
    description:
      "Diet Proof Atelier is a Lagos womenswear studio releasing small-batch dresses, two-piece sets and accessories with a bold, editorial hand.",
    email: "hello@dietproofatelier.com",
    phone: "+234 812 000 0000",
    location: "Ikoyi · Lagos, Nigeria",
    address: {
      street: "12 Aromire Avenue",
      city: "Ikoyi, Lagos",
      country: "Nigeria",
    },
    hours: [
      { day: "Tue – Fri", time: "By appointment · 11:00 – 18:00" },
      { day: "Saturday", time: "By appointment · 11:00 – 16:00" },
      { day: "Sun – Mon", time: "Closed" },
    ],
  },

  brand: {
    primary: "#B3542D",
    ink: "#3B2418",
    bg: "#F5EDE3",
    surface: "#E5C9A8",
  },

  typography: {
    display: "Fraunces",
    body: "Inter",
  },

  headerVariant: "center-logo-split",
  footerVariant: "FT2",
  industry: "ecommerce",
  templateId: "fashion-v1",
  cartVariant: "C1",

  currency: {
    code: "NGN",
    symbol: "₦",
    locale: "en-NG",
  },

  socials: {
    instagram: "https://instagram.com/dietproofatelier",
    tiktok: "https://tiktok.com/@dietproofatelier",
    x: "",
    linkedin: "",
    facebook: "",
    youtube: "",
    threads: "https://threads.net/@dietproofatelier",
    pinterest: "",
    whatsapp: "https://wa.me/2348120000000",
  },

  legal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],

  seo: {
    siteUrl: "https://dietproofatelier.com",
    defaultTitle: "Diet Proof Atelier · Contemporary African Womenswear · Lagos",
    defaultDescription:
      "Small-batch dresses, two-piece sets and accessories, cut in Lagos by Diet Proof Atelier. Shop the latest drop, direct from the studio.",
    ogImageSlot: "og-image",
    locale: "en_NG",
  },

  hero: {
    // HO5 big-stack + H5 pattern + E4 entrance
    eyebrow: "Small-batch · Lagos, Nigeria",
    h1Lines: ["A quiet insistence", "on making things well."],
    subline:
      "Contemporary African womenswear — dresses, two-piece sets and headwraps, cut in editions and finished by hand in the studio.",
    primaryCta: { label: "Shop the drop", href: "/services" },
    secondaryCta: { label: "Read the story", href: "/about" },
  },

  story: {
    eyebrow: "Since 2021",
    heading: "The studio is small on purpose.",
    body: [
      "Diet Proof Atelier began as a table of scraps in a two-bedroom flat in Ikoyi. We wanted clothes that felt like the women who wore them — direct, quiet, and unbothered.",
      "Today we cut small batches — twenty pieces of a dress, thirty of a set, sometimes just eight of a headwrap — from Nigerian and West African fabric, in the same studio, by the same three hands.",
    ],
  },

  services: [
    {
      slug: "dresses",
      name: "Dresses",
      title: "Dresses",
      description:
        "Long, structured silhouettes in cotton, linen and adire. Cut for a body that moves — a wedding guest, a launch, a Sunday you meant to spend at home.",
      details: [
        "Editions of 20 pieces or fewer per style",
        "Nigerian cotton, linen, and hand-dyed adire",
        "Finished with covered buttons and French seams",
        "Custom sizing available at appointment",
      ],
      imageSlot: "service-dresses",
    },
    {
      slug: "two-piece-sets",
      name: "Two-piece Sets",
      title: "Two-piece Sets",
      description:
        "Cropped jacket and a long skirt, or a shirt and a pleated trouser — sets that read as one look and split into two wardrobes.",
      details: [
        "Editions of 30 sets per drop",
        "Structured shoulders, hand-pressed pleats",
        "Sized for the Nigerian woman, not the runway",
        "Mix and match across the season",
      ],
      imageSlot: "service-two-piece-sets",
    },
    {
      slug: "headwraps",
      name: "Headwraps & Accessories",
      title: "Headwraps & Accessories",
      description:
        "Long, generous cuts in the studio's signature adire and aso oke. Tied for church, worn open on a Tuesday.",
      details: [
        "Editions of 8 – 15 per pattern",
        "Adire and aso oke from Abeokuta and Iseyin",
        "Also — bags, belts, silk hair scarves",
        "Every accessory hand-finished in-studio",
      ],
      imageSlot: "service-headwraps",
    },
    {
      slug: "drops",
      name: "Limited Seasonal Drops",
      title: "Limited Seasonal Drops",
      description:
        "Four times a year we cut a themed collection — a chapter of eight to twelve pieces that live for one season and never return.",
      details: [
        "Four drops per year — Harmattan, Rains, Palm, Ember",
        "Numbered and archived, not restocked",
        "Preview by email one week ahead of release",
        "Shipping across Nigeria; international by arrangement",
      ],
      imageSlot: "service-drops",
    },
  ],

  // Individual SKUs sold via cart flow
  products: [
    {
      slug: "adire-column-dress",
      name: "Adire Column Dress",
      category: "Dresses",
      price: 145000,
      description: "A floor-skimming column in hand-dyed indigo adire with a covered-button opening at the shoulder.",
      details: [
        "100% Nigerian cotton adire, hand-dyed in Abeokuta",
        "Concealed shoulder placket with 6 covered buttons",
        "Straight silhouette, softly gathered at the waist",
        "Runs in editions of 20 — never restocked",
      ],
      imageSlot: "service-dresses",
      colorway: "Indigo · Sand",
      fabric: "Adire cotton",
      drop: "Harmattan",
    },
    {
      slug: "sienna-two-piece",
      name: "Sienna Two-Piece",
      category: "Two-piece Sets",
      price: 189000,
      description: "A cropped structured jacket in burnt sienna linen, paired with a long, sharply pleated skirt.",
      details: [
        "Belgian-woven Nigerian linen",
        "Structured shoulder, hand-pressed knife pleats",
        "Sold as a set; sold separately by request",
        "Edition of 30",
      ],
      imageSlot: "service-two-piece-sets",
      colorway: "Burnt Sienna",
      fabric: "Linen",
      drop: "Rains",
    },
    {
      slug: "aso-oke-headwrap",
      name: "Aso Oke Headwrap — Palm",
      category: "Headwraps",
      price: 42000,
      description: "A long, generous aso oke wrap in palm greens and warm cream, finished with a hand-rolled edge.",
      details: [
        "Handwoven aso oke from Iseyin",
        "220 cm — long enough for a full gele tie",
        "Hand-rolled edge in matching cotton thread",
        "Edition of 12",
      ],
      imageSlot: "service-headwraps",
      colorway: "Palm · Cream",
      fabric: "Aso oke",
      drop: "Palm",
    },
    {
      slug: "ember-shirtdress",
      name: "Ember Shirtdress",
      category: "Dresses",
      price: 132000,
      description: "A long shirtdress in warm ember cotton, with a wide sash and covered buttons through the front.",
      details: [
        "Nigerian cotton twill",
        "Full-length button placket, matching covered buttons",
        "Detachable sash — wear open or belted",
        "Edition of 24",
      ],
      imageSlot: "service-dresses",
      colorway: "Ember",
      fabric: "Cotton twill",
      drop: "Ember",
    },
    {
      slug: "linen-wrap-skirt",
      name: "Linen Wrap Skirt",
      category: "Two-piece Sets",
      price: 96000,
      description: "A single-panel wrap skirt in the studio's own sand linen, tied at the waist with a soft cord.",
      details: [
        "Sand-coloured Nigerian linen",
        "Single wrap panel — fits sizes 8 – 16",
        "Hidden inside tie, soft cord outside",
        "Edition of 25",
      ],
      imageSlot: "service-two-piece-sets",
      colorway: "Sand",
      fabric: "Linen",
      drop: "Rains",
    },
    {
      slug: "silk-hair-scarf",
      name: "Silk Hair Scarf",
      category: "Headwraps",
      price: 28000,
      description: "A small square of hand-hemmed silk in burnt sienna — tied at the ponytail, the wrist, or the neck.",
      details: [
        "Mulberry silk",
        "55 × 55 cm, hand-rolled edge",
        "Colourfast — hand-wash, do not tumble",
        "Edition of 40",
      ],
      imageSlot: "service-headwraps",
      colorway: "Burnt Sienna",
      fabric: "Silk",
      drop: "Palm",
    },
  ] as Product[],

  // MV8 manifesto — luxury-retail
  manifesto: {
    eyebrow: "The house rules",
    heading: "We make clothes that outlive a season.",
    body:
      "No sales. No re-cuts. No collections we do not stand behind. Everything we make is finished by the same three hands, in the same room in Lagos, from fabric we chose ourselves. If a piece has left the studio, it has been forgiven every mistake we could find.",
    signature: "— The atelier",
  },

  // SY4 story-teaser
  storySection: {
    eyebrow: "The studio",
    heading: "Cut in Lagos, worn everywhere.",
    body:
      "We are a studio of three — a pattern-cutter, a finisher, and a woman who does everything else. Every piece is drafted, cut, sewn and pressed under one roof in Ikoyi. If you ask us how something was made, we can tell you which hand held it, and on what afternoon.",
    imageSlot: "section-story",
    stats: [
      { value: "20 – 30", label: "pieces per edition" },
      { value: "4", label: "drops per year" },
      { value: "3", label: "pairs of hands" },
    ],
  },

  // AB3 heritage About page
  about: {
    hero: {
      eyebrow: "Est. 2021 · Ikoyi, Lagos",
      title: "The story of Diet Proof.",
      intro:
        "A small studio, three pairs of hands, and a very specific idea about what a woman should be able to wear on a hot afternoon in Lagos.",
    },
    values: [
      {
        title: "Small on purpose",
        body: "We do not scale to fit demand — the studio is the size of the studio.",
      },
      {
        title: "Cut here, not there",
        body: "Every piece is drafted, cut and sewn in one room in Ikoyi. No outsourcing.",
      },
      {
        title: "One season, one chapter",
        body: "Drops are numbered and archived. What is gone is gone.",
      },
      {
        title: "Nigerian fabric, first",
        body: "Adire from Abeokuta, aso oke from Iseyin, linen from mills we have visited.",
      },
    ],
  },

  work: {
    hero: {
      eyebrow: "The Lookbook",
      title: "Four seasons, four chapters.",
      intro:
        "Every drop is photographed once, in one afternoon, with one woman. These are the ones we could not throw away.",
    },
    lookbook: [
      { slot: "gallery-1", title: "Harmattan · Chapter I", subtitle: "The dresses" },
      { slot: "gallery-2", title: "Rains · Chapter II", subtitle: "The sets" },
      { slot: "gallery-3", title: "Palm · Chapter III", subtitle: "The wraps" },
      { slot: "gallery-4", title: "Ember · Chapter IV", subtitle: "The finish" },
      { slot: "gallery-5", title: "The studio, mid-cut", subtitle: "Behind the piece" },
      { slot: "gallery-6", title: "Numbered and archived", subtitle: "The last of the drop" },
    ],
  },

  contact: {
    hero: {
      eyebrow: "Come to the studio",
      title: "Say hello, or make an appointment.",
      intro:
        "The studio is open by appointment on Tuesday through Saturday. Bring a friend, bring a shoe you love — we will meet you at the door.",
    },
  },

  cta: {
    // CTA1 magnetic — full-bleed warm background
    eyebrow: "Get on the list",
    heading: "The next drop is small.",
    body:
      "One email, a week before every drop. Preview the pieces, hold a size before the site does. That is all it does.",
    primary: { label: "Join the list", href: "/contact" },
    secondary: { label: "Shop the current drop", href: "/services" },
  },

  footer: {
    variant: "FT2",
    brandStatement:
      "A small Lagos womenswear studio. Cut in editions of twenty or thirty, finished by hand, archived after one season.",
    ctaHeadline: "The next drop is small — get on the list.",
    ctaHref: "/contact",
  },

  // Motion presets
  motion: {
    intensity: "medium" as const,
    cursorFollower: true,
    scrollProgress: true,
  },
} as const;

export type SiteConfig = typeof siteConfig;
