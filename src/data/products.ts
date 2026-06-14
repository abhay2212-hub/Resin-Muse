export interface Product {
  id: string;
  title: string;
  price: number;
  category: 'Resin Jewelry' | 'Coasters' | 'Home Décor' | 'Bookmarks' | 'Keychains' | 'Custom Creations';
  description: string;
  images: string[];
  features: string[];
  materials: string;
  careInstructions: string;
  shippingInfo?: string;
  colors: string[];
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isLimited?: boolean;
  rating: number;
  reviewsCount: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'ethereal-floral-pendant',
    title: 'Ethereal Floral Pendant',
    price: 3999,
    category: 'Resin Jewelry',
    description: 'A handcrafted teardrop pendant enclosing real pressed wildflowers and 24k gold leaf flakes, suspended on an elegant 18k gold-plated chain. Each pendant is a unique, wearable miniature garden that captures the fleeting beauty of nature.',
    images: [
      '/assets/Gemini_Generated_Image_hc7sgfhc7sgfhc7s.webp',
      '/assets/Gemini_Generated_Image_1xh4yt1xh4yt1xh4.webp'
    ],
    features: [
      'Hand-poured optically clear resin',
      'Real dried lavender and forget-me-nots',
      '18k gold plated adjustable chain (18-20 inches)',
      'Hypoallergenic, nickel-free bezel'
    ],
    materials: 'High-grade jewelry epoxy resin, pressed botanicals, 24k gold flakes, 18k gold-plated brass bezel.',
    careInstructions: 'Keep away from direct sunlight when storing to prevent fading. Wipe clean with a soft microfiber cloth. Avoid spraying perfume, hairspray, or cosmetics directly on the resin pendant.',
    shippingInfo: 'Ships in 1-2 business days in a beautiful linen pouch and rigid gift box.',
    colors: ['Gold', 'Pink', 'Lavender'],
    isBestSeller: true,
    rating: 4.9,
    reviewsCount: 24
  },
  {
    id: 'hydrangea-dream-bookmark',
    title: 'Hydrangea Dream Bookmark',
    price: 1999,
    category: 'Bookmarks',
    description: 'Delicate pressed blue hydrangea petals and shimmering gold leaf flakes encapsulated in a sleek, ultra-slim resin bookmark. Finished with a hand-tied dusty mauve silk tassel, it brings a touch of artisan luxury to your reading rituals.',
    images: [
      '/assets/Gemini_Generated_Image_j27yboj27yboj27y.webp'
    ],
    features: [
      'Ultra-thin profile (1.5mm) that won\'t damage book spines',
      'Genuine dried and pressed blue hydrangea petals',
      'Elegant, hand-tied dusty mauve silk tassel',
      'Flexible, shatter-resistant epoxy formulation'
    ],
    materials: 'Shatter-resistant epoxy resin, pressed hydrangeas, gold leaf, silk tassel.',
    careInstructions: 'Store flat inside your book or a drawer. Keep away from excessive heat or hot surfaces. Clean with a soft, slightly damp cloth.',
    shippingInfo: 'Ships in 1-2 business days in an elegant paper envelope sleeve.',
    colors: ['Gold', 'Blue', 'Mauve'],
    isNewArrival: true,
    rating: 4.8,
    reviewsCount: 16
  },
  {
    id: 'celestial-coaster-set',
    title: 'Celestial Coaster Set',
    price: 5499,
    category: 'Coasters',
    description: 'A set of four circular, hand-poured coasters mimicking luxury white and gold marble. Finished with hand-painted gold textured rims, these coasters bring a functional work of art to your coffee table.',
    images: [
      '/assets/Gemini_Generated_Image_fnvddbfnvddbfnvd.webp',
      '/assets/Gemini_Generated_Image_7nae7y7nae7y7nae.webp'
    ],
    features: [
      'Set of 4 matching coasters',
      'Heat resistant up to 140°F / 60°C',
      'Felt backing to protect delicate furniture surfaces',
      'Luxurious hand-painted liquid gold edges'
    ],
    materials: 'Heat-resistant artists\' epoxy resin, white & ivory pigments, liquid gold paint, felt backing pads.',
    careInstructions: 'Do not place boiling hot cups directly. Avoid microwave and dishwasher use. Clean with mild dish soap and cool water using a non-abrasive sponge.',
    shippingInfo: 'Ships in 2-3 business days. Packaged securely with tissue paper inside a rigid keepsake box.',
    colors: ['Gold', 'White', 'Cream'],
    isLimited: true,
    rating: 5.0,
    reviewsCount: 32
  },
  {
    id: 'celestial-letter-keychain',
    title: 'Celestial Letter Keychain',
    price: 1599,
    category: 'Keychains',
    description: 'Personalized alphabet letter keychains hand-poured with blush pink pigment, chunky rose gold glitter, and delicate dried rosebuds. Complete with a sturdy gold-plated key ring, it makes the perfect artisan gift.',
    images: [
      '/assets/Gemini_Generated_Image_yx2srlyx2srlyx2s.webp'
    ],
    features: [
      'Personalized initial letter selection',
      'Sturdy gold-plated split ring and lobster clasp',
      'High-gloss scratch-resistant surface coating',
      'Embedded rose petals and rose-gold glitter'
    ],
    materials: 'Durable clear resin, dried rose petals, rose-gold glitter, gold-plated zinc alloy key ring.',
    careInstructions: 'Wipe with a soft dry cloth. Avoid dropping on extremely hard surfaces like concrete to prevent scratching.',
    shippingInfo: 'Ships in 1-2 business days in a mini organza bag.',
    colors: ['Pink', 'Gold'],
    isNewArrival: false,
    rating: 4.7,
    reviewsCount: 41
  },
  {
    id: 'ocean-wave-serving-board',
    title: 'Ocean Wave Serving Board',
    price: 7499,
    category: 'Home Décor',
    description: 'Bring the beach to your dining room. A round acacia wood serving board featuring multi-layered, realistic blue ocean waves and lacing foam hand-manipulated with heat. Perfect for charcuterie, wine evenings, or as a striking kitchen centerpiece.',
    images: [
      '/assets/Gemini_Generated_Image_2nd6q12nd6q12nd6.webp',
      '/assets/Gemini_Generated_Image_an6a1pan6a1pan6a.webp'
    ],
    features: [
      'Premium solid Acacia wood backing',
      'Food-safe, solvent-free epoxy resin wave artwork',
      'Multi-layered ocean depth with 3D lacing foam cells',
      'Integrated handle loop for easy carrying or wall display'
    ],
    materials: 'Acacia wood, FDA-compliant food-contact safe epoxy resin, high-grade marine fluid pigments.',
    careInstructions: 'Hand wash wood and resin sections with mild soap and cool water. Wipe dry immediately. Do not soak. Treat the wood section with food-safe mineral oil every few months. Never slice ingredients directly on the resin section.',
    shippingInfo: 'Ships in 2-3 business days. Includes wood care instruction card.',
    colors: ['Blue', 'Cream', 'Gold'],
    isBestSeller: true,
    rating: 4.9,
    reviewsCount: 57
  },
  {
    id: 'turquoise-river-serving-tray',
    title: 'Turquoise River Serving Tray',
    price: 9599,
    category: 'Home Décor',
    description: 'An elegant rectangular wooden tray featuring a high-gloss, deep turquoise resin river running through the natural live-edge wood sections. Complete with brushed gold handles, it\'s the ultimate serving accessory for hostesses.',
    images: [
      '/assets/Gemini_Generated_Image_bb3rvobb3rvobb3r.webp',
      '/assets/Gemini_Generated_Image_6b2hob6b2hob6b2h.webp'
    ],
    features: [
      'Live-edge wood aesthetics framing a liquid resin river',
      'Brushed gold metal handles for secure, comfortable serving',
      'High-gloss, glass-like scratch-resistant resin topcoat',
      'Raised wooden edges to prevent item spills'
    ],
    materials: 'Sustainably sourced walnut wood, deep turquoise resin pigments, brushed anodized gold handles.',
    careInstructions: 'Wipe clean with a soft damp cloth. Dry immediately. Do not submerge in water. Do not expose to temperatures exceeding 120°F.',
    shippingInfo: 'Ships in 3-5 business days. Ships double-boxed for maximum protection.',
    colors: ['Blue', 'Gold', 'Teal'],
    isLimited: true,
    rating: 4.8,
    reviewsCount: 19
  },
  {
    id: 'nebula-crystal-pyramids',
    title: 'Nebula Crystal Pyramids',
    price: 4299,
    category: 'Home Décor',
    description: 'A trio of stunning crystal-shaped resin paperweights/décor pieces containing mystical purple and violet nebulas and floating gold foil accents. They refract light beautifully, bringing a cosmic energy to your workspace or bookshelf.',
    images: [
      '/assets/Gemini_Generated_Image_u2wm8cu2wm8cu2wm.webp'
    ],
    features: [
      'Set of 3 cascading crystal pyramid sizes',
      'Deep, multi-dimensional 3D nebula effect layers',
      'Suspended gold leaf inclusions that capture light',
      'Faceted geometry polished to a mirror shine'
    ],
    materials: 'Optically clear casting epoxy resin, violet, magenta, and black pigments, gold leaf sheets.',
    careInstructions: 'Keep in a dust-free environment. Wipe with a dry microfiber cloth to remove fingerprints. Avoid direct contact with high heat or fire.',
    shippingInfo: 'Ships in 1-2 business days. Packaged in a velvet pouch.',
    colors: ['Lavender', 'Pink', 'Gold'],
    isNewArrival: true,
    rating: 4.9,
    reviewsCount: 11
  },
  {
    id: 'ocean-shoreline-table',
    title: 'Ocean Shoreline Table',
    price: 24499,
    category: 'Home Décor',
    description: 'An editorial accent piece of furniture. A round wooden accent table featuring an intricate multi-layered ocean shoreline resin tabletop supported by minimalist black metal hairpin legs. The resin is poured onto a natural wood slab, creating real shoreline depth.',
    images: [
      '/assets/Gemini_Generated_Image_xg9nbixg9nbixg9n.webp',
      '/assets/Gemini_Generated_Image_nt6hfont6hfont6h.webp'
    ],
    features: [
      'Unique live-edge round wooden tabletop',
      '4 separate layers of resin for deep shoreline 3D effect',
      'Sturdy steel hairpin legs in satin black finish',
      'Perfect size for a coffee table, plant stand, or side table'
    ],
    materials: 'Solid oak slab tabletop, marine-grade UV-resistant epoxy resin, satin black iron legs.',
    careInstructions: 'Use coasters for hot drinks. Wipe with a dry or lightly damp micro-fiber cloth. Avoid placing heavy, sharp objects directly. Keep away from damp outdoor elements.',
    shippingInfo: 'Ships in 3-5 business days. Minimal leg assembly required (screws and pre-drilled holes included).',
    colors: ['Blue', 'Cream'],
    isBestSeller: true,
    rating: 5.0,
    reviewsCount: 15
  },
  {
    id: 'ocean-shoreline-canvas-art',
    title: 'Ocean Shoreline Canvas Art',
    price: 15499,
    category: 'Home Décor',
    description: 'A large circular abstract ocean wave wall canvas. The painting features highly detailed ocean cells, real beach sand texture, and subtle gold leaf accents that capture the light beautifully. Bring the soothing essence of the sea into your home.',
    images: [
      '/assets/Gemini_Generated_Image_ys0d68ys0d68ys0d.webp',
      '/assets/Gemini_Generated_Image_hfi5oahfi5oahfi5.webp'
    ],
    features: [
      'Large 18-inch circular wood canvas art board',
      'Realistic textured shore created with real beach sand',
      'High-gloss glass-like resin waves',
      'Pre-installed heavy-duty hanging wire'
    ],
    materials: 'Cradle wood canvas backing, natural beach sand, artist epoxy resin, gold leaf accents, ocean pigments.',
    careInstructions: 'Hang out of direct, intense sunlight to ensure pigment longevity. Dust lightly with a clean feather duster or dry microfiber cloth. Do not use wet cloths or glass cleaners.',
    shippingInfo: 'Ships in 3-5 business days. Carefully wrapped in protective foam and sturdy cardboard.',
    colors: ['Blue', 'Gold', 'Cream'],
    isLimited: false,
    rating: 4.8,
    reviewsCount: 22
  }
];

