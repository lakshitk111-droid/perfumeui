import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeader from '../components/SectionHeader';

const testimonials = [
  { id: 1, name: 'Rahul Verma',    location: 'Delhi, India',     rating: 5, product: 'Royal Oud Attar',    avatar: 'https://api.dicebear.com/7.x/personas/svg?seed=Rahul&backgroundColor=b6e3f4',   text: "Best attar I've ever used! The fragrance lasts more than 24 hours and the packaging feels incredibly luxurious. Highly recommend the Royal Oud." },
  { id: 2, name: 'Priya Mehta',    location: 'Mumbai, India',    rating: 5, product: 'Sandalwood Supreme', avatar: 'https://api.dicebear.com/7.x/personas/svg?seed=Priya&backgroundColor=ffdfbf',    text: "The Sandalwood Supreme is divine. You just cannot find that authentic, pure woody note in commercial perfumes nowadays." },
  { id: 3, name: 'Ananya Sharma',  location: 'Bangalore, India', rating: 5, product: 'Rose Essence',       avatar: 'https://api.dicebear.com/7.x/personas/svg?seed=Ananya&backgroundColor=d1f2a5',  text: "An absolute masterpiece. AttarAura perfectly captured the essence of Indian heritage luxury. I am constantly asked what I'm wearing." },
  { id: 4, name: 'Vikram Singh',   location: 'Jaipur, India',    rating: 5, product: 'Musk Royale',        avatar: 'https://api.dicebear.com/7.x/personas/svg?seed=Vikram&backgroundColor=c0aede',   text: "Musk Royale is hauntingly beautiful — it wraps around you and just doesn't leave. It's my signature now. Perfect for a king." },
  { id: 5, name: 'Zara Hussain',   location: 'Hyderabad, India', rating: 5, product: 'Saffron Oud',        avatar: 'https://api.dicebear.com/7.x/personas/svg?seed=Zara&backgroundColor=ffd5dc',      text: "I gifted a set to my father for his birthday and he was moved to tears. The packaging is museum-worthy and the fragrance is incredible." },
  { id: 6, name: 'Arjun Nair',     location: 'Kochi, India',     rating: 5, product: 'Kasturi Musk',       avatar: 'https://api.dicebear.com/7.x/personas/svg?seed=Arjun&backgroundColor=b6e3f4',    text: "Ordered Kasturi Musk on a friend's recommendation. It's warm, clean, and incredibly long-lasting. Already planning my second order." },
  { id: 7, name: 'Meera Krishnan', location: 'Chennai, India',   rating: 4, product: 'Midnight Rose',      avatar: 'https://api.dicebear.com/7.x/personas/svg?seed=Meera&backgroundColor=ffdfbf',    text: "Midnight Rose takes the classic floral and gives it depth and mystery. Elegance in a bottle. The customer service was also exceptional." },
  { id: 8, name: 'Farhaan Ahmed',  location: 'Lucknow, India',   rating: 5, product: 'Royal Oud Attar',    avatar: 'https://api.dicebear.com/7.x/personas/svg?seed=Farhaan&backgroundColor=d1f2a5',  text: "As someone from Lucknow — the city of tehzeeb — I know my attars. AttarAura is right up there with the best Kannauj has ever produced." },
];

const TestimonialsPage = () => {
  return (
    <div className="min-h-screen bg-dark pt-24">
      {/* Banner */}
      <div className="relative h-52 md:h-64 overflow-hidden flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1615160461711-66c30f40d3a5?q=80&w=2000)', filter: 'brightness(0.2)' }}
        />
        <div className="relative z-10 text-center">
          <p className="text-gold tracking-[0.3em] uppercase text-sm mb-2">Client Experience</p>
          <h1 className="text-5xl md:text-6xl font-heading text-beige">Words of Elegance</h1>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-dark-100 border-y border-dark-200 py-10">
        <div className="container mx-auto px-6 md:px-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: '10,000+', label: 'Happy Customers' },
            { value: '4.9 / 5', label: 'Average Rating' },
            { value: '98%',     label: 'Repeat Buyers' },
            { value: '50+',     label: 'Fragrance Notes' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <p className="text-3xl md:text-4xl font-heading text-gold mb-2">{stat.value}</p>
              <p className="text-gray-400 text-sm uppercase tracking-widest">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Testimonials Grid */}
      <section className="py-20 bg-dark relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-dark-200/50 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3 pointer-events-none" />

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {testimonials.map((test, index) => (
              <motion.div
                key={test.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="bg-dark-100 p-8 border border-dark-200 relative group hover:border-gold/30 transition-all duration-500 hover:shadow-[0_10px_40px_rgba(0,0,0,0.4)] flex flex-col"
              >
                <Quote size={32} className="text-dark-200 absolute top-5 right-5 group-hover:text-gold/20 transition-colors duration-500" />

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={i < test.rating ? 'fill-gold text-gold' : 'text-dark-200'}
                    />
                  ))}
                </div>

                {/* Text */}
                <p className="text-gray-300 italic text-sm leading-relaxed mb-6 flex-1">
                  "{test.text}"
                </p>

                {/* Product badge */}
                <div className="mb-5">
                  <span className="text-xs bg-dark border border-gold/30 text-gold-dark px-3 py-1 uppercase tracking-widest">
                    {test.product}
                  </span>
                </div>

                {/* Profile */}
                <div className="flex items-center gap-3 mt-auto">
                  <img
                    src={test.avatar}
                    alt={test.name}
                    className="w-10 h-10 rounded-full border border-gold/30 bg-dark-200"
                  />
                  <div>
                    <h4 className="text-beige font-semibold text-sm uppercase tracking-wider">{test.name}</h4>
                    <p className="text-gold-dark text-xs">{test.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-dark-100 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-gold tracking-widest uppercase text-sm mb-4"
        >
          Join Our Community
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="text-4xl font-heading text-beige mb-8"
        >
          Be the next story of elegance.
        </motion.h2>
        <Link
          to="/shop"
          className="inline-block bg-gold hover:bg-gold-light text-dark font-semibold px-10 py-4 uppercase tracking-widest transition-all duration-300 animate-pulse-glow"
        >
          Shop Now
        </Link>
      </section>
    </div>
  );
};

export default TestimonialsPage;
