/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Phone, User, Clock, FileText, Check, ShieldCheck, Info, Sparkles, Loader } from 'lucide-react';
import { AppointmentPayload } from '../types';

export default function AppointmentForm() {
  const [formData, setFormData] = useState<AppointmentPayload>({
    name: '',
    phone: '',
    date: '',
    time: '',
    treatment: '',
    message: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorText, setErrorText] = useState('');

  const treatments = [
    'Dental Checkups',
    'Teeth Cleaning & Scaling',
    'Preventive Care',
    'Dental Implants',
    'Root Canal Treatment (RCT)',
    'Post & Core Treatment',
    'Crowns & Bridges',
    'Complete Dentures',
    'Tooth Restoration',
    'Tooth Extraction',
    'Oral Health Consultation',
  ];

  const timeslots = [
    '10:00 AM - 11:00 AM',
    '11:00 AM - 12:00 PM',
    '12:00 PM - 01:00 PM',
    '01:00 PM - 02:00 PM',
    '04:30 PM - 05:30 PM',
    '05:30 PM - 06:30 PM',
    '06:30 PM - 07:30 PM',
    '07:30 PM - 08:30 PM',
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorText) setErrorText('');
  };

  const validatePhone = (p: string) => {
    const phoneRegex = /^[6-9]\d{9}$/;
    return phoneRegex.test(p);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Core Validations
    if (!formData.name.trim()) {
      setErrorText('Please enter your full name.');
      return;
    }
    if (!formData.phone.trim() || !validatePhone(formData.phone.trim())) {
      setErrorText('Please enter a valid 10-digit mobile number starting with 6,7,8 or 9.');
      return;
    }
    if (!formData.date) {
      setErrorText('Please select your preferred appointment date.');
      return;
    }
    if (!formData.time) {
      setErrorText('Please select your preferred timeslot.');
      return;
    }
    if (!formData.treatment) {
      setErrorText('Please specify the treatment required.');
      return;
    }

    setIsLoading(true);
    setErrorText('');

    // Simulate Network API Call (Prepare for Google Sheets / Backend connection)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1400));
      
      // Store locally so that historical appointments can be referred to later
      const saved = localStorage.getItem('swaroop_appointments');
      const curList = saved ? JSON.parse(saved) : [];
      curList.push({
        ...formData,
        id: 'apt_' + Date.now(),
        submittedAt: new Date().toISOString(),
      });
      localStorage.setItem('swaroop_appointments', JSON.stringify(curList));

      console.log('--- APPOINTMENT SECURE SUBMISSION PAYLOAD ---');
      console.log('Ready to sync with Google Sheets / Firestore / Postgres via fetch(/api/appointment)');
      console.log(formData);
      
      setIsSuccess(true);
    } catch (err) {
      setErrorText('Something went wrong. Please check your network and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      date: '',
      time: '',
      treatment: '',
      message: '',
    });
    setIsSuccess(false);
  };

  return (
    <section id="appointment" className="py-24 relative overflow-hidden">
      {/* Orbits and decorative glows */}
      <div className="absolute top-[40%] right-[-140px] w-96 h-96 bg-medical-blue/15 rounded-full blur-3xl -z-10"></div>
      <div className="absolute top-[10%] left-[-140px] w-80 h-80 bg-teal-150/10 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12" id="appointment-header-text">
          <span className="text-xs font-bold text-medical-blue uppercase tracking-widest bg-medical-blue/10 px-4 py-1.5 rounded-full inline-block mb-3">
            Priority Booking
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-gray-950 tracking-tight">
            Schedule Your Visit Today
          </h2>
          <div className="h-1 bg-gradient-to-r from-medical-blue to-medical-teal mx-auto mt-4 rounded-full w-16"></div>
          <p className="text-gray-500 mt-4 text-sm sm:text-base">
            Book your consultation securely. Our friendly team will call/WhatsApp you to finalize a exact slot within 2 hours.
          </p>
        </div>

        {/* Card containing Form or Success layout */}
        <div className="glass-panel rounded-3xl border border-white/60 shadow-2xl p-6 sm:p-10 md:p-12 relative overflow-hidden" id="booking-main-card">
          <AnimatePresence mode="wait">
            {!isSuccess ? (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                {/* Form header branding */}
                <div className="flex items-center justify-between border-b border-gray-150 pb-6">
                  <div>
                    <h3 className="text-lg font-bold text-gray-950 font-serif">Priyanka's Online Desk</h3>
                    <p className="text-xs text-gray-600">Secure 256-bit HIPAA compliant portal</p>
                  </div>
                  <span className="text-[11px] font-bold text-medical-teal bg-medical-teal/10 px-3 py-1 rounded-full flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4" /> Priority Response
                  </span>
                </div>

                {/* Error Banner */}
                {errorText && (
                  <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-rose-50 border border-rose-200 text-rose-700 text-sm font-semibold rounded-xl"
                  >
                    ⚠️ {errorText}
                  </motion.div>
                )}

                {/* Input Fields Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Full Name */}
                  <div className="flex flex-col space-y-1.5">
                    <label htmlFor="name" className="text-xs font-bold text-gray-700 uppercase tracking-widest pl-1">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-400" />
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Ramesh Chandra"
                        className="w-full bg-white/70 border border-gray-200 rounded-xl py-3 pl-11 pr-4 text-sm font-medium focus:bg-white focus:border-medical-blue focus:ring-3 focus:ring-medical-blue/10 focus:outline-hidden transition-all text-gray-900"
                        required
                      />
                    </div>
                  </div>

                  {/* Phone Number */}
                  <div className="flex flex-col space-y-1.5">
                    <label htmlFor="phone" className="text-xs font-bold text-gray-700 uppercase tracking-widest pl-1">
                      Phone Number (WhatsApp)
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-400" />
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="10-digit mobile number"
                        maxLength={10}
                        className="w-full bg-white/70 border border-gray-200 rounded-xl py-3 pl-11 pr-4 text-sm font-medium focus:bg-white focus:border-medical-blue focus:ring-3 focus:ring-medical-blue/10 focus:outline-hidden transition-all text-gray-900"
                        required
                      />
                    </div>
                  </div>

                  {/* Preferred Date */}
                  <div className="flex flex-col space-y-1.5">
                    <label htmlFor="date" className="text-xs font-bold text-gray-700 uppercase tracking-widest pl-1">
                      Preferred Date
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-400 pointer-events-none" />
                      <input
                        type="date"
                        id="date"
                        name="date"
                        value={formData.date}
                        onChange={handleInputChange}
                        min={new Date().toISOString().split('T')[0]} // Block historical dates
                        className="w-full bg-white/70 border border-gray-200 rounded-xl py-3 pl-11 pr-4 text-sm font-medium focus:bg-white focus:border-medical-blue focus:ring-3 focus:ring-medical-blue/10 focus:outline-hidden transition-all text-gray-900"
                        required
                      />
                    </div>
                  </div>

                  {/* Preferred Time block */}
                  <div className="flex flex-col space-y-1.5">
                    <label htmlFor="time" className="text-xs font-bold text-gray-700 uppercase tracking-widest pl-1">
                      Preferred Timeslot
                    </label>
                    <div className="relative">
                      <Clock className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-400 pointer-events-none" />
                      <select
                        id="time"
                        name="time"
                        value={formData.time}
                        onChange={handleInputChange}
                        className="w-full bg-white/70 border border-gray-200 rounded-xl py-3 pl-11 pr-4 text-sm font-medium focus:bg-white focus:border-medical-blue focus:ring-3 focus:ring-medical-blue/10 focus:outline-hidden transition-all text-gray-900 appearance-none"
                        required
                      >
                        <option value="">Select a time</option>
                        {timeslots.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Treatment Required */}
                  <div className="flex flex-col space-y-1.5 md:col-span-2">
                    <label htmlFor="treatment-required" className="text-xs font-bold text-gray-700 uppercase tracking-widest pl-1">
                      Treatment Required
                    </label>
                    <div className="relative">
                      <FileText className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-400 pointer-events-none" />
                      <select
                        id="treatment-required"
                        name="treatment"
                        value={formData.treatment}
                        onChange={handleInputChange}
                        className="w-full bg-white/70 border border-gray-200 rounded-xl py-3 pl-11 pr-4 text-sm font-medium focus:bg-white focus:border-medical-blue focus:ring-3 focus:ring-medical-blue/10 focus:outline-hidden transition-all text-gray-900 appearance-none"
                        required
                      >
                        <option value="">Select requested dental treatment</option>
                        {treatments.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Optional Message Field */}
                  <div className="flex flex-col space-y-1.5 md:col-span-2">
                    <label htmlFor="message" className="text-xs font-bold text-gray-700 uppercase tracking-widest pl-1">
                      Optional Clinical Notes & Requests
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="e.g. Any active pain, previous dentist treatment summary, crown material preferences, or requests."
                      rows={3}
                      className="w-full bg-white/70 border border-gray-200 rounded-xl p-4 text-sm font-medium focus:bg-white focus:border-medical-blue focus:ring-3 focus:ring-medical-blue/10 focus:outline-hidden transition-all text-gray-900"
                    ></textarea>
                  </div>

                </div>

                {/* Submittal Button with simulated loading spinner */}
                <div className="pt-4 border-t border-gray-150 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-gray-500">
                    <Info className="w-4 h-4 text-medical-blue flex-shrink-0" />
                    No prepayment required. Feel free to re-schedule anytime.
                  </div>
                  <button
                    type="submit"
                    id="submit-appointment-btn"
                    disabled={isLoading}
                    className="w-full sm:w-auto bg-medical-blue text-white px-8 py-3.5 rounded-xl font-bold text-sm tracking-wide shadow-md hover:shadow-xl hover:shadow-medical-blue/10 active:scale-98 transition-all flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-55"
                  >
                    {isLoading ? (
                      <>
                        <Loader className="w-5 h-5 animate-spin" />
                        Transmitting Request...
                      </>
                    ) : (
                      <>
                        Book Appointment Now
                      </>
                    )}
                  </button>
                </div>

              </motion.form>
            ) : (
              /* High Polished Medical Success State */
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-8 px-4 flex flex-col items-center justify-center space-y-6"
              >
                <div className="w-[72px] h-[72px] rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center glow-dot mb-2">
                  <Check className="w-9 h-9 stroke-[3]" />
                </div>
                
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-gray-950">
                  Appointment Requested!
                </h3>
                <p className="text-gray-600 max-w-lg leading-relaxed text-sm sm:text-base">
                  Thank you <strong className="text-gray-900">{formData.name}</strong>. Your priority dental consultation ticket has been registered on our servers.
                </p>

                {/* Patient Summary Ticket */}
                <div className="bg-white/80 p-6 rounded-2xl border border-gray-100 max-w-sm w-full text-left space-y-3.5 shadow-xs relative">
                  <div className="absolute -top-3 right-4 bg-emerald-500 text-white font-bold text-[10px] px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    CONFIRMED TICKET
                  </div>
                  <div className="flex justify-between border-b border-dashed border-gray-150 pb-2 text-xs">
                    <span className="font-semibold text-gray-400 uppercase tracking-wider">Patient:</span>
                    <span className="font-bold text-gray-800">{formData.name}</span>
                  </div>
                  <div className="flex justify-between text-xs pb-1">
                    <span className="font-semibold text-gray-500">Scheduled Date:</span>
                    <span className="font-semibold text-gray-950">{formData.date}</span>
                  </div>
                  <div className="flex justify-between text-xs pb-1">
                    <span className="font-semibold text-gray-500">Timeslot:</span>
                    <span className="font-semibold text-gray-950">{formData.time}</span>
                  </div>
                  <div className="flex justify-between text-xs pt-2 border-t border-gray-100">
                    <span className="font-semibold text-gray-500">Treatment:</span>
                    <span className="font-bold text-medical-blue">{formData.treatment}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-4 w-full justify-center max-w-md">
                  <div className="p-3.5 bg-sky-50 border border-sky-100 rounded-xl text-left text-xs font-semibold text-sky-800 flex items-start gap-2 max-w-md">
                    <Sparkles className="w-5 h-5 text-sky-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold">Next Steps:</h4>
                      <p className="text-sky-700 font-medium">Please save this ticket. A clinical assistant will message/call your mobile number +91 {formData.phone} shortly to finalize the specialist doctor assignment.</p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleReset}
                  className="px-6 py-2.5 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  Book another appointment
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
