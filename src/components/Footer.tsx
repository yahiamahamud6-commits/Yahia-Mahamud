import { BRAND_INFO } from '../data/catalog';
import { SafeImage } from './SafeImage';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-obsidian text-white">
      <div className="mx-auto max-w-[1280px] px-6 py-14 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-4">
              <SafeImage
                src={BRAND_INFO.logoImage}
                alt="FAR'S crest emblem"
                fallbackTone="dark"
                fallbackTitle="FAR'S"
                className="h-12 w-12 rounded-full border border-gold-light/30 object-cover"
              />
              <div>
                <p className="font-display text-2xl font-semibold tracking-[0.14em] text-gold-light">
                  {BRAND_INFO.name}
                </p>
                <p className="text-xs tracking-[0.08em] text-white/60">
                  {BRAND_INFO.tagline}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-xs leading-[1.7] text-white/65">
              Modern menswear from {BRAND_INFO.location}. Quality fabrics, dependable
              tailoring, and fair pricing across Panjabis and T-Shirts.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.08em] text-white/90">
              Navigate
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-white/65">
              <li>
                <a href="#panjabi" className="transition-colors hover:text-gold-light">
                  Panjabi Collection
                </a>
              </li>
              <li>
                <a href="#tshirts" className="transition-colors hover:text-gold-light">
                  T-Shirt Collection
                </a>
              </li>
              <li>
                <a href="#story" className="transition-colors hover:text-gold-light">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#size-guide" className="transition-colors hover:text-gold-light">
                  Size Guide
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-gold-light">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-sans text-xs font-semibold tracking-[0.08em] text-white/90">
              Contact
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-white/65">
              <li>{BRAND_INFO.location}</li>
              <li>
                <a
                  href={`tel:+${BRAND_INFO.phoneRaw}`}
                  className="tabular-nums transition-colors hover:text-gold-light"
                >
                  {BRAND_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="transition-colors hover:text-gold-light"
                >
                  {BRAND_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-4 pt-1">
                <a
                  href={BRAND_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b border-white/25 pb-0.5 text-white/80 transition-colors hover:border-gold-light hover:text-gold-light"
                >
                  Facebook
                </a>
                <a
                  href={BRAND_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b border-white/25 pb-0.5 text-white/80 transition-colors hover:border-gold-light hover:text-gold-light"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} {BRAND_INFO.name}. All rights reserved.</p>
          <p>Cash on Delivery across Bangladesh · North Badda, Dhaka</p>
        </div>
      </div>
    </footer>
  );
}
