/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Award, Cpu, ShieldAlert, Users, CheckCircle, Sparkles } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      title: 'Experienced Care',
      desc: 'Our honest and highly trained dental surgeons possess years of hands-on expertise in complex implants, surgery, and orthotic rehabilitation.',
      icon: Award,
      color: 'text-medical-blue bg-blue-50 border-blue-150',
      glow: 'group-hover:bg-medical-blue/10',
    },
    {
      title: 'Advanced Tech',
      desc: 'Equipped with computer-aided diagnostics, digital imaging, and high-tech intraoral sensors to achieve accurate, speedy diagnosis.',
      icon: Cpu,
      color: 'text-purple-600 bg-purple-50 border-purple-150',
      glow: 'group-hover:bg-purple-600/10',
    },
    {
      title: 'Painless Treatments',
      desc: 'Comfort resides at our core. We apply gentle techniques, custom anesthesia solutions, and micro-tools to minimize any fear or discomfort.',
      icon: Sparkles,
      color: 'text-medical-teal bg-teal-50 border-teal-150',
      glow: 'group-hover:bg-medical-teal/10',
    },
    {
      title: 'Family Dental Care',
      desc: 'A friendly, comforting sanctuary styled for children, adults, and seniors. Ensuring a secure, happy dental path for generations of families.',
      icon: Users,
      color: 'text-amber-600 bg-amber-50 border-amber-150',
      glow: 'group-hover:bg-amber-600/10',
    },
  ];

  const bulletPoints = [
    'Experienced and skilled dental surgeon (Dr. Priyanka)',
    'Professional and caring treatment approach',
    'Painless and comfortable dental procedures',
    'Clean and hygienic clinic environment',
    'Patient-focused care and trustworthy dental solutions',
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Decorative gradients */}
      <div className="absolute top-[30%] left-[-100px] w-80 h-80 bg-blue-100/30 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-[10%] right-[-150px] w-96 h-96 bg-teal-100/30 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="about-section-header">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold text-medical-blue uppercase tracking-widest bg-medical-blue/10 px-4 py-1.5 rounded-full inline-block mb-3"
          >
            About Dr. Priyanka's Dental World
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-serif font-bold text-gray-950 tracking-tight"
          >
            Where Expertise Meets Gentle Care
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: 64 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-medical-blue to-medical-teal mx-auto mt-4 rounded-full"
          ></motion.div>
        </div>

        {/* Column grid layout: Text & bullets on the left / Bento glass cards grid on the right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-5 flex flex-col space-y-6" id="about-text-content">
            <h3 className="text-2xl font-serif font-semibold text-gray-900 tracking-tight leading-snug">
              Why Shivalik Nagar Families Trust Us For Lifetime Dental Health
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
              At डॉ. प्रियंका'स डेंटल वर्ल्ड, we believe that high-quality dentistry requires a fine marriage between highly-experienced practitioners, honest treatment guidance, and ultra-comfortable procedural techniques. We take enough time with each diagnosis, demonstrating real X-Rays and planning transparent treatment budgets with no surprise costs.
            </p>
            
            {/* Visual list checkmarks */}
            <div className="space-y-3.5 pt-2" id="about-bullets">
              {bulletPoints.map((bullet, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-medical-teal/10 flex items-center justify-center mt-1 text-medical-teal">
                    <CheckCircle className="w-3.5 h-3.5 text-medical-teal" />
                  </div>
                  <span className="text-gray-700 text-sm sm:text-base font-medium">{bullet}</span>
                </div>
              ))}
            </div>
            
            <div className="p-4 bg-medical-light/40 border border-medical-light rounded-2xl flex items-center gap-4 mt-4">
              <span className="text-3xl">🛡️</span>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-medical-navy">Clinical Standard</h4>
                <p className="text-xs text-gray-600">100% advanced autoclave sterilization practices between every single patient visit.</p>
              </div>
            </div>
          </div>

          {/* Right Cards Bento Grid Column */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6" id="about-grid">
            {highlights.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  whileHover={{ y: -8, scale: 1.01 }}
                  className="glass-card group p-6 sm:p-8 rounded-2xl border border-white/60 shadow-xs hover:shadow-xl hover:shadow-medical-blue/5 transition-all duration-300 relative overflow-hidden"
                >
                  {/* Subtle hover background highlight bubble */}
                  <div className={`absolute top-0 right-0 w-24 h-24 rounded-bl-full bg-transparent transition-colors duration-300 ${item.glow} opacity-60`}></div>

                  {/* Icon wrapper layout */}
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 ${item.color}`}>
                    <IconComp className="w-6 h-6" />
                  </div>

                  <h3 className="text-lg font-serif font-bold text-gray-950 mb-2 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
