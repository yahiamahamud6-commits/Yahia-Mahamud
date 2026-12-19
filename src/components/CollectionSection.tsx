import { useState } from 'react';
import { Check, ShoppingCart } from 'lucide-react';
import {
  CATEGORIES,
  formatBdt,
  GarmentSize,
  Product,
  ProductCategory,
  PRODUCTS,
} from '../data/catalog';
import { SafeImage } from './SafeImage';

type SortOption = 'featured' | 'price_asc' | 'price_desc';

interface CollectionSectionProps {
  activeCategory: 'All' | ProductCategory;
  onCategoryChange: (category: 'All' | ProductCategory) => void;
  onSelectProduct: (
    product: Product,
    initialColor: string,
    initialSize: GarmentSize
  ) => void;
  onAddToCart: (
    product: Product,
    size: GarmentSize,
    color: string,
    quantity: number
  ) => void;
}

export function CollectionSection({
  activeCategory,
  onCategoryChange,
  onSelectProduct,
  onAddToCart,
}: CollectionSectionProps) {
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [selectedColors, setSelectedColors] = useState<Record<string, string>>(() =>
    Object.fromEntries(PRODUCTS.map((p) => [p.id, p.colorways[0].name]))
  );
  const [selectedSizes, setSelectedSizes] = useState<Record<string, GarmentSize>>(() =>
    Object.fromEntries(PRODUCTS.map((p) => [p.id, 'L']))
  );
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const sortItems = (list: Product[]) => {
    const copy = [...list];
    if (sortBy === 'price_asc') copy.sort((a, b) => a.priceBdt - b.priceBdt);
    if (sortBy === 'price_desc') copy.sort((a, b) => b.priceBdt - a.priceBdt);
    return copy;
  };

  const panjabiItems = sortItems(PRODUCTS.filter((p) => p.category === 'Panjabi'));
  const teeItems = sortItems(PRODUCTS.filter((p) => p.category === 'T-Shirts'));

  const handleQuickAdd = (product: Product) => {
    const color = selectedColors[product.id] ?? product.colorways[0].name;
    const size = selectedSizes[product.id] ?? 'L';
    onAddToCart(product, size, color, 1);
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1400);
  };

  const renderCard = (product: Product) => {
    const activeColor = selectedColors[product.id] ?? product.colorways[0].name;
    const activeSize = selectedSizes[product.id] ?? 'L';
    const isAdded = justAddedId === product.id;

    return (
      <article
        key={product.id}
        className="group flex flex-col border border-stone-line bg-white transition-transform duration-200 hover:-translate-y-0.5"
      >
        <button
          type="button"
          onClick={() => onSelectProduct(product, activeColor, activeSize)}
          className="relative aspect-[4/3] w-full overflow-hidden bg-stone-surface text-left cursor-pointer"
          aria-label={`View details for ${product.name}`}
        >
          <SafeImage
            src={product.image}
            alt={product.imageAlt}
            fallbackTitle={product.name}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </button>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-center justify-between gap-2 text-[11px] text-ink-muted">
            <span className="truncate tracking-[0.04em]">
              {product.line}
            </span>
            <span className="font-mono text-[10px] text-ink-muted/80 tabular-nums shrink-0">
              {product.code}
            </span>
          </div>

          <h3 className="mt-2 font-display text-[22px] font-semibold leading-snug text-ink">
            <button
              type="button"
              onClick={() => onSelectProduct(product, activeColor, activeSize)}
              className="text-left transition-colors hover:text-gold-dark cursor-pointer"
            >
              {product.name}
            </button>
          </h3>

          <p className="mt-1 text-base font-semibold text-ink tabular-nums">
            {formatBdt(product.priceBdt)}
          </p>

          <p className="mt-2 text-xs leading-[1.6] text-ink-muted line-clamp-2">
            {product.summary}
          </p>

          {/* Inline colorway selector */}
          <div className="mt-4 flex items-center gap-2 border-t border-stone-line/80 pt-3.5">
            {product.colorways.map((swatch) => {
              const selected = swatch.name === activeColor;
              return (
                <button
                  key={swatch.name}
                  type="button"
                  onClick={() =>
                    setSelectedColors((prev) => ({
                      ...prev,
                      [product.id]: swatch.name,
                    }))
                  }
                  aria-label={`Select color ${swatch.name} for ${product.name}`}
                  aria-pressed={selected}
                  title={swatch.name}
                  className={`h-4 w-4 rounded-full border transition-transform duration-150 cursor-pointer ${
                    selected
                      ? 'scale-110 border-obsidian ring-1 ring-gold-dark ring-offset-2 ring-offset-white'
                      : 'border-ink/20 hover:scale-105'
                  }`}
                  style={{ backgroundColor: swatch.hex }}
                />
              );
            })}
            <span className="ml-1 truncate text-[11px] text-ink-muted">
              {activeColor}
            </span>
          </div>

          {/* Inline size picker */}
          <div className="mt-3 grid grid-cols-4 gap-1.5">
            {product.sizes.map((size) => {
              const selected = size === activeSize;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() =>
                    setSelectedSizes((prev) => ({
                      ...prev,
                      [product.id]: size,
                    }))
                  }
                  aria-label={`Select size ${size} for ${product.name}`}
                  aria-pressed={selected}
                  className={`min-h-[34px] rounded-sm border text-[11px] font-semibold transition-colors cursor-pointer ${
                    selected
                      ? 'border-obsidian bg-obsidian text-white'
                      : 'border-stone-line bg-alabaster/60 text-ink hover:border-obsidian/60'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>

          {/* Primary Add to Cart button aligned to baseline */}
          <div className="mt-auto pt-3.5">
            <button
              type="button"
              onClick={() => handleQuickAdd(product)}
              className={`flex min-h-[42px] w-full items-center justify-center gap-2 rounded-sm px-4 py-2 text-xs font-semibold tracking-[0.04em] whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                isAdded
                  ? 'bg-gold-dark text-white'
                  : 'bg-obsidian text-white hover:bg-gold-dark'
              }`}
            >
              {isAdded ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Added to Cart</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add to Cart</span>
                </>
              )}
            </button>
          </div>
        </div>
      </article>
    );
  };

  return (
    <section id="collection" className="bg-alabaster py-20 lg:py-24 scroll-mt-16">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Top filter & sort toolbar */}
        <div className="flex flex-col justify-between gap-6 border-b border-stone-line pb-8 lg:flex-row lg:items-end">
          <div className="max-w-lg">
            <p className="text-xs font-medium tracking-[0.12em] text-gold-dark">
              Shop Online · Panjabi &amp; T-Shirts
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,3.5vw,3rem)] font-medium leading-[1.1] tracking-[-0.01em] text-ink">
              Our Collection
            </h2>
            <p className="mt-2.5 text-sm leading-[1.6] text-ink-muted">
              Select your preferred color and size directly on any piece, then click
              Add to Cart to complete your order with Cash on Delivery, bKash, or Nagad.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
            <div
              role="tablist"
              aria-label="Filter collection by category"
              className="flex items-center gap-1 rounded-sm border border-stone-line bg-stone-surface p-1"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                const count =
                  category === 'All'
                    ? PRODUCTS.length
                    : PRODUCTS.filter((p) => p.category === category).length;
                return (
                  <button
                    key={category}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => onCategoryChange(category)}
                    className={`min-h-[38px] rounded-sm px-4 py-1.5 text-xs font-semibold tracking-[0.03em] whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-obsidian text-white'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {category} <span className="ml-1 opacity-75 tabular-nums">({count})</span>
                  </button>
                );
              })}
            </div>

            <label className="sr-only" htmlFor="catalog-sort">
              Sort products
            </label>
            <select
              id="catalog-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="min-h-[46px] rounded-sm border border-stone-line bg-white px-3.5 py-2 text-xs font-semibold text-ink focus:border-obsidian cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Panjabi Row */}
        {(activeCategory === 'All' || activeCategory === 'Panjabi') && (
          <div id="panjabi" className="mt-12 scroll-mt-24">
            <div className="mb-6 flex items-baseline justify-between gap-4">
              <div>
                <h3 className="font-display text-3xl font-medium text-ink">
                  Panjabi Collection
                </h3>
                <p className="mt-1 text-xs text-ink-muted">
                  Egyptian cotton, textured linen, woven jacquard, and silk-cotton finishes.
                </p>
              </div>
              <span className="text-xs font-medium text-ink-muted tabular-nums shrink-0">
                {panjabiItems.length} styles
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {panjabiItems.map(renderCard)}
            </div>
          </div>
        )}

        {/* T-Shirt Row */}
        {(activeCategory === 'All' || activeCategory === 'T-Shirts') && (
          <div
            id="tshirts"
            className={`scroll-mt-24 ${
              activeCategory === 'All'
                ? 'mt-16 border-t border-stone-line pt-14'
                : 'mt-12'
            }`}
          >
            <div className="mb-6 flex items-baseline justify-between gap-4">
              <div>
                <h3 className="font-display text-3xl font-medium text-ink">
                  T-Shirt Collection
                </h3>
                <p className="mt-1 text-xs text-ink-muted">
                  Heavyweight 220–240 GSM crew necks, drop-shoulder fits, and knit pique polos.
                </p>
              </div>
              <span className="text-xs font-medium text-ink-muted tabular-nums shrink-0">
                {teeItems.length} styles
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {teeItems.map(renderCard)}
            </div>
          </div>
        )}

        <p className="mt-10 text-xs text-ink-muted">
          Free delivery across Bangladesh on orders of{' '}
          <span className="font-semibold text-ink tabular-nums">৳3,500</span> or more.
          Representative catalog items — confirm live stock availability upon order.
        </p>
      </div>
    </section>
  );
}
