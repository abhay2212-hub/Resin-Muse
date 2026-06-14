'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import QuickViewModal from '@/components/QuickViewModal';
import ToastContainer from '@/components/ToastContainer';
import { useApp } from '@/context/AppContext';
import { Check, ArrowRight, ArrowLeft, Paintbrush, Sliders, FileText, Send, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export default function CustomOrdersPage() {
  const [step, setStep] = useState(1);

  // Wizard selections state
  const [category, setCategory] = useState('');
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedInclusions, setSelectedInclusions] = useState<string[]>([]);
  const [dimensions, setDimensions] = useState('Medium (6-12 inches)');
  const [notes, setNotes] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [budget, setBudget] = useState('₹12,000 - ₹25,000');

  // Categories list
  const categories = [
    {
      id: 'serving-tray',
      name: 'Serving Tray',
      desc: 'Functional art for your home',
      image: '/assets/Gemini_Generated_Image_bb3rvobb3rvobb3r.webp',
    },
    {
      id: 'jewelry-set',
      name: 'Jewelry Set',
      desc: 'Intimate, wearable memories',
      image: '/assets/Gemini_Generated_Image_hc7sgfhc7sgfhc7s.webp',
    },
    {
      id: 'coaster-set',
      name: 'Coaster Set',
      desc: 'Elegant table protection',
      image: '/assets/Gemini_Generated_Image_fnvddbfnvddbfnvd.webp',
    },
    {
      id: 'custom-commission',
      name: 'Custom Commission',
      desc: 'A truly unique artistic vision',
      image: '/assets/Gemini_Generated_Image_9ce1j79ce1j79ce1.webp',
    },
  ];

  // Colors list
  const colors = [
    { name: 'Ivory Cream', class: 'bg-[#FDF3F5] border-black/10' },
    { name: 'Deep Turquoise', class: 'bg-[#008080]' },
    { name: 'Blush Pink', class: 'bg-[#F2D6E3]' },
    { name: 'Lavender Mist', class: 'bg-[#DCC8F3]' },
    { name: 'Dusty Mauve', class: 'bg-[#8B6B74]' },
    { name: 'Deep Ocean Blue', class: 'bg-[#004B49]' },
    { name: 'Metallic Gold', class: 'bg-[#D4AF37]' },
  ];

  // Inclusions list
  const inclusions = [
    '24k Gold Leaf Flakes',
    'Dried Lavender Botanicals',
    'Pressed Rose Buds',
    'Real Beach Sand & Shells',
    'Natural Live-Edge Wood Slab',
    'Iridescent Mica Glitters',
  ];

  const handleColorToggle = (colorName: string) => {
    setSelectedColors((prev) =>
      prev.includes(colorName) ? prev.filter((c) => c !== colorName) : [...prev, colorName]
    );
  };

  const handleInclusionToggle = (incName: string) => {
    setSelectedInclusions((prev) =>
      prev.includes(incName) ? prev.filter((i) => i !== incName) : [...prev, incName]
    );
  };

  const handleNextStep = () => {
    if (step === 1 && !category) {
      alert('Please choose a category to continue.');
      return;
    }
    if (step === 2 && selectedColors.length === 0 && selectedInclusions.length === 0) {
      alert('Please select at least one color or inclusion.');
      return;
    }
    setStep(step + 1);
  };

  const handlePrevStep = () => {
    setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      alert('Please fill in your name and email address.');
      return;
    }

    setStep(4);
    confetti({
      particleCount: 200,
      spread: 90,
      origin: { y: 0.5 },
      colors: ['#F2D6E3', '#DCC8F3', '#D4AF37', '#8B6B74'],
    });
  };

  return (
    <div className="bg-[#FDF3F5] min-h-screen text-[#2D2A2A] font-sans pt-28 pb-16 relative">
      <Navbar />
      <CartDrawer />
      <QuickViewModal />
      <ToastContainer />

      <div className="max-w-4xl mx-auto px-6">
        {/* Page Header */}
        <header className="mb-12 text-center max-w-xl mx-auto space-y-4">
          <span className="text-[10px] tracking-[0.25em] uppercase font-light text-[#8B6B74]">Bespoke Studio</span>
          <h1 className="font-serif text-4xl font-light">Request Your Custom Piece</h1>
          <p className="font-sans text-xs sm:text-sm text-[#2D2A2A]/60 leading-relaxed font-light">
            Collaborate directly with our studio artists. Tell us your design preferences, and we will craft a resin heirloom curated for you.
          </p>
        </header>

        {/* Custom Timeline Progress Bar (Steps 1, 2, 3) */}
        {step < 4 && (
          <div className="mb-12 max-w-md mx-auto relative flex items-center justify-between">
            <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[1px] bg-[#2D2A2A]/10 z-0" />
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs z-10 border transition-all ${
                  step >= s
                    ? 'bg-[#2D2A2A] text-white border-transparent shadow-sm'
                    : 'bg-white text-[#2D2A2A]/40 border-[#2D2A2A]/10'
                }`}
              >
                {step > s ? <Check className="w-4 h-4" /> : s}
              </div>
            ))}
          </div>
        )}

        {/* Wizard Form Cards */}
        <div className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-black/5 min-h-[400px] flex flex-col justify-between text-left">
          <AnimatePresence mode="wait">
            {/* STEP 1: CATEGORY */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="space-y-1">
                  <span className="text-[10px] tracking-widest text-[#8B6B74] uppercase font-semibold flex items-center">
                    <Sliders className="w-3.5 h-3.5 mr-1.5" /> Step 1 of 3
                  </span>
                  <h2 className="font-serif text-2xl text-[#2D2A2A] font-light">What shall we create?</h2>
                  <p className="text-xs text-[#2D2A2A]/50 font-light">Select the general category of your custom resin commission.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setCategory(cat.name)}
                      className={`flex items-center gap-4 p-4 rounded-2xl border text-left transition-all ${
                        category === cat.name
                          ? 'border-[#8B6B74] bg-[#F2D6E3]/10 shadow-sm'
                          : 'border-[#2D2A2A]/10 hover:border-[#8B6B74]/50'
                      }`}
                    >
                      <div className="w-16 h-16 rounded-xl bg-[#FDF3F5] overflow-hidden flex-shrink-0 relative">
                        <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h3 className="font-serif text-base text-[#2D2A2A] font-normal">{cat.name}</h3>
                        <p className="text-[10px] text-[#2D2A2A]/50 leading-relaxed font-light">{cat.desc}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* STEP 2: DESIGN ATTRIBUTES */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="space-y-1">
                  <span className="text-[10px] tracking-widest text-[#8B6B74] uppercase font-semibold flex items-center">
                    <Paintbrush className="w-3.5 h-3.5 mr-1.5" /> Step 2 of 3
                  </span>
                  <h2 className="font-serif text-2xl text-[#2D2A2A] font-light">Select Design Accents</h2>
                  <p className="text-xs text-[#2D2A2A]/50 font-light">Choose the color palettes and botanical elements to embed in the epoxy resin layers.</p>
                </div>

                {/* Color accents checkboxes */}
                <div className="space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-[#8B6B74]">Resin Colors (Select Multiple)</h3>
                  <div className="flex flex-wrap gap-3">
                    {colors.map((color) => {
                      const selected = selectedColors.includes(color.name);
                      return (
                        <button
                          key={color.name}
                          onClick={() => handleColorToggle(color.name)}
                          className={`px-4 py-2.5 rounded-full border text-xs font-sans font-light flex items-center gap-2.5 transition-all ${
                            selected
                              ? 'border-[#8B6B74] bg-[#2D2A2A] text-white shadow-sm'
                              : 'border-[#2D2A2A]/10 hover:border-[#8B6B74]/50 text-[#2D2A2A] bg-white'
                          }`}
                        >
                          <span className={`w-3.5 h-3.5 rounded-full border border-black/5 ${color.class}`} />
                          <span>{color.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Inclusions checkboxes */}
                <div className="space-y-3 pt-2">
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-[#8B6B74]">Specimen Inclusions (Select Multiple)</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {inclusions.map((inc) => {
                      const selected = selectedInclusions.includes(inc);
                      return (
                        <button
                          key={inc}
                          onClick={() => handleInclusionToggle(inc)}
                          className={`p-3 rounded-xl border text-left text-xs font-sans font-light flex items-center justify-between transition-all ${
                            selected
                              ? 'border-[#8B6B74] bg-[#F2D6E3]/15'
                              : 'border-[#2D2A2A]/10 hover:border-[#8B6B74]/50 bg-white'
                          }`}
                        >
                          <span>{inc}</span>
                          {selected ? (
                            <span className="w-5 h-5 rounded-full bg-[#8B6B74] text-white flex items-center justify-center text-[10px]">
                              ✓
                            </span>
                          ) : (
                            <span className="w-5 h-5 rounded-full border border-[#2D2A2A]/10" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 3: DETAILS & CONTACT */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="space-y-1">
                  <span className="text-[10px] tracking-widest text-[#8B6B74] uppercase font-semibold flex items-center">
                    <FileText className="w-3.5 h-3.5 mr-1.5" /> Step 3 of 3
                  </span>
                  <h2 className="font-serif text-2xl text-[#2D2A2A] font-light">Specifications & Notes</h2>
                  <p className="text-xs text-[#2D2A2A]/50 font-light">Provide contact details, budget preferences, and custom descriptions for our artists.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Size Select */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider text-[#8B6B74] font-medium">Desired Size</label>
                      <select
                        value={dimensions}
                        onChange={(e) => setDimensions(e.target.value)}
                        className="w-full bg-[#FDF3F5] border border-[#2D2A2A]/10 focus:border-[#8B6B74] rounded-xl py-3 px-4 text-xs outline-none cursor-pointer"
                      >
                        <option>Small (under 6 inches)</option>
                        <option>Medium (6-12 inches)</option>
                        <option>Large (12-24 inches)</option>
                        <option>Table Slab / Furniture</option>
                      </select>
                    </div>

                    {/* Budget Select */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider text-[#8B6B74] font-medium">Estimated Budget</label>
                      <select
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="w-full bg-[#FDF3F5] border border-[#2D2A2A]/10 focus:border-[#8B6B74] rounded-xl py-3 px-4 text-xs outline-none cursor-pointer"
                      >
                        <option>₹4,000 - ₹12,000</option>
                        <option>₹12,000 - ₹25,000</option>
                        <option>₹25,000 - ₹50,000</option>
                        <option>₹50,000 - ₹1,00,000</option>
                        <option>₹1,00,000+</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider text-[#8B6B74] font-medium">Your Name</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Elena R."
                        className="w-full bg-[#FDF3F5] border border-[#2D2A2A]/10 focus:border-[#8B6B74] rounded-xl py-3 px-4 text-xs outline-none"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider text-[#8B6B74] font-medium">Email Address</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="elena@example.com"
                        className="w-full bg-[#FDF3F5] border border-[#2D2A2A]/10 focus:border-[#8B6B74] rounded-xl py-3 px-4 text-xs outline-none"
                      />
                    </div>
                  </div>

                  {/* Notes */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-[#8B6B74] font-medium">Custom requests / inclusions details</label>
                    <textarea
                      rows={4}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Describe what flowers to preserve, names to engrave, wood cuts preferences, or themes to encapsulate..."
                      className="w-full bg-[#FDF3F5] border border-[#2D2A2A]/10 focus:border-[#8B6B74] rounded-xl py-3 px-4 text-xs outline-none resize-none"
                    />
                  </div>
                </form>
              </motion.div>
            )}

            {/* STEP 4: SUCCESS PAGE */}
            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center p-6 space-y-6"
              >
                <div className="w-16 h-16 rounded-full bg-[#F2D6E3] flex items-center justify-center text-[#8B6B74] shadow-sm">
                  <Sparkles className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h2 className="font-serif text-3xl text-[#2D2A2A] font-light">Request Submitted</h2>
                  <p className="text-xs text-[#8B6B74] uppercase tracking-widest">Our artisans are reviewing your request</p>
                </div>
                <p className="font-sans text-sm text-[#2D2A2A]/70 leading-relaxed max-w-sm font-light">
                  Thank you, <strong>{name}</strong>! We have received your custom order request for a <strong>{category}</strong>. A designer will contact you at <strong>{email}</strong> within 24 hours with an initial draft layout design and pricing.
                </p>

                <div className="flex gap-4 pt-4">
                  <Link
                    href="/shop"
                    className="bg-[#2D2A2A] hover:bg-[#8B6B74] text-white text-xs tracking-widest uppercase rounded-full px-8 py-3.5 transition-colors duration-300 font-sans font-light shadow-sm"
                  >
                    Browse Collections
                  </Link>
                  <button
                    onClick={() => {
                      setStep(1);
                      setCategory('');
                      setSelectedColors([]);
                      setSelectedInclusions([]);
                      setNotes('');
                    }}
                    className="bg-transparent hover:bg-[#F6E3E6] border border-[#2D2A2A]/20 text-[#2D2A2A] text-xs tracking-widest uppercase rounded-full px-8 py-3.5 transition-colors font-sans font-light"
                  >
                    Start New Commission
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Action buttons */}
          {step < 4 && (
            <div className="flex justify-between items-center pt-8 border-t border-[#2D2A2A]/10 mt-8">
              {/* Back Button */}
              {step > 1 ? (
                <button
                  onClick={handlePrevStep}
                  className="flex items-center gap-1.5 text-xs text-[#2D2A2A] hover:text-[#8B6B74] uppercase tracking-widest font-sans font-medium transition-all"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
              ) : (
                <div />
              )}

              {/* Next/Submit Button */}
              {step < 3 ? (
                <button
                  onClick={handleNextStep}
                  className="bg-[#2D2A2A] hover:bg-[#8B6B74] text-white text-xs tracking-widest uppercase rounded-full px-8 py-3.5 flex items-center space-x-1.5 transition-colors shadow-sm"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  className="bg-[#2D2A2A] hover:bg-[#8B6B74] text-white text-xs tracking-widest uppercase rounded-full px-8 py-3.5 flex items-center space-x-1.5 transition-colors shadow-sm"
                >
                  <span>Submit Request</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
