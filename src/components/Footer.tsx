import { motion } from "motion/react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 pt-24 pb-12 text-slate-400">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 border-b border-slate-800 pb-16 mb-8">
        <div className="lg:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center text-white font-bold text-lg">
              V
            </div>
            <div>
              <h2 className="font-display font-medium text-lg leading-tight text-white">
                Vardhman
              </h2>
              <p className="text-[9px] tracking-widest uppercase text-slate-500 font-semibold">
                Dental Care
              </p>
            </div>
          </div>
          <p className="text-sm leading-relaxed mb-6">
            Redefining dental care in Ahmedabad with advanced technology and
            unparalleled comfort.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-sky-500"></span> Quick
            Links
          </h4>
          <ul className="space-y-3 text-sm">
            <li>
              <a
                href="#services"
                className="hover:text-white transition-colors"
              >
                Treatments
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-white transition-colors">
                About Clinic
              </a>
            </li>
            <li>
              <a href="#doctors" className="hover:text-white transition-colors">
                Our Specialists
              </a>
            </li>
            <li>
              <a href="#reviews" className="hover:text-white transition-colors">
                Patient Stories
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-sky-500"></span> Contact
          </h4>
          <ul className="space-y-4 text-sm mb-6">
            <li>
              <p className="font-medium text-slate-300">Phone</p>
              <a
                href="tel:+919428598131"
                className="hover:text-white transition-colors"
              >
                +91 94285 98131
              </a>
            </li>
            <li>
              <p className="font-medium text-slate-300">Email</p>
              <a
                href="mailto:info@vardhmandental.com"
                className="hover:text-white transition-colors"
              >
                info@vardhmandental.com
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-sky-500"></span> Timing
          </h4>
          <ul className="space-y-3 text-sm">
            <li className="flex justify-between">
              <span>Mon - Sat:</span>{" "}
              <span className="text-white">10:00 AM - 8:00 PM</span>
            </li>
            <li className="flex justify-between text-yellow-500/80">
              <span>Sunday:</span> <span>By Appointments Only</span>
            </li>
          </ul>
          {/* Urgency Line */}
          <div className="mt-8 p-4 rounded-xl bg-slate-900 border border-slate-800/50 text-xs">
            <span className="block text-sky-400 font-semibold mb-1">
              ⚡ Limited Slots Daily
            </span>
            <p>We prioritize quality over volume. Book in advance.</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
        <p>
          &copy; {new Date().getFullYear()} Vardhman Dental Care & Implant
          Center. All rights reserved.
        </p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-white transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}
