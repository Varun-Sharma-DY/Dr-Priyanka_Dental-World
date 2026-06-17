/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Quote, HeartHandshake } from 'lucide-react';
import { Testimonial } from '../types';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials: Testimonial[] = [
    {
      id: 'test-1',
      stars: 5,
      text: 'Excellent knowledge and professional treatment for tooth extraction and restoration. Dr. Priyanka explained everything beautifully and made sure I felt absolutely no discomfort.',
      author: 'Aalok Sharma',
      role: 'Shivalik Nagar, Haridwar',
      relation: 'Tooth Extraction & Restoration',
    },
    {
      id: 'test-2',
      stars: 5,
      text: 'Such a comfortable and painless dental experience with a caring team. I had some anxiety about dental treatment, but Dr. Priyanka made sure the entire process was gentle.',
      author: 'Meenakshi Nautiyal',
      role: 'Ranipur, Haridwar',
      relation: 'Painless RCT & Dental Care',
    },
    {
      id: 'test-3',
      stars: 5,
      text: 'Exceptionally clean clinic with welcoming staff and high-quality treatment. They follow top hygiene standards, which is very reassuring.',
      author: 'Rajesh Gangwar',
      role: 'SIDCUL Executive, Haridwar',
      relation: 'Teeth Cleaning & Hygiene Check',
    },
    {
      id: 'test-4',
      stars: 5,
      text: 'Absolutely the best clinic for the whole family! Dr. Priyanka is trusted by patients from Haridwar and outside cities as well because of her expert care and patient-first approach.',
      author: 'Dr. Vivek Joshi',
      role: 'Professor at Gurukul Kangri, Haridwar',
      relation: 'Family Consultation & Dental Care',
    },
  ];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      {/* Dynamic background element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-medical-light/20 rounded-full blur-[120px] -z-10"></div>
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="testimonials-header">
          <span className="text-xs font-bold text-medical-teal uppercase tracking-widest bg-medical-teal/10 px-4 py-1.5 rounded-full inline-block mb-3">
            Trusted By Families in Haridwar
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-gray-950 tracking-tight">
            What Our Happy Patients Say
          </h2>
          <div className="h-1 bg-gradient-to-r from-medical-blue to-medical-teal mx-auto mt-4 rounded-full w-16"></div>
          <p className="text-gray-500 mt-4 text-sm font-semibold uppercase tracking-wider flex items-center justify-center gap-2">
            <HeartHandshake className="w-5 h-5 text-medical-blue" />
            Loved & Endorsed by 139+ Happy Patients
          </p>
        </div>

        {/* Carousel container */}
        <div className="relative" id="testimonial-carousel-slider">
          
          {/* Glass Card Outer Frame */}
          <div className="glass-card rounded-3xl p-8 sm:p-12 md:p-16 border border-white/70 shadow-xl relative overflow-hidden min-h-[320px] sm:min-h-[280px] flex flex-col justify-between">
            
            {/* Absolute watermark styling */}
            <Quote className="absolute right-8 top-8 w-24 h-24 text-medical-blue/5 pointer-events-none" />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                className="space-y-6 flex flex-col justify-between h-full"
              >
                {/* Stars alignment */}
                <div className="flex items-center gap-1">
                  {[...Array(testimonials[activeIndex].stars)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Narrative block */}
                <blockquote className="text-base sm:text-lg md:text-xl text-gray-800 font-serif font-medium leading-relaxed italic">
                  "{testimonials[activeIndex].text}"
                </blockquote>

                {/* Author Credentials */}
                <div className="flex items-center justify-between pt-6 border-t border-gray-100 flex-wrap gap-4">
                  <div>
                    <h3 className="text-base font-serif font-bold text-gray-950">
                      {testimonials[activeIndex].author}
                    </h3>
                    <p className="text-xs font-semibold text-gray-500">
                      {testimonials[activeIndex].role}
                    </p>
                  </div>
                  <div className="px-3.5 py-1.5 bg-medical-blue/10 rounded-xl text-xs font-bold text-medical-blue text-right">
                    Treatment: <span className="text-gray-900 font-semibold">{testimonials[activeIndex].relation}</span>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>

          </div>

          {/* Slider Trigger Buttons */}
          <div className="flex justify-between items-center mt-8 px-4">
            {/* Progress indicators */}
            <div className="flex gap-2.5">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    activeIndex === idx ? 'w-8 bg-medical-blue' : 'w-2.5 bg-gray-250 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                ></button>
              ))}
            </div>

            {/* Left and Right Chevron Controls */}
            <div className="flex gap-3">
              <button
                onClick={handlePrev}
                className="p-3 rounded-xl bg-white border border-gray-150 text-gray-700 hover:bg-gray-50 hover:text-medical-blue transition-all shadow-xs cursor-pointer"
                aria-label="Previous Testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="p-3 rounded-xl bg-white border border-gray-150 text-gray-700 hover:bg-gray-50 hover:text-medical-blue transition-all shadow-xs cursor-pointer"
                aria-label="Next Testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>

        {/* Local trust statement */}
        <div className="mt-16 text-center text-sm font-semibold text-gray-500" id="testimonials-trust">
          Proudly serving Haridwar, Ranipur, Shivalik Nagar, and SIDCUL communities for over a decade.
        </div>

      </div>
    </section>
  );
}
