import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Play } from 'lucide-react';

const ParallaxSection = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

  return (
    <section className="relative h-[80vh] overflow-hidden flex items-center justify-center">
      
      {/* Cinematic Video Background */}
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="w-full h-full object-cover opacity-80"
          style={{ filter: 'brightness(0.7)' }}
        >
          <source src="https://videos.pexels.com/video-files/8539268/8539268-hd_1920_1080_25fps.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-dark/60"></div>
      </div>

      {/* Content overlays */}
      <div className="relative z-10 text-center px-6">
        <motion.button 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="w-20 h-20 md:w-24 md:h-24 bg-gold/90 hover:bg-gold text-dark rounded-full flex items-center justify-center mx-auto mb-10 transition-transform duration-300 hover:scale-110 shadow-[0_0_30px_rgba(212,175,55,0.5)]"
        >
          <Play size={36} className="ml-2" />
        </motion.button>
        
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-4xl md:text-6xl lg:text-7xl text-beige mb-6 drop-shadow-lg"
        >
          The Art of <span className="text-gold italic">Distillation</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-gray-300 max-w-2xl mx-auto text-lg md:text-xl drop-shadow-md"
        >
          Watch how we transform thousands of hand-picked roses into a single, precious droplet of Attar.
        </motion.p>
      </div>
      
    </section>
  );
};

export default ParallaxSection;
