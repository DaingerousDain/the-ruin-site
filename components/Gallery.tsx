
import React from 'react';

const RUIN_IMAGES = [
  {
    url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800",
    title: "Signature Sourdough",
    tag: "The Oven"
  },
  {
    url: "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=800",
    title: "Tropical Spirits",
    tag: "The Bar"
  },
  {
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800",
    title: "Hiriketiya Bay",
    tag: "The View"
  },
  {
    url: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=800",
    title: "Beach Sessions",
    tag: "The Vibe"
  },
  {
    url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800",
    title: "Hiriketiya Hot Pizza",
    tag: "Must Try"
  },
  {
    url: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&q=80&w=800",
    title: "Night Lights",
    tag: "Evening"
  }
];

export const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-xl">
          <h2 className="text-orange-500 font-bold tracking-[0.4em] uppercase text-xs mb-4">Visual Feed</h2>
          <h3 className="font-serif text-5xl md:text-7xl text-white tracking-tighter leading-none">
            Captured <span className="italic text-teal-400">Atmosphere</span>
          </h3>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <p className="text-white font-bold text-sm tracking-widest uppercase">Follow us</p>
            <p className="text-stone-500 text-xs tracking-widest uppercase">@theruinbeachclub</p>
          </div>
          <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:border-orange-500 transition-colors cursor-pointer group">
            <svg className="w-5 h-5 text-white group-hover:text-orange-500 transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6 lg:px-12">
        {RUIN_IMAGES.map((img, i) => (
          <div 
            key={i} 
            className="group relative h-[450px] overflow-hidden rounded-sm cursor-pointer shadow-2xl"
          >
            <img 
              src={img.url} 
              alt={img.title} 
              className="w-full h-full object-cover transition-transform duration-[3000ms] group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-8 flex flex-col justify-end">
              <span className="text-orange-400 text-[10px] font-black tracking-[0.3em] uppercase mb-2">{img.tag}</span>
              <h4 className="text-white text-3xl font-serif">{img.title}</h4>
              <div className="w-12 h-[2px] bg-orange-500 mt-4 group-hover:w-full transition-all duration-1000"></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
