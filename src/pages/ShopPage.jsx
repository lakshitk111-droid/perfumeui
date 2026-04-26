import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import ProductCard from '../components/ProductCard';
import { SlidersHorizontal } from 'lucide-react';

const allProducts = [
  { id: 1,  name: 'Royal Oud Attar',     category: 'Oud',     price: '4,500', badge: 'Bestseller', image: 'https://images.unsplash.com/photo-1615160461711-66c30f40d3a5?q=80&w=800&auto=format&fit=crop' },
  { id: 2,  name: 'Rose Essence',        category: 'Floral',  price: '3,200', image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop' },
  { id: 3,  name: 'Sandalwood Supreme',  category: 'Woody',   price: '5,800', badge: 'New', image: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=800&auto=format&fit=crop' },
  { id: 4,  name: 'Musk Royale',         category: 'Musk',    price: '4,900', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop' },
  { id: 5,  name: 'Saffron Oud',         category: 'Oud',     price: '6,200', image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop' },
  { id: 6,  name: 'Royal Jasmine',       category: 'Floral',  price: '3,800', image: 'https://images.unsplash.com/photo-1615160461711-66c30f40d3a5?q=80&w=800&auto=format&fit=crop' },
  { id: 7,  name: 'Kasturi Musk',        category: 'Musk',    price: '5,500', image: 'https://images.unsplash.com/photo-1595532549216-9b575a7b6a4a?q=80&w=800&auto=format&fit=crop' },
  { id: 8,  name: 'Imperial Amber',      category: 'Gift Sets', price: '8,000', badge: 'Luxury', image: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=800&auto=format&fit=crop' },
  { id: 9,  name: 'Midnight Rose',       category: 'Floral',  price: '4,100', image: 'https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?q=80&w=800&auto=format&fit=crop' },
  { id: 10, name: 'Sandalwood Gold',     category: 'Woody',   price: '7,500', image: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=800&auto=format&fit=crop' },
  { id: 11, name: 'Precious Oud Gift',   category: 'Gift Sets', price: '12,000', badge: 'Gift', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop' },
  { id: 12, name: 'Vetiver Noir',        category: 'Woody',   price: '5,100', badge: 'New', image: 'https://images.unsplash.com/photo-1615160461711-66c30f40d3a5?q=80&w=800&auto=format&fit=crop' },
];

const categories = ['All', 'Oud', 'Floral', 'Woody', 'Musk', 'Gift Sets'];
const sortOptions = ['Popular', 'New Arrivals', 'Price: Low to High', 'Price: High to Low'];

const ShopPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeSort, setActiveSort] = useState('Popular');
  const [priceMax, setPriceMax] = useState(15000);

  const filtered = allProducts.filter((p) => {
    const priceNum = parseInt(p.price.replace(/,/g, ''));
    const catMatch = activeCategory === 'All' || p.category === activeCategory;
    return catMatch && priceNum <= priceMax;
  }).sort((a, b) => {
    const pa = parseInt(a.price.replace(/,/g, ''));
    const pb = parseInt(b.price.replace(/,/g, ''));
    if (activeSort === 'Price: Low to High') return pa - pb;
    if (activeSort === 'Price: High to Low') return pb - pa;
    return 0;
  });

  return (
    <div className="min-h-screen bg-dark pt-28">
      {/* Page Banner */}
      <div className="relative h-48 md:h-64 overflow-hidden flex items-center justify-center mb-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=2000&auto=format&fit=crop)', filter: 'brightness(0.3)' }}
        />
        <div className="relative z-10 text-center">
          <p className="text-gold tracking-[0.3em] uppercase text-sm mb-2">Explore</p>
          <h1 className="text-5xl md:text-6xl font-heading text-beige">The Shop</h1>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 py-16">
        {/* Filters Bar */}
        <div className="flex flex-col lg:flex-row gap-6 mb-14 items-start lg:items-end justify-between">
          {/* Category Tabs */}
          <div>
            <p className="text-gold-dark text-xs uppercase tracking-widest mb-3 flex items-center gap-2">
              <SlidersHorizontal size={14} /> Filter by Category
            </p>
            <div className="flex flex-wrap gap-3">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`uppercase tracking-widest text-xs px-5 py-2 transition-all duration-300 border ${
                    activeCategory === cat
                      ? 'border-gold bg-gold text-dark font-semibold shadow-[0_0_10px_rgba(212,175,55,0.3)]'
                      : 'border-dark-200 text-gray-400 hover:border-gold hover:text-gold'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Sort + Price */}
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-end">
            {/* Price Range */}
            <div>
              <p className="text-gold-dark text-xs uppercase tracking-widest mb-2">
                Max Price: ₹{priceMax.toLocaleString('en-IN')}
              </p>
              <input
                type="range"
                min={1000}
                max={15000}
                step={500}
                value={priceMax}
                onChange={(e) => setPriceMax(Number(e.target.value))}
                className="w-40 accent-[#D4AF37]"
              />
            </div>
            {/* Sort */}
            <div>
              <p className="text-gold-dark text-xs uppercase tracking-widest mb-2">Sort By</p>
              <select
                value={activeSort}
                onChange={(e) => setActiveSort(e.target.value)}
                className="bg-dark-200 border border-dark-200 text-beige text-sm px-4 py-2 focus:outline-none focus:border-gold"
              >
                {sortOptions.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results count */}
        <p className="text-gray-500 text-xs uppercase tracking-widest mb-10">
          Showing {filtered.length} fragrance{filtered.length !== 1 ? 's' : ''}
        </p>

        {/* Product Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
          <AnimatePresence>
            {filtered.map((product, index) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <ProductCard product={product} index={index} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            <p className="text-lg">No fragrances match your current filters.</p>
            <button
              className="mt-4 text-gold underline text-sm"
              onClick={() => { setActiveCategory('All'); setPriceMax(15000); }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShopPage;
