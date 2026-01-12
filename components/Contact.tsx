
import React from 'react';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 px-6 lg:px-12 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24">
        <div>
          <h2 className="text-teal-400 font-medium tracking-[0.2em] uppercase text-sm mb-2">Find Us</h2>
          <h3 className="font-serif text-5xl text-white mb-8">Visit The Ruin</h3>
          <p className="text-stone-300 mb-12 text-lg font-light leading-relaxed">
            Hiriketiya Beach Road, <br/>
            Dickwella 82200, <br/>
            Sri Lanka.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-teal-500/10 flex items-center justify-center border border-teal-500/20 rounded-sm">
                <svg className="w-5 h-5 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              </div>
              <span className="text-white font-medium">+94 77 123 4567</span>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-orange-500/10 flex items-center justify-center border border-orange-500/20 rounded-sm">
                <svg className="w-5 h-5 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <span className="text-white font-medium">Daily 11:00 AM — 11:00 PM</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 mt-12">
            <a href="https://www.google.com/maps/place/The+Ruin+(beach+club)+Hiriketiya" target="_blank" className="flex items-center space-x-2 px-8 py-4 bg-orange-500 text-white text-xs font-bold tracking-widest uppercase hover:bg-teal-500 transition-all shadow-xl">
              <span>Navigate Now</span>
            </a>
            <a href="https://www.tripadvisor.com" target="_blank" className="flex items-center space-x-2 px-8 py-4 border border-white/10 text-white text-xs font-bold tracking-widest uppercase hover:bg-white/10 transition-all">
              <span>Read All Reviews</span>
            </a>
          </div>
        </div>

        {/* Updated Map: Removed grayscale and stone bg for a cleaner, full-color look */}
        <div className="h-[550px] w-full bg-[#181818] overflow-hidden rounded-sm shadow-2xl relative border border-white/5">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3968.324888252277!2d80.7062558!3d5.9627145!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae137005bf1bddd%3A0x132028481141ad5!2sThe%20Ruin%20(beach%20club)%20Hiriketiya!5e0!3m2!1sen!2slk!4v1700000000000!5m2!1sen!2slk" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full"
          ></iframe>
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-black rounded-sm shadow-md">
            Live Location
          </div>
        </div>
      </div>
    </section>
  );
};
