import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import ProductCard from '../components/ProductCard';

const collections = [
  {
    id: 'royal-oud',
    title: 'Royal Oud',
    eyebrow: 'The King of Attars',
    description:
      'Oud, the "liquid gold" of the perfume world, is aged for years deep within the agarwood tree. Our Royal Oud collection captures the raw, smoky, and complex character of pure Assamese and Cambodian oud.',
    banner: 'https://images.unsplash.com/photo-1615160461711-66c30f40d3a5?q=80&w=2000&auto=format&fit=crop',
    products: [
      { id: 1, name: 'Royal Oud Attar',  price: '4,500', category: 'Oud', badge: 'Bestseller', image: 'https://images.unsplash.com/photo-1615160461711-66c30f40d3a5?q=80&w=800&auto=format&fit=crop' },
      { id: 2, name: 'Saffron Oud',       price: '6,200', category: 'Oud', image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop' },
      { id: 3, name: 'Oud Noir',           price: '7,800', category: 'Oud', badge: 'Premium', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop' },
    ],
  },
  {
    id: 'rose-essence',
    title: 'Rose Essence',
    eyebrow: 'The Floral Treasury',
    description:
      'Sourced from the famed rose fields of Kannauj, our Rose Essence collection celebrates femininity, grace, and the delicate bloom of India\'s most beloved flower. Each drop contains thousands of hand-harvested petals.',
    banner: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=2000&auto=format&fit=crop',
    products: [
      { id: 4, name: 'Rose Essence',   price: '3,200', category: 'Floral', image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop' },
      { id: 5, name: 'Royal Jasmine', price: '3,800', category: 'Floral', badge: 'New', image: 'https://images.unsplash.com/photo-1615160461711-66c30f40d3a5?q=80&w=800&auto=format&fit=crop' },
      { id: 6, name: 'Midnight Rose', price: '4,100', category: 'Floral', image: 'https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?q=80&w=800&auto=format&fit=crop' },
    ],
  },
  {
    id: 'sandalwood',
    title: 'Sandalwood Series',
    eyebrow: 'Mysore Heritage',
    description:
      'The sacred Mysore sandalwood is one of the rarest and most coveted ingredients in perfumery. Our Sandalwood Series delivers creamy, warm, and earthy notes that stand the test of time — and your day.',
    banner: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=2000&auto=format&fit=crop',
    products: [
      { id: 7, name: 'Sandalwood Supreme', price: '5,800', category: 'Woody', badge: 'Heritage', image: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=800&auto=format&fit=crop' },
      { id: 8, name: 'Sandalwood Gold',    price: '7,500', category: 'Woody', image: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=800&auto=format&fit=crop' },
      { id: 9, name: 'Vetiver Noir',       price: '5,100', category: 'Woody', badge: 'New', image: 'https://images.unsplash.com/photo-1615160461711-66c30f40d3a5?q=80&w=800&auto=format&fit=crop' },
    ],
  },
  {
    id: 'musk-royale',
    title: 'Musk Royale',
    eyebrow: 'Sensual & Timeless',
    description:
      'Musk is the foundation of all great fragrances. Our Musk Royale collection offers pure, animalic, and clean musk attars that wrap around your skin like a second soul — invisible, yet unforgettable.',
    banner: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=2000&auto=format&fit=crop',
    products: [
      { id: 10, name: 'Musk Royale',  price: '4,900', category: 'Musk', badge: 'Bestseller', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop' },
      { id: 11, name: 'Kasturi Musk', price: '5,500', category: 'Musk', image: 'https://images.unsplash.com/photo-1595532549216-9b575a7b6a4a?q=80&w=800&auto=format&fit=crop' },
      { id: 12, name: 'White Musk',   price: '3,600', category: 'Musk', image: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=800&auto=format&fit=crop' },
    ],
  },
];

const CollectionsPage = () => {
  return (
    <div className="min-h-screen bg-dark pt-24">
      {/* Page Header */}
      <div className="container mx-auto px-6 md:px-12 pt-12 pb-8 text-center">
        <SectionHeader
          eyebrow="Discover"
          title="Our"
          highlight="Collections"
          subtitle="Four distinct families of fragrance rooted in India's most precious natural ingredients."
        />
      </div>

      {/* Collection Sections */}
      {collections.map((col, colIndex) => (
        <section
          key={col.id}
          id={col.id}
          className={`py-20 ${colIndex % 2 === 0 ? 'bg-dark' : 'bg-dark-100'}`}
        >
          {/* Banner */}
          <div className="relative h-56 md:h-72 overflow-hidden mb-14">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
              style={{ backgroundImage: `url(${col.banner})`, filter: 'brightness(0.35)' }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-dark/60 to-transparent" />
            <div className="relative z-10 h-full flex flex-col justify-center px-10 md:px-20">
              <motion.p
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-gold tracking-[0.3em] uppercase text-sm mb-2"
              >
                {col.eyebrow}
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 }}
                className="text-4xl md:text-5xl font-heading text-beige"
              >
                {col.title}
              </motion.h2>
            </div>
          </div>

          {/* Content */}
          <div className="container mx-auto px-6 md:px-12">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-gray-300 max-w-2xl mb-12 text-base leading-relaxed"
            >
              {col.description}
            </motion.p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {col.products.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
};

export default CollectionsPage;
