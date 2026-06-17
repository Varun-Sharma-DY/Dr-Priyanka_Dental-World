/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ClipboardCheck, 
  Sparkles, 
  ShieldCheck, 
  Layers, 
  Activity, 
  Crown, 
  Smile, 
  Hammer, 
  CalendarDays, 
  UserRoundCheck, 
  Scissors, 
  MessageSquare,
  ArrowRight
} from 'lucide-react';
import { ServiceItem } from '../types';

export default function Services() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'general' | 'advanced' | 'family'>('all');

  const services: ServiceItem[] = [
    {
      id: 'checkup',
      name: 'Dental Checkups',
      description: 'Comprehensive evaluation of teeth, gums, and oral soft tissues to guarantee healthy, cavity-free smiles.',
      category: 'general',
      iconName: 'ClipboardCheck',
      features: ['Digital X-rays', 'Oral Cancer Screening', 'Gum Health Analysis'],
    },
    {
      id: 'cleaning',
      name: 'Teeth Cleaning & Scaling',
      description: 'Gentle ultrasonic scaling to remove plaque, calculus (tartar), and external food/nicotine stains.',
      category: 'general',
      iconName: 'Sparkles',
      features: ['Ultrasonic Scaling', 'Stain Polishing', 'Sensitivity Protection'],
    },
    {
      id: 'preventive',
      name: 'Preventive Care',
      description: 'Strengthening therapies and protection sealants to secure enamel from bacterial decay.',
      category: 'general',
      iconName: 'ShieldCheck',
      features: ['Fluoride Application', 'Fissure Sealants', 'Cavity Safeguards'],
    },
    {
      id: 'implants',
      name: 'Dental Implants',
      description: 'Advanced titanium tooth anchors that seamlessly fuse to your jaw, providing a lifelong prosthetic structure.',
      category: 'advanced',
      iconName: 'Layers',
      features: ['Titanium Fixtures', 'Natural-Looking Crowns', 'Permanent Bone-Fusion'],
    },
    {
      id: 'rct',
      name: 'Root Canal Treatment (RCT)',
      description: 'Painless microscopic nerve therapies designed to save damaged or heavily infected tooth structures.',
      category: 'advanced',
      iconName: 'Activity',
      features: ['Singular-Visit RCT', 'Total Infection Removal', 'Painless Local Anesthetic'],
    },
    {
      id: 'post-core',
      name: 'Post & Core Treatment',
      description: 'Specialized reinforcing micro-structures to anchor crown restorations on highly fragile roots.',
      category: 'advanced',
      iconName: 'Hammer',
      features: ['Fiber Post Insertion', 'Engineered Core-Build', 'Heavy Tooth reinforcement'],
    },
    {
      id: 'crowns',
      name: 'Crowns & Bridges',
      description: 'Premium engineered porcelain, ceramic, or zirconia crowns to restore bite strength and gorgeous shape.',
      category: 'advanced',
      iconName: 'Crown',
      features: ['Zirconia & E-max Choices', 'Bridges for Missing Teeth', 'Natural shade matching'],
    },
    {
      id: 'dentures',
      name: 'Complete Dentures',
      description: 'Customized full and partial denture plates engineered with natural gums to restore biting and speaking comfort.',
      category: 'advanced',
      iconName: 'Smile',
      features: ['Ultra-light Acrylic bases', 'Custom Fit Mapping', 'Immediate & Flexible Styles'],
    },
    {
      id: 'restoration',
      name: 'Tooth Restoration',
      description: 'Aesthetic, mercury-free composite-fillings to rebuild decayed, chipped, or cracked tooth segments.',
      category: 'advanced',
      iconName: 'Sparkles',
      features: ['Composite Filling (Composite)', 'Invisible Tooth-colored bonding', 'Chip repair'],
    },
    {
      id: 'routine',
      name: 'Routine Dental Care',
      description: 'Comprehensive day-to-day diagnostics and personalized cavity-management schedules for adults.',
      category: 'family',
      iconName: 'CalendarDays',
      features: ['Six-Month Reminders', 'Oral Flossing Demos', 'Family Checkup Packages'],
    },
    {
      id: 'extraction',
      name: 'Tooth Extraction',
      description: 'Gentle, rapid surgical removal of un-savable, fully fractured, or wisdom teeth while maintaining comfort.',
      category: 'family',
      iconName: 'Scissors',
      features: ['Surgical Wisdom Extraction', 'At-home care instructions', 'Post-heal review'],
    },
    {
      id: 'consult',
      name: 'Oral Health Consultation',
      description: 'One-on-one custom reviews mapping orthodontics, implants budgets, and healthy habits.',
      category: 'family',
      iconName: 'MessageSquare',
      features: ['Interactive Smile Mapping', 'Treatment visualizer', 'Transparent pricing list'],
    },
  ];

  const filteredServices = activeCategory === 'all' 
    ? services 
    : services.filter(s => s.category === activeCategory);

  const iconsMap: Record<string, any> = {
    ClipboardCheck,
    Sparkles,
    ShieldCheck,
    Layers,
    Activity,
    Crown,
    Smile,
    Hammer,
    CalendarDays,
    Scissors,
    MessageSquare,
  };

  const categories = [
    { id: 'all', title: 'All Services' },
    { id: 'general', title: 'General Dentistry' },
    { id: 'advanced', title: 'Advanced Treatments' },
    { id: 'family', title: 'Family Care' },
  ];

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-transparent via-medical-light/10 to-transparent relative overflow-hidden">
      
      {/* Decorative Blur and grid lines */}
      <div className="absolute top-[20%] right-[-100px] w-96 h-96 bg-blue-100/40 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-[20%] left-[-100px] w-80 h-80 bg-teal-100/30 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12" id="services-header">
          <span className="text-xs font-bold text-medical-blue uppercase tracking-widest bg-medical-blue/10 px-4 py-1.5 rounded-full inline-block mb-3">
            What We Do
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-gray-950 tracking-tight">
            Advanced Clinical Solutions under One Roof
          </h2>
          <div className="h-1 bg-gradient-to-r from-medical-blue to-medical-teal mx-auto mt-4 rounded-full w-16"></div>
          <p className="text-gray-600 mt-4 text-sm sm:text-base max-w-xl mx-auto">
            Explore our world-class treatments performed with high-precision medical tools, premium raw dental compounds, and completely sterile comfort guidelines.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-16" id="services-filter-buttons">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-medical-blue text-white shadow-md shadow-medical-blue/15 scale-102'
                  : 'bg-white/70 backdrop-blur-md text-gray-650 border border-gray-150 hover:bg-white hover:border-gray-250 hover:text-gray-900'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Services Grid Display */}
        <motion.div 
          layout 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          id="services-cards-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, idx) => {
              const ServiceIcon = iconsMap[service.iconName] || Smile;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  key={service.id}
                  className="glass-card group p-6 sm:p-8 rounded-2xl border border-white/60 shadow-xs hover:shadow-lg hover:shadow-medical-blue/5 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Header: Icon & Category label */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-11 h-11 bg-medical-blue/10 text-medical-blue rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:bg-medical-blue/20 transition-all duration-300">
                        <ServiceIcon className="w-5 h-5 text-medical-blue" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-650">
                        {service.category === 'general' ? 'General' : service.category === 'advanced' ? 'Advanced' : 'Family Care'}
                      </span>
                    </div>

                    <h3 className="text-xl font-serif font-bold text-gray-950 mb-3 tracking-tight group-hover:text-medical-blue transition-colors">
                      {service.name}
                    </h3>

                    <p className="text-gray-500 text-sm leading-relaxed mb-6">
                      {service.description}
                    </p>

                    {/* Features list bullet points */}
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-center gap-1.5 text-xs font-semibold text-gray-700">
                          <span className="w-1.5 h-1.5 rounded-full bg-medical-teal"></span>
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Smooth interaction link to appointment */}
                  <div className="pt-4 border-t border-gray-100 mt-auto">
                    <button
                      onClick={() => {
                        const form = document.getElementById('appointment');
                        if (form) {
                          form.scrollIntoView({ behavior: 'smooth' });
                          // Pre-fill selector if needed
                          const selectEl = document.getElementById('treatment-required') as HTMLSelectElement | null;
                          if (selectEl) {
                            selectEl.value = service.name;
                          }
                        }
                      }}
                      className="flex items-center justify-between w-full text-xs font-bold text-medical-blue group-hover:text-medical-teal transition-colors cursor-pointer"
                    >
                      <span>Inquire about {service.name}</span>
                      <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Section Footer Callout */}
        <div className="mt-16 text-center" id="services-footnote">
          <p className="text-xs sm:text-sm text-gray-500 font-semibold italic">
            * Have any special dynamic condition or need customized prosthesis? Feel free to call us for custom crown options or specialized surgical requests.
          </p>
        </div>

      </div>
    </section>
  );
}
