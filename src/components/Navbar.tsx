import { motion, useScroll, useTransform } from "motion/react";
import { Phone, Calendar } from "lucide-react";
import { cn } from "../lib/utils";

export default function Navbar() {
  const { scrollY } = useScroll();

  const background = useTransform(
    scrollY,
    [0, 50],
    ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.8)"],
  );

  const backdropFilter = useTransform(
    scrollY,
    [0, 50],
    ["blur(0px)", "blur(20px)"],
  );

  const border = useTransform(
    scrollY,
    [0, 50],
    ["1px solid rgba(255, 255, 255, 0)", "1px solid rgba(0, 0, 0, 0.05)"],
  );

  return (
    <motion.nav
      style={{ background, backdropFilter, borderBottom: border }}
      className="fixed top-0 left-0 right-0 z-50 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Logo element */}
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-sky-500/30">
            V
          </div>
          <div>
            <h1 className="font-display font-medium text-xl leading-tight">
              Vardhman
            </h1>
            <p className="text-[10px] tracking-widest uppercase text-slate-500 font-semibold">
              Dental Care
            </p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#services" className="hover:text-sky-600 transition-colors">
            Treatments
          </a>
          <a href="#about" className="hover:text-sky-600 transition-colors">
            Our Clinic
          </a>
          <a href="#doctors" className="hover:text-sky-600 transition-colors">
            Doctors
          </a>
          <a href="#reviews" className="hover:text-sky-600 transition-colors">
            Smiles
          </a>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="tel:+919428598131"
            className="bg-sky-600 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-sky-700 transition-colors flex items-center gap-2 shadow-xl shadow-sky-600/20"
          >
            <Phone className="w-4 h-4" />
            <span className="hidden sm:inline">Call Now</span>
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
