
import React, { useState } from 'react';
import { MENU_ITEMS } from '../constants';
import { MenuItem } from '../types';

const Menu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<MenuItem['category']>('Pizza');

  const categories: MenuItem['category'][] = ['Pizza', 'Pasta', 'Seafood', 'Desserts'];

  const filteredItems = MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-neutral-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-amber-600 font-semibold tracking-widest uppercase mb-4 block">Selection</span>
          <h2 className="text-4xl md:text-5xl font-serif text-neutral-900 mb-6">Explore Our Menu</h2>
          <p className="text-neutral-500 font-light">Carefully curated dishes inspired by the diverse regions of Italy, prepared with fresh, premium ingredients.</p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-3 rounded-full text-sm font-semibold tracking-widest transition-all ${
                activeCategory === cat 
                ? 'bg-amber-600 text-white shadow-lg scale-105' 
                : 'bg-white text-neutral-600 hover:bg-neutral-100'
              }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
          {filteredItems.map((item) => (
            <div key={item.id} className="group bg-white p-6 flex flex-col md:flex-row gap-6 hover:shadow-xl transition-shadow duration-300 border border-neutral-100">
              <div className="w-full md:w-32 h-32 flex-shrink-0 overflow-hidden rounded-lg">
                <img 
                  src={item.image} 
                  alt={`Authentic Italian ${item.name} - ${item.category}`} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="flex-grow flex flex-col justify-center">
                <div className="flex justify-between items-baseline mb-2">
                  <h3 className="text-xl font-serif font-bold text-neutral-900">{item.name}</h3>
                  <div className="flex-grow border-b border-dotted border-neutral-300 mx-4"></div>
                  <span className="text-amber-600 font-bold">AED {item.price}</span>
                </div>
                <p className="text-neutral-500 font-light text-sm italic">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="text-neutral-400 text-sm mb-6">* All prices are inclusive of 5% VAT. 7% municipality fee may apply.</p>
          <button className="inline-flex items-center text-amber-600 font-bold tracking-widest border-b-2 border-amber-600 pb-1 hover:text-amber-700 hover:border-amber-700 transition-colors">
            DOWNLOAD FULL DRINKS & WINE LIST
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Menu;
