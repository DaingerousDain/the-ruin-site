import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=2400" 
          alt="The Ruin Jungle Pool and Huts" 
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-black/20 to-black/40"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl">
        <div className="flex flex-col items-center">
          <div className="mb-6 overflow-hidden">
            <span className="block text-orange-500 font-black tracking-[0.8em] uppercase text-[10px] animate-pulse">
              Hiriketiya • Sri Lanka
            </span>
          </div>
          
          <h1 className="font-serif text-7xl md:text-9xl lg:text-[11rem] text-white leading-none tracking-tighter drop-shadow-2xl select-none">
            The <span className="italic text-orange-500 relative">Ruin</span>
          </h1>
          
          <p className="mt-8 text-lg md:text-2xl text-stone-200 font-serif italic max-w-xl leading-relaxed">
            A sanctuary where the jungle whispers to the surf, and the fire never goes out.
          </p>

          <div className="mt-14 flex flex-col sm:flex-row gap-6 justify-center w-full max-w-sm mx-auto">
            <a href="#menu" className="group relative px-10 py-5 bg-white text-black font-bold tracking-[0.3em] uppercase text-[10px] overflow-hidden transition-all duration-300">
              <span className="relative z-10 group-hover:text-white transition-colors duration-300">Explore Menu</span>
              <div className="absolute inset-0 bg-orange-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </a>
            <a href="#about" className="px-10 py-5 glass text-white font-bold tracking-[0.3em] uppercase text-[10px] hover:bg-white hover:text-black transition-all duration-500 text-center">
              Our Story
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-4 opacity-40">
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent"></div>
        <span className="text-[8px] font-black tracking-[0.5em] uppercase text-white vertical-text">Scroll</span>
      </div>
    </section>
  );
};