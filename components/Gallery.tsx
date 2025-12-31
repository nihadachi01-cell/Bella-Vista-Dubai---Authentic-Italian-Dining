
import React, { useState } from 'react';

const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<{url: string, alt: string} | null>(null);

  // Verified high-quality production images for Dubai Italian dining context
  const images = [
    { url: 'https://images.unsplash.com/photo-1550966842-28aa9060b578?auto=format&fit=crop&q=80&w=1200', alt: 'Bella Vista Dubai Exterior Ambiance', size: 'col-span-1 row-span-1' },
    { url: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=1200', alt: 'Luxury Dining Table Set at Bella Vista', size: 'col-span-1 row-span-1' },
    { url: 'https://images.unsplash.com/photo-1528605248644-14dd04cb21c7?auto=format&fit=crop&q=80&w=1200', alt: 'Authentic Italian Pasta Platter', size: 'col-span-2 row-span-1 md:col-span-1 md:row-span-2' },
    { url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=1200', alt: 'Fine Dining Dessert Presentation', size: 'col-span-1 row-span-1' },
    { url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=1200', alt: 'Our Dedicated Professional Staff', size: 'col-span-1 row-span-1' },
    { url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1200', alt: 'Traditional Brick Oven Italian Pizza', size: 'col-span-1 row-span-1' },
  ];

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-amber-600 font-semibold tracking-widest uppercase mb-4 block">Visuals</span>
          <h2 className="text-4xl font-serif text-neutral-900">Captured Moments</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[250px]">
          {images.map((img, idx) => (
            <div 
              key={idx} 
              className={`${img.size} relative group overflow-hidden rounded-lg cursor-pointer shadow-lg`}
              onClick={() => setSelectedImage({url: img.url, alt: img.alt})}
            >
              <img 
                src={img.url} 
                alt={img.alt} 
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-50"
                loading="lazy"
                decoding="async"
                width={800}
                height={600}
              />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button 
                  className="text-white border-2 border-white px-6 py-2 text-sm uppercase tracking-widest font-bold bg-black/20 hover:bg-white hover:text-black transition-colors pointer-events-none"
                >
                  View Full
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal - Fully Functional */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-10 animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-6 right-6 md:top-10 md:right-10 text-white text-5xl hover:text-amber-500 transition-colors z-[110]"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedImage(null);
            }}
          >
            &times;
          </button>
          <img 
            src={selectedImage.url} 
            alt={selectedImage.alt} 
            className="max-w-full max-h-full object-contain shadow-2xl rounded animate-scale-in"
          />
          <div className="absolute bottom-10 left-0 w-full text-center">
            <p className="text-white font-serif italic text-lg px-4">{selectedImage.alt}</p>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
