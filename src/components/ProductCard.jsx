import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Eye } from 'lucide-react';
import SprayEffect from './SprayEffect';

const ProductCard = ({ product, index = 0, variant = 'square' }) => {
  const aspectClass = variant === 'portrait' ? 'aspect-[4/5]' : 'aspect-square';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 + 0.1 }}
      className="group cursor-pointer transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
    >
      <div className={`relative overflow-hidden ${aspectClass} bg-dark-200 mb-5 border border-transparent transition-all duration-500 group-hover:border-gold/30`}>
        <SprayEffect />
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="object-cover w-full h-full opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Badge */}
        {product.badge && (
          <div className="absolute top-4 left-4 bg-gold text-dark text-xs font-bold uppercase tracking-widest px-3 py-1 z-10">
            {product.badge}
          </div>
        )}

        {/* Hover Actions */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
          <button className="bg-dark/80 backdrop-blur-sm text-beige hover:text-gold border border-gold/50 hover:border-gold px-6 py-2 uppercase tracking-widest text-xs transition-colors transform translate-y-4 group-hover:translate-y-0 duration-500 delay-100">
            Quick View
          </button>
          <div className="flex gap-4">
            <button className="bg-beige hover:bg-gold text-dark rounded-full p-3 transition-colors transform translate-y-4 group-hover:translate-y-0 duration-500 delay-150">
              <ShoppingBag size={18} />
            </button>
            <button className="bg-beige hover:bg-gold text-dark rounded-full p-3 transition-colors transform translate-y-4 group-hover:translate-y-0 duration-500 delay-200">
              <Eye size={18} />
            </button>
          </div>
        </div>

        {/* Add to Cart Slide-up */}
        <div className="absolute bottom-0 left-0 w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out z-10">
          <button className="w-full bg-gold hover:bg-gold-light text-dark font-medium py-3 flex items-center justify-center gap-2 uppercase tracking-wider text-sm transition-colors">
            <ShoppingBag size={16} />
            Add to Cart
          </button>
        </div>
      </div>

      <div className="flex justify-between items-start">
        <div>
          {product.category && (
            <p className="text-gold-dark text-xs uppercase tracking-widest mb-1">{product.category}</p>
          )}
          <h3 className="text-lg text-beige hover:text-gold cursor-pointer transition-colors font-heading">
            {product.name}
          </h3>
        </div>
        <p className="text-beige font-medium">₹ {product.price}</p>
      </div>
    </motion.div>
  );
};

export default ProductCard;
