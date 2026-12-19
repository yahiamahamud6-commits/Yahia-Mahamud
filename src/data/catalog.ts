export type ProductCategory = 'Panjabi' | 'T-Shirts';
export type SizeGuideKey = 'Panjabi' | 'T-Shirts' | 'Polo Tees';
export type GarmentSize = 'M' | 'L' | 'XL' | 'XXL';
export type PaymentMethod = 'cod' | 'bkash' | 'nagad';

export interface ProductColorway {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  code: string;
  name: string;
  category: ProductCategory;
  line: string;
  sizeGuideKey: SizeGuideKey;
  priceBdt: number;
  image: string;
  imageAlt: string;
  summary: string;
  description: string;
  fabric: string;
  fit: string;
  care: string;
  origin: string;
  colorways: ProductColorway[];
  sizes: GarmentSize[];
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  category: ProductCategory;
  priceBdt: number;
  size: GarmentSize;
  color: string;
  quantity: number;
  image: string;
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  phone: string;
  address: string;
  deliveryZone: 'inside_dhaka' | 'outside_dhaka';
  deliveryFee: number;
  paymentMethod: PaymentMethod;
  trxId?: string;
  subtotal: number;
  total: number;
  note?: string;
  items: CartItem[];
}

export interface SizeRow {
  size: GarmentSize;
  chest: string;
  length: string;
  shoulder: string;
  sleeve: string;
}

export const BRAND_INFO = {
  name: "FAR'S",
  tagline: 'Wear Confidence',
  location: 'North Badda, Dhaka, Bangladesh',
  phoneDisplay: '+880 1973-649199',
  phoneRaw: '8801973649199',
  mobilePayNumber: '01973-649199',
  email: 'farscollectionbd@gmail.com',
  hours: 'Open daily · Always available',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61591903469728',
  whatsappUrl: 'https://wa.me/8801973649199',
  logoImage: '/assets/aistudio/ChatGPT_Image_Jul_13__2026__02_28_35_AM_291c777e.png',
  founderModelImage: '/assets/aistudio/received_231754926385663_d367ac83.jpeg',
  heroImage: '/src/assets/images/hero_fars_editorial_1797716785234.jpg',
  storyPosterImage: '/assets/aistudio/ChatGPT_Image_Aug_7__2026__04_12_09_AM_bde3f577.png',
  personalityPosterImage: '/assets/aistudio/ChatGPT_Image_Jul_20__2026__04_06_15_AM_1807ca47.png',
  pollPosterImage: '/assets/aistudio/ChatGPT_Image_Aug_7__2026__04_05_01_AM_31f0f096.png',
  packagingBoxImage: '/assets/aistudio/ChatGPT_Image_Aug_20__2026__03_36_32_AM_efb59db7.png',
  packagingBagImage: '/assets/aistudio/ChatGPT_Image_Aug_20__2026__02_31_11_AM_92d075d8.png',
  whatsappBannerImage: '/assets/aistudio/ChatGPT_Image_Aug_8__2026__04_39_19_AM_f2ffd158.png',
  foldedStackImage: '/assets/aistudio/_Pngtree_organized_stack_of_folded_clothes_19120573_e457bdd1.png',
  storyImage: '/src/assets/images/story_tailoring_fabric_1797716783453.jpg',
};

export const CATEGORIES: Array<'All' | ProductCategory> = [
  'All',
  'Panjabi',
  'T-Shirts',
];

export const FREE_DELIVERY_THRESHOLD = 3500;
export const DELIVERY_FEE_INSIDE_DHAKA = 60;
export const DELIVERY_FEE_OUTSIDE_DHAKA = 120;

export const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  cod: 'Cash on Delivery',
  bkash: 'bKash Send Money',
  nagad: 'Nagad Send Money',
};