export const CATEGORIES = [
  'Resin Jewelry',
  'Coasters',
  'Home Décor',
  'Bookmarks',
  'Keychains',
  'Custom Creations'
] as const;

export const CATEGORY_DETAILS = {
  'Resin Jewelry': {
    name: 'Resin Jewelry',
    description: 'Ethereal wearable art enclosing delicate botanicals and gold leaf.',
    image: '/assets/Gemini_Generated_Image_hc7sgfhc7sgfhc7s.webp',
    count: 2
  },
  'Coasters': {
    name: 'Coasters',
    description: 'Marble and alcohol ink coaster sets that elevate your table layout.',
    image: '/assets/Gemini_Generated_Image_fnvddbfnvddbfnvd.webp',
    count: 1
  },
  'Home Décor': {
    name: 'Home Décor',
    description: 'Statement furniture, serving trays, paperweights, and ocean wall art.',
    image: '/assets/Gemini_Generated_Image_xg9nbixg9nbixg9n.webp',
    count: 5
  },
  'Bookmarks': {
    name: 'Bookmarks',
    description: 'Sleek, transparent botanical bookmarks with luxurious tassels.',
    image: '/assets/Gemini_Generated_Image_j27yboj27yboj27y.webp',
    count: 1
  },
  'Keychains': {
    name: 'Keychains',
    description: 'Artisan customized keychains infused with glitter and dried petals.',
    image: '/assets/Gemini_Generated_Image_yx2srlyx2srlyx2s.webp',
    count: 1
  },
  'Custom Creations': {
    name: 'Custom Creations',
    description: 'Bespoke resin commissions built to your exact specifications.',
    image: '/assets/Gemini_Generated_Image_9ce1j79ce1j79ce1.webp',
    count: 0
  }
};
