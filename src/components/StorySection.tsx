import { useEffect, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { BRAND_INFO } from '../data/catalog';
import { SafeImage } from './SafeImage';

const PRINCIPLES = [
  {
    title: 'Honest Fabric First',
    body: 'Every garment starts with selecting breathable cotton and dense jersey built to withstand regular wear and Dhaka weather.',
  },
  {
    title: 'Fair Everyday Value',
    body: 'Good clothes should not require inflated retail prices. We balance dependable quality with prices men can wear regularly.',
  },
  {
    title: 'Style as Self-Respect',
    body: 'Clothing speaks before you do. Each silhouette is cut clean and restrained so your presence stands out without loud logos.',
  },
];

interface ShowcaseItem {
  src: string;
  alt: string;
  kicker: string;
  title: string;
  caption: string;
  fit: 'cover' | 'contain';
}

const PACKAGING_ITEMS: ShowcaseItem[] = [
  {
    src: BRAND_INFO.packagingBoxImage,
    alt: "FAR'S matte black and gold embossed delivery box with branded hang tag",
    kicker: 'Nationwide Parcel',
    title: 'Signature Delivery Box',
    caption:
      'Every order leaves North Badda in a sturdy matte-black and gold-foil parcel box built to keep garments crisp in transit.',
    fit: 'cover',
  },
  {
    src: BRAND_INFO.packagingBagImage,
    alt: "FAR'S black and gold boutique carry bag with Thank You hang tag",
    kicker: 'Boutique Presentation',
    title: 'Carry Bag & Hang Tag',
    caption:
      'Branded black-and-gold gift packaging with woven cord handles and custom finish tags — ready to wear or gift on arrival.',
    fit: 'cover',
  },
];

const BRAND_POSTERS: ShowcaseItem[] = [
  {
    src: BRAND_INFO.personalityPosterImage,
    alt: "FAR'S brand identity poster reading style is not just for show, it expresses confidence",
    kicker: 'Brand Identity',
    title: 'Style That Speaks First',
    caption:
      'An expression of personality and quiet confidence — crafted for men who value refined everyday presentation.',
    fit: 'contain',
  },
  {
    src: BRAND_INFO.pollPosterImage,
    alt: "FAR'S community preference showcase featuring Oversized T-Shirt, Casual Shirt, Polo, and Panjabi",
    kicker: 'Community Showcase',
    title: 'Tell Us Your Favorite Fit',
    caption:
      'Share which silhouettes you wear most on our Facebook page — your feedback shapes upcoming seasonal drops.',
    fit: 'contain',
  },
];

export function StorySection() {
  const [lightbox, setLightbox] = useState<ShowcaseItem | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [lightbox]);

  return (
    <section
      id="story"
      className="bg-obsidian text-white py-20 lg:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Founding Story + Official Brand Promise Visual */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <button
              type="button"
              onClick={() =>
                setLightbox({
                  src: BRAND_INFO.storyPosterImage,
                  alt: "FAR'S brand promise: Good clothing doesn't always mean a high price",
                  kicker: 'Our Promise',
                  title: 'Right Quality & Fair Price',
                  caption:
                    'Good clothing does not always mean a high price. The right quality and fair price remain our founding goal.',
                  fit: 'contain',
                })
              }
              className="group relative block w-full overflow-hidden border border-gold-light/25 bg-[#09090A] text-left cursor-pointer"
              aria-label="Inspect FAR'S brand promise graphic"
            >
              <SafeImage
                src={BRAND_INFO.storyPosterImage}
                alt="FAR'S brand promise: Good clothing doesn't always mean a high price"
                fallbackTone="dark"
                fallbackTitle="FAR'S Promise"
                className="aspect-square w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-sm border border-white/15 bg-obsidian/80 text-white/80 opacity-0 transition-opacity group-hover:opacity-100">
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </button>
          </div>

          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="flex items-center gap-4">
              <SafeImage
                src={BRAND_INFO.logoImage}
                alt="FAR'S official gold crest logo"
                fallbackTone="dark"
                fallbackTitle="FAR'S"
                className="h-14 w-14 shrink-0 rounded-full border border-gold-light/35 object-cover"
              />
              <div>
                <p className="text-xs font-medium tracking-[0.14em] text-gold-light">
                  Our Philosophy · Dhaka Roots
                </p>
                <p className="mt-0.5 text-xs text-white/60">
                  {BRAND_INFO.name} · {BRAND_INFO.location}
                </p>
              </div>
            </div>

            <h2 className="mt-6 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.1] text-white">
              Every big brand begins with a simple promise.
            </h2>

            <p className="mt-5 max-w-2xl text-[15px] leading-[1.72] text-white/80">
              The idea that good clothes must carry high prices is not always true. Our
              journey at FAR'S began in North Badda with a focused goal: to create modern
              menswear for the people of Bangladesh combining dependable fabrics, refined
              fits, and fair prices.
            </p>

            <blockquote className="mt-7 border-y border-white/15 py-5">
              <p className="text-base leading-[1.75] text-gold-light">
                “স্টাইল শুধু দেখানোর জন্য নয়, আত্মবিশ্বাস প্রকাশের জন্য।”
              </p>
              <footer className="mt-2 text-xs leading-relaxed text-white/65">
                Style is not merely for display — it is an expression of your confidence
                and personality.
              </footer>
            </blockquote>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {PRINCIPLES.map((item) => (
                <div key={item.title} className="border-t border-white/15 pt-4">
                  <h3 className="font-sans text-sm font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-[1.65] text-white/65">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Signature Packaging & Unboxing Showcase */}
        <div className="mt-20 border-t border-white/10 pt-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-gold-light">
                Packaging &amp; Presentation
              </p>
              <h3 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-[1.15] text-white">
                Delivered ready to wear or gift.
              </h3>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-white/60">
              Branded parcel boxes, woven carry bags, and custom hang tags accompany your
              FAR'S order nationwide.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
            {PACKAGING_ITEMS.map((item) => (
              <article
                key={item.title}
                className="group border border-white/10 bg-[#121214]"
              >
                <button
                  type="button"
                  onClick={() => setLightbox(item)}
                  className="relative block aspect-[4/3] w-full overflow-hidden bg-obsidian text-left cursor-pointer"
                  aria-label={`View larger image of ${item.title}`}
                >
                  <SafeImage
                    src={item.src}
                    alt={item.alt}
                    fallbackTone="dark"
                    fallbackTitle={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-sm border border-white/15 bg-obsidian/80 text-white/80 opacity-0 transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>
                <div className="p-6">
                  <p className="text-[11px] font-medium tracking-[0.1em] text-gold-light">
                    {item.kicker}
                  </p>
                  <h4 className="mt-1.5 font-display text-2xl font-medium text-white">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-xs leading-[1.65] text-white/70">
                    {item.caption}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Brand Identity & Community Highlights */}
        <div className="mt-16 border-t border-white/10 pt-14">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {BRAND_POSTERS.map((item) => (
              <article
                key={item.title}
                className="group flex flex-col border border-white/10 bg-[#121214]"
              >
                <button
                  type="button"
                  onClick={() => setLightbox(item)}
                  className="relative block aspect-square w-full overflow-hidden bg-[#09090A] text-left cursor-pointer"
                  aria-label={`Inspect ${item.title}`}
                >
                  <SafeImage
                    src={item.src}
                    alt={item.alt}
                    fallbackTone="dark"
                    fallbackTitle={item.title}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-sm border border-white/15 bg-obsidian/80 text-white/80 opacity-0 transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[11px] font-medium tracking-[0.1em] text-gold-light">
                    {item.kicker}
                  </p>
                  <h4 className="mt-1.5 font-display text-2xl font-medium text-white">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-xs leading-[1.65] text-white/70">
                    {item.caption}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox preview modal for uploaded artwork */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/90 p-4 backdrop-blur-xs sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden border border-white/15 bg-[#121214]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close image preview"
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/20 bg-obsidian/85 text-white hover:bg-gold-light hover:text-obsidian cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex max-h-[72vh] items-center justify-center bg-[#09090A] p-4">
              <SafeImage
                src={lightbox.src}
                alt={lightbox.alt}
                fallbackTone="dark"
                className="max-h-[68vh] w-auto object-contain"
              />
            </div>

            <div className="border-t border-white/10 p-5">
              <p className="text-[11px] font-medium tracking-[0.1em] text-gold-light">
                {lightbox.kicker}
              </p>
              <h4 className="mt-1 font-display text-xl font-semibold text-white">
                {lightbox.title}
              </h4>
              <p className="mt-1 text-xs text-white/70">{lightbox.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
