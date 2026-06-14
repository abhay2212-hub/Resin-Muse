'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import QuickViewModal from '@/components/QuickViewModal';
import ToastContainer from '@/components/ToastContainer';
import { PRODUCTS, CATEGORIES, Product } from '@/data/products';
import { useApp } from '@/context/AppContext';
import { Heart, ShoppingBag, Eye, Star, SlidersHorizontal, X, ArrowUpDown, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { addToCart, toggleWishlist, isInWishlist, openQuickView, wishlist } = useApp();

  // URL parameters init
  const initialCategory = searchParams.get('category') || '';
  const initialSearch = searchParams.get('search') || '';
  const initialFilter = searchParams.get('filter') || '';

  // Filter States
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [maxPrice, setMaxPrice] = useState(30000);
  const [selectedColor, setSelectedColor] = useState('');
  const [onlyWishlist, setOnlyWishlist] = useState(initialFilter === 'wishlist');
  const [sortBy, setSortBy] = useState('default');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Synchronize with URL parameter changes
  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat !== null) setSelectedCategory(cat);
    
    const search = searchParams.get('search');
    if (search !== null) setSearchQuery(search);

    const filt = searchParams.get('filter');
    setOnlyWishlist(filt === 'wishlist');
  }, [searchParams]);

  // Extract unique colors from products data
  const allColors = Array.from(new Set(PRODUCTS.flatMap(p => p.colors)));

  // Reset all filters helper
  const handleResetFilters = () => {
    setSelectedCategory('');
    setSearchQuery('');
    setMaxPrice(30000);
    setSelectedColor('');
    setOnlyWishlist(false);
    setSortBy('default');
    router.push('/shop');
  };

  // Filter Logic
  const filteredProducts = PRODUCTS.filter((product) => {
    // Search filter
    if (searchQuery && !product.title.toLowerCase().includes(searchQuery.toLowerCase()) && !product.description.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    // Category filter
    if (selectedCategory && product.category !== selectedCategory) {
      return false;
    }
    // Price filter
    if (product.price > maxPrice) {
      return false;
    }
    // Color filter
    if (selectedColor && !product.colors.includes(selectedColor)) {
      return false;
    }
    // Wishlist only
    if (onlyWishlist && !wishlist.includes(product.id)) {
      return false;
    }
    return true;
  });

  // Sort Logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') {
      return a.price - b.price;
    }
    if (sortBy === 'price-high') {
      return b.price - a.price;
    }
    if (sortBy === 'rating') {
      return b.rating - a.rating;
    }
    return 0; // Default
  });

  const Sidebar = () => (
    <div className="space-y-8 text-left">
      {/* Search Filter */}
      <div className="space-y-3">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-[#8B6B74]">Search</h3>
        <input
          type="text"
          placeholder="Filter pieces..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-white border border-[#2D2A2A]/10 focus:border-[#8B6B74] rounded-full py-2.5 px-4 text-xs text-[#2D2A2A] font-sans outline-none transition-colors"
        />
      </div>

      {/* Category Filter */}
      <div className="space-y-3">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-[#8B6B74]">Category</h3>
        <div className="flex flex-col space-y-2">
          <button
            onClick={() => setSelectedCategory('')}
            className={`text-xs text-left hover:text-[#8B6B74] transition-colors py-1 ${
              selectedCategory === '' ? 'text-[#8B6B74] font-medium' : 'text-[#2D2A2A]/70 font-light'
            }`}
          >
            All Pieces ({PRODUCTS.length})
          </button>
          {CATEGORIES.map((cat) => {
            const count = PRODUCTS.filter(p => p.category === cat).length;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs text-left hover:text-[#8B6B74] transition-colors py-1 ${
                  selectedCategory === cat ? 'text-[#8B6B74] font-medium' : 'text-[#2D2A2A]/70 font-light'
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Slider Filter */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-[#8B6B74]">Max Price</h3>
          <span className="font-mono text-xs text-[#2D2A2A] font-medium">₹{maxPrice.toLocaleString('en-IN')}</span>
        </div>
        <input
          type="range"
          min="1000"
          max="30000"
          step="500"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full h-1 bg-[#2D2A2A]/10 rounded-lg appearance-none cursor-pointer accent-[#8B6B74]"
        />
        <div className="flex justify-between text-[10px] text-[#2D2A2A]/40 font-mono">
          <span>₹1,000</span>
          <span>₹30,000</span>
        </div>
      </div>

      {/* Color Filter */}
      <div className="space-y-3">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-[#8B6B74]">Color Palette</h3>
        <div className="flex flex-wrap gap-2">
          {allColors.map((color) => (
            <button
              key={color}
              onClick={() => setSelectedColor(selectedColor === color ? '' : color)}
              className={`px-3 py-1.5 rounded-full text-[10px] font-sans font-light border transition-all ${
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

      {/* Wishlist toggle */}
      <div className="space-y-3 pt-2">
        <label className="flex items-center space-x-3 cursor-pointer">
          <input
            type="checkbox"
            checked={onlyWishlist}
            onChange={(e) => setOnlyWishlist(e.target.checked)}
            className="w-4 h-4 text-[#8B6B74] border-[#2D2A2A]/10 rounded focus:ring-0 focus:ring-offset-0 cursor-pointer"
          />
          <span className="text-xs text-[#2D2A2A]/70 font-light select-none flex items-center">
            <Heart className="w-3.5 h-3.5 mr-1.5 fill-current text-[#8B6B74]" />
            Show Wishlisted Only ({wishlist.length})
          </span>
        </label>
      </div>

      {/* Reset Button */}
      <button
        onClick={handleResetFilters}
        className="w-full flex items-center justify-center gap-2 border border-[#2D2A2A]/20 hover:border-[#8B6B74] text-[#2D2A2A] hover:text-[#8B6B74] text-xs py-3 rounded-full uppercase tracking-widest font-sans font-light transition-colors duration-300"
      >
        <RefreshCw className="w-3.5 h-3.5" />
        <span>Reset Filters</span>
      </button>
    </div>
  );

  return (
    <div className="bg-[#FDF3F5] min-h-screen text-[#2D2A2A] font-sans pt-28 pb-16 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Page Header */}
        <header className="mb-12 border-b border-[#2D2A2A]/10 pb-8 text-center max-w-xl mx-auto space-y-4">
          <span className="text-[10px] tracking-[0.25em] uppercase font-light text-[#8B6B74]">Resin Muse Gallery</span>
          <h1 className="font-serif text-4xl font-light">All Handmade Treasures</h1>
          <p className="font-sans text-xs sm:text-sm text-[#2D2A2A]/60 leading-relaxed font-light">
            Discover our curated collection of ethereal resin art, each piece hand-poured with intention and infused with botanical wonders.
          </p>
        </header>

        {/* Toolbar (Mobile Filter button, Sort, Total Items count) */}
        <div className="flex justify-between items-center border-b border-[#2D2A2A]/5 pb-6 mb-12">
          {/* Left side: count */}
          <span className="text-xs text-[#2D2A2A]/60 font-light font-sans">
            Showing <strong className="text-[#2D2A2A] font-semibold">{sortedProducts.length}</strong> unique pieces
          </span>

          {/* Right side: filter actions */}
          <div className="flex items-center space-x-4">
            {/* Mobile Filter Button */}
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden flex items-center space-x-2 text-xs uppercase tracking-widest font-sans hover:text-[#8B6B74] border border-[#2D2A2A]/15 rounded-full px-4 py-2 transition-colors"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
            </button>

            {/* Sorting Dropdown */}
            <div className="flex items-center space-x-2 border border-[#2D2A2A]/15 rounded-full px-4 py-2 bg-white">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#8B6B74]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-xs text-[#2D2A2A] font-sans border-none outline-none pr-2 cursor-pointer focus:ring-0 focus:ring-offset-0"
              >
                <option value="default">Sort: Default</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Rating: Top Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Main layout */}
        <div className="flex gap-12">
          {/* Sidebar Filters (Desktop) */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-28 bg-white/40 backdrop-blur-md rounded-3xl p-6 border border-black/5 shadow-sm space-y-8">
              <Sidebar />
            </div>
          </aside>

          {/* Product Grid */}
          <main className="flex-grow">
            {sortedProducts.length === 0 ? (
              <div className="text-center py-20 bg-white/40 border border-black/5 rounded-3xl p-8">
                <p className="font-serif text-xl mb-2">No treasures found</p>
                <p className="text-xs text-[#2D2A2A]/60 leading-relaxed font-light mb-6">
                  Try adjusting your filters or resetting to discover other handmade resin creations.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="bg-[#2D2A2A] hover:bg-[#8B6B74] text-white text-xs tracking-widest uppercase rounded-full px-8 py-3 transition-colors duration-300 font-sans font-light"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                <AnimatePresence mode="popLayout">
                  {sortedProducts.map((product) => {
                    const wished = isInWishlist(product.id);
                    return (
                      <motion.div
                        layout
                        key={product.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        className="group flex flex-col justify-between text-left"
                      >
                        <div className="relative aspect-[0.95] w-full rounded-2xl overflow-hidden bg-white border border-black/5 shadow-sm mb-4">
                          <img
                            src={product.images[0]}
                            alt={product.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />

                          {/* Badges */}
                          <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
                            {product.isLimited && (
                              <span className="bg-[#DCC8F3] text-[#2D2A2A] text-[9px] tracking-widest uppercase px-2.5 py-0.5 rounded-full font-light">
                                Limited
                              </span>
                            )}
                            {product.isNewArrival && (
                              <span className="bg-[#F6E3E6] text-[#2D2A2A] text-[9px] tracking-widest uppercase px-2.5 py-0.5 rounded-full font-light">
                                New Arrival
                              </span>
                            )}
                            {product.isBestSeller && (
                              <span className="bg-[#F2D6E3] text-[#2D2A2A] text-[9px] tracking-widest uppercase px-2.5 py-0.5 rounded-full font-light">
                                Best Seller
                              </span>
                            )}
                          </div>

                          {/* Actions overlay */}
                          <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                            <button
                              onClick={() => openQuickView(product.id)}
                              className="w-10 h-10 rounded-full bg-white text-[#2D2A2A] hover:bg-[#8B6B74] hover:text-white flex items-center justify-center shadow-md transition-colors duration-300"
                              aria-label="Quick View"
                            >
                              <Eye className="w-4.5 h-4.5" />
                            </button>
                            <button
                              onClick={() => addToCart(product, 1)}
                              className="w-10 h-10 rounded-full bg-white text-[#2D2A2A] hover:bg-[#8B6B74] hover:text-white flex items-center justify-center shadow-md transition-colors duration-300"
                              aria-label="Add to Bag"
                            >
                              <ShoppingBag className="w-4.5 h-4.5" />
                            </button>
                          </div>

                          {/* Wishlist Button */}
                          <button
                            onClick={() => toggleWishlist(product.id)}
                            className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center shadow-sm z-10 transition-colors ${
                              wished ? 'bg-[#F2D6E3] text-[#2D2A2A]' : 'bg-white/80 hover:bg-white text-[#2D2A2A]'
                            }`}
                            aria-label="Wishlist"
                          >
                            <Heart className={`w-3.5 h-3.5 ${wished ? 'fill-current' : ''}`} />
                          </button>
                        </div>

                        <div>
                          <div className="flex justify-between items-start">
                            <h3 className="font-serif text-base text-[#2D2A2A] group-hover:text-[#8B6B74] transition-colors leading-tight">
                              <Link href={`/product/${product.id}`}>{product.title}</Link>
                            </h3>
                          </div>
                          <div className="flex items-center justify-between mt-1">
                            <span className="font-mono text-xs text-[#2D2A2A]/80">₹{product.price.toLocaleString('en-IN')}</span>
                            <div className="flex items-center text-[10px] text-[#2D2A2A]/60">
                              <Star className="w-3 h-3 fill-[#D4AF37] text-[#D4AF37] mr-0.5" />
                              <span className="font-mono">{product.rating}</span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Filters Sliding Drawer */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileFilterOpen(false)}
              className="fixed inset-0 z-50 bg-black lg:hidden"
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 220 }}
              className="fixed top-0 bottom-0 left-0 w-80 max-w-[85vw] z-50 bg-[#FDF3F5] shadow-2xl flex flex-col p-6 border-r border-[#2D2A2A]/5 lg:hidden overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-[#2D2A2A]/10 pb-4 mb-6">
                <span className="font-serif text-lg tracking-widest uppercase text-[#2D2A2A]">Filters</span>
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="p-2 text-[#2D2A2A] hover:opacity-75"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="pb-12">
                <Sidebar />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ShopPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FDF3F5]">
      <Navbar />
      <CartDrawer />
      <QuickViewModal />
      <ToastContainer />
      
      {/* Suspense is required around useSearchParams in Next.js App Router client components */}
      <Suspense fallback={
        <div className="flex-grow flex items-center justify-center min-h-[60vh]">
          <div className="w-8 h-8 border-2 border-[#8B6B74]/20 border-t-[#8B6B74] rounded-full animate-spin" />
        </div>
      }>
        <ShopContent />
      </Suspense>

      <Footer />
    </div>
  );
}
