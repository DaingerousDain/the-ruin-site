import React from 'react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-40 px-6 lg:px-12 bg-[#080808] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
          
          <div className="lg:col-span-7 relative">
            <div className="relative z-10 overflow-hidden shadow-2xl rounded-sm group">
              <img 
                src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=2400" 
                alt="The Sourdough Artisan Ritual" 
                className="w-full h-[550px] lg:h-[700px] object-cover transition-transform duration-[6s] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/10"></div>
            </div>
            <div className="absolute -top-12 -left-12 w-64 h-64 bg-orange-600/5 rounded-full blur-3xl -z-0"></div>
            
            <div className="absolute bottom-12 -right-8 glass p-10 max-w-[300px] hidden md:block border-l-4 border-orange-600 shadow-2xl">
              <span className="text-orange-500 text-5xl font-serif italic block mb-2">48h</span>
              <p className="text-stone-300 text-[10px] font-black tracking-widest uppercase leading-loose">
                Every base is a slow ritual. 48-hour fermentation using wild yeast and filtered seawater.
              </p>
            </div>
          </div>
          
          <div className="lg:col-span-5 space-y-12">
            <div className="space-y-6">
              <span className="text-orange-500 font-black tracking-[0.4em] uppercase text-[10px] block">Heritage & Craft</span>
              <h2 className="font-serif text-6xl md:text-8xl text-white leading-[0.85] tracking-tighter">
                The Sourdough <br/>
                <span className="italic text-stone-500">Ritual.</span>
              </h2>
            </div>
            
            <div className="space-y-8 text-stone-400 text-xl font-light leading-relaxed">
              <p className="first-letter:text-6xl first-letter:font-serif first-letter:text-orange-500 first-letter:float-left first-letter:mr-4 first-letter:mt-2">
                Located on the absolute edge of Hiriketiya, where the jungle canopy dips into the Indian Ocean, The Ruin is a sanctuary for those who appreciate raw craft.
              </p>
              <p>
                We believe in the alchemy of three ingredients: flour, water, and fire. Every pizza is a labor of love, stretched by hand and kissed by the flames of our custom-built wood oven. 
              </p>
            </div>

            <div className="pt-6">
              <a href="#menu" className="inline-block px-12 py-5 bg-orange-600 text-white font-black tracking-[0.3em] uppercase text-[10px] hover:bg-white hover:text-black transition-all duration-500 shadow-xl shadow-orange-900/10">
                Taste the Fire
              </a>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};