'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import QuickViewModal from '@/components/QuickViewModal';
import ToastContainer from '@/components/ToastContainer';
import { PRODUCTS, CATEGORY_DETAILS } from '@/data/products';
import { useApp } from '@/context/AppContext';
import { Heart, ShoppingBag, Eye, ArrowRight, Star, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const HERO_IMAGES = [
  '/as1/Gemini_Generated_Image_9w2cg99w2cg99w2c.webp',
  '/as1/Gemini_Generated_Image_hc7sgfhc7sgfhc7s (1).webp',
  '/as1/Gemini_Generated_Image_nd8uxrnd8uxrnd8u.webp',
  '/as1/Gemini_Generated_Image_o7lwzio7lwzio7lw.webp'
];

export default function Homepage() {
  const { addToCart, toggleWishlist, isInWishlist, openQuickView } = useApp();
  const [activeReviewIndex, setActiveReviewIndex] = useState(0);
  const [activeLightboxImg, setActiveLightboxImg] = useState<string | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  // References for scrolling effects
  const heroRef = useRef<HTMLDivElement>(null);

  // Auto-slide hero images
  useEffect(() => {
    const slideTimer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 6000);
    return () => clearInterval(slideTimer);
  }, []);

  // Testimonials
  const reviews = [
    {
      name: 'Elena R.',
      text: 'The necklace received was even more beautiful in person. You can really see the care and detail that went into it. It is my new favorite everyday piece.',
      role: 'Verified Customer',
      rating: 5,
      avatar: '/assets/Gemini_Generated_Image_hc7sgfhc7sgfhc7s.webp'
    },
    {
      name: 'Marcus T.',
      text: 'I commissioned a custom ocean river coffee table and it exceeds all expectations. It captures the natural lacing and depth of real waves. Worth every penny!',
      role: 'Custom Client',
      rating: 5,
      avatar: '/assets/Gemini_Generated_Image_2nd6q12nd6q12nd6.webp'
    },
    {
      name: 'Sarah K.',
      text: 'Quick shipping and beautiful packaging. It felt like receiving a meaningful gift from a friend. The resin quality is incredibly clear and polished.',
      role: 'Verified Customer',
      rating: 5,
      avatar: '/assets/Gemini_Generated_Image_fnvddbfnvddbfnvd.webp'
    }
  ];

  // Auto-scroll testimonials carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveReviewIndex((prev) => (prev + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const bestSellers = PRODUCTS.filter(p => p.isBestSeller).slice(0, 4);

  // Inspiration masonry photos
  const inspirationPhotos = [
    '/assets/Gemini_Generated_Image_ipd80hipd80hipd8.webp',
    '/assets/Gemini_Generated_Image_nt6hfont6hfont6h.webp',
    '/assets/Gemini_Generated_Image_xg9nbixg9nbixg9n.webp',
    '/assets/Gemini_Generated_Image_ys0d68ys0d68ys0d.webp',
    '/assets/Gemini_Generated_Image_6b2hob6b2hob6b2h.webp',
    '/assets/Gemini_Generated_Image_7nae7y7nae7y7nae.webp',
  ];

  // Journey steps
  const journeySteps = [
    {
      num: '01',
      title: 'Design Consultation',
      desc: 'We map out your vision, colors, sizes, and element inclusions (like flowers, leaves, or gold foil) to outline your dream piece.',
      img: '/assets/Gemini_Generated_Image_te3vvfte3vvfte3v.webp'
    },
    {
      num: '02',
      title: 'Material Selection',
      desc: 'Our artisans hand-select premium woods (walnut, oak, acacia) and cure the perfect botanical specimens for your specific piece.',
      img: '/assets/Gemini_Generated_Image_grlfh5grlfh5grlf.webp'
    },
    {
      num: '03',
      title: 'Resin Pouring',
      desc: 'Using multiple layers poured over days, we build dimensional depth. Wave effects are hand-shaped using precision heat manipulation.',
      img: '/assets/Gemini_Generated_Image_9ce1j79ce1j79ce1.webp'
    },
    {
      num: '04',
      title: 'Curing Process',
      desc: 'The piece is cured in a climate-controlled dust-free environment for up to 72 hours per layer to ensure maximum hardness and clarity.',
      img: '/assets/Gemini_Generated_Image_u2wm8cu2wm8cu2wm.webp'
    },
    {
      num: '05',
      title: 'Finishing & Polishing',
      desc: 'Each item is sanded down to micro-levels, buffed with organic waxes, and hand-polished to a beautiful, premium mirror glass finish.',
      img: '/assets/Gemini_Generated_Image_q7njbfq7njbfq7nj.webp'
    },
    {
      num: '06',
      title: 'Delivered To You',
      desc: 'Your custom creation is wrapped inside a luxury keepsake box and securely delivered, ready to elevate your home for decades.',
      img: '/assets/Gemini_Generated_Image_2nd6q12nd6q12nd6.webp'
    }
  ];

  return (
    <div className="bg-[#FDF3F5] min-h-screen text-[#2D2A2A] font-sans overflow-x-hidden relative">
      <Navbar />
      <CartDrawer />
      <QuickViewModal />
      <ToastContainer />

      {/* 1. Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-[calc(100vh-80px)] flex items-center overflow-hidden bg-white text-[#2D2A2A] font-sans"
      >
        {/* Slideshow Background */}
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 1.2, ease: 'easeInOut' }}
              className="absolute inset-0 w-full h-full"
            >
              <img
                src={HERO_IMAGES[currentSlide]}
                alt={`Premium Resin Art ${currentSlide + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#FDF3F5] via-[#FDF3F5]/50 to-transparent" />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 py-24 flex items-center">
          <div className="max-w-2xl text-left">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: {
                      staggerChildren: 0.15
                    }
                  }
                }}
                className="space-y-6 md:space-y-8"
              >
                {/* Brand label */}
                <motion.span
                  variants={{
                    hidden: { opacity: 0, y: 15 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
                  }}
                  className="inline-block font-sans text-xs md:text-sm tracking-[0.2em] uppercase text-[#8B6B74] font-medium"
                >
                  Ethereal Resin Studio
                </motion.span>

                {/* Title */}
                <motion.h1
                  variants={{
                    hidden: { opacity: 0, y: 15 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
                  }}
                  className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#2D2A2A] leading-tight font-light"
                >
                  Preserving Nature's <span className="text-[#8B6B74] italic font-normal">Whispers</span> <br />
                  in Glassy Stillness
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                  variants={{
                    hidden: { opacity: 0, y: 15 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
                  }}
                  className="font-sans text-sm sm:text-base md:text-lg text-[#2D2A2A]/80 leading-relaxed font-light"
                >
                  Each piece is a slow-poured dream, capturing the delicate dance of light, petals, and gold leaf within artisanal resin shells.
                </motion.p>

                {/* Action Buttons */}
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 15 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
                  }}
                  className="flex flex-wrap gap-4 pt-2"
                >
                  <Link
                    href="/shop"
                    className="bg-[#8B6B74] text-white hover:bg-[#2D2A2A] px-8 py-4 rounded-full text-xs tracking-widest uppercase transition-all duration-300 shadow-[0px_10px_30px_rgba(139,107,116,0.3)] flex items-center gap-2 group font-medium"
                  >
                    <span>Explore Collections</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link
                    href="/custom-orders"
                    className="bg-white/40 backdrop-blur-md border border-[#8B6B74]/20 text-[#8B6B74] hover:bg-[#FDF3F5] px-8 py-4 rounded-full text-xs tracking-widest uppercase transition-all duration-300 font-medium"
                  >
                    Our Process
                  </Link>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#8B6B74]/40 z-10">
          <div className="w-[1px] h-12 bg-gradient-to-b from-[#8B6B74]/40 to-transparent" />
          <div className="w-5 h-8 border border-[#8B6B74]/30 rounded-full flex justify-center p-1">
            <motion.div
              animate={{
                y: [0, 12, 0],
                opacity: [1, 0, 1]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
              className="w-1 h-1 bg-[#8B6B74] rounded-full"
            />
          </div>
        </div>
      </section>

      {/* 2. Featured Categories */}
      <section className="bg-[#F6E3E6] py-20 px-6 md:px-12 border-y border-[#2D2A2A]/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
            <span className="text-[10px] tracking-[0.25em] uppercase font-light text-[#8B6B74]">Shop By Category</span>
            <h2 className="font-serif text-3xl md:text-4xl font-light">Curated Collections</h2>
            <div className="h-[1px] w-12 bg-[#8B6B74] mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.values(CATEGORY_DETAILS).map((cat) => (
              <Link key={cat.name} href={`/shop?category=${encodeURIComponent(cat.name)}`}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-md border border-black/5 flex flex-col group h-full"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#FDF3F5] relative">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-750"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-300" />
                  </div>
                  <div className="p-6 flex-grow flex flex-col justify-between items-start text-left">
                    <div>
                      <h3 className="font-serif text-xl text-[#2D2A2A] group-hover:text-[#8B6B74] transition-colors">
                        {cat.name}
                      </h3>
                      <p className="font-sans text-xs text-[#2D2A2A]/60 leading-relaxed font-light mt-1.5">
                        {cat.description}
                      </p>
                    </div>
                    <span className="mt-6 inline-flex items-center space-x-1.5 text-[10px] tracking-widest uppercase text-[#8B6B74] font-medium border-b border-transparent group-hover:border-[#8B6B74] pb-0.5 transition-all">
                      <span>Explore</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Best Sellers */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-end mb-16 gap-6 text-left">
          <div className="space-y-3">
            <span className="text-[10px] tracking-[0.25em] uppercase font-light text-[#8B6B74]">Curated Pieces</span>
            <h2 className="font-serif text-3xl md:text-4xl font-light">Best Sellers</h2>
          </div>
          <Link
            href="/shop"
            className="text-xs tracking-widest uppercase font-medium text-[#2D2A2A] hover:text-[#8B6B74] flex items-center space-x-2 border-b border-[#2D2A2A]/20 hover:border-[#8B6B74] pb-1 transition-all"
          >
            <span>View All Collections</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 4-column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {bestSellers.map((product) => {
            const wished = isInWishlist(product.id);
            return (
              <div key={product.id} className="group relative flex flex-col justify-between text-left">
                <div className="relative aspect-[0.95] w-full rounded-2xl overflow-hidden bg-white border border-black/5 shadow-sm mb-4">
                  <img
                    src={product.images[0]}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
                    <span className="bg-[#F2D6E3] text-[#2D2A2A] text-[9px] tracking-widest uppercase px-2.5 py-0.5 rounded-full font-light">
                      Best Seller
                    </span>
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
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Custom Resin Experience (Wizard CTA) */}
      <section className="bg-[#F6E3E6] py-20 px-6 md:px-12 border-t border-[#2D2A2A]/5 relative overflow-hidden">
        {/* Subtle blur circles in background for luxury touch */}
        <div className="absolute top-1/2 left-[-100px] w-96 h-96 rounded-full bg-[#F2D6E3]/20 blur-[120px]" />
        <div className="absolute bottom-[-100px] right-[-100px] w-96 h-96 rounded-full bg-[#DCC8F3]/20 blur-[120px]" />

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 relative z-10">
          {/* Left: Pour Image */}
          <div className="flex-1 w-full max-w-[500px] lg:max-w-none rounded-3xl overflow-hidden shadow-xl relative aspect-[4/3] bg-white border border-black/5">
            <img
              src="/assets/Gemini_Generated_Image_9ce1j79ce1j79ce1.webp"
              alt="Bespoke resin pouring"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute bottom-4 left-4 bg-white/85 backdrop-blur-md rounded-full py-1.5 px-4 text-[9px] tracking-widest uppercase shadow-sm border border-black/5">
              ✦ Hand-poured with intention
            </div>
          </div>

          {/* Right: Message & Action */}
          <div className="flex-1 text-left space-y-6 lg:pl-8">
            <span className="bg-[#DCC8F3] text-[#2D2A2A] text-[9px] tracking-widest uppercase px-3 py-1 rounded-full font-sans font-light">
              Bespoke Creations
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#2D2A2A] font-light leading-snug">
              Bring Your Vision to Life
            </h2>
            <p className="font-sans text-sm text-[#2D2A2A]/70 leading-relaxed font-light">
              Every piece of resin is a frozen moment of magic. Collaborate with our artisans to create a custom heirloom that captures your unique story, from wedding flower preservation to personalized interior accents.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/custom-orders"
                className="bg-[#2D2A2A] hover:bg-[#8B6B74] text-white text-xs tracking-widest uppercase rounded-full px-8 py-4 transition-colors duration-300 shadow-sm"
              >
                Start Your Custom Design
              </Link>
              <a
                href="#journey"
                className="bg-transparent hover:bg-black/5 border border-[#2D2A2A]/20 text-[#2D2A2A] text-xs tracking-widest uppercase rounded-full px-8 py-4 transition-colors"
              >
                View Process
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Artisan Story */}
      <section id="artisan-story" className="py-24 px-6 md:px-12 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
        {/* Left Side: Portrait Image (Process) */}
        <div className="flex-1 w-full max-w-[480px] md:max-w-none aspect-[0.95] rounded-[40px] overflow-hidden shadow-2xl relative bg-white border border-black/5">
          <img
            src="/assets/Gemini_Generated_Image_q7njbfq7njbfq7nj.webp"
            alt="Artisan workspace"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
          />
          {/* Subtle text label inside */}
          <div className="absolute bottom-6 left-6 text-white text-left max-w-xs drop-shadow-md">
            <span className="text-[10px] tracking-widest uppercase font-semibold">Artist Workspace</span>
            <p className="text-sm font-serif italic mt-0.5">Crafted with artisan spirit.</p>
          </div>
        </div>

        {/* Right Side: Text Story */}
        <div className="flex-1 text-left space-y-6 md:space-y-8">
          <span className="text-[10px] tracking-[0.25em] uppercase font-light text-[#8B6B74]">Our Story</span>
          <h2 className="font-serif text-3xl md:text-4xl text-[#2D2A2A] font-light leading-tight">
            Crafted With All Senses <br />
            & Organic Elements
          </h2>
          <div className="space-y-4 text-sm text-[#2D2A2A]/70 leading-relaxed font-light">
            <p>
              We believe that the objects surrounding you should tell stories. At Resin Muse, each piece is born from a synergy of premium hardwood, preserved botanicals, and optically clear, solvent-free epoxy.
            </p>
            <p>
              Our journey started in a small, sunlit studio with a simple goal: preserving the organic beauty of nature forever in high-gloss, crystal-clear structures. Every piece is poured by hand, ensuring that no two items are ever identical—much like the people who own them.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6 pt-4 text-left border-t border-[#2D2A2A]/10">
            <div>
              <span className="font-mono text-xl text-[#8B6B74]">100%</span>
              <p className="text-[10px] tracking-wider uppercase text-[#2D2A2A]/60 font-semibold mt-1">Handmade Process</p>
            </div>
            <div>
              <span className="font-mono text-xl text-[#8B6B74]">Premium</span>
              <p className="text-[10px] tracking-wider uppercase text-[#2D2A2A]/60 font-semibold mt-1">Sustainably Sourced Wood</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Resin Creation Journey (Timeline) */}
      <section id="journey" className="bg-[#F6E3E6] py-24 px-6 md:px-12 border-y border-[#2D2A2A]/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-20 space-y-3">
            <span className="text-[10px] tracking-[0.25em] uppercase font-light text-[#8B6B74]">The Journey of Your Piece</span>
            <h2 className="font-serif text-3xl md:text-4xl font-light">From Concept to Delivery</h2>
            <div className="h-[1px] w-12 bg-[#8B6B74] mx-auto mt-4" />
          </div>

          <div className="relative space-y-24 before:absolute before:inset-0 before:left-4 md:before:left-1/2 before:w-[1px] before:bg-[#8B6B74]/20">
            {journeySteps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={step.num} className={`relative flex flex-col md:flex-row items-center gap-12 md:gap-20 ${isEven ? 'md:flex-row-reverse' : ''}`}>
                  {/* Timeline bullet */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#FDF3F5] border border-[#8B6B74] flex items-center justify-center z-10 shadow-sm text-xs font-mono text-[#8B6B74]">
                    {step.num}
                  </div>

                  {/* Content (Text) */}
                  <div className="flex-1 w-full pl-12 md:pl-0 text-left md:text-right md:odd:text-left space-y-3">
                    <span className="font-mono text-xs text-[#8B6B74]">Phase {step.num}</span>
                    <h3 className="font-serif text-xl font-normal text-[#2D2A2A]">{step.title}</h3>
                    <p className="font-sans text-xs sm:text-sm text-[#2D2A2A]/70 leading-relaxed font-light max-w-md md:ml-auto md:odd:ml-0 md:even:mr-auto">
                      {step.desc}
                    </p>
                  </div>

                  {/* Image Card */}
                  <div className="flex-1 w-full pl-12 md:pl-0">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="aspect-[16/10] w-full rounded-2xl overflow-hidden shadow-md bg-white border border-black/5 max-w-md md:odd:mr-auto md:even:ml-auto"
                    >
                      <img src={step.img} alt={step.title} className="w-full h-full object-cover" />
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Inspiration Gallery (Pinterest Masonry) */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
          <span className="text-[10px] tracking-[0.25em] uppercase font-light text-[#8B6B74]">Inspiration Gallery</span>
          <h2 className="font-serif text-3xl md:text-4xl font-light">Resin in the Wild</h2>
          <p className="font-sans text-xs text-[#2D2A2A]/60 leading-relaxed font-light max-w-sm mx-auto">
            Browse beautiful scenes showing how collectors style our resin designs in premium modern spaces.
          </p>
        </div>

        {/* Pinterest Masonry layout */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {inspirationPhotos.map((photo, idx) => (
            <motion.div
              key={photo}
              whileHover={{ scale: 1.01 }}
              onClick={() => setActiveLightboxImg(photo)}
              className="break-inside-avoid bg-white rounded-2xl overflow-hidden shadow-sm border border-black/5 cursor-zoom-in relative group"
            >
              <img src={photo} alt={`Inspiration ${idx}`} className="w-full h-auto object-cover" />
              <div className="absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="bg-white/90 backdrop-blur-sm rounded-full py-1.5 px-4 text-[9px] tracking-widest uppercase text-[#2D2A2A] shadow-sm font-medium">
                  View Detail
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Masonry Lightbox */}
      <AnimatePresence>
        {activeLightboxImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 cursor-zoom-out"
            onClick={() => setActiveLightboxImg(null)}
          >
            <button className="absolute top-6 right-6 text-white hover:opacity-75 transition-opacity" onClick={() => setActiveLightboxImg(null)}>
              <X className="w-6 h-6" />
            </button>
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="max-w-4xl max-h-[90vh] rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={activeLightboxImg} alt="Lightbox view" className="w-auto h-auto max-h-[85vh] max-w-full object-contain" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 8. Customer Reviews (Glassmorphism Carousel) */}
      <section className="bg-[#F6E3E6] py-24 px-6 md:px-12 border-y border-[#2D2A2A]/5 relative overflow-hidden">
        <div className="absolute top-[-150px] right-[-150px] w-96 h-96 rounded-full bg-[#F2D6E3]/15 blur-[120px]" />

        <div className="max-w-4xl mx-auto text-center space-y-12 relative z-10">
          <div className="space-y-3">
            <span className="text-[10px] tracking-[0.25em] uppercase font-light text-[#8B6B74]">Resin Muse Community</span>
            <h2 className="font-serif text-3xl font-light">Shared Experiences</h2>
          </div>

          {/* Glassmorphic Testimonial Card */}
          <div className="relative h-64 flex items-center justify-center">
            <AnimatePresence mode="wait">
              {reviews.map((rev, idx) => {
                if (idx !== activeReviewIndex) return null;
                return (
                  <motion.div
                    key={rev.name}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.4 }}
                    className="glass w-full rounded-[32px] p-8 md:p-12 shadow-sm border border-white/40 flex flex-col items-center justify-between min-h-[200px]"
                  >
                    <div className="flex justify-center gap-1 text-[#D4AF37] mb-4">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <p className="font-serif text-base md:text-lg italic text-[#2D2A2A]/85 leading-relaxed max-w-2xl">
                      "{rev.text}"
                    </p>
                    <div className="flex items-center gap-3 mt-6">
                      <div className="w-8 h-8 rounded-full overflow-hidden bg-white border border-[#2D2A2A]/10">
                        <img src={rev.avatar} alt={rev.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="text-left">
                        <h4 className="font-sans text-xs font-semibold text-[#2D2A2A]">{rev.name}</h4>
                        <span className="text-[9px] tracking-wider uppercase text-[#8B6B74]">{rev.role}</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Carousel Toggles */}
          <div className="flex justify-center items-center space-x-6">
            <button
              onClick={() => setActiveReviewIndex((prev) => (prev - 1 + reviews.length) % reviews.length)}
              className="w-10 h-10 rounded-full bg-white hover:bg-[#8B6B74] hover:text-white text-[#2D2A2A] shadow-sm flex items-center justify-center transition-colors duration-300"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2">
              {reviews.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveReviewIndex(idx)}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeReviewIndex ? 'w-4 bg-[#8B6B74]' : 'bg-[#8B6B74]/30'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
            <button
              onClick={() => setActiveReviewIndex((prev) => (prev + 1) % reviews.length)}
              className="w-10 h-10 rounded-full bg-white hover:bg-[#8B6B74] hover:text-white text-[#2D2A2A] shadow-sm flex items-center justify-center transition-colors duration-300"
              aria-label="Next review"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* 9. Instagram Section */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
          <span className="text-[10px] tracking-[0.25em] uppercase font-light text-[#8B6B74]">Social Gallery</span>
          <h2 className="font-serif text-3xl md:text-4xl font-light">Follow Our Creative Journey</h2>
          <a
            href="https://www.instagram.com/resin_muse_?igsh=MWlxaWNmZGlpNHRlOA=="
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs tracking-widest text-[#8B6B74] uppercase border-b border-[#8B6B74]/20 hover:border-[#8B6B74] pb-0.5 transition-all mt-1 inline-block"
          >
            @resin_muse_
          </a>
        </div>

        {/* 6-8 Images in Instagram Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            '/assets/Gemini_Generated_Image_hc7sgfhc7sgfhc7s.webp',
            '/assets/Gemini_Generated_Image_2nd6q12nd6q12nd6.webp',
            '/assets/Gemini_Generated_Image_fnvddbfnvddbfnvd.webp',
            '/assets/Gemini_Generated_Image_j27yboj27yboj27y.webp',
            '/assets/Gemini_Generated_Image_yx2srlyx2srlyx2s.webp',
            '/assets/Gemini_Generated_Image_u2wm8cu2wm8cu2wm.webp',
          ].map((img, idx) => (
            <a
              key={idx}
              href="https://www.instagram.com/resin_muse_?igsh=MWlxaWNmZGlpNHRlOA=="
              target="_blank"
              rel="noopener noreferrer"
              className="aspect-square rounded-2xl overflow-hidden shadow-sm relative group bg-[#F6E3E6]"
            >
              <img src={img} alt={`Instagram ${idx}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-[10px] text-white tracking-widest uppercase font-sans font-medium">
                  View on Instagram
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 10. Newsletter */}
      <section className="pb-24 px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 20 }}
          viewport={{ once: true }}
          className="gradient-blush rounded-[40px] py-16 px-8 md:px-16 text-center space-y-6 shadow-xl relative overflow-hidden"
        >
          {/* Decorative shapes inside container */}
          <div className="absolute top-0 left-0 w-48 h-48 rounded-full bg-white/20 blur-2xl" />
          <div className="absolute bottom-0 right-0 w-48 h-48 rounded-full bg-white/20 blur-2xl" />

          <div className="max-w-2xl mx-auto space-y-6 relative z-10">
            <span className="text-[10px] tracking-[0.25em] uppercase text-[#2D2A2A]/60 font-semibold">Resin Muse Inner Circle</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#2D2A2A] font-light">Join Our Inner Circle</h2>
            <p className="font-sans text-xs sm:text-sm text-[#2D2A2A]/70 leading-relaxed font-light">
              Receive exclusive advance previews of collection drops, private commissioning slots, artisan tutorial guides, and limited-edition drops directly to your inbox.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert('Thank you for subscribing! Welcome to the inner circle.');
              }}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-4"
            >
              <input
                type="email"
                placeholder="Enter your email address"
                required
                className="bg-white/80 backdrop-blur-md border border-black/5 rounded-full px-6 py-4 text-xs w-full focus:outline-none focus:bg-white text-[#2D2A2A] font-sans"
              />
              <button
                type="submit"
                className="bg-[#2D2A2A] hover:bg-[#8B6B74] text-white text-xs tracking-widest uppercase rounded-full px-8 py-4 font-sans font-medium transition-colors shadow-md flex-shrink-0"
              >
                Subscribe
              </button>
            </form>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
