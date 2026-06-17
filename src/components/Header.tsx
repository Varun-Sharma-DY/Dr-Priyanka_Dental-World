/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, Calendar, Heart, ShieldAlert } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    // Use a slight timeout to let the mobile menu close animation trigger and viewport coordinates stabilize
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        const topOffset = 80; // Account for sticky header
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + (window.scrollY || window.pageYOffset) - topOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        });
      }
    }, 120);
  };

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Testimonials', id: 'testimonials' },
    { name: 'Clinic Info', id: 'clinic-info' },
  ];

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/85 backdrop-blur-md shadow-sm border-b border-gray-100 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo Brand */}
          <div 
            onClick={() => scrollToSection('home')}
            className="flex items-center space-x-3 cursor-pointer group"
            id="header-brand"
          >
            <div className="relative flex items-center justify-center w-10 h-10 bg-medical-blue/10 rounded-xl group-hover:bg-medical-blue/20 transition-all duration-300">
              <Heart className="w-5 h-5 text-medical-blue animate-pulse" />
              <div className="absolute -inset-0.5 bg-medical-blue/20 rounded-xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <div>
              <span className="block text-lg font-serif font-bold text-gray-900 tracking-tight group-hover:text-medical-blue transition-colors duration-300">
                Dr. Priyanka's Dental World
              </span>
              <span className="block text-xs font-medium text-medical-teal tracking-normal">
                डॉ. प्रियंका'स डेंटल वर्ल्ड
              </span>
            </div>
          </div>

          {/* Desktop Navigation Link Groups */}
          <nav className="hidden md:flex items-center space-x-8" id="desktop-nav">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-sm font-medium text-gray-600 hover:text-medical-blue transition-colors duration-200 cursor-pointer relative py-1 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-medical-blue transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
          </nav>

          {/* Call and Book Button Actions */}
          <div className="hidden md:flex items-center space-x-4" id="desktop-actions">
            <a
              href="tel:+918445779969"
              className="flex items-center text-sm font-semibold text-medical-blue hover:text-medical-blue/80 transition-colors"
            >
              <Phone className="w-4 h-4 mr-2" />
              +91 84457 79969
            </a>
            <button
              id="header-book-btn"
              onClick={() => scrollToSection('appointment')}
              className="relative overflow-hidden bg-medical-blue text-white px-5 py-2.5 rounded-xl font-medium text-sm hover:shadow-lg hover:shadow-medical-blue/20 transition-all group cursor-pointer"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Book Applet Appointment
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-medical-teal to-medical-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            </button>
          </div>

          {/* Mobile Menu Icon Toggle */}
          <div className="md:hidden flex items-center space-x-3" id="mobile-menu-toggle">
            <a
              href="tel:+918445779969"
              className="p-2.5 bg-medical-blue/10 text-medical-blue rounded-xl hover:bg-medical-blue/20 transition-all duration-200"
            >
              <Phone className="w-4.5 h-4.5" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-xl transition-all duration-200"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden bg-white/95 backdrop-blur-md border-b border-gray-100 overflow-hidden"
          >
            <div className="px-4 py-5 space-y-3">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="block w-full text-left px-4 py-2.5 text-base font-semibold text-gray-700 hover:text-medical-blue hover:bg-medical-light/30 rounded-lg transition-all"
                >
                  {link.name}
                </button>
              ))}
              <div className="pt-4 border-t border-gray-100 flex flex-col space-y-3">
                <a
                  href="tel:+918445779969"
                  className="flex items-center justify-center p-3 text-base font-semibold text-medical-blue bg-medical-blue/10 rounded-xl"
                >
                  <Phone className="w-4.5 h-4.5 mr-2" />
                  +91 84457 79969
                </a>
                <button
                  onClick={() => scrollToSection('appointment')}
                  className="flex items-center justify-center p-3 text-base font-semibold text-white bg-medical-blue rounded-xl shadow-md cursor-pointer"
                >
                  <Calendar className="w-4.5 h-4.5 mr-2" />
                  Book Appointment
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
