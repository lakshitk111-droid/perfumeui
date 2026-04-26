import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import AboutBrand from '../components/AboutBrand';
import WhyChooseUs from '../components/WhyChooseUs';
import OfferSection from '../components/OfferSection';
import SectionHeader from '../components/SectionHeader';
import ProductCard from '../components/ProductCard';

const featuredProducts = [
  {
    id: 1,
    name: 'Royal Oud Attar',
    price: '4,500',
    category: 'Oud',
    badge: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1615160461711-66c30f40d3a5?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 2,
    name: 'Rose Essence',
    price: '3,200',
    category: 'Floral',
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 3,
    name: 'Sandalwood Supreme',
    price: '5,800',
    category: 'Woody',
    badge: 'New',
    image: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 4,
    name: 'Musk Royale',
    price: '4,900',
    category: 'Musk',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop',
  },
];

const HomePage = () => {
  return (
    <div>
      {/* Hero */}
      <Hero />

      {/* Featured Collection Preview */}
      <section className="py-24 bg-dark-100">
        <div className="container mx-auto px-6 md:px-12">
          <SectionHeader
            eyebrow="Curated For You"
            title="Featured"
            highlight="Collection"
            subtitle="Handpicked masterpieces from our attar heritage — each bottle a story of ancient India."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} variant="portrait" />
            ))}
          </div>
          <div className="text-center mt-14">
            <Link
              to="/shop"
              className="inline-block border border-gold text-gold hover:bg-gold hover:text-dark transition-all duration-300 px-10 py-3 uppercase tracking-widest text-sm font-medium"
            >
              View Full Collection →
            </Link>
          </div>
        </div>
      </section>

      {/* About Brand — short version */}
      <AboutBrand />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* CTA Banner */}
      <section className="py-20 bg-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=2000')] bg-cover bg-center opacity-10" />
        <div className="relative z-10 container mx-auto px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-heading text-beige mb-6"
          >
            Explore the World of <span className="text-gold italic font-light">Attar</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-300 mb-10 max-w-xl mx-auto"
          >
            Dive into curated collections, immerse in our crafting experience, or discover your perfect fragrance.
          </motion.p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/collections"
              className="bg-gold hover:bg-gold-light text-dark font-semibold px-10 py-4 uppercase tracking-widest transition-all duration-300 animate-pulse-glow"
            >
              Browse Collections
            </Link>
            <Link
              to="/experience"
              className="border border-gold text-gold hover:bg-gold hover:text-dark px-10 py-4 uppercase tracking-widest transition-all duration-300"
            >
              Our Experience
            </Link>
          </div>
        </div>
      </section>

      {/* Offer Section */}
      <OfferSection />
    </div>
  );
};

export default HomePage;
