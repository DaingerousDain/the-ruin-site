import React from 'react';

const TESTIMONIALS = [
  {
    user: "James W.",
    location: "Melbourne, AU",
    text: "The sourdough pizza here is easily the best in Sri Lanka. The vibes are immaculate—rustic, open-air, right on the sand. A must visit in Hiriketiya!",
    source: "TripAdvisor",
    rating: 5,
    date: "Dec 2023"
  },
  {
    user: "Sophie L.",
    location: "London, UK",
    text: "Total hidden gem. The Sunset Spirit cocktail is a game changer. Perfect view of the surfers and the staff are incredibly friendly.",
    source: "Google Reviews",
    rating: 5,
    date: "Jan 2024"
  },
  {
    user: "Carlos M.",
    location: "Madrid, ES",
    text: "The perfect balance of jungle wildness and high-quality food. Highly recommended for dinner after a long day in the water.",
    source: "Wanderlog",
    rating: 5,
    date: "Nov 2023"
  }
];

export const Reviews: React.FC = () => {
  return (
    <section className="py-32 bg-[#080808] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="text-center mb-24">
          <span className="text-orange-500 font-black tracking-[0.5em] uppercase text-[10px] block mb-4">The Guest Log</span>
          <h2 className="font-serif text-6xl md:text-8xl text-white tracking-tighter">Verified Vibes</h2>
          <div className="h-[1px] w-32 bg-white/10 mx-auto mt-10"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((review, i) => (
            <div key={i} className="flex flex-col h-full bg-white/[0.02] p-12 border border-white/5 hover:border-orange-500/30 transition-all duration-700 group">
              <div className="mb-10 flex justify-between items-start">
                <div className="flex space-x-1">
                  {[...Array(review.rating)].map((_, star) => (
                    <svg key={star} className="w-3 h-3 text-orange-500 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-[8px] font-black text-stone-600 uppercase tracking-[0.3em]">{review.date}</span>
              </div>
              
              <blockquote className="flex-grow text-stone-300 text-xl leading-relaxed mb-12 font-serif italic group-hover:text-white transition-colors duration-500">
                "{review.text}"
              </blockquote>

              <div className="pt-8 border-t border-white/5 mt-auto flex items-center justify-between">
                <div>
                  <h4 className="text-white text-[10px] font-black tracking-widest uppercase mb-1">{review.user}</h4>
                  <p className="text-orange-500/70 text-[8px] tracking-[0.4em] uppercase font-bold">{review.location}</p>
                </div>
                <div className="px-3 py-1 border border-white/10 rounded-full">
                  <span className="text-[8px] text-stone-500 font-black uppercase tracking-widest">{review.source}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Trust Banner */}
        <div className="mt-32 relative">
          <div className="absolute inset-0 bg-orange-600 blur-[120px] opacity-10"></div>
          <div className="relative glass p-12 md:p-20 flex flex-col md:flex-row items-center justify-between gap-12 overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rotate-45 translate-x-32 -translate-y-32"></div>
            
            <div className="text-center md:text-left relative z-10 max-w-lg">
              <h4 className="text-white text-4xl md:text-5xl font-serif mb-6 leading-tight tracking-tight">The Best Pizza on the South Coast.</h4>
              <p className="text-stone-400 text-[10px] font-black tracking-[0.4em] uppercase">Join 50,000+ yearly visitors in the heart of the bay.</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-6 w-full md:w-auto relative z-10">
               <button className="px-12 py-5 bg-white text-black text-[10px] font-black tracking-[0.3em] uppercase hover:bg-orange-600 hover:text-white transition-all duration-500 shadow-2xl">
                Reserve a Table
              </button>
               <a href="#" className="px-12 py-5 border border-white/20 text-white text-[10px] font-black tracking-[0.3em] uppercase hover:bg-white/5 transition-all text-center">
                Read Reviews
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};