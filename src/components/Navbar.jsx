import React, { useState, useEffect } from 'react';
import { ShoppingBag, User, Search, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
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
    { name: 'Home', href: '#' },
    { name: 'Collection', href: '#' },
    { name: 'New Season', href: '#' },
    { name: 'About', href: '#' },
    { name: 'Contact', href: '#' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'glass py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12 flex justify-between items-center">
        
        {/* Mobile Menu Toggle */}
        <button className="md:hidden" onClick={() => setIsMenuOpen(true)}>
          <Menu className={isScrolled ? 'text-luxury-black' : 'text-white'} size={24} />
        </button>

        {/* Logo */}
        <div className={`text-2xl font-bold tracking-[0.2em] uppercase ${isScrolled ? 'text-luxury-black' : 'text-white'}`}>
          LUMIÈRE
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-xs uppercase tracking-widest font-medium transition-colors hover:opacity-50 ${isScrolled ? 'text-luxury-black' : 'text-white'}`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Icons */}
        <div className={`flex items-center space-x-6 ${isScrolled ? 'text-luxury-black' : 'text-white'}`}>
          <button className="hover:opacity-50 transition-opacity hidden sm:block">
            <Search size={20} strokeWidth={1.5} />
          </button>
          <button className="hover:opacity-50 transition-opacity">
            <User size={20} strokeWidth={1.5} />
          </button>
          <button className="relative hover:opacity-50 transition-opacity">
            <ShoppingBag size={20} strokeWidth={1.5} />
            <span className="absolute -top-1 -right-1 bg-luxury-black text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full border border-white">
              0
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 bg-white z-[60] flex flex-col p-12"
          >
            <button className="self-end mb-12" onClick={() => setIsMenuOpen(false)}>
              <X size={32} className="text-luxury-black" />
            </button>
            <div className="flex flex-col space-y-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-4xl font-serif text-luxury-black hover:italic transition-all"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </div>
            <div className="mt-auto border-t border-luxury-gray pt-8 flex space-x-8 text-xs uppercase tracking-widest text-gray-500">
              <a href="#">Instagram</a>
              <a href="#">Twitter</a>
              <a href="#">Stores</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
