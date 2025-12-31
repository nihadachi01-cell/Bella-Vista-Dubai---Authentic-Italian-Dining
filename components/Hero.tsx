
import React from 'react';

const Hero: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Video/Image Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1920" 
          alt="Bella Vista Luxury Italian Restaurant Dining Room with Dubai Skyline View" 
          className="w-full h-full object-cover"
          decoding="async"
          {...{ fetchpriority: "high" } as any}
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <span className="inline-block text-amber-400 font-medium tracking-[0.3em] uppercase mb-4 animate-fade-in-up">
          Authentic Taste of Italy
        </span>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif mb-6 leading-tight animate-fade-in-up">
          Elegance Served Daily in <span className="italic text-amber-400">Dubai</span>
        </h1>
        <p className="text-lg md:text-xl text-neutral-200 mb-10 max-w-2xl mx-auto font-light leading-relaxed animate-fade-in-up delay-100">
          Experience the finest Italian cuisine with breathtaking views of the Dubai skyline. Traditional recipes meeting modern sophistication.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-200">
          <button 
            onClick={() => scrollTo('#menu')}
            className="w-full sm:w-auto px-10 py-4 bg-amber-600 text-white font-bold tracking-widest hover:bg-amber-700 transition-all uppercase text-sm"
          >
            Explore Menu
          </button>
          <button 
            onClick={() => scrollTo('#reservations')}
            className="w-full sm:w-auto px-10 py-4 border-2 border-white text-white font-bold tracking-widest hover:bg-white hover:text-black transition-all uppercase text-sm"
          >
            Book a Table
          </button>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 animate-bounce cursor-pointer" onClick={() => scrollTo('#about')}>
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
