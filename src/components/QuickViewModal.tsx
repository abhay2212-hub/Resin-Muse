'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { PRODUCTS } from '@/data/products';
import { X, Heart, Star, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function QuickViewModal() {
  const { quickViewProductId, closeQuickView, addToCart, toggleWishlist, isInWishlist } = useApp();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);

  // Retrieve the selected product details
  const product = PRODUCTS.find((p) => p.id === quickViewProductId);

  // Reset local component states when product changes
  useEffect(() => {
    if (product) {
      setSelectedImageIndex(0);
      setSelectedColor(product.colors && product.colors[0] ? product.colors[0] : '');
      setQuantity(1);
    }
  }, [product]);

  if (!product) return null;

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor);
    closeQuickView();
  };

  return (
    <AnimatePresence>
      {quickViewProductId && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={closeQuickView}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="bg-[#FDF3F5] w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl relative border border-black/5"
            >
              {/* Close Button */}
              <button
                onClick={closeQuickView}
                className="absolute top-4 right-4 z-10 bg-white/80 hover:bg-white hover:scale-105 p-2 rounded-full text-[#2D2A2A] shadow-sm transition-all"
                aria-label="Close"
              >
                <X className="w-4.5 h-4.5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Left Side: Images */}
                <div className="p-6 sm:p-8 bg-white flex flex-col justify-between border-r border-[#2D2A2A]/5">
                  <div className="aspect-square w-full rounded-2xl bg-[#FDF3F5] overflow-hidden relative mb-4">
                    <img
                      src={product.images[selectedImageIndex]}
                      alt={product.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                    {product.isLimited && (
                      <span className="absolute top-4 left-4 bg-[#DCC8F3] text-[#2D2A2A] text-[9px] tracking-widest uppercase px-3 py-1 rounded-full font-sans font-light">
                        Limited
                      </span>
                    )}
                    {product.isBestSeller && (
                      <span className="absolute top-4 left-4 bg-[#F2D6E3] text-[#2D2A2A] text-[9px] tracking-widest uppercase px-3 py-1 rounded-full font-sans font-light">
                        Best Seller
                      </span>
                    )}
                  </div>

                  {/* Thumbnail Row */}
                  {product.images.length > 1 && (
                    <div className="flex gap-2 justify-center">
                      {product.images.map((img, idx) => (
                        <button
                          key={img}
                          onClick={() => setSelectedImageIndex(idx)}
                          className={`w-14 h-14 bg-[#FDF3F5] rounded-lg overflow-hidden border-2 transition-all ${
                            selectedImageIndex === idx ? 'border-[#8B6B74]' : 'border-transparent opacity-75'
                          }`}
                        >
                          <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right Side: Details */}
                <div className="p-6 sm:p-8 flex flex-col justify-between">
                  <div className="space-y-4">
                    {/* Category & Ratings */}
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] tracking-widest uppercase text-[#8B6B74]">
                        {product.category}
                      </span>
                      <div className="flex items-center text-xs text-[#2D2A2A]/80">
                        <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37] mr-1" />
                        <span className="font-mono text-xs mr-1">{product.rating}</span>
                        <span className="text-[#2D2A2A]/50">({product.reviewsCount} reviews)</span>
                      </div>
                    </div>

                    {/* Title */}
                    <h2 className="font-serif text-2xl sm:text-3xl text-[#2D2A2A] leading-tight">
                      {product.title}
                    </h2>

                    {/* Price */}
                    <p className="font-mono text-lg text-[#2D2A2A] font-medium">
                      ₹{product.price.toLocaleString('en-IN')}
                    </p>

                    <hr className="border-[#2D2A2A]/10" />

                    {/* Description */}
                    <p className="font-sans text-xs sm:text-sm text-[#2D2A2A]/70 leading-relaxed font-light">
                      {product.description}
                    </p>

                    {/* Color selection if available */}
                    {product.colors && product.colors.length > 0 && (
                      <div className="space-y-2 pt-2">
                        <label className="text-[10px] tracking-widest uppercase text-[#8B6B74]">
                          Select Palette: {selectedColor}
                        </label>
                        <div className="flex gap-2">
                          {product.colors.map((color) => (
                            <button
                              key={color}
                              onClick={() => setSelectedColor(color)}
                              className={`px-3 py-1.5 rounded-full text-xs font-sans font-light border transition-all ${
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

                    {/* Quantity selectors */}
                    <div className="space-y-2 pt-2">
                      <label className="text-[10px] tracking-widest uppercase text-[#8B6B74]">
                        Quantity
                      </label>
                      <div className="flex items-center w-28 border border-[#2D2A2A]/10 rounded-full bg-white">
                        <button
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                          className="px-3 py-1.5 text-[#2D2A2A] hover:text-[#8B6B74]"
                        >
                          -
                        </button>
                        <span className="flex-grow text-center font-mono text-xs">{quantity}</span>
                        <button
                          onClick={() => setQuantity(quantity + 1)}
                          className="px-3 py-1.5 text-[#2D2A2A] hover:text-[#8B6B74]"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Actions (Wishlist + Add to Cart) */}
                  <div className="flex gap-4 pt-6 border-t border-[#2D2A2A]/10 mt-6">
                    {/* Add to Cart Button */}
                    <button
                      onClick={handleAddToCart}
                      className="flex-grow bg-[#2D2A2A] hover:bg-[#8B6B74] text-white py-3 rounded-full flex items-center justify-center gap-2 text-xs tracking-widest uppercase transition-colors"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Bag</span>
                    </button>

                    {/* Wishlist Button */}
                    <button
                      onClick={() => toggleWishlist(product.id)}
                      className={`p-3 rounded-full border transition-colors flex items-center justify-center ${
                        isInWishlist(product.id)
                          ? 'border-transparent bg-[#F2D6E3] text-[#2D2A2A]'
                          : 'border-[#2D2A2A]/10 hover:border-[#8B6B74]'
                      }`}
                      aria-label="Wishlist"
                    >
                      <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
