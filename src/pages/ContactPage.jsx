import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import { FaInstagram, FaFacebook, FaTwitter, FaYoutube } from 'react-icons/fa';
import SectionHeader from '../components/SectionHeader';

const ContactPage = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-dark pt-24">
      {/* Banner */}
      <div className="relative h-52 md:h-64 overflow-hidden flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?q=80&w=2000)', filter: 'brightness(0.2)' }}
        />
        <div className="relative z-10 text-center">
          <p className="text-gold tracking-[0.3em] uppercase text-sm mb-2">Reach Out</p>
          <h1 className="text-5xl md:text-6xl font-heading text-beige">Contact Us</h1>
        </div>
      </div>

      <section className="py-20 bg-dark">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

            {/* Left: Info */}
            <div>
              <SectionHeader
                eyebrow="Get In Touch"
                title="We'd Love to"
                highlight="Hear From You"
                center={false}
              />
              <div className="space-y-6 mt-10">
                {[
                  { icon: <MapPin size={20} className="text-gold flex-shrink-0 mt-1" />, label: 'Visit Us', content: 'M.G. Road, Kannauj\nUttar Pradesh, India — 209725' },
                  { icon: <Phone size={20} className="text-gold flex-shrink-0" />, label: 'Call Us', content: '+91 98765 43210' },
                  { icon: <Mail size={20} className="text-gold flex-shrink-0" />, label: 'Email Us', content: 'info@attaraura.com' },
                  { icon: <Clock size={20} className="text-gold flex-shrink-0" />, label: 'Business Hours', content: 'Mon – Sat: 9:00 AM – 7:00 PM IST' },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-4 p-5 border border-dark-200 hover:border-gold/30 transition-colors duration-300 bg-dark-100"
                  >
                    {item.icon}
                    <div>
                      <p className="text-gold-dark text-xs uppercase tracking-widest mb-1">{item.label}</p>
                      <p className="text-beige text-sm whitespace-pre-line">{item.content}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Social */}
              <div className="mt-10">
                <p className="text-gold-dark text-xs uppercase tracking-widest mb-4">Follow Us</p>
                <div className="flex gap-3">
                  {[
                    { icon: <FaInstagram size={16} />, href: '#', label: 'Instagram' },
                    { icon: <FaFacebook size={16} />, href: '#', label: 'Facebook' },
                    { icon: <FaTwitter size={16} />, href: '#', label: 'Twitter' },
                    { icon: <FaYoutube size={16} />, href: '#', label: 'YouTube' },
                  ].map((s, i) => (
                    <a
                      key={i}
                      href={s.href}
                      aria-label={s.label}
                      className="w-10 h-10 rounded-full border border-dark-200 flex items-center justify-center text-gray-400 hover:text-gold hover:border-gold transition-all duration-300 hover:shadow-[0_0_10px_rgba(212,175,55,0.2)]"
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="bg-dark-100 border border-dark-200 p-8 md:p-10"
            >
              {submitted ? (
                <div className="text-center py-12">
                  <CheckCircle size={56} className="text-gold mx-auto mb-4" />
                  <h3 className="text-beige text-2xl font-heading mb-2">Message Sent!</h3>
                  <p className="text-gray-400 text-sm">
                    Thank you for reaching out. Our team will respond within 24 hours.
                  </p>
                </div>
              ) : (
                <>
                  <h3 className="text-beige text-2xl font-heading mb-8">Send a Message</h3>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {[
                      { name: 'name',    label: 'Full Name',    type: 'text',  placeholder: 'Your full name' },
                      { name: 'email',   label: 'Email Address', type: 'email', placeholder: 'your@email.com' },
                      { name: 'subject', label: 'Subject',       type: 'text',  placeholder: 'How can we help?' },
                    ].map((field) => (
                      <div key={field.name}>
                        <label htmlFor={field.name} className="text-gold-dark text-xs uppercase tracking-widest block mb-2">
                          {field.label}
                        </label>
                        <input
                          id={field.name}
                          name={field.name}
                          type={field.type}
                          required
                          value={form[field.name]}
                          onChange={handleChange}
                          placeholder={field.placeholder}
                          className="w-full bg-dark border border-dark-200 focus:border-gold text-beige placeholder:text-gray-600 px-4 py-3 text-sm outline-none transition-colors duration-300"
                        />
                      </div>
                    ))}
                    <div>
                      <label htmlFor="message" className="text-gold-dark text-xs uppercase tracking-widest block mb-2">
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        required
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell us about your fragrance preferences, or any questions..."
                        className="w-full bg-dark border border-dark-200 focus:border-gold text-beige placeholder:text-gray-600 px-4 py-3 text-sm outline-none transition-colors duration-300 resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-gold hover:bg-gold-light text-dark font-semibold py-4 flex items-center justify-center gap-2 uppercase tracking-widest transition-all duration-300 animate-pulse-glow"
                    >
                      <Send size={18} />
                      Send Message
                    </button>
                  </form>
                </>
              )}
            </motion.div>

          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="bg-dark-100 border-t border-dark-200">
        <div className="container mx-auto px-6 md:px-12 py-6">
          <p className="text-gold-dark text-xs uppercase tracking-widest mb-4 text-center">Find Us</p>
        </div>
        <div className="w-full h-64 md:h-96 grayscale opacity-80 hover:opacity-100 hover:grayscale-0 transition-all duration-700">
          <iframe
            title="AttarAura Location"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d56892.81487049783!2d79.86946!3d27.05441!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399f6e0a35cc02b5%3A0x1d63948f8f2e0b3!2sKannauj%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1680000000000"
          />
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
