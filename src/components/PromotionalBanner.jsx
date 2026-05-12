import React from 'react';
import { motion } from 'framer-motion';

const PromotionalBanner = () => {
  return (
    <section className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden bg-luxury-black">
      <div className="absolute inset-0 opacity-40">
        <img
          src="https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=2071&auto=format&fit=crop"
          alt="Banner BG"
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
        >
          <span className="text-white text-[10px] uppercase tracking-[0.5em] mb-8 block">Exclusive Preview</span>
          <h2 className="text-6xl md:text-9xl text-white font-bold tracking-tighter mb-12">
            2026 <span className="font-serif italic font-light">COLLECTION</span>
          </h2>
          <button className="bg-white text-luxury-black px-12 py-5 text-xs uppercase tracking-[0.3em] font-bold hover:bg-transparent hover:text-white border border-white transition-all duration-500">
            Join the Waitlist
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default PromotionalBanner;
