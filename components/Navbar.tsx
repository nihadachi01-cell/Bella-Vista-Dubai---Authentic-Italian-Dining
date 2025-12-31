
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a 
          href="#home" 
          className={`text-2xl font-serif font-bold tracking-widest ${isScrolled ? 'text-neutral-900' : 'text-white'}`}
          onClick={(e) => scrollToSection(e, '#home')}
        >
          BELLA VISTA
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-medium tracking-wide hover:text-amber-600 transition-colors ${isScrolled ? 'text-neutral-700' : 'text-white'}`}
              onClick={(e) => scrollToSection(e, link.href)}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#reservations"
            className={`px-6 py-2 border ${isScrolled ? 'border-amber-600 text-amber-600' : 'border-white text-white'} text-sm font-semibold hover:bg-amber-600 hover:text-white hover:border-amber-600 transition-all`}
            onClick={(e) => scrollToSection(e, '#reservations')}
          >
            BOOK A TABLE
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-neutral-900"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <div className="w-6 h-5 flex flex-col justify-between">
            <span className={`w-full h-0.5 ${isScrolled ? 'bg-neutral-900' : 'bg-white'} transition-all ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`w-full h-0.5 ${isScrolled ? 'bg-neutral-900' : 'bg-white'} transition-all ${isMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`w-full h-0.5 ${isScrolled ? 'bg-neutral-900' : 'bg-white'} transition-all ${isMenuOpen ? '-rotate-45 -translate-y-2.5' : ''}`}></span>
          </div>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-white z-40 flex flex-col items-center justify-center space-y-8 transform transition-transform duration-300 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="text-2xl font-serif font-medium text-neutral-900"
            onClick={(e) => scrollToSection(e, link.href)}
          >
            {link.name}
          </a>
        ))}
        <a
          href="#reservations"
          className="px-8 py-3 bg-amber-600 text-white font-semibold text-lg"
          onClick={(e) => scrollToSection(e, '#reservations')}
        >
          BOOK A TABLE
        </a>
        <button 
          className="absolute top-6 right-6 text-3xl text-neutral-400"
          onClick={() => setIsMenuOpen(false)}
        >
          &times;
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
