/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import AppointmentForm from './components/AppointmentForm';
import ClinicInfo from './components/ClinicInfo';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen selection:bg-medical-blue/20 selection:text-medical-navy">
      {/* Decorative background grid matrix for ultra-premium tech feeling */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0284c703_1px,transparent_1px),linear-gradient(to_bottom,#0284c703_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none -z-10"></div>

      {/* Sticky Top Header */}
      <Header />

      {/* Main Single Page Sections */}
      <main className="relative">
        {/* Cinematic Hero block */}
        <Hero />

        {/* Brand Core Advantage Section */}
        <About />

        {/* Detailed Dental Services Catalog tab selection */}
        <Services />

        {/* Carousel Patient Testimonials */}
        <Testimonials />

        {/* HIPAA Secured Appointment Booking form */}
        <AppointmentForm />

        {/* Hours Table and Google Maps direction pin */}
        <ClinicInfo />

        {/* Pre-footer Call to Action */}
        <FinalCTA />
      </main>

      {/* High contrast luxury Footer */}
      <Footer />
    </div>
  );
}
