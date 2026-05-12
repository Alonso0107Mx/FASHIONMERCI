import React from 'react';
import { motion } from 'framer-motion';

const products = [
  {
    id: 1,
    name: 'Oversized Silk Hoodie',
    price: '$290',
    category: 'Essential',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1974&auto=format&fit=crop'
  },
  {
    id: 2,
    name: 'Tailored Wool Jacket',
    price: '$850',
    category: 'New Arrival',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1936&auto=format&fit=crop'
  },
  {
    id: 3,
    name: 'Minimalist Leather Sneakers',
    price: '$420',
    category: 'Footwear',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=2012&auto=format&fit=crop'
  },
  {
    id: 4,
    name: 'Premium Cotton Tee',
    price: '$120',
    category: 'Essential',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1780&auto=format&fit=crop'
  }
];

const ProductCard = ({ product, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className="group"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-luxury-gray mb-6">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-1000 ease-[0.22, 1, 0.36, 1] group-hover:scale-110"
        />
        {product.category === 'New Arrival' && (
          <span className="absolute top-4 left-4 bg-luxury-black text-white text-[10px] uppercase tracking-widest px-3 py-1">
            New
          </span>
        )}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
        
        {/* Quick Add Button */}
        <div className="absolute bottom-6 left-0 right-0 flex justify-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
          <button className="bg-white text-luxury-black text-[10px] uppercase tracking-widest font-bold px-8 py-3 shadow-xl hover:bg-luxury-black hover:text-white transition-colors">
            Quick Add
          </button>
        </div>
      </div>
      
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-sm font-medium tracking-wide mb-1 uppercase">{product.name}</h3>
          <p className="text-gray-500 text-xs uppercase tracking-widest">{product.category}</p>
        </div>
        <p className="text-sm font-bold">{product.price}</p>
      </div>
    </motion.div>
  );
};

const CollectionGrid = () => {
  return (
    <section className="py-24 px-6 md:px-12 max-w-screen-2xl mx-auto">
      <div className="flex justify-between items-end mb-16">
        <div>
          <span className="text-[10px] uppercase tracking-[0.3em] text-gray-400 mb-4 block">Seasonal Selection</span>
          <h2 className="text-4xl md:text-5xl font-serif">Featured Collection</h2>
        </div>
        <a href="#" className="text-xs uppercase tracking-widest font-bold border-b border-luxury-black pb-1 hover:opacity-50 transition-opacity">
          View All
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
        {products.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </div>
    </section>
  );
};

export default CollectionGrid;
