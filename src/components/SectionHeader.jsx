import React from 'react';
import { motion } from 'framer-motion';

const SectionHeader = ({ eyebrow, title, highlight, subtitle, center = true }) => {
  return (
    <div className={`mb-16 ${center ? 'text-center max-w-3xl mx-auto' : ''}`}>
      {eyebrow && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-gold tracking-[0.25em] uppercase text-sm mb-4 font-semibold"
        >
          {eyebrow}
        </motion.p>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.15 }}
        className="text-4xl md:text-5xl text-beige font-heading leading-tight"
      >
        {title}{' '}
        {highlight && (
          <span className="text-gold italic font-light">{highlight}</span>
        )}
      </motion.h2>
      <div className="w-24 h-px bg-gold mt-6 mb-0 mx-auto" />
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-gray-400 mt-6 text-base leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
};

export default SectionHeader;
