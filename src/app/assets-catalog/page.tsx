'use client';

import React from 'react';

const IMAGES = [
  'Gemini_Generated_Image_1xh4yt1xh4yt1xh4.png',
  'Gemini_Generated_Image_2nd6q12nd6q12nd6.png',
  'Gemini_Generated_Image_6b2hob6b2hob6b2h.png',
  'Gemini_Generated_Image_7nae7y7nae7y7nae.png',
  'Gemini_Generated_Image_9ce1j79ce1j79ce1.png',
  'Gemini_Generated_Image_an6a1pan6a1pan6a.png',
  'Gemini_Generated_Image_bb3rvobb3rvobb3r.png',
  'Gemini_Generated_Image_fnvddbfnvddbfnvd.png',
  'Gemini_Generated_Image_grlfh5grlfh5grlf.png',
  'Gemini_Generated_Image_h81ut5h81ut5h81u.png',
  'Gemini_Generated_Image_hc7sgfhc7sgfhc7s.png',
  'Gemini_Generated_Image_hfi5oahfi5oahfi5.png',
  'Gemini_Generated_Image_ipd80hipd80hipd8.png',
  'Gemini_Generated_Image_j27yboj27yboj27y.png',
  'Gemini_Generated_Image_nt6hfont6hfont6h.png',
  'Gemini_Generated_Image_q7njbfq7njbfq7nj.png',
  'Gemini_Generated_Image_te3vvfte3vvfte3v.png',
  'Gemini_Generated_Image_u2wm8cu2wm8cu2wm.png',
  'Gemini_Generated_Image_xg9nbixg9nbixg9n.png',
  'Gemini_Generated_Image_ys0d68ys0d68ys0d.png',
  'Gemini_Generated_Image_yx2srlyx2srlyx2s.png'
];

export default function AssetsCatalog() {
  return (
    <div className="bg-[#FDF3F5] min-h-screen p-8 text-[#2D2A2A]">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12 border-b border-[#2D2A2A]/10 pb-6">
          <h1 className="font-serif text-4xl mb-2">Resin Muse Assets Catalog</h1>
          <p className="text-[#8B6B74]">Use this helper page to preview and map the 21 uploaded images.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {IMAGES.map((imgName, index) => (
            <div key={imgName} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-black/5 flex flex-col">
              <div className="bg-[#F6E3E6] aspect-square w-full relative flex items-center justify-center overflow-hidden">
                <img
                  src={`/assets/${imgName}`}
                  alt={imgName}
                  className="object-cover w-full h-full hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <span className="absolute top-4 left-4 bg-[#2D2A2A] text-white px-3 py-1 text-xs rounded-full font-mono">
                  #{String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="p-4 bg-white flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-mono text-xs text-[#8B6B74] break-all select-all">{imgName}</h3>
                  <div className="mt-2 text-sm text-[#2D2A2A]/80 font-sans">
                    Relative Path: <code className="bg-[#F6E3E6] p-1 rounded text-xs select-all">/assets/{imgName}</code>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
