'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { X, Plus, Minus, Trash2, ShoppingBag, Lock, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export default function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateCartQuantity, clearCart } = useApp();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  // Math calculations
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const savings = subtotal > 12000 ? subtotal * 0.1 : 0; // 10% off for purchases over ₹12,000
  const total = subtotal - savings;

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setCheckoutSuccess(true);
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#F2D6E3', '#DCC8F3', '#D4AF37', '#8B6B74'],
      });
      setTimeout(() => {
        setCheckoutSuccess(false);
        clearCart();
        setIsCartOpen(false);
      }, 3000);
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Overlay backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              if (!isCheckingOut && !checkoutSuccess) setIsCartOpen(false);
            }}
            className="fixed inset-0 z-50 bg-black"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 220 }}
            className="fixed top-0 bottom-0 right-0 w-full sm:w-[450px] z-50 bg-[#FDF3F5] shadow-2xl flex flex-col border-l border-[#2D2A2A]/5"
          >
            {/* Header */}
            <div className="p-6 border-b border-[#2D2A2A]/10 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <ShoppingBag className="w-5 h-5 text-[#8B6B74]" />
                <h2 className="font-serif text-lg tracking-widest uppercase">Shopping Bag</h2>
                <span className="font-mono text-xs text-[#2D2A2A]/60">
                  ({cart.reduce((s, i) => s + i.quantity, 0)})
                </span>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                disabled={isCheckingOut || checkoutSuccess}
                className="p-2 text-[#2D2A2A] hover:opacity-75 transition-opacity"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-grow overflow-y-auto p-6 no-scrollbar">
              {checkoutSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center p-6"
                >
                  <div className="w-16 h-16 rounded-full bg-[#DCC8F3] flex items-center justify-center text-[#8B6B74] mb-6">
                    <Check className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif text-2xl mb-2">Order Confirmed</h3>
                  <p className="text-xs text-[#8B6B74] uppercase tracking-widest mb-4">Thank you for your purchase!</p>
                  <p className="text-sm text-[#2D2A2A]/70 leading-relaxed max-w-xs font-light">
                    Your luxury handmade resin order has been received. Our artists will prepare it with utmost intention.
                  </p>
                </motion.div>
              ) : cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6">
                  <div className="w-16 h-16 rounded-full bg-[#F6E3E6] flex items-center justify-center text-[#2D2A2A]/40 mb-6">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-xl mb-2">Your bag is empty</h3>
                  <p className="text-xs text-[#2D2A2A]/60 leading-relaxed max-w-xs font-light mb-6">
                    It looks like you haven\'t added any handcrafted treasures to your bag yet.
                  </p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="bg-[#2D2A2A] text-white hover:bg-[#8B6B74] transition-colors duration-300 text-xs rounded-full px-8 py-3 tracking-widest uppercase font-sans font-light"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {cart.map((item) => (
                    <motion.div
                      layout
                      key={`${item.product.id}-${item.selectedColor}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex bg-white rounded-xl p-3 shadow-sm border border-black/5 items-center gap-4"
                    >
                      {/* Product Image */}
                      <div className="w-20 h-20 bg-[#F6E3E6] rounded-lg overflow-hidden flex-shrink-0 relative">
                        <img
                          src={item.product.images[0]}
                          alt={item.product.title}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Details */}
                      <div className="flex-grow min-w-0">
                        <h4 className="font-serif text-sm text-[#2D2A2A] truncate">{item.product.title}</h4>
                        {item.selectedColor && (
                          <span className="text-[10px] uppercase tracking-wider text-[#8B6B74]">
                            Color: {item.selectedColor}
                          </span>
                        )}
                        <div className="flex items-center justify-between mt-2">
                          {/* Price */}
                          <span className="font-mono text-xs text-[#2D2A2A]">₹{item.product.price.toLocaleString('en-IN')}</span>

                          {/* Quantity selector */}
                          <div className="flex items-center border border-[#2D2A2A]/10 rounded-full bg-[#FDF3F5]">
                            <button
                              onClick={() => updateCartQuantity(item.product.id, item.quantity - 1, item.selectedColor)}
                              className="p-1 px-2 text-[#2D2A2A] hover:text-[#8B6B74]"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs px-2 font-mono">{item.quantity}</span>
                            <button
                              onClick={() => updateCartQuantity(item.product.id, item.quantity + 1, item.selectedColor)}
                              className="p-1 px-2 text-[#2D2A2A] hover:text-[#8B6B74]"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Delete */}
                      <button
                        onClick={() => removeFromCart(item.product.id, item.selectedColor)}
                        className="text-[#2D2A2A]/40 hover:text-red-500 p-2 transition-colors flex-shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Checkout Area */}
            {cart.length > 0 && !checkoutSuccess && (
              <div className="p-6 bg-white border-t border-[#2D2A2A]/10 space-y-4">
                <div className="space-y-1.5 text-xs text-[#2D2A2A]/80 font-light">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-mono">₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  {savings > 0 && (
                    <div className="flex justify-between text-[#8B6B74] font-medium">
                      <span>Luxury Savings (10% over ₹12,000)</span>
                      <span className="font-mono">-₹{savings.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span className="text-emerald-600 uppercase tracking-widest text-[9px] font-semibold">
                      Complimentary
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[#2D2A2A]/10 pt-3 text-sm font-semibold text-[#2D2A2A]">
                    <span>Total Estimated</span>
                    <span className="font-mono text-base font-medium">₹{total.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="w-full bg-[#2D2A2A] hover:bg-[#8B6B74] disabled:bg-[#2D2A2A]/70 text-white font-sans text-xs tracking-widest uppercase rounded-full py-4 flex items-center justify-center space-x-2 transition-colors duration-300"
                >
                  {isCheckingOut ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                      <span>Securing Connection...</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-3.5 h-3.5" />
                      <span>Secure Checkout</span>
                    </>
                  )}
                </button>

                <p className="text-[9px] text-center text-[#8B6B74] uppercase tracking-wider">
                  ✦ Fully Insured & Handcrafted with Intention ✦
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
