import React from 'react';

const MENU_ITEMS = [
  {
    category: "The Wood Fire",
    subtitle: "Naturally Leavened Sourdough",
    items: [
      { name: "Hiriketiya Hot", price: "2400", desc: "Spiced Salami, Bird's Eye Chili, Wild Honey, Mozzarella." },
      { name: "The Bay Margherita", price: "1900", desc: "Heirloom Tomatoes, Fresh Basil, Buffalo Curd, Olive Oil." },
      { name: "Jungle Green", price: "2200", desc: "Zucchini, Pesto, Cashew Cream, Rocket, Pickled Onion." },
      { name: "Southern Sea", price: "2800", desc: "Local Prawns, Calamari, Garlic Oil, Chili Flakes, Parsley." }
    ]
  },
  {
    category: "The Botanical Bar",
    subtitle: "Tropical Alchemy & Spirits",
    items: [
      { name: "Sunset Spirit", price: "1600", desc: "Artisan Arrack, Fresh Passion Fruit, Cardamom, Ginger Beer." },
      { name: "Ruin Negroni", price: "1800", desc: "Colombo Gin, Campari, Hibiscus-infused Sweet Vermouth." },
      { name: "Island High", price: "1400", desc: "Coconut-washed Rum, Lime, Mint, Soda, King Coconut Water." },
      { name: "Beachside Mule", price: "1500", desc: "Vodka, Lemongrass, Kaffir Lime, House-made Ginger Ale." }
    ]
  }
];

export const MenuSection: React.FC = () => {
  return (
    <section id="menu" className="py-32 px-6 lg:px-12 bg-[#080808] border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <span className="text-orange-500 font-black tracking-[0.5em] uppercase text-[10px] block mb-4">Taste the fire</span>
          <h2 className="font-serif text-6xl md:text-8xl text-white tracking-tighter">The Menu</h2>
          <div className="h-[1px] w-24 bg-orange-600 mx-auto mt-8"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32">
          {MENU_ITEMS.map((section, idx) => (
            <div key={idx} className="space-y-12">
              <div className="space-y-2 border-l-2 border-orange-500 pl-6">
                <h4 className="text-[12px] font-black tracking-[0.3em] uppercase text-white">
                  {section.category}
                </h4>
                <p className="text-stone-500 text-[10px] font-medium tracking-widest uppercase italic">
                  {section.subtitle}
                </p>
              </div>
              
              <div className="space-y-10">
                {section.items.map((item, i) => (
                  <div key={i} className="group cursor-default">
                    <div className="flex justify-between items-baseline mb-2">
                      <span className="text-2xl text-stone-200 font-serif group-hover:text-white transition-colors">{item.name}</span>
                      <div className="flex-grow mx-4 border-b border-white/5 border-dotted translate-y-[-4px]"></div>
                      <span className="text-orange-500 font-serif text-xl">LKR {item.price}</span>
                    </div>
                    <p className="text-stone-500 text-xs font-light max-w-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 text-center">
          <p className="text-stone-600 text-[10px] font-bold tracking-widest uppercase mb-6">All prices are in LKR and inclusive of service charge.</p>
          <a href="#" className="inline-block px-12 py-5 border border-white/10 text-white font-bold tracking-[0.3em] uppercase text-[9px] hover:bg-white hover:text-black transition-all">
            Download Full Menu (PDF)
          </a>
        </div>
      </div>
    </section>
  );
};