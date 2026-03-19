import React from 'react';
import { motion } from 'motion/react';
import { Phone, Menu, X, Instagram, MapPin, Clock } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 py-4">
      <div className="max-w-7xl mx-auto">
        <nav className="glass-panel rounded-2xl px-6 py-3 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center text-white font-bold text-xl">
              PH
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-gray-800">
              Pet Haus
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-gray-600 hover:text-brand-primary font-medium transition-colors">Serviços</a>
            <a href="#about" className="text-gray-600 hover:text-brand-primary font-medium transition-colors">Sobre</a>
            <a href="#testimonials" className="text-gray-600 hover:text-brand-primary font-medium transition-colors">Depoimentos</a>
            <a href="#location" className="text-gray-600 hover:text-brand-primary font-medium transition-colors">Localização</a>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <a 
              href="https://wa.me/5519999070103" 
              target="_blank" 
              rel="noopener noreferrer"
              className="glass-button px-6 py-2.5 rounded-xl text-white font-semibold flex items-center gap-2"
            >
              <Phone size={18} />
              <span>Agendar Agora</span>
            </a>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-gray-700"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-20 left-4 right-4 glass-panel rounded-2xl p-6 flex flex-col gap-4 md:hidden"
          >
            <a href="#services" onClick={() => setIsOpen(false)} className="text-gray-700 font-medium py-2 border-b border-gray-100">Serviços</a>
            <a href="#about" onClick={() => setIsOpen(false)} className="text-gray-700 font-medium py-2 border-b border-gray-100">Sobre</a>
            <a href="#testimonials" onClick={() => setIsOpen(false)} className="text-gray-700 font-medium py-2 border-b border-gray-100">Depoimentos</a>
            <a href="#location" onClick={() => setIsOpen(false)} className="text-gray-700 font-medium py-2 border-b border-gray-100">Localização</a>
            <a 
              href="https://wa.me/5519999070103" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-brand-primary text-white font-bold py-3 rounded-xl text-center mt-2"
            >
              Agendar pelo WhatsApp
            </a>
          </motion.div>
        )}
      </div>
    </header>
  );
}
