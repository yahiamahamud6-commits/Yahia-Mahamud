/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { CartDrawer, CartDrawerStep } from './components/CartDrawer';
import { CollectionSection } from './components/CollectionSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProductModal } from './components/ProductModal';
import { SizeAndContactSection } from './components/SizeAndContactSection';
import { StorySection } from './components/StorySection';
import {
  CartItem,
  GarmentSize,
  OrderRecord,
  Product,
  ProductCategory,
} from './data/catalog';

const CART_STORAGE_KEY = 'fars_dhaka_cart_v2';
const ORDERS_STORAGE_KEY = 'fars_dhaka_orders_v2';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [orderHistory, setOrderHistory] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as OrderRecord[]) : [];
    } catch {
      return [];
    }
  });

  const [activeCategory, setActiveCategory] = useState<'All' | ProductCategory>('All');
  const [cartOpen, setCartOpen] = useState(false);
  const [cartInitialStep, setCartInitialStep] = useState<CartDrawerStep>('cart');
  const [activeProduct, setActiveProduct] = useState<{
    product: Product;
    initialColor: string;
    initialSize: GarmentSize;
  } | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(id);
  }, [toast]);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const addItemToCartState = (
    product: Product,
    size: GarmentSize,
    color: string,
    quantity: number
  ) => {
    const key = `${product.id}__${size}__${color}`;
    setCartItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: Math.min(20, i.quantity + quantity) } : i
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          category: product.category,
          priceBdt: product.priceBdt,
          size,
          color,
          quantity,
          image: product.image,
        },
      ];
    });
  };

  const handleAddToCart = (
    product: Product,
    size: GarmentSize,
    color: string,
    quantity: number
  ) => {
    addItemToCartState(product, size, color, quantity);
    setToast(`Added ${product.name} (${color}, ${size}) to cart`);
  };

  const handleOrderNow = (
    product: Product,
    size: GarmentSize,
    color: string,
    quantity: number
  ) => {
    addItemToCartState(product, size, color, quantity);
    setCartInitialStep('checkout');
    setCartOpen(true);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handlePlaceOrder = (order: OrderRecord) => {
    setOrderHistory((prev) => {
      const next = [order, ...prev].slice(0, 15);
      try {
        localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
    setCartItems([]);
  };

  const handleJumpCategory = (category: 'All' | ProductCategory) => {
    setActiveCategory(category);
    window.setTimeout(() => {
      const targetId =
        category === 'Panjabi'
          ? 'panjabi'
          : category === 'T-Shirts'
          ? 'tshirts'
          : 'collection';
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
    }, 30);
  };

  return (
    <div className="min-h-screen bg-alabaster text-ink">
      <Navbar
        cartCount={cartCount}
        onOpenCart={() => {
          setCartInitialStep('cart');
          setCartOpen(true);
        }}
        onJumpCategory={handleJumpCategory}
      />

      <main>
        <Hero />
        <CollectionSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onSelectProduct={(product, initialColor, initialSize) =>
            setActiveProduct({ product, initialColor, initialSize })
          }
          onAddToCart={handleAddToCart}
        />
        <StorySection />
        <SizeAndContactSection />
      </main>

      <Footer />

      <ProductModal
        product={activeProduct?.product ?? null}
        initialColor={activeProduct?.initialColor ?? ''}
        initialSize={activeProduct?.initialSize ?? 'L'}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
        onOrderNow={handleOrderNow}
      />

      <CartDrawer
        open={cartOpen}
        initialStep={cartInitialStep}
        items={cartItems}
        orderHistory={orderHistory}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onPlaceOrder={handlePlaceOrder}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex max-w-md items-center gap-3 border border-white/15 bg-obsidian px-5 py-3.5 text-xs font-medium text-white shadow-xl"
        >
          <Check className="h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
          <span className="flex-1">{toast}</span>
          <button
            type="button"
            onClick={() => {
              setToast(null);
              setCartInitialStep('cart');
              setCartOpen(true);
            }}
            className="border-b border-gold-light/60 pb-0.5 font-semibold text-gold-light whitespace-nowrap shrink-0 hover:text-white cursor-pointer"
          >
            View Cart
          </button>
        </div>
      )}
    </div>
  );
}
