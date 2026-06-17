/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Calendar, Heart, ShieldAlert, Sparkles } from 'lucide-react';

export default function FinalCTA() {
  const scrollToBooking = () => {
    const element = document.getElementById('appointment');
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
    <section className="py-20 relative overflow-hidden bg-medical-navy text-white text-center">
      {/* Premium glowing light nodes on top of the deep slate navy */}
      <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[500px] h-[350px] bg-sky-500/25 rounded-full filter blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-150px] right-20 w-80 h-80 bg-teal-500/10 rounded-full filter blur-[100px] pointer-events-none"></div>

      {/* Floating Sparkles Vector */}
      <div className="absolute left-12 top-12 w-10 h-10 border border-white/10 rounded-xl flex items-center justify-center text-sky-400 hidden lg:flex pointer-events-none animate-pulse">
        <Sparkles className="w-5 h-5" />
      </div>
      <div className="absolute right-12 bottom-12 w-10 h-10 border border-white/15 rounded-xl flex items-center justify-center text-teal-400 hidden lg:flex pointer-events-none">
        <Heart className="w-5 h-5 text-teal-400 animate-pulse" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
        
        {/* Heart Vector Banner */}
        <div className="inline-flex self-center items-center justify-center w-12 h-12 rounded-2xl bg-white/10 text-sky-400 mb-2">
          <Heart className="w-6 h-6 animate-pulse" />
        </div>

        {/* Title */}
        <div className="space-y-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-tight max-w-2xl mx-auto leading-tight">
            Healthy Smiles Begin With Trusted Care
          </h2>
          <p className="text-gray-300 text-sm sm:text-base md:text-lg max-w-xl mx-auto font-sans leading-relaxed">
            Experience modern dentistry with honest guidance, advanced treatments, and a gentle, family-friendly caring approach.
          </p>
        </div>

        {/* Trigger Button */}
        <div>
          <button
            onClick={scrollToBooking}
            className="px-10 py-4 cursor-pointer bg-white text-medical-navy font-bold text-base rounded-xl shadow-2xl hover:shadow-sky-500/10 hover:bg-sky-50 hover:scale-102 hover:-translate-y-0.5 transition-all duration-300 inline-flex items-center gap-2.5"
            id="cta-schedule-btn"
          >
            <Calendar className="w-5 h-5 text-medical-blue" />
            Schedule Your Visit
          </button>
        </div>

        {/* Value badges below footer */}
        <div className="flex flex-wrap items-center justify-center gap-6 pt-6 text-xs font-semibold text-gray-400">
          <span className="flex items-center gap-1.5">
            🛡️ Strict Autoclave Hygiene
          </span>
          <span className="hidden sm:inline text-gray-600">•</span>
          <span className="flex items-center gap-1.5">
            👨‍🔬 ISO Standards Certified
          </span>
          <span className="hidden sm:inline text-gray-600">•</span>
          <span className="flex items-center gap-1.5">
            🏆 Rated 4.9 from 139+ Happy Patients
          </span>
        </div>

      </div>
    </section>
  );
}
