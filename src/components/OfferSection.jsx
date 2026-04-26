import React from 'react';
import { motion } from 'framer-motion';
import { Ticket } from 'lucide-react';

const OfferSection = () => {
  return (
    <section className="py-20 bg-dark border-t border-b border-dark-200">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto bg-gradient-to-r from-[#1f1a10] via-[#2a2415] to-[#1f1a10] border border-gold/30 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between shadow-2xl relative overflow-hidden"
        >
          {/* Shine effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full hover:animate-[shimmer_2s_infinite]"></div>

          <div className="flex-1 text-center md:text-left mb-8 md:mb-0 relative z-10">
            <h2 className="text-3xl md:text-4xl text-beige mb-4">
              Experience True Luxury
            </h2>
            <p className="text-gray-400 text-lg">
              Get a <span className="text-gold font-semibold">Flat 20% Off</span> on your first fragrance order.
            </p>
          </div>

          <div className="flex-shrink-0 relative z-10">
            <div className="bg-dark/50 border border-gold/50 px-8 py-4 flex items-center gap-4 border-dashed rounded-sm">
              <Ticket className="text-gold" />
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Use Code</p>
                <p className="text-2xl text-gold font-bold tracking-widest">ATTAR20</p>
              </div>
            </div>
          </div>
          
        </motion.div>
      </div>
    </section>
  );
};

export default OfferSection;
