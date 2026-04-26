import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { ShoppingCart, Menu, X, Search } from 'lucide-react';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Collections', to: '/collections' },
  { label: 'About', to: '/about' },
  { label: 'Experience', to: '/experience' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'Contact', to: '/contact' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const linkClass = ({ isActive }) =>
    `text-sm uppercase tracking-widest transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(212,175,55,0.8)] ${
      isActive
        ? 'text-gold border-b border-gold pb-0.5'
        : 'text-beige hover:text-gold'
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `py-4 text-center border-b border-dark-200 hover:bg-dark-100 transition uppercase tracking-widest text-sm block ${
      isActive ? 'text-gold' : 'text-beige hover:text-gold'
    }`;

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-dark/80 backdrop-blur-xl shadow-lg border-b border-gold/20 py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 md:px-10 flex justify-between items-center">
        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-gold hover:text-gold-light transition"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl xl:text-3xl font-heading font-bold tracking-wider text-gold flex-shrink-0 relative z-10"
        >
          AttarAura
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex gap-6 xl:gap-8 items-center">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Icons */}
        <div className="flex gap-4 items-center flex-shrink-0">
          <button className="text-beige hover:text-gold transition" aria-label="Search">
            <Search size={22} />
          </button>
          <button className="text-beige hover:text-gold transition relative" aria-label="Cart">
            <ShoppingCart size={22} />
            <span className="absolute -top-2 -right-2 bg-gold text-dark text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              0
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <div
        className={`lg:hidden absolute top-full left-0 w-full bg-dark border-t border-dark-100 transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        {navLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            className={mobileLinkClass}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            {link.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
