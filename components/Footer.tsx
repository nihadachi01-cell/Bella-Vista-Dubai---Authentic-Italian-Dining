
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-950 text-white py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <h2 className="text-3xl font-serif font-bold tracking-widest text-amber-500 mb-6">BELLA VISTA</h2>
            <p className="text-neutral-400 font-light text-sm leading-relaxed">
              Authentic Italian flavors served with world-class hospitality in the heart of Dubai's Business Bay.
            </p>
          </div>

          <div className="col-span-1">
            <h4 className="text-lg font-serif mb-6">Quick Links</h4>
            <ul className="space-y-4 text-neutral-400 text-sm">
              <li><a href="#home" className="hover:text-amber-500 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-amber-500 transition-colors">About Us</a></li>
              <li><a href="#menu" className="hover:text-amber-500 transition-colors">The Menu</a></li>
              <li><a href="#reservations" className="hover:text-amber-500 transition-colors">Reservations</a></li>
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="text-lg font-serif mb-6">Social</h4>
            <ul className="space-y-4 text-neutral-400 text-sm">
              <li><a href="#" className="hover:text-amber-500 transition-colors uppercase tracking-widest text-xs">Instagram</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors uppercase tracking-widest text-xs">Facebook</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors uppercase tracking-widest text-xs">LinkedIn</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors uppercase tracking-widest text-xs">TripAdvisor</a></li>
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="text-lg font-serif mb-6">Join Our Newsletter</h4>
            <p className="text-neutral-400 text-sm mb-4 font-light">Be the first to know about seasonal menus and exclusive events.</p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-neutral-800 border-none px-4 py-2 w-full text-sm outline-none focus:ring-1 focus:ring-amber-500"
              />
              <button className="bg-amber-600 px-4 py-2 text-white font-bold text-xs uppercase tracking-widest hover:bg-amber-700 transition-all">Join</button>
            </form>
          </div>
        </div>

        <div className="border-t border-neutral-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-neutral-500 tracking-widest">
          <p>© 2024 BELLA VISTA DUBAI. ALL RIGHTS RESERVED.</p>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">PRIVACY POLICY</a>
            <a href="#" className="hover:text-white transition-colors">TERMS OF SERVICE</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
