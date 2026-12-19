import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  MessageCircle,
  Minus,
  Plus,
  ShoppingCart,
  Trash2,
  X,
} from 'lucide-react';
import {
  BRAND_INFO,
  buildWhatsAppOrderUrl,
  CartItem,
  DELIVERY_FEE_INSIDE_DHAKA,
  DELIVERY_FEE_OUTSIDE_DHAKA,
  formatBdt,
  FREE_DELIVERY_THRESHOLD,
  OrderRecord,
  PAYMENT_LABELS,
  PaymentMethod,
} from '../data/catalog';
import { SafeImage } from './SafeImage';

export type CartDrawerStep = 'cart' | 'checkout' | 'confirmed';

interface CartDrawerProps {
  open: boolean;
  initialStep: CartDrawerStep;
  items: CartItem[];
  orderHistory: OrderRecord[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onPlaceOrder: (order: OrderRecord) => void;
}

export function CartDrawer({
  open,
  initialStep,
  items,
  orderHistory,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
}: CartDrawerProps) {
  const [step, setStep] = useState<CartDrawerStep>(initialStep);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [deliveryZone, setDeliveryZone] = useState<'inside_dhaka' | 'outside_dhaka'>(
    'inside_dhaka'
  );
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [trxId, setTrxId] = useState('');
  const [note, setNote] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (open) {
      if (initialStep === 'checkout' && items.length > 0) {
        setStep('checkout');
      } else {
        setStep('cart');
      }
      setFormError('');
    }
  }, [open, initialStep, items.length]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.priceBdt * item.quantity, 0);
  const qualifiesFree = subtotal >= FREE_DELIVERY_THRESHOLD;
  const deliveryFee =
    items.length === 0 || qualifiesFree
      ? 0
      : deliveryZone === 'inside_dhaka'
      ? DELIVERY_FEE_INSIDE_DHAKA
      : DELIVERY_FEE_OUTSIDE_DHAKA;
  const total = subtotal + deliveryFee;
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = customerName.trim();
    const cleanPhone = phone.replace(/[\s-]/g, '');
    const cleanAddress = address.trim();
    const cleanTrx = trxId.trim();

    if (cleanName.length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!/^(?:\+?88)?01[3-9]\d{8}$/.test(cleanPhone)) {
      setFormError('Enter a valid Bangladesh mobile number (e.g. 01712345678).');
      return;
    }
    if (cleanAddress.length < 8) {
      setFormError('Please enter your full delivery address (area, road, house).');
      return;
    }
    if (paymentMethod !== 'cod' && cleanTrx.length < 4) {
      setFormError(
        `Please enter your ${PAYMENT_LABELS[paymentMethod]} Transaction ID to verify payment.`
      );
      return;
    }

    const orderNumber = `FRS-${Math.floor(1000 + Math.random() * 9000)}`;
    const record: OrderRecord = {
      orderNumber,
      createdAt: new Date().toLocaleString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      customerName: cleanName,
      phone: phone.trim(),
      address: cleanAddress,
      deliveryZone,
      deliveryFee,
      paymentMethod,
      trxId: paymentMethod === 'cod' ? undefined : cleanTrx,
      subtotal,
      total,
      note: note.trim(),
      items: [...items],
    };

    setFormError('');
    setConfirmedOrder(record);
    setStep('confirmed');
    onPlaceOrder(record);
    setCustomerName('');
    setPhone('');
    setAddress('');
    setTrxId('');
    setNote('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-obsidian/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart and order checkout"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l border-stone-line bg-alabaster text-ink shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-line bg-white px-6 py-4">
          <div className="flex items-center gap-3">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label="Back to cart"
                className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-ink-muted hover:bg-stone-surface hover:text-ink cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <h2 className="font-display text-2xl font-semibold text-ink">
              {step === 'cart'
                ? 'Your Cart'
                : step === 'checkout'
                ? 'Place Order'
                : 'Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm text-ink-muted transition-colors hover:bg-stone-surface hover:text-ink cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {step === 'confirmed' && confirmedOrder ? (
            <div className="space-y-6">
              <div className="border border-stone-line bg-white p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-obsidian text-gold-light">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-4 text-xs font-medium tracking-[0.08em] text-gold-dark">
                  Order Ref · {confirmedOrder.orderNumber}
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-ink">
                  Thank you, {confirmedOrder.customerName}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                  Your order summary is saved on this device. Send it to FAR'S on WhatsApp
                  below so our Dhaka team can confirm stock and dispatch your parcel.
                </p>

                <dl className="mt-5 divide-y divide-stone-line/80 border-t border-stone-line text-xs">
                  <div className="flex justify-between gap-4 py-2.5">
                    <dt className="text-ink-muted">Date</dt>
                    <dd className="text-right font-medium text-ink tabular-nums">
                      {confirmedOrder.createdAt}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2.5">
                    <dt className="text-ink-muted">Phone</dt>
                    <dd className="text-right font-medium text-ink tabular-nums">
                      {confirmedOrder.phone}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2.5">
                    <dt className="text-ink-muted">Payment</dt>
                    <dd className="text-right font-medium text-ink">
                      {PAYMENT_LABELS[confirmedOrder.paymentMethod]}
                      {confirmedOrder.trxId ? ` · ${confirmedOrder.trxId}` : ''}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2.5">
                    <dt className="text-ink-muted">Delivery</dt>
                    <dd className="text-right font-medium text-ink">
                      {confirmedOrder.deliveryZone === 'inside_dhaka'
                        ? 'Inside Dhaka'
                        : 'Outside Dhaka'}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2.5">
                    <dt className="text-ink-muted">Address</dt>
                    <dd className="max-w-[200px] text-right font-medium text-ink">
                      {confirmedOrder.address}
                    </dd>
                  </div>
                </dl>

                <div className="mt-4 border-t border-stone-line pt-4">
                  <ul className="space-y-2 text-xs">
                    {confirmedOrder.items.map((item) => (
                      <li key={item.key} className="flex justify-between gap-3">
                        <span className="text-ink-muted">
                          {item.name} ({item.color}, {item.size}) × {item.quantity}
                        </span>
                        <span className="font-semibold text-ink tabular-nums shrink-0">
                          {formatBdt(item.priceBdt * item.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex justify-between border-t border-stone-line pt-3 text-sm font-semibold text-ink">
                    <span>Total Amount</span>
                    <span className="tabular-nums">{formatBdt(confirmedOrder.total)}</span>
                  </div>
                </div>
              </div>

              <a
                href={buildWhatsAppOrderUrl(confirmedOrder)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-obsidian px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-gold-dark"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Confirm Order on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  setStep('cart');
                  onClose();
                }}
                className="flex min-h-[44px] w-full items-center justify-center rounded-sm border border-stone-line bg-white px-6 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-obsidian cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : step === 'checkout' ? (
            <form
              id="place-order-form"
              onSubmit={handleCheckoutSubmit}
              noValidate
              className="space-y-5"
            >
              <p className="text-xs leading-relaxed text-ink-muted">
                Complete your delivery details below to place your order directly with FAR'S.
              </p>

              <div>
                <label
                  htmlFor="order-name"
                  className="block text-xs font-semibold text-ink"
                >
                  Full Name
                </label>
                <input
                  id="order-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Tanvir Hasan"
                  className="mt-1.5 w-full rounded-sm border border-stone-line bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-obsidian"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="order-phone"
                  className="block text-xs font-semibold text-ink"
                >
                  Mobile Number
                </label>
                <input
                  id="order-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className="mt-1.5 w-full rounded-sm border border-stone-line bg-white px-3.5 py-2.5 text-sm text-ink tabular-nums placeholder:text-ink-muted/60 focus:border-obsidian"
                  required
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-ink">
                  Delivery Zone
                </span>
                <div className="mt-1.5 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setDeliveryZone('inside_dhaka')}
                    aria-pressed={deliveryZone === 'inside_dhaka'}
                    className={`min-h-[42px] rounded-sm border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      deliveryZone === 'inside_dhaka'
                        ? 'border-obsidian bg-obsidian text-white'
                        : 'border-stone-line bg-white text-ink hover:border-obsidian/50'
                    }`}
                  >
                    Inside Dhaka ({qualifiesFree ? 'Free' : `৳${DELIVERY_FEE_INSIDE_DHAKA}`})
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryZone('outside_dhaka')}
                    aria-pressed={deliveryZone === 'outside_dhaka'}
                    className={`min-h-[42px] rounded-sm border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      deliveryZone === 'outside_dhaka'
                        ? 'border-obsidian bg-obsidian text-white'
                        : 'border-stone-line bg-white text-ink hover:border-obsidian/50'
                    }`}
                  >
                    Outside Dhaka ({qualifiesFree ? 'Free' : `৳${DELIVERY_FEE_OUTSIDE_DHAKA}`})
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="order-address"
                  className="block text-xs font-semibold text-ink"
                >
                  Full Delivery Address
                </label>
                <textarea
                  id="order-address"
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House / Flat, Road, Area, District"
                  className="mt-1.5 w-full resize-none rounded-sm border border-stone-line bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-obsidian"
                  required
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-ink">
                  Payment Method
                </span>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {(
                    [
                      ['cod', 'Cash on Delivery'],
                      ['bkash', 'bKash'],
                      ['nagad', 'Nagad'],
                    ] as Array<[PaymentMethod, string]>
                  ).map(([method, label]) => {
                    const active = paymentMethod === method;
                    return (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        aria-pressed={active}
                        className={`min-h-[42px] rounded-sm border px-2 py-2 text-[11px] font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'border-obsidian bg-obsidian text-white'
                            : 'border-stone-line bg-white text-ink hover:border-obsidian/50'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>

                {paymentMethod !== 'cod' && (
                  <div className="mt-3 border border-stone-line bg-white p-3.5 text-xs">
                    <p className="leading-relaxed text-ink-muted">
                      Send{' '}
                      <strong className="text-ink tabular-nums">
                        {formatBdt(total)}
                      </strong>{' '}
                      via {PAYMENT_LABELS[paymentMethod]} to{' '}
                      <strong className="text-ink tabular-nums">
                        {BRAND_INFO.mobilePayNumber}
                      </strong>
                      , then enter the Transaction ID below.
                    </p>
                    <input
                      type="text"
                      value={trxId}
                      onChange={(e) => setTrxId(e.target.value)}
                      placeholder="Enter Transaction ID (e.g. BL72A9X4K1)"
                      aria-label="Transaction ID"
                      className="mt-2.5 w-full rounded-sm border border-stone-line bg-alabaster/50 px-3 py-2 text-xs text-ink placeholder:text-ink-muted/60 focus:border-obsidian focus:bg-white"
                      required
                    />
                  </div>
                )}
              </div>

              <div>
                <label
                  htmlFor="order-note"
                  className="block text-xs font-semibold text-ink"
                >
                  Note <span className="font-normal text-ink-muted">(Optional)</span>
                </label>
                <input
                  id="order-note"
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Preferred delivery time or fit note"
                  className="mt-1.5 w-full rounded-sm border border-stone-line bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-obsidian"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs font-medium text-[#9B2C2C]">
                  {formError}
                </p>
              )}
            </form>
          ) : items.length === 0 ? (
            <div className="space-y-8 py-6">
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <ShoppingCart
                  className="h-9 w-9 stroke-[1.25] text-ink-muted/60"
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-display text-2xl font-medium text-ink">
                  Your cart is empty
                </h3>
                <p className="mt-2 max-w-xs text-sm text-ink-muted">
                  Browse our Panjabi and T-Shirt collections and click Add to Cart to start
                  an order.
                </p>
              </div>

              {orderHistory.length > 0 && (
                <div className="border-t border-stone-line pt-6">
                  <h4 className="text-xs font-semibold tracking-[0.06em] text-ink-muted">
                    Recent Orders on This Device
                  </h4>
                  <ul className="mt-3 divide-y divide-stone-line border border-stone-line bg-white">
                    {orderHistory.slice(0, 5).map((ord) => (
                      <li key={ord.orderNumber} className="p-4">
                        <button
                          type="button"
                          onClick={() => {
                            setConfirmedOrder(ord);
                            setStep('confirmed');
                          }}
                          className="flex w-full items-center justify-between gap-3 text-left cursor-pointer"
                        >
                          <div>
                            <p className="text-xs font-semibold text-ink tabular-nums">
                              {ord.orderNumber}
                            </p>
                            <p className="mt-0.5 text-[11px] text-ink-muted">
                              {ord.createdAt} · {ord.items.length} item
                              {ord.items.length === 1 ? '' : 's'}
                            </p>
                          </div>
                          <span className="text-xs font-semibold text-gold-dark tabular-nums">
                            {formatBdt(ord.total)}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              {/* Free delivery progress */}
              <div className="border border-stone-line bg-white px-4 py-3 text-xs">
                {qualifiesFree ? (
                  <p className="font-medium text-ink">
                    Your order qualifies for free delivery across Bangladesh.
                  </p>
                ) : (
                  <p className="text-ink-muted">
                    Add{' '}
                    <span className="font-semibold text-ink tabular-nums">
                      {formatBdt(remainingForFree)}
                    </span>{' '}
                    more for free nationwide delivery.
                  </p>
                )}
                <div className="mt-2 h-1 w-full overflow-hidden bg-stone-surface">
                  <div
                    className="h-full bg-gold-dark transition-all duration-300"
                    style={{
                      width: `${Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100)}%`,
                    }}
                  />
                </div>
              </div>

              <ul className="divide-y divide-stone-line">
                {items.map((item) => (
                  <li key={item.key} className="flex gap-4 py-5 first:pt-0">
                    <div className="h-20 w-24 shrink-0 overflow-hidden bg-stone-surface">
                      <SafeImage
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="truncate font-display text-lg font-semibold leading-tight text-ink">
                          {item.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Remove ${item.name}`}
                          className="text-ink-muted transition-colors hover:text-[#9B2C2C] cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="mt-1 text-xs text-ink-muted">
                        {item.color} <span aria-hidden="true">·</span> Size {item.size}
                      </p>
                      <div className="mt-auto flex items-center justify-between pt-3">
                        <div className="inline-flex items-center border border-stone-line bg-white">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            aria-label="Decrease quantity"
                            className="inline-flex h-8 w-8 items-center justify-center text-ink hover:bg-stone-surface cursor-pointer"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            aria-label="Increase quantity"
                            className="inline-flex h-8 w-8 items-center justify-center text-ink hover:bg-stone-surface cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold text-ink tabular-nums">
                          {formatBdt(item.priceBdt * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Sticky Drawer Footer */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="border-t border-stone-line bg-white px-6 py-5">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-ink-muted">
                <span>Subtotal</span>
                <span className="font-medium text-ink tabular-nums">
                  {formatBdt(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-ink-muted">
                <span>
                  Delivery ({deliveryZone === 'inside_dhaka' ? 'Inside Dhaka' : 'Outside Dhaka'})
                </span>
                <span className="font-medium text-ink tabular-nums">
                  {deliveryFee === 0 ? 'Free' : formatBdt(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-stone-line pt-2.5 text-sm font-semibold text-ink">
                <span>Total</span>
                <span className="tabular-nums">{formatBdt(total)}</span>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="mt-4 flex min-h-[46px] w-full items-center justify-center rounded-sm bg-obsidian px-6 py-3 text-sm font-semibold tracking-[0.03em] text-white transition-colors hover:bg-gold-dark cursor-pointer"
              >
                Proceed to Order
              </button>
            ) : (
              <button
                type="submit"
                form="place-order-form"
                className="mt-4 flex min-h-[46px] w-full items-center justify-center rounded-sm bg-obsidian px-6 py-3 text-sm font-semibold tracking-[0.03em] text-white transition-colors hover:bg-gold-dark cursor-pointer"
              >
                Place Order · <span className="ml-1 tabular-nums">{formatBdt(total)}</span>
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
