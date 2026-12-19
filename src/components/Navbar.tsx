import { useState } from 'react';
import { Menu, ShoppingCart, X } from 'lucide-react';
import { BRAND_INFO, ProductCategory } from '../data/catalog';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onJumpCategory: (category: 'All' | ProductCategory) => void;
}

export function Navbar({ cartCount, onOpenCart, onJumpCategory }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleCategoryClick = (category: ProductCategory) => {
    setMobileOpen(false);
    onJumpCategory(category);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-obsidian/95 text-white backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-semibold tracking-[0.16em] text-gold-light whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#E5C982]"
        >
          {BRAND_INFO.name}
        </a>

        {/* Zone 2: 4 concise single-line text links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          <button
            type="button"
            onClick={() => handleCategoryClick('Panjabi')}
            className="relative py-1 text-sm font-medium tracking-[0.02em] text-white/80 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-white after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-gold-light after:transition-all after:duration-200 hover:after:w-full cursor-pointer"
          >
            Panjabis
          </button>
          <button
            type="button"
            onClick={() => handleCategoryClick('T-Shirts')}
            className="relative py-1 text-sm font-medium tracking-[0.02em] text-white/80 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-white after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-gold-light after:transition-all after:duration-200 hover:after:w-full cursor-pointer"
          >
            T-Shirts
          </button>
          <a
            href="#size-guide"
            className="relative py-1 text-sm font-medium tracking-[0.02em] text-white/80 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-white after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-gold-light after:transition-all after:duration-200 hover:after:w-full"
          >
            Size Guide
          </a>
          <a
            href="#contact"
            className="relative py-1 text-sm font-medium tracking-[0.02em] text-white/80 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-white after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-gold-light after:transition-all after:duration-200 hover:after:w-full"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-gold-light/55 bg-transparent px-4 py-2 text-xs font-semibold tracking-[0.06em] text-gold-light whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-gold-light hover:text-obsidian cursor-pointer"
          >
            <ShoppingCart className="h-3.5 w-3.5 stroke-[1.75]" aria-hidden="true" />
            <span className="tabular-nums">Cart ({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-white/80 transition-colors hover:bg-white/10 hover:text-white md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-obsidian px-6 py-4 md:hidden"
        >
          <div className="flex flex-col divide-y divide-white/10">
            <button
              type="button"
              onClick={() => handleCategoryClick('Panjabi')}
              className="flex min-h-[44px] items-center text-left text-sm font-medium text-white/85 transition-colors hover:text-gold-light cursor-pointer"
            >
              Panjabis
            </button>
            <button
              type="button"
              onClick={() => handleCategoryClick('T-Shirts')}
              className="flex min-h-[44px] items-center text-left text-sm font-medium text-white/85 transition-colors hover:text-gold-light cursor-pointer"
            >
              T-Shirts
            </button>
            <a
              href="#size-guide"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center text-sm font-medium text-white/85 transition-colors hover:text-gold-light"
            >
              Size Guide
            </a>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center text-sm font-medium text-white/85 transition-colors hover:text-gold-light"
            >
              Contact
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
