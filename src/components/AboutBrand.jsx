import React from 'react';
import { motion } from 'framer-motion';

const AboutBrand = () => {
  return (
    <section id="about" className="py-24 bg-dark overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center gap-16">
        
        {/* Left Side: Images */}
        <div className="w-full lg:w-1/2 relative lg:pr-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative z-10"
          >
            <img 
              src="https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=800&auto=format&fit=crop" 
              alt="Rose Petals and Attar Setup" 
              className="w-4/5 h-[500px] object-cover rounded-tr-[100px] rounded-bl-[100px] shadow-2xl relative z-10 opacity-90"
            />
          </motion.div>
          
          {/* Decorative Gold Border */}
          <div className="absolute top-10 right-4 w-4/5 h-[480px] border-2 border-gold rounded-tr-[100px] rounded-bl-[100px] z-0"></div>
          
          {/* Floating Element */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="absolute -bottom-10 right-0 w-1/2"
          >
            <img 
              src="https://images.unsplash.com/photo-1615160461711-66c30f40d3a5?q=80&w=800&auto=format&fit=crop" 
              alt="Oud Wood" 
              className="w-full h-64 object-cover border-4 border-dark shadow-xl"
            />
          </motion.div>
        </div>

        {/* Right Side: Text Context */}
        <div className="w-full lg:w-1/2 mt-16 lg:mt-0 lg:pl-10">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold tracking-widest uppercase text-sm mb-4"
          >
            Our Heritage
          </motion.p>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl text-beige leading-tight mb-8"
          >
            Inspired by ancient <span className="text-gold italic font-light">Indian attar</span> traditions.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="space-y-6 text-gray-300 text-lg leading-relaxed"
          >
            <p>
              At AttarAura, we believe that a fragrance is more than just a scent—it is a memory, an aura, and an identity. Rooted deeply in the royal perfumery traditions of ancient India, our creations are a tribute to the timeless craft of attar making.
            </p>
            <p>
              Sourced from the rarest ingredients like pure Kannauj roses, aged Assamese oud, and Mysore sandalwood, we blend the purity of nature with modern luxury. Each bottle is carefully crafted to leave a lasting, elegant impression.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="mt-10"
          >
            <img src="https://upload.wikimedia.org/wikipedia/commons/4/42/Signature_of_a_person.png" alt="Founder Signature" className="h-16 opacity-50 filter invert" />
            <p className="mt-2 text-gold-light uppercase tracking-widest text-xs">Master Perfumer</p>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default AboutBrand;
