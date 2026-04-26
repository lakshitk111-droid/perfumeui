import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Eye } from 'lucide-react';
import SprayEffect from './SprayEffect';

const allProducts = [
  { id: 1, name: 'Saffron Oud', category: 'Woody', price: '6,200', image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop' },
  { id: 2, name: 'Royal Jasmine', category: 'Floral', price: '3,800', image: 'https://images.unsplash.com/photo-1615160461711-66c30f40d3a5?q=80&w=800&auto=format&fit=crop' },
  { id: 3, name: 'Kasturi Musk', category: 'Musk', price: '5,500', image: 'https://images.unsplash.com/photo-1595532549216-9b575a7b6a4a?q=80&w=800&auto=format&fit=crop' },
  { id: 4, name: 'Imperial Amber', category: 'Luxury', price: '8,000', image: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=800&auto=format&fit=crop' },
  { id: 5, name: 'Midnight Rose', category: 'Floral', price: '4,100', image: 'https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?q=80&w=800&auto=format&fit=crop' },
  { id: 6, name: 'Sandalwood Gold', category: 'Woody', price: '7,500', image: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=800&auto=format&fit=crop' },
];

const categories = ['All', 'Floral', 'Woody', 'Musk', 'Luxury'];

const BestSellers = () => {
  const [activeTab, setActiveTab] = useState('All');

  const filteredProducts = activeTab === 'All' 
    ? allProducts 
    : allProducts.filter(p => p.category === activeTab);

  return (
    <section id="all-products" className="py-24 bg-dark">
      <div className="container mx-auto px-6 md:px-12">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-gold tracking-widest uppercase text-sm mb-2"
            >
              Shop By Note
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl text-beige"
            >
              Exquisite Selections
            </motion.h2>
          </div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`uppercase tracking-widest text-xs px-6 py-2 transition-all duration-300 border ${
                  activeTab === cat 
                    ? 'border-gold bg-gold text-dark font-semibold shadow-[0_0_10px_rgba(212,175,55,0.3)]' 
                    : 'border-dark-200 text-gray-400 hover:border-gold hover:text-gold'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <AnimatePresence>
            {filteredProducts.map((product) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={product.id}
                className="group relative transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
              >
                <div className="relative overflow-hidden aspect-square bg-[#1a1a1a] mb-6 border border-transparent transition-all duration-500 group-hover:border-gold/30">
                  <SprayEffect />
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    loading="lazy"
                    className="object-cover w-full h-full opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                  />
                  
                  {/* Dark gradient for text readability on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  {/* Hover Icons & Quick View */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="bg-dark/80 backdrop-blur-sm text-beige hover:text-gold border border-gold/50 hover:border-gold px-6 py-2 uppercase tracking-widest text-xs transition-colors transform translate-y-4 group-hover:translate-y-0 duration-500 delay-100">
                      Quick View
                    </button>
                    <div className="flex gap-4">
                      <button className="bg-beige hover:bg-gold text-dark rounded-full p-3 transition-colors transform translate-y-4 group-hover:translate-y-0 duration-500 delay-150">
                        <ShoppingBag size={20} />
                      </button>
                      <button className="bg-beige hover:bg-gold text-dark rounded-full p-3 transition-colors transform translate-y-4 group-hover:translate-y-0 duration-500 delay-200">
                        <Eye size={20} />
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-gold-dark text-xs uppercase tracking-widest mb-1">{product.category}</p>
                    <h3 className="text-xl text-beige hover:text-gold cursor-pointer transition-colors">{product.name}</h3>
                  </div>
                  <p className="text-beige font-medium">₹ {product.price}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};

export default BestSellers;