export const PRODUCTS: Product[] = [
  // ---- PANJABI COLLECTION (4 Distinct Pieces) ----
  {
    id: 'ivory-heritage-panjabi',
    code: 'FRS-PNJ-01',
    name: 'Ivory Tonal Panjabi',
    category: 'Panjabi',
    line: 'Heritage Line',
    sizeGuideKey: 'Panjabi',
    priceBdt: 1850,
    image: '/src/assets/images/product_panjabi_ivory_1797716783204.jpg',
    imageAlt:
      'Ivory Egyptian cotton Panjabi with tonal band-collar embroidery displayed on a charcoal hanger',
    summary: 'Breathable cotton weave with restrained tonal collar and placket embroidery.',
    description:
      'Cut for effortless drape through humid Dhaka afternoons and Friday gatherings alike. Tailored from long-staple cotton with delicate tonal threadwork along the band collar, front placket, and sleeve cuffs.',
    fabric: '100% Long-Staple Egyptian Cotton · 140 GSM',
    fit: 'Regular Tailored Fit',
    care: 'Gentle cold wash, shade dry, warm iron on reverse',
    origin: 'Designed & Finished in Dhaka',
    colorways: [
      { name: 'Warm Ivory', hex: '#EDE8DC' },
      { name: 'Pearl Sand', hex: '#D8CEBC' },
      { name: 'Soft Ash', hex: '#B9B5AC' },
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
  },
  {
    id: 'midnight-linen-panjabi',
    code: 'FRS-PNJ-02',
    name: 'Midnight Linen Panjabi',
    category: 'Panjabi',
    line: 'Evening Tailoring',
    sizeGuideKey: 'Panjabi',
    priceBdt: 2150,
    image: '/src/assets/images/product_panjabi_navy_1797717250603.jpg',
    imageAlt:
      'Deep midnight navy cotton-linen Panjabi with antique gold collar and cuff trim on a black hanger',
    summary: 'Textured cotton-linen blend finished with subtle antique gold neckline trim.',
    description:
      'An understated evening staple balancing structured drape with natural breathability. Features a concealed front placket and fine antique-gold stitching on the mandarin collar and cuffed sleeves.',
    fabric: 'Cotton-Linen Blend · 155 GSM',
    fit: 'Modern Tailored Fit',
    care: 'Cold hand wash separately, hang dry in shade',
    origin: 'Designed & Finished in Dhaka',
    colorways: [
      { name: 'Midnight Navy', hex: '#1B2538' },
      { name: 'Deep Slate', hex: '#343D4B' },
      { name: 'Charcoal Ink', hex: '#26272B' },
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
  },
  {
    id: 'forest-jacquard-panjabi',
    code: 'FRS-PNJ-03',
    name: 'Forest Jacquard Panjabi',
    category: 'Panjabi',
    line: 'Festive Edit',
    sizeGuideKey: 'Panjabi',
    priceBdt: 2290,
    image: '/src/assets/images/product_panjabi_emerald_1797717250337.jpg',
    imageAlt:
      'Deep forest emerald jacquard cotton Panjabi with tonal embroidered placket on a charcoal hanger',
    summary: 'Rich emerald jacquard weave with full tonal placket and band-collar threadwork.',
    description:
      'Designed for Eid, weddings, and celebratory evenings without loud embellishment. The woven jacquard cotton catches soft light cleanly while matching tonal embroidery lends quiet depth down the front placket.',
    fabric: 'Woven Jacquard Cotton · 160 GSM',
    fit: 'Regular Classic Fit',
    care: 'Dry clean recommended or gentle cold wash',
    origin: 'Designed & Finished in Dhaka',
    colorways: [
      { name: 'Forest Emerald', hex: '#1D4735' },
      { name: 'Deep Bottle', hex: '#16332A' },
      { name: 'Olive Bark', hex: '#4B5240' },
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
  },
  {
    id: 'noir-silk-cotton-panjabi',
    code: 'FRS-PNJ-04',
    name: 'Noir Silk-Cotton Panjabi',
    category: 'Panjabi',
    line: 'Signature Noir',
    sizeGuideKey: 'Panjabi',
    priceBdt: 2450,
    image: '/src/assets/images/product_panjabi_black_1797717252425.jpg',
    imageAlt:
      'Jet-black silk-cotton blend Panjabi with matte black buttons and geometric tonal collar embroidery',
    summary: 'Refined jet-black silk-cotton blend with geometric tonal collar embroidery.',
    description:
      'Tailored for evening occasions where sharp minimalism stands out. Combines a smooth soft sheen from silk-cotton with matte black buttons, twin side pockets, and crisp geometric collar detailing.',
    fabric: 'Silk-Cotton Blend · 150 GSM',
    fit: 'Structured Tailored Fit',
    care: 'Cold gentle wash inside out, steam iron lightly',
    origin: 'Designed & Finished in Dhaka',
    colorways: [
      { name: 'Jet Black', hex: '#151517' },
      { name: 'Obsidian Grey', hex: '#2F3033' },
      { name: 'Midnight Navy', hex: '#1C2331' },
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
  },

  // ---- T-SHIRT COLLECTION (4 Distinct Pieces) ----
  {
    id: 'essential-heavy-tee',
    code: 'FRS-TEE-01',
    name: 'Obsidian Heavy Crew Tee',
    category: 'T-Shirts',
    line: 'Core Essentials',
    sizeGuideKey: 'T-Shirts',
    priceBdt: 690,
    image: '/src/assets/images/product_tee_black_1797716784998.jpg',
    imageAlt:
      'Pitch-black heavyweight combed cotton crew-neck t-shirt neatly folded on a travertine stone surface',
    summary: 'Dense 220 GSM combed cotton jersey with a high-recovery ribbed collar.',
    description:
      'Built to replace thin everyday tees that twist or lose shape after two washes. Knit from dense combed cotton with a bound neck rib and balanced shoulder line for a confident solo silhouette.',
    fabric: '100% Combed Cotton Jersey · 220 GSM',
    fit: 'Regular Structured Fit',
    care: 'Wash inside out in cold water, do not bleach',
    origin: 'Designed & Finished in Dhaka',
    colorways: [
      { name: 'Obsidian Black', hex: '#151516' },
      { name: 'Charcoal Slate', hex: '#3D3E42' },
      { name: 'Deep Navy', hex: '#1A2436' },
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
  },
  {
    id: 'chalk-essential-tee',
    code: 'FRS-TEE-02',
    name: 'Chalk Essential Crew Tee',
    category: 'T-Shirts',
    line: 'Core Essentials',
    sizeGuideKey: 'T-Shirts',
    priceBdt: 690,
    image: '/src/assets/images/product_tee_white_1797717250245.jpg',
    imageAlt:
      'Crisp chalk-white heavyweight combed cotton crew-neck t-shirt folded on a light travertine slab',
    summary: 'Opaque chalk-white cotton tee designed for solo wear or crisp layering.',
    description:
      'Substantial enough to never look sheer, yet breathable for daily Bangladesh heat. Finished with a thick structured crew collar and twin-needle hem stitching that holds clean lines wash after wash.',
    fabric: '100% Combed Cotton Jersey · 220 GSM',
    fit: 'Regular Structured Fit',
    care: 'Wash with light colors in cold water, shade dry',
    origin: 'Designed & Finished in Dhaka',
    colorways: [
      { name: 'Chalk White', hex: '#F3F1EC' },
      { name: 'Warm Cream', hex: '#E6E0D3' },
      { name: 'Stone Grey', hex: '#9A978F' },
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
  },
  {
    id: 'sage-drop-shoulder-tee',
    code: 'FRS-TEE-03',
    name: 'Sage Drop-Shoulder Tee',
    category: 'T-Shirts',
    line: 'Relaxed Studio',
    sizeGuideKey: 'T-Shirts',
    priceBdt: 790,
    image: '/src/assets/images/product_tee_olive_1797717251236.jpg',
    imageAlt:
      'Muted sage-olive heavyweight drop-shoulder cotton t-shirt draped on a travertine plinth',
    summary: 'Relaxed drop-shoulder silhouette garment-washed for a soft matte drape.',
    description:
      'Cut slightly wider across the chest and shoulders for an effortless contemporary profile. Crafted from breathable 240 GSM cotton with subtle tonal cover-stitching and a matte sage finish.',
    fabric: '100% Heavy Cotton Jersey · 240 GSM',
    fit: 'Relaxed Drop-Shoulder Fit',
    care: 'Cold gentle wash inside out, reshape flat to dry',
    origin: 'Designed & Finished in Dhaka',
    colorways: [
      { name: 'Sage Olive', hex: '#6A715F' },
      { name: 'Washed Stone', hex: '#8F8A80' },
      { name: 'Earth Charcoal', hex: '#3B3A37' },
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
  },
  {
    id: 'midnight-pique-polo-tee',
    code: 'FRS-TEE-04',
    name: 'Midnight Pique Polo Tee',
    category: 'T-Shirts',
    line: 'Smart Casual',
    sizeGuideKey: 'Polo Tees',
    priceBdt: 990,
    image: '/src/assets/images/product_tee_polo_navy_1797717252242.jpg',
    imageAlt:
      'Tailored deep navy pique cotton knit polo t-shirt with structured collar folded on travertine stone',
    summary: 'Breathable honeycomb pique knit polo with a clean structured collar.',
    description:
      'Bridging casual comfort and smart polish for office Fridays, dinners, and weekend travel. Detailed with matte tonal buttons, crisp ribbed sleeve cuffs, and a flat-knit collar that resists curling.',
    fabric: '100% Combed Pique Cotton · 210 GSM',
    fit: 'Smart Tailored Fit',
    care: 'Machine wash cold, fasten buttons, hang dry',
    origin: 'Designed & Finished in Dhaka',
    colorways: [
      { name: 'Midnight Navy', hex: '#1B253A' },
      { name: 'Jet Black', hex: '#19191B' },
      { name: 'Slate Blue', hex: '#4B5B70' },
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
  },
];

export const SIZE_GUIDE: Record<SizeGuideKey, SizeRow[]> = {
  Panjabi: [
    { size: 'M', chest: '40"', length: '41"', shoulder: '17.5"', sleeve: '24.0"' },
    { size: 'L', chest: '42"', length: '42"', shoulder: '18.2"', sleeve: '24.5"' },
    { size: 'XL', chest: '44"', length: '43"', shoulder: '19.0"', sleeve: '25.0"' },
    { size: 'XXL', chest: '46"', length: '44"', shoulder: '19.8"', sleeve: '25.5"' },
  ],
  'T-Shirts': [
    { size: 'M', chest: '39"', length: '27.5"', shoulder: '17.5"', sleeve: '8.5"' },
    { size: 'L', chest: '41"', length: '28.5"', shoulder: '18.3"', sleeve: '9.0"' },
    { size: 'XL', chest: '43"', length: '29.5"', shoulder: '19.0"', sleeve: '9.3"' },
    { size: 'XXL', chest: '45"', length: '30.5"', shoulder: '19.8"', sleeve: '9.6"' },
  ],
  'Polo Tees': [
    { size: 'M', chest: '39"', length: '27.5"', shoulder: '17.2"', sleeve: '8.5"' },
    { size: 'L', chest: '41"', length: '28.5"', shoulder: '18.0"', sleeve: '8.8"' },
    { size: 'XL', chest: '43"', length: '29.5"', shoulder: '18.8"', sleeve: '9.2"' },
    { size: 'XXL', chest: '45"', length: '30.5"', shoulder: '19.5"', sleeve: '9.5"' },
  ],
};

export function formatBdt(amount: number): string {
  return `৳${amount.toLocaleString('en-US')}`;
}

export function buildWhatsAppOrderUrl(order: OrderRecord): string {
  const lines = [
    `Hello FAR'S, I placed an order on your website.`,
    `Order Ref: ${order.orderNumber}`,
    `Name: ${order.customerName}`,
    `Phone: ${order.phone}`,
    `Address: ${order.address}`,
    `Delivery: ${order.deliveryZone === 'inside_dhaka' ? 'Inside Dhaka' : 'Outside Dhaka'} (${order.deliveryFee === 0 ? 'Free' : formatBdt(order.deliveryFee)})`,
    `Payment: ${PAYMENT_LABELS[order.paymentMethod]}${order.trxId ? ` (TrxID: ${order.trxId})` : ''}`,
    ``,
    `Items:`,
    ...order.items.map(
      (item) =>
        `- ${item.name} (${item.color}, Size ${item.size}) × ${item.quantity} = ${formatBdt(
          item.priceBdt * item.quantity
        )}`
    ),
    ``,
    `Total: ${formatBdt(order.total)}`,
  ];
  if (order.note?.trim()) {
    lines.push(`Note: ${order.note.trim()}`);
  }
  return `${BRAND_INFO.whatsappUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
}
