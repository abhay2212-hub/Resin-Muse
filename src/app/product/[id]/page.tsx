'use client';

import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import QuickViewModal from '@/components/QuickViewModal';
import ToastContainer from '@/components/ToastContainer';
import { PRODUCTS, Product } from '@/data/products';
import { useApp } from '@/context/AppContext';
import { Star, Heart, ShoppingBag, Truck, ShieldCheck, HeartHandshake, ChevronDown, Check, ArrowRight, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ProductDetailPage({ params }: PageProps) {
  // Resolve params Promise (Next 15 standard)
  const resolvedParams = use(params);
  const { id } = resolvedParams;

  const { addToCart, toggleWishlist, isInWishlist, setIsCartOpen } = useApp();
  const [product, setProduct] = useState<Product | undefined>(undefined);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'materials' | 'care' | 'shipping' | 'faq'>('details');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  // Buy Now simulation state
  const [isBuyingNow, setIsBuyingNow] = useState(false);

  // Magnifier Zoom styling
  const [zoomStyle, setZoomStyle] = useState({ transformOrigin: 'center' });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const found = PRODUCTS.find((p) => p.id === id);
    if (found) {
      setProduct(found);
      setSelectedImageIndex(0);
      setSelectedColor(found.colors && found.colors[0] ? found.colors[0] : '');
      setQuantity(1);
    }
  }, [id]);

  if (!product) {
    return (
      <div className="bg-[#FDF3F5] min-h-screen text-[#2D2A2A] font-sans flex flex-col">
        <Navbar />
        <div className="flex-grow flex flex-col items-center justify-center py-24">
          <p className="font-serif text-2xl mb-4">Finding Product...</p>
          <Link href="/shop" className="text-xs uppercase tracking-widest text-[#8B6B74] border-b border-[#8B6B74]/20 pb-0.5">
            Back to gallery
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  // Related products (same category, excluding active one)
  const relatedProducts = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  // Mouse coordinate tracker for luxury magnifying glass zoom
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({ transformOrigin: `${x}% ${y}%` });
  };

  const handleBuyNow = () => {
    setIsBuyingNow(true);
    setTimeout(() => {
      setIsBuyingNow(false);
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#F2D6E3', '#DCC8F3', '#D4AF37', '#8B6B74'],
      });
      alert(`Thank you for purchasing the ${product.title}! Your direct order is processing.`);
    }, 1500);
  };

  const wished = isInWishlist(product.id);

  const faqs = [
    {
      q: 'Are these resin items heat resistant?',
      a: 'Yes, our coasters and trays use specialized high-temperature artists\' resin that resists heat up to 140°F (60°C). They are suitable for coffee and tea cups, but not boiling pots directly off the stove.'
    },
    {
      q: 'Is the resin food safe?',
      a: 'All our kitchen serving boards and trays use FDA-compliant, solvent-free epoxy resin that is entirely food-contact safe once cured. You can safely present charcuterie, cheese, and fruits directly on the surface.'
    },
    {
      q: 'Can I request custom inclusions?',
      a: 'Absolutely. We specialize in custom inclusions. You can send us dried wedding bouquets, sand from a special beach, or personalization requests. Visit our Custom Orders page to configure your bespoke request.'
    }
  ];

  return (
    <div className="bg-[#FDF3F5] min-h-screen text-[#2D2A2A] font-sans pt-28 pb-16 relative">
      <Navbar />
      <CartDrawer />
      <QuickViewModal />
      <ToastContainer />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Breadcrumbs */}
        <nav className="text-[10px] uppercase tracking-widest text-[#2D2A2A]/40 mb-8 flex items-center space-x-2 text-left">
          <Link href="/" className="hover:text-[#8B6B74]">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-[#8B6B74]">Collections</Link>
          <span>/</span>
          <Link href={`/shop?category=${encodeURIComponent(product.category)}`} className="hover:text-[#8B6B74]">
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-[#2D2A2A] truncate max-w-[150px]">{product.title}</span>
        </nav>

        {/* Product Details Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-20">
          {/* Gallery - Left (lg:col-span-7) */}
          <div className="lg:col-span-7 flex flex-col space-y-4">
            {/* Main Interactive Zoom Image */}
            <div
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => {
                setIsHovered(false);
                setZoomStyle({ transformOrigin: 'center' });
              }}
              className="aspect-square w-full bg-white rounded-3xl overflow-hidden relative border border-black/5 shadow-sm cursor-zoom-in flex items-center justify-center"
            >
              <img
                src={product.images[selectedImageIndex]}
                alt={product.title}
                style={zoomStyle}
                className={`w-full h-full object-cover transition-transform duration-300 ${
                  isHovered ? 'scale-150' : 'scale-100'
                }`}
              />
              {product.isLimited && (
                <span className="absolute top-4 left-4 bg-[#DCC8F3] text-[#2D2A2A] text-[9px] tracking-widest uppercase px-3 py-1 rounded-full font-light">
                  Limited Drop
                </span>
              )}
            </div>

            {/* Thumbnail Navigation Row */}
            {product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto no-scrollbar justify-start">
                {product.images.map((img, idx) => (
                  <button
                    key={img}
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`w-20 h-20 bg-white rounded-2xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                      selectedImageIndex === idx ? 'border-[#8B6B74]' : 'border-transparent opacity-85 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Configuration details - Right (lg:col-span-5) */}
          <div className="lg:col-span-5 text-left flex flex-col justify-between">
            <div className="space-y-6">
              {/* Category & Rating */}
              <div className="flex justify-between items-center">
                <span className="text-[10px] tracking-widest uppercase text-[#8B6B74] font-medium">
                  {product.category}
                </span>
                <div className="flex items-center text-xs">
                  <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37] mr-1" />
                  <span className="font-mono text-xs font-semibold mr-1">{product.rating}</span>
                  <span className="text-[#2D2A2A]/40">({product.reviewsCount} reviews)</span>
                </div>
              </div>

              {/* Title */}
              <h1 className="font-serif text-3xl sm:text-4xl text-[#2D2A2A] font-light leading-tight">
                {product.title}
              </h1>

              {/* Price */}
              <p className="font-mono text-xl text-[#2D2A2A] font-medium">
                ₹{product.price.toLocaleString('en-IN')}
              </p>

              <hr className="border-[#2D2A2A]/10" />

              {/* Description */}
              <p className="font-sans text-xs sm:text-sm text-[#2D2A2A]/70 leading-relaxed font-light">
                {product.description}
              </p>

              {/* Color accent Selection */}
              {product.colors && product.colors.length > 0 && (
                <div className="space-y-2">
                  <label className="text-[10px] tracking-widest uppercase text-[#8B6B74] font-medium">
                    Resin Color Scheme: <strong className="text-[#2D2A2A]">{selectedColor}</strong>
                  </label>
                  <div className="flex gap-2">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`px-4 py-2 rounded-full text-xs font-sans font-light border transition-all ${
                          selectedColor === color
                            ? 'bg-[#2D2A2A] text-white border-transparent'
                            : 'bg-white border-[#2D2A2A]/10 text-[#2D2A2A] hover:border-[#8B6B74]'
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Selection */}
              <div className="space-y-2">
                <label className="text-[10px] tracking-widest uppercase text-[#8B6B74] font-medium">Quantity</label>
                <div className="flex items-center w-32 border border-[#2D2A2A]/10 rounded-full bg-white">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 text-[#2D2A2A] hover:text-[#8B6B74] transition-colors"
                  >
                    -
                  </button>
                  <span className="flex-grow text-center font-mono text-xs font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 text-[#2D2A2A] hover:text-[#8B6B74] transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Features List */}
              <ul className="space-y-2 pt-2 text-xs font-light text-[#2D2A2A]/70">
                {product.features.map((feat) => (
                  <li key={feat} className="flex items-center">
                    <Check className="w-3.5 h-3.5 text-[#8B6B74] mr-2 flex-shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Actions Panel */}
            <div className="space-y-3 pt-8 mt-8 border-t border-[#2D2A2A]/10">
              <div className="flex gap-4">
                {/* Add to Bag */}
                <button
                  onClick={() => addToCart(product, quantity, selectedColor)}
                  className="flex-grow bg-white hover:bg-[#F6E3E6] border border-[#2D2A2A] text-[#2D2A2A] py-4 rounded-full flex items-center justify-center gap-2 text-xs tracking-widest uppercase transition-colors duration-300"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Bag</span>
                </button>

                {/* Wishlist toggle */}
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-4 rounded-full border transition-colors flex items-center justify-center ${
                    wished
                      ? 'border-transparent bg-[#F2D6E3] text-[#2D2A2A]'
                      : 'border-[#2D2A2A]/10 hover:border-[#8B6B74]'
                  }`}
                  aria-label="Wishlist"
                >
                  <Heart className={`w-4.5 h-4.5 ${wished ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Direct Purchase */}
              <button
                onClick={handleBuyNow}
                disabled={isBuyingNow}
                className="w-full bg-[#2D2A2A] hover:bg-[#8B6B74] disabled:bg-[#2D2A2A]/70 text-white font-sans text-xs tracking-widest uppercase rounded-full py-4 flex items-center justify-center transition-colors duration-300"
              >
                {isBuyingNow ? 'Processing payment...' : 'Buy It Now'}
              </button>

              <div className="flex justify-between items-center text-[10px] text-[#2D2A2A]/50 uppercase tracking-widest pt-4 font-light">
                <span className="flex items-center"><Truck className="w-3.5 h-3.5 mr-1" /> Free Shipping</span>
                <span className="flex items-center"><ShieldCheck className="w-3.5 h-3.5 mr-1" /> Safe Checkout</span>
                <span className="flex items-center"><HeartHandshake className="w-3.5 h-3.5 mr-1" /> Insured</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabbed Info Drawer */}
        <section className="mb-20 text-left bg-white/40 backdrop-blur-md rounded-3xl border border-black/5 p-6 md:p-8 shadow-sm">
          {/* Navigation Headers */}
          <div className="flex overflow-x-auto no-scrollbar border-b border-[#2D2A2A]/10 pb-3 gap-6 md:gap-8">
            {(['details', 'materials', 'care', 'shipping', 'faq'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-xs tracking-widest uppercase font-sans pb-2 border-b-2 transition-all flex-shrink-0 ${
                  activeTab === tab
                    ? 'border-[#8B6B74] text-[#8B6B74] font-medium'
                    : 'border-transparent text-[#2D2A2A]/50 font-light hover:text-[#2D2A2A]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Dynamic Tab Body */}
          <div className="pt-6 font-sans text-xs sm:text-sm text-[#2D2A2A]/70 leading-relaxed font-light min-h-[120px]">
            {activeTab === 'details' && (
              <div className="space-y-3">
                <p>{product.description}</p>
                <p>Designed and cured in small batches to preserve optical properties and avoid micro-bubbles. Every piece is signed by the artisan.</p>
              </div>
            )}

            {activeTab === 'materials' && (
              <div className="space-y-2">
                <p><strong>Primary Ingredients:</strong> {product.materials}</p>
                <p>We source only organic timber from certified FSC forests and use solvent-free, VOC-free art resins to minimize carbon footprints.</p>
              </div>
            )}

            {activeTab === 'care' && (
              <div className="space-y-2">
                <p>{product.careInstructions}</p>
                <p><strong>Pro Tip:</strong> Resin behaves similarly to fine crystal; avoid using steel wool or highly abrasive sponges when washing.</p>
              </div>
            )}

            {activeTab === 'shipping' && (
              <div className="space-y-2">
                <p>{product.shippingInfo || 'All products ship within 2-3 business days with free tracking.'}</p>
                <p>We wrap every item inside custom-formed recyclable paper structures to ensure safety during transit.</p>
              </div>
            )}

            {activeTab === 'faq' && (
              <div className="space-y-4">
                {faqs.map((faq, idx) => (
                  <div key={idx} className="border-b border-[#2D2A2A]/5 pb-3 last:border-none">
                    <button
                      onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                      className="w-full flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-[#2D2A2A] hover:text-[#8B6B74]"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform ${expandedFaq === idx ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {expandedFaq === idx && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <p className="pt-2 text-xs text-[#2D2A2A]/60 leading-relaxed font-light">{faq.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Related Products Grid */}
        {relatedProducts.length > 0 && (
          <section className="text-left mb-16">
            <h2 className="font-serif text-2xl font-light mb-8">Related Treasures</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map((p) => {
                const isW = isInWishlist(p.id);
                return (
                  <div key={p.id} className="group flex flex-col justify-between text-left">
                    <div className="aspect-[0.95] w-full bg-white rounded-2xl overflow-hidden border border-black/5 shadow-sm relative mb-4">
                      <img src={p.images[0]} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                        <Link
                          href={`/product/${p.id}`}
                          className="w-10 h-10 rounded-full bg-white text-[#2D2A2A] hover:bg-[#8B6B74] hover:text-white flex items-center justify-center shadow-md transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                    <div>
                      <h3 className="font-serif text-sm text-[#2D2A2A] group-hover:text-[#8B6B74] transition-colors leading-tight truncate">
                        <Link href={`/product/${p.id}`}>{p.title}</Link>
                      </h3>
                      <span className="font-mono text-xs text-[#2D2A2A]/70 mt-1 block">₹{p.price.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>

      {/* Sticky Mobile purchase bar */}
      <div className="fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-[#2D2A2A]/10 py-3 px-6 shadow-lg lg:hidden flex justify-between items-center">
        <div className="text-left">
          <h4 className="font-serif text-xs font-semibold text-[#2D2A2A] truncate max-w-[120px]">{product.title}</h4>
          <span className="font-mono text-xs text-[#8B6B74]">₹{product.price.toLocaleString('en-IN')}</span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => addToCart(product, quantity, selectedColor)}
            className="bg-[#2D2A2A] hover:bg-[#8B6B74] text-white text-[10px] tracking-widest uppercase px-4 py-2.5 rounded-full font-sans font-light flex items-center space-x-1.5"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
          <button
            onClick={handleBuyNow}
            className="bg-[#D4AF37] hover:bg-yellow-600 text-[#2D2A2A] text-[10px] tracking-widest uppercase px-4 py-2.5 rounded-full font-sans font-medium"
          >
            Buy Now
          </button>
        </div>
      </div>
      <Footer />
    </div>
  );
}
