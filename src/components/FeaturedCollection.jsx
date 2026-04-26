import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import SprayEffect from './SprayEffect';

const products = [
  {
    id: 1,
    name: 'Royal Oud Attar',
    price: '4,500',
    image: 'https://images.unsplash.com/photo-1615160461711-66c30f40d3a5?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 2,
    name: 'Rose Essence',
    price: '3,200',
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 3,
    name: 'Sandalwood Supreme',
    price: '5,800',
    image: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 4,
    name: 'Musk Royale',
    price: '4,900',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop'
  }
];

const FeaturedCollection = () => {
  return (
    <section id="shop" className="py-24 bg-dark-100">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold tracking-widest uppercase text-sm mb-4"
          >
            Curated For You
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl text-beige text-center"
          >
            Featured Collection
          </motion.h2>
          <div className="w-24 h-px bg-gold mt-8"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + 0.2 }}
              className="group cursor-pointer transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
            >
              <div className="relative overflow-hidden aspect-[4/5] bg-dark-200 mb-6 border border-transparent transition-all duration-500 group-hover:border-gold/30">
                <SprayEffect />
                <img 
                  src={product.image} 
                  alt={product.name} 
                  loading="lazy"
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Quick View & Add to cart overlay button */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-500 scale-90 group-hover:scale-100">
                  <button className="bg-dark/80 backdrop-blur-sm text-beige hover:text-gold border border-gold/50 hover:border-gold px-6 py-2 uppercase tracking-widest text-xs transition-colors">
                    Quick View
                  </button>
                </div>

                <div className="absolute bottom-0 left-0 w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out">
                  <button className="w-full bg-gold hover:bg-gold-light text-dark font-medium py-3 flex items-center justify-center gap-2 uppercase tracking-wider text-sm transition-colors">
                    <ShoppingBag size={18} />
                    Add to Cart
                  </button>
                </div>
              </div>
              
              <div className="text-center">
                <h3 className="text-xl text-beige mb-2 hover:text-gold transition-colors">{product.name}</h3>
                <p className="text-gold-dark font-medium">₹ {product.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <a href="#all-products" className="inline-block border border-gold text-gold hover:bg-gold hover:text-dark transition-colors duration-300 px-8 py-3 uppercase tracking-widest text-sm font-medium">
            View All Fragrances
          </a>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollection;
