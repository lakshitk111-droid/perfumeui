import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';

const timeline = [
  { year: '1952', title: 'The Roots', desc: 'Our founder, Haji Rehmat Khan, begins crafting pure attar from the rose gardens of Kannauj using traditional deg-bhapka copper stills.' },
  { year: '1978', title: 'Royal Patronage', desc: 'AttarAura attars gain recognition among the royal households of Rajasthan and Gujarat, establishing a legacy of luxury.' },
  { year: '2000', title: 'Third Generation', desc: 'The art passes to the third generation. New floral and oud blends are introduced while honoring the original recipes.' },
  { year: '2015', title: 'Modern Luxury', desc: 'Combining ancient distillation with modern perfumery science, we begin creating limited-edition luxury collections.' },
  { year: '2024', title: 'Global Heritage', desc: 'AttarAura reaches fragrance lovers across the world, carrying the soul of India in every bottle.' },
];

const ingredients = [
  { name: 'Kannauj Rose', desc: 'Harvested at dawn when the scent is most potent, these damask roses yield one of the most prized floral oils in the world.', image: 'https://images.unsplash.com/photo-1548848228-7d9c9d742e2a?q=80&w=800&auto=format&fit=crop', color: 'from-pink-900/30' },
  { name: 'Assam Oud',    desc: 'Aged agarwood from the rainforests of Assam, producing a deep, smoky, and intoxicating resin found nowhere else on earth.', image: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=800&auto=format&fit=crop', color: 'from-amber-900/30' },
  { name: 'Mysore Sandalwood', desc: 'The creamy, milky heartwood of the Santalum album tree — one of the rarest and most sustainable ingredients in our palette.', image: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=800&auto=format&fit=crop', color: 'from-yellow-900/30' },
];

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-dark pt-24">

      {/* Hero Banner */}
      <div className="relative h-64 md:h-96 overflow-hidden flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center bg-moving"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=2000&auto=format&fit=crop)', filter: 'brightness(0.25)' }}
        />
        <div className="relative z-10 text-center px-6">
          <p className="text-gold tracking-[0.3em] uppercase text-sm mb-3">Our Heritage</p>
          <h1 className="text-5xl md:text-7xl font-heading text-beige">Our Story</h1>
        </div>
      </div>

      {/* Brand Story */}
      <section className="py-20 bg-dark">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full lg:w-1/2 relative"
            >
              <img
                src="https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=900&auto=format&fit=crop"
                alt="Attar making process"
                className="w-4/5 h-[480px] object-cover rounded-tr-[80px] rounded-bl-[80px] shadow-2xl opacity-90"
              />
              <div className="absolute top-8 right-4 w-4/5 h-[460px] border-2 border-gold/50 rounded-tr-[80px] rounded-bl-[80px] z-[-1]" />
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="absolute -bottom-10 right-0 w-2/5"
              >
                <img
                  src="https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=600&auto=format&fit=crop"
                  alt="Rose petals"
                  className="w-full h-48 object-cover border-4 border-dark shadow-xl"
                />
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full lg:w-1/2 mt-16 lg:mt-0"
            >
              <p className="text-gold tracking-widest uppercase text-sm mb-4">Kannauj, India</p>
              <h2 className="text-4xl md:text-5xl font-heading text-beige leading-tight mb-8">
                Crafted by hand. <br />
                <span className="text-gold italic font-light">Perfected by tradition.</span>
              </h2>
              <div className="space-y-5 text-gray-300 text-base leading-relaxed">
                <p>
                  At AttarAura, we believe that a fragrance is more than just a scent — it is a memory, an aura, and an identity. Rooted deeply in the royal perfumery traditions of ancient India, our creations are a tribute to the timeless craft of attar making.
                </p>
                <p>
                  Sourced from the rarest ingredients like pure Kannauj roses, aged Assamese oud, and Mysore sandalwood, we blend the purity of nature with modern luxury. Each bottle is carefully crafted to leave a lasting, elegant impression.
                </p>
                <p>
                  The art of hydro-distillation — locally known as "Deg-Bhapka" — has been practiced in Kannauj for over 500 years. We carry this tradition forward with pride, ensuring every drop of AttarAura is authentic, pure, and soulful.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-dark-100">
        <div className="container mx-auto px-6 md:px-12">
          <SectionHeader eyebrow="Our Journey" title="A Legacy" highlight="Across Generations" />
          <div className="relative max-w-3xl mx-auto">
            {/* Vertical line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-dark-200 -translate-x-1/2" />
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className={`relative flex items-start gap-8 mb-14 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                {/* Dot */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gold shadow-[0_0_10px_rgba(212,175,55,0.5)] z-10" />
                <div className={`w-full md:w-1/2 pl-14 md:pl-0 ${i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                  <span className="text-gold font-heading text-2xl font-bold">{item.year}</span>
                  <h3 className="text-beige text-lg font-semibold mt-1 mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Message */}
      <section className="py-20 bg-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-gold/3 pointer-events-none" />
        <div className="container mx-auto px-6 md:px-12 max-w-4xl text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="border border-gold/20 p-12 md:p-16 bg-dark-100/50 backdrop-blur-sm"
          >
            <p className="text-gold tracking-widest uppercase text-xs mb-6">A Message from Our Master Perfumer</p>
            <p className="text-beige text-xl md:text-2xl font-heading italic leading-relaxed mb-8">
              "Every attar I create carries 500 years of Indian perfumery heritage. I don't just blend ingredients —
              I blend memories, prayers, and the spirit of the land. When you wear AttarAura, you carry a piece of that soul."
            </p>
            <p className="text-gray-400 text-sm">— Ustad Ahsan Ali Khan, 3rd Generation Master Perfumer</p>
            <div className="mt-6 w-24 h-px bg-gold mx-auto" />
          </motion.div>
        </div>
      </section>

      {/* Ingredients */}
      <section className="py-20 bg-dark-100">
        <div className="container mx-auto px-6 md:px-12">
          <SectionHeader eyebrow="Sourced with Care" title="Premium" highlight="Ingredients" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ingredients.map((ing, i) => (
              <motion.div
                key={ing.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="group overflow-hidden border border-dark-200 hover:border-gold/30 transition-colors duration-500"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={ing.image}
                    alt={ing.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${ing.color} to-transparent`} />
                </div>
                <div className="p-6 bg-dark">
                  <h3 className="text-beige text-xl font-heading mb-3">{ing.name}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{ing.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
