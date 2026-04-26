import React from 'react';
import { motion } from 'framer-motion';
import { Droplet, Clock, MapPin, Gift } from 'lucide-react';

const features = [
  {
    icon: <Droplet size={36} className="text-gold mb-6" />,
    title: '100% Natural Ingredients',
    description: 'We use pure, undiluted essential oils extracted using traditional hydro-distillation techniques.'
  },
  {
    icon: <Clock size={36} className="text-gold mb-6" />,
    title: 'Long-lasting Fragrance',
    description: 'Our highly concentrated attar formulations ensure that your aura lingers throughout the whole day.'
  },
  {
    icon: <MapPin size={36} className="text-gold mb-6" />,
    title: 'Made in India',
    description: 'Proudly sourced and crafted in the perfume capital of India, Kannauj, preserving local heritage.'
  },
  {
    icon: <Gift size={36} className="text-gold mb-6" />,
    title: 'Premium Packaging',
    description: 'Delivered in elegantly carved glass flacons and luxury velvet boxes perfect for gifting.'
  }
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 bg-[#1a1a1a]">
      <div className="container mx-auto px-6 md:px-12">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl text-beige mb-6"
          >
            The AttarAura Promise
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400"
          >
            Every drop is a testament to purity, luxury, and unmatched craftsmanship.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="flex flex-col items-center text-center p-8 bg-dark/50 border border-dark-200 hover:border-gold/30 transition-colors duration-300"
            >
              {feature.icon}
              <h3 className="text-xl text-beige mb-3 font-semibold">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
