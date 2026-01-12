import React from 'react';

interface HeaderProps {
  isScrolled: boolean;
}

export const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 px-6 lg:px-12 ${
        isScrolled ? 'bg-[#080808]/95 backdrop-blur-2xl py-3 border-b border-white/5 shadow-2xl' : 'bg-transparent py-10'
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <a href="#" className="group flex items-center space-x-4">
          <div className="flex flex-col">
            <span className="font-serif text-2xl lg:text-3xl tracking-tighter text-white uppercase leading-none block group-hover:text-orange-500 transition-colors">The Ruin</span>
            <div className="flex items-center space-x-2 mt-1">
              <div className="h-[1px] w-4 bg-orange-600"></div>
              <span className="text-[7px] tracking-[0.6em] uppercase text-stone-400 font-black block">Hiriketiya</span>
            </div>
          </div>
        </a>

        <nav className="hidden md:flex items-center space-x-12">
          <ul className="flex items-center space-x-10 text-[9px] font-black tracking-[0.4em] uppercase">
            <li><a href="#about" className="text-stone-400 hover:text-white transition-colors">The Story</a></li>
            <li><a href="#menu" className="text-stone-400 hover:text-white transition-colors">Menu</a></li>
            <li><a href="#gallery" className="text-stone-400 hover:text-white transition-colors">Gallery</a></li>
            <li><a href="#contact" className="text-stone-400 hover:text-white transition-colors">Contact</a></li>
          </ul>
          
          <a href="#contact" className="relative px-8 py-3 bg-white text-black text-[9px] font-black tracking-[0.3em] uppercase overflow-hidden group/btn hover:text-white transition-colors duration-300">
            <span className="relative z-10">Book a Table</span>
            <div className="absolute inset-0 bg-orange-600 translate-x-[-101%] group-hover/btn:translate-x-0 transition-transform duration-300"></div>
          </a>
        </nav>

        <button className="md:hidden text-white p-2">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 8h16M4 16h16" />
          </svg>
        </button>
      </div>
    </header>
  );
};