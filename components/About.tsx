
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            <div className="relative z-10 rounded-lg overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1200" 
                alt="Our Executive Chef preparing authentic Italian pasta with fresh ingredients" 
                className="w-full h-[600px] object-cover hover:scale-105 transition-transform duration-700"
                loading="lazy"
                decoding="async"
              />
            </div>
            {/* Experience Badge */}
            <div className="absolute -bottom-10 -right-10 bg-amber-600 text-white p-8 rounded-full w-48 h-48 flex flex-col items-center justify-center text-center shadow-xl hidden md:flex">
              <span className="text-3xl font-bold font-serif">25+</span>
              <span className="text-xs uppercase tracking-widest">Years of Tradition</span>
            </div>
            {/* Decorative background element */}
            <div className="absolute -top-10 -left-10 w-48 h-48 bg-neutral-100 rounded-lg -z-0"></div>
          </div>

          <div className="lg:w-1/2 space-y-8">
            <span className="text-amber-600 font-semibold tracking-widest uppercase">Our Story</span>
            <h2 className="text-4xl md:text-5xl font-serif text-neutral-900 leading-tight">
              A Symphony of Italian <br />
              <span className="italic text-neutral-500">Craftsmanship & Flavors</span>
            </h2>
            <p className="text-neutral-600 leading-relaxed text-lg font-light">
              Founded in the heart of Rome and now gracing the Dubai skyline, Bella Vista brings generations of culinary wisdom to your table. Our executive chef uses only the finest San Marzano tomatoes, imported buffalo mozzarella, and daily-caught seafood to recreate the magic of the Mediterranean.
            </p>
            <p className="text-neutral-600 leading-relaxed text-lg font-light">
              Located in the vibrant Business Bay district, our dining room offers an intimate escape from the city hustle, where every meal is treated as a celebration of family, heritage, and the art of fine dining.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-4">
              <div className="border-l-2 border-amber-600 pl-4">
                <h4 className="text-xl font-serif font-bold mb-1">Authentic Ingredients</h4>
                <p className="text-sm text-neutral-500 font-light">Directly sourced from small Italian producers.</p>
              </div>
              <div className="border-l-2 border-amber-600 pl-4">
                <h4 className="text-xl font-serif font-bold mb-1">Dubai Views</h4>
                <p className="text-sm text-neutral-500 font-light">Panoramic skyline views from our terrace.</p>
              </div>
            </div>
            <button className="px-8 py-4 bg-neutral-900 text-white font-bold tracking-widest hover:bg-neutral-800 transition-all uppercase text-sm mt-4">
              Read Our Full Story
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
