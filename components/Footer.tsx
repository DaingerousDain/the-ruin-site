import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050505] py-20 px-6 lg:px-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 items-start mb-20">
          <div className="flex flex-col items-center md:items-start">
            <span className="font-serif text-3xl tracking-tighter text-white uppercase leading-none">The Ruin</span>
            <span className="text-[8px] tracking-[0.8em] uppercase text-orange-500 font-black mt-2">Beach Club • Hiriketiya</span>
          </div>

          <div className="flex flex-col items-center space-y-4">
            <h5 className="text-[10px] font-black tracking-[0.4em] uppercase text-stone-500 mb-2">Navigation</h5>
            <ul className="flex flex-wrap justify-center gap-8 text-[9px] font-bold tracking-[0.3em] uppercase text-stone-300">
              <li><a href="#about" className="hover:text-orange-500 transition-colors">Story</a></li>
              <li><a href="#menu" className="hover:text-orange-500 transition-colors">Menu</a></li>
              <li><a href="#gallery" className="hover:text-orange-500 transition-colors">Gallery</a></li>
              <li><a href="#contact" className="hover:text-orange-500 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div className="flex flex-col items-center md:items-end space-y-4">
            <h5 className="text-[10px] font-black tracking-[0.4em] uppercase text-stone-500 mb-2">Connect</h5>
            <div className="flex space-x-8 text-[9px] font-bold tracking-[0.4em] uppercase text-stone-300">
              <a href="#" className="hover:text-orange-500 transition-colors">Instagram</a>
              <a href="#" className="hover:text-orange-500 transition-colors">Spotify</a>
              <a href="#" className="hover:text-orange-500 transition-colors">Spotify</a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/5 gap-6">
          <p className="text-[8px] tracking-[0.5em] uppercase text-stone-700 font-black">
            © {new Date().getFullYear()} The Ruin Hiriketiya. Locally Crafted.
          </p>
          <div className="flex space-x-6">
            <span className="text-[8px] tracking-[0.4em] uppercase text-stone-800">Privacy</span>
            <span className="text-[8px] tracking-[0.4em] uppercase text-stone-800">Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
};