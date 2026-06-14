'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { Search, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const { cart, wishlist, setIsCartOpen } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const pathname = usePathname();

  // Calculate total item count in cart
  const cartItemsCount = cart.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on path changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsSearchOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Shop', href: '/shop' },
    { name: 'Custom Orders', href: '/custom-orders' },
    { name: 'Artisan Story', href: '/#artisan-story' },
    { name: 'Journey', href: '/#journey' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#FDF3F5]/85 backdrop-blur-md shadow-sm border-b border-[#2D2A2A]/5 py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden p-2 text-[#2D2A2A] hover:opacity-75 transition-opacity"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Navigation Links - Left (Desktop) */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative font-sans text-xs tracking-widest uppercase text-[#2D2A2A] hover:text-[#8B6B74] transition-colors duration-300 ${
                    isActive ? 'font-medium' : 'font-light'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="navUnderline"
                      className="absolute left-0 right-0 bottom-[-4px] h-[1px] bg-[#8B6B74]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Logo - Center */}
          <Link href="/" className="flex flex-col items-center">
            <span className="font-serif text-2xl md:text-3xl tracking-widest text-[#2D2A2A] uppercase font-light">
              Resin<span className="font-normal text-[#8B6B74]"> Muse</span>
            </span>
            <span className="text-[7px] tracking-[0.25em] uppercase font-light text-[#8B6B74] mt-0.5">
              Handcrafted Luxury
            </span>
          </Link>

          {/* Icons - Right */}
          <div className="flex items-center space-x-2 md:space-x-4">
            {/* Search Icon Trigger */}
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 text-[#2D2A2A] hover:text-[#8B6B74] transition-colors"
              aria-label="Search"
            >
              <Search className="w-4.5 h-4.5" />
            </button>

            {/* Wishlist Link */}
            <Link
              href="/shop?filter=wishlist"
              className="p-2 text-[#2D2A2A] hover:text-[#8B6B74] relative transition-colors"
              aria-label="Wishlist"
            >
              <Heart className="w-4.5 h-4.5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 bg-[#8B6B74] text-white text-[8px] w-3.5 h-3.5 flex items-center justify-center rounded-full font-mono">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="p-2 text-[#2D2A2A] hover:text-[#8B6B74] relative transition-colors"
              aria-label="Shopping Bag"
            >
              <ShoppingBag className="w-4.5 h-4.5" />
              {cartItemsCount > 0 && (
                <span className="absolute top-1 right-1 bg-[#D4AF37] text-[#2D2A2A] text-[8px] w-3.5 h-3.5 flex items-center justify-center rounded-full font-bold">
                  {cartItemsCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Slide down Search Bar */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="fixed top-0 left-0 right-0 z-50 bg-[#F6E3E6] border-b border-[#2D2A2A]/10 shadow-lg px-6 py-6 md:py-8"
          >
            <div className="max-w-4xl mx-auto flex items-center justify-between">
              <div className="flex-grow mr-6 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8B6B74]" />
                <input
                  type="text"
                  placeholder="Search our luxury resin collections..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white border border-[#2D2A2A]/10 focus:border-[#8B6B74] focus:ring-0 rounded-full py-3.5 pl-12 pr-6 text-sm text-[#2D2A2A] placeholder-[#8B6B74]/50 font-sans outline-none transition-colors"
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      window.location.href = `/shop?search=${encodeURIComponent(searchQuery)}`;
                    }
                  }}
                />
              </div>
              <button
                onClick={() => setIsSearchOpen(false)}
                className="p-2 rounded-full hover:bg-black/5 text-[#2D2A2A] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu Sidebar */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-50 bg-black"
            />
            {/* Sidebar */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 bottom-0 left-0 w-80 max-w-[85vw] z-50 bg-[#FDF3F5] shadow-2xl flex flex-col p-8 border-r border-[#2D2A2A]/5"
            >
              <div className="flex items-center justify-between border-b border-[#2D2A2A]/10 pb-6 mb-8">
                <span className="font-serif text-lg tracking-widest uppercase text-[#2D2A2A]">Resin Muse</span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 text-[#2D2A2A] hover:opacity-75"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex flex-col space-y-6 text-left flex-grow">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="font-serif text-xl text-[#2D2A2A] hover:text-[#8B6B74] transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
                <Link
                  href="/shop?filter=wishlist"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-serif text-xl flex items-center text-[#2D2A2A] hover:text-[#8B6B74] transition-colors"
                >
                  My Wishlist ({wishlist.length})
                </Link>
              </nav>

              <div className="border-t border-[#2D2A2A]/10 pt-6 mt-auto">
                <p className="text-[10px] tracking-widest text-[#8B6B74] uppercase mb-1">Resin Muse Studio</p>
                <p className="text-xs text-[#2D2A2A]/60 font-sans">Handcrafted. Beautiful. Artistic. Premium.</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
