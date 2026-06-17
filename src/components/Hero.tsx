/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Calendar, Phone, Sparkles, Star, Heart, CheckCircle2 } from 'lucide-react';
import imageHero from '../assets/images/dental_clinic_hero_1781670375683.jpg';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const topOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen pt-24 pb-16 flex items-center overflow-hidden">
      {/* Background radial gradient glow for premium depth */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-medical-blue/10 rounded-full filter blur-[120px] -z-10 pointer-events-none"></div>
      <div className="absolute bottom-10 left-[-100px] w-[400px] h-[400px] bg-medical-teal/5 rounded-full filter blur-[100px] -z-10 pointer-events-none"></div>

      {/* Floating 3D-like abstract items */}
      <motion.div
        animate={{
          y: [0, -15, 0],
          rotate: [0, 5, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-32 right-12 w-12 h-12 rounded-2xl bg-white/40 backdrop-blur-md border border-white/40 flex items-center justify-center text-medical-blue shadow-lg -z-5 hidden lg:flex pointer-events-none"
      >
        <Sparkles className="w-6 h-6 text-medical-blue" />
      </motion.div>
      <motion.div
        animate={{
          y: [0, 20, 0],
          rotate: [0, -8, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
        className="absolute bottom-24 left-10 w-16 h-16 rounded-3xl bg-white/30 backdrop-blur-md border border-white/30 flex items-center justify-center text-medical-blue shadow-lg -z-5 hidden xl:flex pointer-events-none"
      >
        <Heart className="w-8 h-8 text-medical-teal" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero text metadata content */}
          <div className="lg:col-span-7 flex flex-col space-y-8" id="hero-cta-content">
            
            {/* Trust badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex self-start items-center space-x-2 bg-white/70 backdrop-blur-md px-4 py-1.5 rounded-full border border-medical-blue/20 shadow-sm"
            >
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-medical-blue opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-medical-blue"></span>
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-medical-navy">
                Trusted Dental Care in Haridwar
              </span>
            </motion.div>

            {/* Title */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-gray-950 leading-tight sm:leading-none tracking-tight"
              >
                Dr. Priyanka's Dental World
              </motion.h1>
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-2xl sm:text-3xl font-serif text-medical-blue font-semibold italic flex items-center gap-2"
              >
                "Your Smile, Our Responsibility"
              </motion.div>
            </div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-base sm:text-lg text-gray-600 max-w-xl leading-relaxed font-sans"
            >
              Dr. Priyanka's Dental World (डॉ. प्रियंका'स डेंटल वर्ल्ड) offers advanced, comfortable, and highly trustworthy dental surgery to patients of all ages in Shivalik Nagar. Experience modern technology fused with compassionate, patient-focused care.
            </motion.p>

            {/* Micro Rating display */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex items-center space-x-4 bg-white/55 backdrop-blur-sm self-start p-3 sm:px-5 sm:py-3.5 rounded-2xl border border-gray-100 shadow-xs"
            >
              <div className="flex -space-x-2">
                <img className="w-8 h-8 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120" alt="Patient user" referrerPolicy="no-referrer" />
                <img className="w-8 h-8 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120" alt="Patient user" referrerPolicy="no-referrer" />
                <img className="w-8 h-8 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120" alt="Patient user" referrerPolicy="no-referrer" />
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="ml-1 text-sm font-bold text-gray-900">4.9</span>
                </div>
                <p className="text-xs font-semibold text-gray-500">139+ verified patients in Haridwar</p>
              </div>
            </motion.div>

            {/* Buttons UI */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 pt-2"
            >
              <button
                onClick={() => scrollToSection('appointment')}
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-medical-blue text-white font-semibold text-base shadow-lg shadow-medical-blue/20 hover:shadow-xl hover:shadow-medical-blue/30 hover:-translate-y-0.5 transition-all duration-300 pointer-events-auto cursor-pointer"
              >
                <Calendar className="w-5 h-5" />
                Book an Appointment
              </button>
              <button
                onClick={() => scrollToSection('clinic-info')}
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white text-gray-800 font-semibold text-base border border-gray-200/80 shadow-xs hover:bg-gray-50 hover:border-gray-300 transition-all duration-300 cursor-pointer"
              >
                <Phone className="w-5 h-5 text-gray-500" />
                Contact Us
              </button>
            </motion.div>

            {/* Value Checkpoints */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="grid grid-cols-2 lg:grid-cols-3 gap-y-3 gap-x-6 pt-3 text-xs sm:text-sm font-medium text-gray-600"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-medical-teal" /> Standard Sterilization
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-medical-teal" /> Transparent Pricing
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-medical-teal" /> Painless RCT & Implants
              </div>
            </motion.div>

          </div>

          {/* Right graphics col featuring cinematic clinic interior photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative"
            id="hero-graphics"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/60 aspect-4/3 sm:aspect-video lg:aspect-3/4">
              <img
                src={imageHero}
                alt="State of the art medical clinic interior of Dr. Priyanka's Dental World"
                className="w-full h-full object-cover select-none scale-102 hover:scale-105 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              {/* Glass subtle gradient masking layer */}
              <div className="absolute inset-0 bg-gradient-to-t from-medical-navy/40 via-transparent to-transparent"></div>

              {/* Interactive badge over image overlay */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="glass-card p-5 rounded-2xl shadow-xl flex items-center justify-between border border-white/40">
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">Dr. Priyanka & Team</h4>
                    <p className="text-xs text-gray-600">Experienced Care & Advanced Dental Surgery</p>
                  </div>
                  <div className="px-3 py-1.5 bg-medical-teal/10 rounded-lg text-xs font-bold text-medical-teal">
                    Painless Surgery
                  </div>
                </div>
              </div>
            </div>

            {/* Glowing outer orbit rings */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-medical-blue/20 rounded-full blur-3xl -z-10 animate-pulse"></div>
            <div className="absolute -bottom-10 -left-10 w-44 h-44 bg-medical-teal/10 rounded-full blur-3xl -z-10"></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
