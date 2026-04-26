import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Rahul V.',
    location: 'Delhi, India',
    text: 'Best attar I’ve ever used! The fragrance lasts for more than 24 hours and the packaging feels incredibly luxurious. Highly recommend the Royal Oud.',
    rating: 5
  },
  {
    id: 2,
    name: 'Priya M.',
    location: 'Mumbai, India',
    text: 'The Sandalwood Supreme is divine. It has that authentic, pure woody note that you just cannot find in commercial perfumes nowadays.',
    rating: 5
  },
  {
    id: 3,
    name: 'Ananya S.',
    location: 'Bangalore, India',
    text: 'An absolute masterpiece. AttarAura perfectly captured the essence of Indian heritage luxury. I am constantly asked what perfume I am wearing.',
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-[#1a1a1a] relative overflow-hidden">
      
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-dark-200/50 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        <div className="text-center mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold tracking-widest uppercase text-sm mb-4"
          >
            Client Expericence
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl text-beige"
          >
            Words of Elegance
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, index) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-dark p-10 border border-dark-200 relative group hover:border-gold/30 transition-colors duration-500"
            >
              <Quote size={40} className="text-dark-200 absolute top-6 right-6 group-hover:text-gold/20 transition-colors duration-500" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(test.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-gold text-gold" />
                ))}
              </div>
              
              <p className="text-gray-300 italic mb-8 leading-relaxed text-sm md:text-base">"{test.text}"</p>
              
              <div className="mt-auto">
                <h4 className="text-beige font-semibold uppercase tracking-wider text-sm">{test.name}</h4>
                <p className="text-gold-dark text-xs">{test.location}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
