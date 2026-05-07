/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StatsSection from "./components/StatsSection";
import Services from "./components/Services";
import BeforeAfter from "./components/BeforeAfter";
import Doctors from "./components/Doctors";
import ClinicExperience from "./components/ClinicExperience";
import Testimonials from "./components/Testimonials";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";
import WhatsAppFAB from "./components/WhatsAppFAB";

export default function App() {
  return (
    <main className="relative bg-slate-50 min-h-screen selection:bg-sky-200 selection:text-sky-900">
      <Navbar />
      <Hero />
      <StatsSection />
      <Services />
      <BeforeAfter />
      <Gallery />
      <ClinicExperience />
      <Doctors />
      <Testimonials />

      {/* Final CTA Section */}
      <section className="py-24 bg-gradient-to-br from-sky-500 to-blue-700 text-white text-center px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-display font-semibold mb-6 tracking-tight">
            Get Your Perfect Smile Today.
          </h2>
          <p className="text-sky-100 text-lg mb-10 max-w-xl mx-auto font-light">
            Don't let dental anxiety hold you back. Schedule a detailed
            consultation with our experts and explore painless treatment
            options.
          </p>
          <a
            href="https://wa.me/919428598131" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block bg-white text-blue-700 px-10 py-4 rounded-full text-lg font-semibold hover:bg-sky-50 transition-colors shadow-2xl shadow-blue-900/50 hover:-translate-y-1"
          >
            Book Your Consultation
          </a>
        </div>
      </section>

      <Footer />
      <WhatsAppFAB />
    </main>
  );
}
