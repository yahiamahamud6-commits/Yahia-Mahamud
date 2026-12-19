import { ArrowDownRight, MessageCircle } from 'lucide-react';
import { BRAND_INFO } from '../data/catalog';
import { SafeImage } from './SafeImage';

const VALUE_PILLARS = [
  {
    number: '01.',
    title: 'Selected Fabrics',
    detail: 'Breathable Egyptian cotton, jacquard, linen blends, and 220–240 GSM jersey.',
  },
  {
    number: '02.',
    title: 'Panjabis & T-Shirts',
    detail: 'Dedicated everyday staples, relaxed drop-shoulders, polos, and festive Panjabis.',
  },
  {
    number: '03.',
    title: 'Fair Pricing',
    detail: 'Direct from Dhaka without inflated luxury retail markups.',
  },
  {
    number: '04.',
    title: 'Easy Ordering',
    detail: 'Cash on Delivery, bKash, or Nagad with nationwide doorstep dispatch.',
  },
];

export function Hero() {
  return (
    <section id="top" className="bg-obsidian text-white">
      <div className="relative overflow-hidden">
        {/* Subtle background texture depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_40%,rgba(212,176,100,0.12),transparent_55%)]"
        />

        <div className="relative z-10 mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left: Editorial headline and primary CTA */}
            <div className="lg:col-span-7">
              <p className="mb-5 text-xs font-medium tracking-[0.14em] text-gold-light">
                North Badda, Dhaka · Panjabi &amp; T-Shirts
              </p>

              <h1 className="font-display text-[clamp(2.65rem,5vw,4.5rem)] font-medium leading-[1.05] tracking-[-0.015em] text-white">
                Wear confidence, every single day.
              </h1>

              <p className="mt-6 max-w-lg text-[15px] leading-[1.7] text-white/80 lg:text-base">
                Discover our curated collection of tailored Panjabis and heavyweight
                T-shirts — crafted with honest fabrics and fair prices, delivered across
                Bangladesh.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-6">
                <a
                  href="#collection"
                  className="inline-flex min-h-[46px] items-center gap-2.5 rounded-sm bg-gold-light px-7 py-3 text-sm font-semibold tracking-[0.03em] text-obsidian whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#E2C27A]"
                >
                  <span>Shop Collection</span>
                  <ArrowDownRight className="h-4 w-4 stroke-[2]" aria-hidden="true" />
                </a>

                <a
                  href={BRAND_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 border-b border-white/35 pb-1 text-sm font-medium text-white/90 whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-gold-light hover:text-gold-light"
                >
                  <MessageCircle className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                  <span>Order on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right: Founder appearing as the featured brand model */}
            <figure className="mx-auto w-full max-w-[380px] lg:col-span-5 lg:ml-auto lg:mr-0 lg:max-w-[420px]">
              <div className="relative aspect-[3/4] w-full overflow-hidden border border-gold-light/30 bg-[#141416]">
                <SafeImage
                  src={BRAND_INFO.founderModelImage}
                  alt="FAR'S founder modeling a crisp white Panjabi paired with a textured blue waistcoat"
                  fallbackTone="dark"
                  fallbackTitle="FAR'S"
                  loading="eager"
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-obsidian/55 to-transparent"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between gap-4 text-[11px] tracking-[0.06em] text-white/60">
                <span>Featured Look · Panjabi &amp; Waistcoat</span>
                <span className="text-gold-light">FAR'S Dhaka</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#101012]">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 divide-y divide-white/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-white/10">
          {VALUE_PILLARS.map((pillar) => (
            <div key={pillar.title} className="px-6 py-7 lg:px-8 lg:py-8">
              <div className="flex items-baseline gap-2.5">
                <span className="text-xs font-medium text-gold-light tabular-nums">
                  {pillar.number}
                </span>
                <h2 className="font-sans text-sm font-semibold tracking-[0.01em] text-white">
                  {pillar.title}
                </h2>
              </div>
              <p className="mt-2 text-[13px] leading-[1.6] text-white/65">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
