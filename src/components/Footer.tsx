'use client';

import React from 'react';
import Link from 'next/link';
import { Instagram, Play as PinterestIcon, Heart, Mail } from 'lucide-react'; // Lucide doesn't have a Pinterest icon, let's make a custom SVG for Pinterest or use a generic icon

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#F6E3E6] border-t border-[#2D2A2A]/5 text-[#2D2A2A] pt-16 pb-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        {/* Brand Column */}
        <div className="flex flex-col space-y-4">
          <Link href="/" className="inline-block">
            <span className="font-serif text-2xl tracking-widest text-[#2D2A2A] uppercase font-light">
              Resin<span className="font-normal text-[#8B6B74]"> Muse</span>
            </span>
          </Link>
          <p className="font-sans text-xs leading-relaxed text-[#2D2A2A]/70 max-w-sm font-light">
            Capturing the fleeting beauty of nature within timeless epoxy resin art. Every piece is unique, intentional, and hand-poured with love in our boutique studio.
          </p>
          {/* Social Icons */}
          <div className="flex items-center space-x-4 pt-2">
            <a
              href="https://www.instagram.com/resin_muse_?igsh=MWlxaWNmZGlpNHRlOA=="
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#2D2A2A] hover:bg-[#8B6B74] hover:text-white transition-colors duration-300"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://pinterest.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#2D2A2A] hover:bg-[#8B6B74] hover:text-white transition-colors duration-300"
              aria-label="Pinterest"
            >
              {/* Custom Pinterest Icon */}
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.08 3.16 9.42 7.63 11.16-.1-.95-.2-2.4.04-3.44.22-.93 1.4-5.96 1.4-5.96s-.36-.72-.36-1.77c0-1.66.96-2.9 2.17-2.9 1.02 0 1.51.77 1.51 1.69 0 1.03-.65 2.56-.99 3.99-.28 1.19.6 2.16 1.77 2.16 2.12 0 3.76-2.24 3.76-5.48 0-2.87-2.06-4.87-5-4.87-3.4 0-5.4 2.56-5.4 5.2 0 1.03.4 2.14.9 2.74.1.12.11.23.08.35-.09.38-.29 1.19-.33 1.36-.05.2-.18.24-.41.13-1.52-.7-2.47-2.92-2.47-4.7 0-3.83 2.78-7.35 8.03-7.35 4.22 0 7.5 3.01 7.5 7.03 0 4.19-2.64 7.56-6.3 7.56-1.23 0-2.39-.64-2.79-1.4 0 0-.61 2.33-.76 2.9-.28 1.07-1.02 2.4-1.52 3.22 1.13.33 2.33.51 3.57.51 6.63 0 12-5.37 12-12S18.63 0 12 0z" />
              </svg>
            </a>
            <a
              href="mailto:hello@resinmuse.com"
              className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#2D2A2A] hover:bg-[#8B6B74] hover:text-white transition-colors duration-300"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Shop Links */}
        <div>
          <h3 className="font-sans text-xs font-semibold tracking-widest uppercase mb-4 text-[#8B6B74]">Shop</h3>
          <ul className="space-y-2 text-xs font-light text-[#2D2A2A]/80">
            <li><Link href="/shop?category=Resin%20Jewelry" className="hover:text-[#8B6B74] transition-colors">Resin Jewelry</Link></li>
            <li><Link href="/shop?category=Coasters" className="hover:text-[#8B6B74] transition-colors">Coasters</Link></li>
            <li><Link href="/shop?category=Home%20D%C3%A9cor" className="hover:text-[#8B6B74] transition-colors">Home Décor</Link></li>
            <li><Link href="/shop?category=Bookmarks" className="hover:text-[#8B6B74] transition-colors">Bookmarks</Link></li>
            <li><Link href="/shop?category=Keychains" className="hover:text-[#8B6B74] transition-colors">Keychains</Link></li>
          </ul>
        </div>

        {/* Customer Care */}
        <div>
          <h3 className="font-sans text-xs font-semibold tracking-widest uppercase mb-4 text-[#8B6B74]">Customer Care</h3>
          <ul className="space-y-2 text-xs font-light text-[#2D2A2A]/80">
            <li><Link href="/#faq" className="hover:text-[#8B6B74] transition-colors">FAQ & Support</Link></li>
            <li><Link href="/#journey" className="hover:text-[#8B6B74] transition-colors">Shipping & Delivery</Link></li>
            <li><Link href="/custom-orders" className="hover:text-[#8B6B74] transition-colors">Custom Commissions</Link></li>
            <li><a href="#" className="hover:text-[#8B6B74] transition-colors">Care Instructions</a></li>
            <li><a href="#" className="hover:text-[#8B6B74] transition-colors">Wholesale & Stockists</a></li>
          </ul>
        </div>

        {/* Newsletter Quick Signup */}
        <div>
          <h3 className="font-sans text-xs font-semibold tracking-widest uppercase mb-4 text-[#8B6B74]">Newsletter</h3>
          <p className="text-xs font-light text-[#2D2A2A]/70 mb-4 leading-relaxed">
            Join our inner circle to receive exclusive early access to collection drops, tutorials, and behind-the-scenes stories.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert('Thank you for joining our inner circle!');
            }}
            className="flex flex-col sm:flex-row gap-2"
          >
            <input
              type="email"
              placeholder="Your email"
              required
              className="bg-white border border-[#2D2A2A]/10 rounded-full px-4 py-2 text-xs w-full focus:outline-none focus:border-[#8B6B74] font-sans"
            />
            <button
              type="submit"
              className="bg-[#2D2A2A] text-white hover:bg-[#8B6B74] transition-colors text-xs rounded-full px-6 py-2 tracking-widest uppercase font-sans font-light"
            >
              Join
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-[#2D2A2A]/10 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] tracking-widest text-[#2D2A2A]/50 uppercase font-light">
        <p>© {currentYear} Resin Muse. All rights reserved.</p>
        <p className="flex items-center mt-4 md:mt-0">
          Handcrafted in our studio with love & intention <Heart className="w-3 h-3 text-[#8B6B74] fill-[#8B6B74] ml-1.5" />
        </p>
      </div>
    </footer>
  );
}
