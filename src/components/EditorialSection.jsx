import React from 'react';
import { motion } from 'framer-motion';

const EditorialSection = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          
          {/* Large Image - Left */}
          <div className="md:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[4/5] overflow-hidden"
            >
              <img
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1920&auto=format&fit=crop"
                alt="Editorial Fashion"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
              />
              <div className="absolute top-12 left-12">
                <span className="text-white text-9xl font-serif opacity-20">01</span>
              </div>
            </motion.div>
          </div>

          {/* Text Content - Right */}
          <div className="md:col-span-5 md:pl-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="text-[10px] uppercase tracking-[0.4em] text-gray-400 mb-6 block">The Campaign</span>
              <h2 className="text-5xl md:text-7xl font-serif leading-[1.1] mb-8">
                Elegance in <br /> <span className="italic">Simplicity</span>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-10 max-w-md">
                Our latest collection explores the intersection of brutalist architecture and contemporary silhouette. Each piece is crafted with meticulous attention to detail, prioritizing sustainable materials and timeless design over transient trends.
              </p>
              <button className="text-xs uppercase tracking-[0.2em] font-bold py-4 px-12 border border-luxury-black hover:bg-luxury-black hover:text-white transition-all duration-500">
                Read the Story
              </button>
            </motion.div>

            {/* Small Floating Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.5 }}
              className="mt-20 hidden md:block w-2/3 ml-auto aspect-square overflow-hidden"
            >
              <img
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop"
                alt="Detail"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EditorialSection;
