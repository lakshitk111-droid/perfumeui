import React from 'react';
import { motion } from 'framer-motion';
import { Play, Flame, Leaf, Package } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=800&auto=format&fit=crop', alt: 'Attar copper still', span: 'md:col-span-2 md:row-span-2' },
  { src: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop', alt: 'Rose petals' },
  { src: 'https://images.unsplash.com/photo-1615160461711-66c30f40d3a5?q=80&w=800&auto=format&fit=crop', alt: 'Perfume bottle' },
  { src: 'https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?q=80&w=800&auto=format&fit=crop', alt: 'Ingredients' },
  { src: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=800&auto=format&fit=crop', alt: 'Luxury packaging' },
  { src: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop', alt: 'Premium attar' },
];

const processCards = [
  {
    icon: <Flame size={36} className="text-gold mb-4" />,
    title: 'The Crafting Process',
    steps: ['Harvest raw materials at dawn', 'Load traditional deg (copper still)', 'Slow steam distillation — 12 to 48 hours', 'Capture the precious oil in sandalwood base'],
  },
  {
    icon: <Leaf size={36} className="text-gold mb-4" />,
    title: 'The Ingredients',
    steps: ['Kannauj Rose — 3 tonnes of petals per ml', 'Aged Assamese Oud — 12-year resin', 'Mysore Sandalwood — steam extracted', 'Kashmir Saffron — hand-threaded strands'],
  },
  {
    icon: <Package size={36} className="text-gold mb-4" />,
    title: 'The Packaging',
    steps: ['Hand-blown crystal flacons', 'Velvet-lined mahogany gift boxes', 'Wax-sealed with the AttarAura crest', 'Each bottle individually numbered'],
  },
];

const ExperiencePage = () => {
  return (
    <div className="min-h-screen bg-dark pt-0">

      {/* Full-screen Video Hero */}
      <section className="relative h-screen overflow-hidden flex items-center justify-center">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-75"
          style={{ filter: 'brightness(0.5)' }}
        >
          <source src="https://videos.pexels.com/video-files/8539268/8539268-hd_1920_1080_25fps.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-dark/60 via-transparent to-dark" />

        <div className="relative z-10 text-center px-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-gold tracking-[0.35em] uppercase text-sm mb-5"
          >
            The AttarAura Experience
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-5xl md:text-7xl lg:text-8xl font-heading text-beige mb-6 drop-shadow-lg"
          >
            The Art of <br />
            <span className="text-gold italic font-light">Distillation</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="text-gray-200 text-lg md:text-xl max-w-2xl mx-auto mb-10"
          >
            Watch how we transform thousands of hand-picked roses into a single, precious droplet of Attar.
          </motion.p>
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.1 }}
            className="w-20 h-20 bg-gold/90 hover:bg-gold text-dark rounded-full flex items-center justify-center mx-auto transition-all duration-300 hover:scale-110 shadow-[0_0_30px_rgba(212,175,55,0.5)] animate-pulse-glow"
          >
            <Play size={32} className="ml-1" />
          </motion.button>
        </div>

        {/* Scroll down indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center">
          <span className="text-beige-dark text-xs uppercase tracking-widest mb-2">Scroll</span>
          <div className="w-px h-12 bg-dark-200 relative overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 w-full h-1/2 bg-gold"
              animate={{ y: ['-100%', '200%'] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
            />
          </div>
        </div>
      </section>

      {/* Process Cards */}
      <section className="py-24 bg-dark">
        <div className="container mx-auto px-6 md:px-12">
          <SectionHeader
            eyebrow="Behind the Scenes"
            title="How We"
            highlight="Create Magic"
            subtitle="Every bottle of AttarAura attar is the result of days of meticulous work, centuries of tradition, and an unwavering passion for purity."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {processCards.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="p-8 border border-dark-200 hover:border-gold/40 bg-dark-100 transition-all duration-500 group hover:shadow-[0_0_30px_rgba(212,175,55,0.08)]"
              >
                {card.icon}
                <h3 className="text-beige text-xl font-heading mb-5">{card.title}</h3>
                <ol className="space-y-3">
                  {card.steps.map((step, si) => (
                    <li key={si} className="flex items-start gap-3 text-gray-400 text-sm">
                      <span className="text-gold font-bold text-xs mt-0.5">{String(si + 1).padStart(2, '0')}</span>
                      {step}
                    </li>
                  ))}
                </ol>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="py-24 bg-dark-100">
        <div className="container mx-auto px-6 md:px-12">
          <SectionHeader eyebrow="Gallery" title="Moments from" highlight="Kannauj" />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[200px] md:auto-rows-[250px]">
            {galleryImages.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative group overflow-hidden ${img.span || ''}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <p className="absolute bottom-4 left-4 text-beige text-sm uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {img.alt}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ExperiencePage;
