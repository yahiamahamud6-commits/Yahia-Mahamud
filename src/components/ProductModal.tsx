import { useEffect, useState } from 'react';
import { Minus, Plus, Ruler, ShoppingCart, X } from 'lucide-react';
import {
  formatBdt,
  GarmentSize,
  Product,
  SIZE_GUIDE,
} from '../data/catalog';
import { SafeImage } from './SafeImage';

interface ProductModalProps {
  product: Product | null;
  initialColor: string;
  initialSize: GarmentSize;
  onClose: () => void;
  onAddToCart: (
    product: Product,
    size: GarmentSize,
    color: string,
    quantity: number
  ) => void;
  onOrderNow: (
    product: Product,
    size: GarmentSize,
    color: string,
    quantity: number
  ) => void;
}

export function ProductModal({
  product,
  initialColor,
  initialSize,
  onClose,
  onAddToCart,
  onOrderNow,
}: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState<GarmentSize>(initialSize || 'L');
  const [selectedColor, setSelectedColor] = useState<string>(initialColor);
  const [quantity, setQuantity] = useState<number>(1);
  const [showSizing, setShowSizing] = useState<boolean>(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(initialSize || 'L');
      setSelectedColor(initialColor || product.colorways[0].name);
      setQuantity(1);
      setShowSizing(false);
    }
  }, [product, initialColor, initialSize]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [product, onClose]);

  if (!product) return null;

  const sizeRows = SIZE_GUIDE[product.sizeGuideKey];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/70 p-4 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto border border-stone-line bg-alabaster text-ink shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-stone-line bg-white/95 text-ink transition-colors hover:bg-obsidian hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="bg-stone-surface lg:col-span-6">
            <div className="aspect-[4/3] w-full lg:h-full lg:aspect-auto">
              <SafeImage
                src={product.image}
                alt={product.imageAlt}
                fallbackTitle={product.name}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col p-6 sm:p-8 lg:col-span-6">
            <div className="flex items-center gap-2 text-xs text-ink-muted">
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.line}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[11px] tabular-nums">{product.code}</span>
            </div>

            <h2
              id="pdp-title"
              className="mt-2 font-display text-3xl font-semibold leading-tight text-ink"
            >
              {product.name}
            </h2>

            <p className="mt-2 text-xl font-semibold text-ink tabular-nums">
              {formatBdt(product.priceBdt)}
            </p>

            <p className="mt-4 text-sm leading-[1.68] text-ink-muted">
              {product.description}
            </p>

            {/* Color selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-ink">Color</span>
                <span className="text-ink-muted">{selectedColor}</span>
              </div>
              <div className="mt-2.5 flex items-center gap-3">
                {product.colorways.map((swatch) => {
                  const active = swatch.name === selectedColor;
                  return (
                    <button
                      key={swatch.name}
                      type="button"
                      onClick={() => setSelectedColor(swatch.name)}
                      aria-label={`Select color ${swatch.name}`}
                      aria-pressed={active}
                      className={`h-7 w-7 rounded-full border transition-transform cursor-pointer ${
                        active
                          ? 'scale-105 border-obsidian ring-2 ring-gold-dark ring-offset-2 ring-offset-alabaster'
                          : 'border-ink/25 hover:scale-105'
                      }`}
                      style={{ backgroundColor: swatch.hex }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Size selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-ink">Size</span>
                <button
                  type="button"
                  onClick={() => setShowSizing((v) => !v)}
                  className="inline-flex items-center gap-1.5 font-medium text-gold-dark underline-offset-2 hover:underline cursor-pointer"
                >
                  <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{showSizing ? 'Hide Size Chart' : 'View Size Chart'}</span>
                </button>
              </div>
              <div className="mt-2.5 grid grid-cols-4 gap-2">
                {product.sizes.map((size) => {
                  const active = size === selectedSize;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={active}
                      className={`min-h-[42px] rounded-sm border text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'border-obsidian bg-obsidian text-white'
                          : 'border-stone-line bg-white text-ink hover:border-obsidian/60'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {showSizing && (
              <div className="mt-4 overflow-x-auto border border-stone-line bg-white">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-stone-line bg-stone-surface text-ink-muted">
                    <tr>
                      <th className="px-3 py-2 font-semibold">Size</th>
                      <th className="px-3 py-2 font-semibold">Chest</th>
                      <th className="px-3 py-2 font-semibold">Length</th>
                      <th className="px-3 py-2 font-semibold">Shoulder</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-line/70 tabular-nums">
                    {sizeRows.map((row) => (
                      <tr
                        key={row.size}
                        className={row.size === selectedSize ? 'bg-alabaster font-semibold' : ''}
                      >
                        <td className="px-3 py-2">{row.size}</td>
                        <td className="px-3 py-2">{row.chest}</td>
                        <td className="px-3 py-2">{row.length}</td>
                        <td className="px-3 py-2">{row.shoulder}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Quantity + Add to Cart + Order Now */}
            <div className="mt-7 space-y-3">
              <div className="flex items-stretch gap-3">
                <div className="flex items-center border border-stone-line bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="inline-flex h-12 w-10 items-center justify-center text-ink transition-colors hover:bg-stone-surface cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-9 text-center text-sm font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    aria-label="Increase quantity"
                    className="inline-flex h-12 w-10 items-center justify-center text-ink transition-colors hover:bg-stone-surface cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(product, selectedSize, selectedColor, quantity);
                    onClose();
                  }}
                  className="flex flex-1 items-center justify-center gap-2 rounded-sm bg-obsidian px-6 py-3 text-sm font-semibold tracking-[0.03em] text-white transition-colors duration-200 hover:bg-gold-dark cursor-pointer"
                >
                  <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                  <span>
                    Add to Cart ·{' '}
                    <span className="tabular-nums">
                      {formatBdt(product.priceBdt * quantity)}
                    </span>
                  </span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onOrderNow(product, selectedSize, selectedColor, quantity);
                  onClose();
                }}
                className="flex min-h-[44px] w-full items-center justify-center rounded-sm border border-obsidian bg-transparent px-6 py-2.5 text-xs font-semibold tracking-[0.06em] text-obsidian transition-colors hover:bg-obsidian hover:text-white cursor-pointer"
              >
                Order Now (Checkout Directly)
              </button>
            </div>

            <dl className="mt-7 divide-y divide-stone-line/80 border-t border-stone-line text-xs">
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-ink-muted">Fabric</dt>
                <dd className="text-right font-medium text-ink">{product.fabric}</dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-ink-muted">Fit</dt>
                <dd className="text-right font-medium text-ink">{product.fit}</dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-ink-muted">Care</dt>
                <dd className="text-right font-medium text-ink">{product.care}</dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-ink-muted">Payment</dt>
                <dd className="text-right font-medium text-ink">
                  Cash on Delivery, bKash, or Nagad
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
