import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowRight, MapPin, Phone } from 'lucide-react';
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Collections', to: '/collections' },
  { label: 'About Us', to: '/about' },
  { label: 'Experience', to: '/experience' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'Contact', to: '/contact' },
];

const Footer = () => {
  return (
    <footer className="bg-[#0e0e0e] pt-20 pb-8 border-t border-dark-200">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand Info */}
          <div className="lg:col-span-1">
            <h2 className="text-3xl font-heading text-gold mb-4 tracking-wider">AttarAura</h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Bringing the ancient royal traditions of Indian attar making to the modern world. Experience luxury in every drop.
            </p>
            <div className="flex gap-3">
              {[
                { icon: <FaInstagram size={16} />, href: '#' },
                { icon: <FaFacebook size={16} />, href: '#' },
                { icon: <FaTwitter size={16} />, href: '#' },
                { icon: <FaYoutube size={16} />, href: '#' },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="w-9 h-9 rounded-full border border-dark-200 flex items-center justify-center text-gray-400 hover:text-gold hover:border-gold transition-all duration-300 hover:shadow-[0_0_10px_rgba(212,175,55,0.2)]"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-beige text-base mb-6 font-semibold uppercase tracking-widest">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-gray-400 hover:text-gold transition-colors text-sm uppercase tracking-wider flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-gold transition-all duration-300 overflow-hidden" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-beige text-base mb-6 font-semibold uppercase tracking-widest">Contact</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-gold mt-0.5 flex-shrink-0" />
                <span>M.G. Road, Kannauj<br />Uttar Pradesh, India 209725</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-gold flex-shrink-0" />
                <span className="text-gold-light">+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-gold flex-shrink-0" />
                <span>info@attaraura.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-beige text-base mb-4 font-semibold uppercase tracking-widest">Newsletter</h3>
            <p className="text-gray-400 text-sm mb-5 leading-relaxed">
              Get exclusive fragrance drops, VIP discounts, and perfumery stories delivered to your inbox.
            </p>
            <form className="flex border-b border-gray-600 focus-within:border-gold transition-colors pb-2">
              <Mail className="text-gray-400 mr-2 flex-shrink-0" size={18} />
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-transparent border-none outline-none text-beige flex-1 text-sm placeholder:text-gray-600"
              />
              <button type="submit" className="text-gold hover:text-beige transition-colors flex-shrink-0">
                <ArrowRight size={18} />
              </button>
            </form>
          </div>

        </div>

        {/* Divider & Bottom Bar */}
        <div className="pt-8 border-t border-dark-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs tracking-widest uppercase">
            &copy; {new Date().getFullYear()} AttarAura. All rights reserved.
          </p>
          <div className="flex gap-4 text-gray-500 text-xs tracking-widest uppercase">
            <span className="hover:text-gold cursor-pointer transition-colors">Privacy</span>
            <span>|</span>
            <span className="hover:text-gold cursor-pointer transition-colors">Terms</span>
            <span>|</span>
            <span className="hover:text-gold cursor-pointer transition-colors">Shipping</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;