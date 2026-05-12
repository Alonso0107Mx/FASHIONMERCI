import React from 'react';
import { Camera, Send, ArrowUpRight, Globe } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-luxury-white pt-24 pb-12 px-6 md:px-12 border-t border-gray-200">
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
          
          {/* Brand Info */}
          <div className="md:col-span-1">
            <h3 className="text-xl font-bold tracking-[0.2em] uppercase mb-8">LUMIÈRE</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-8 max-w-xs">
              A contemporary expression of luxury streetwear, blending traditional craftsmanship with avant-garde aesthetics.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="hover:opacity-50 transition-opacity"><Camera size={18} /></a>
              <a href="#" className="hover:opacity-50 transition-opacity"><Send size={18} /></a>
              <a href="#" className="hover:opacity-50 transition-opacity"><Globe size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-8 text-gray-400">Shop</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-sm uppercase tracking-widest hover:pl-2 transition-all flex items-center group">New Arrivals <ArrowUpRight size={12} className="ml-2 opacity-0 group-hover:opacity-100" /></a></li>
              <li><a href="#" className="text-sm uppercase tracking-widest hover:pl-2 transition-all flex items-center group">Best Sellers <ArrowUpRight size={12} className="ml-2 opacity-0 group-hover:opacity-100" /></a></li>
              <li><a href="#" className="text-sm uppercase tracking-widest hover:pl-2 transition-all flex items-center group">Collection <ArrowUpRight size={12} className="ml-2 opacity-0 group-hover:opacity-100" /></a></li>
              <li><a href="#" className="text-sm uppercase tracking-widest hover:pl-2 transition-all flex items-center group">Archive <ArrowUpRight size={12} className="ml-2 opacity-0 group-hover:opacity-100" /></a></li>
            </ul>
          </div>

          {/* Assistance */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-8 text-gray-400">Assistance</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-sm uppercase tracking-widest hover:pl-2 transition-all">Shipping & Returns</a></li>
              <li><a href="#" className="text-sm uppercase tracking-widest hover:pl-2 transition-all">Sizing Guide</a></li>
              <li><a href="#" className="text-sm uppercase tracking-widest hover:pl-2 transition-all">Care Instructions</a></li>
              <li><a href="#" className="text-sm uppercase tracking-widest hover:pl-2 transition-all">Contact Us</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-8 text-gray-400">Newsletter</h4>
            <p className="text-sm text-gray-500 mb-6 italic">Be the first to experience our new drops.</p>
            <div className="relative">
              <input
                type="email"
                placeholder="EMAIL ADDRESS"
                className="w-full bg-transparent border-b border-gray-300 py-3 text-xs tracking-widest focus:outline-none focus:border-luxury-black transition-colors"
              />
              <button className="absolute right-0 bottom-3 text-[10px] font-bold uppercase tracking-widest hover:opacity-50">
                Submit
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-gray-100 gap-6">
          <p className="text-[10px] text-gray-400 tracking-[0.2em]">© 2026 LUMIÈRE MODERNE. ALL RIGHTS RESERVED.</p>
          <div className="flex space-x-12">
            <a href="#" className="text-[10px] text-gray-400 tracking-[0.2em] uppercase hover:text-luxury-black">Privacy Policy</a>
            <a href="#" className="text-[10px] text-gray-400 tracking-[0.2em] uppercase hover:text-luxury-black">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
