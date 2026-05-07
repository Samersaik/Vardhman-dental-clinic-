import { motion, useScroll, useTransform, useInView } from "motion/react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useRef } from "react";

export default function Hero() {
  const { scrollY } = useScroll();
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { amount: 0.3, once: false });

  const opacityText = useTransform(scrollY, [0, 300], [1, 0]);
  const scaleText = useTransform(scrollY, [0, 300], [1, 0.95]);

  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-slate-50 pt-20">
      {/* Background Soft Gradients */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-sky-200/50 blur-[120px] opacity-70 mix-blend-multiply" />
        <div className="absolute top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-blue-200/50 blur-[120px] opacity-70 mix-blend-multiply" />
        <div className="absolute -bottom-[20%] left-[20%] w-[50%] h-[50%] rounded-full bg-indigo-100/50 blur-[120px] opacity-70 mix-blend-multiply" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10 w-full">
        {/* Text Area */}
        <motion.div
          style={{ opacity: opacityText, scale: scaleText }}
          className="flex flex-col gap-6 text-center lg:text-left pt-10 lg:pt-0"
        >
          <motion.div
            initial={{ y: 25 }}
            animate={{ y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-block py-1.5 px-4 rounded-full bg-sky-100/80 text-sky-700 text-xs font-semibold tracking-wide uppercase mb-6 shadow-sm border border-sky-200/50 backdrop-blur-md">
              Ahmedabad's Premium Dental Center
            </span>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-semibold tracking-tight text-slate-900 leading-[1.1]">
              Precision Dentistry.
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-blue-600">
                Confident Smiles.
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ y: 25 }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light"
          >
            Advanced dental implants & painless treatments. Experience
            world-class care designed around your comfort and long-term oral
            health.
          </motion.p>

          <motion.div
            initial={{ y: 25 }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-center gap-4 mt-4 justify-center lg:justify-start"
          >
            <a
              href="https://wa.me/919428598131"
              target="_blank"
              rel="noopener noreferrer"
              className="h-14 px-8 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 text-white font-medium hover:shadow-lg hover:shadow-blue-500/30 transition-all active:scale-95 flex items-center gap-2 group w-full sm:w-auto justify-center"
            >
              Book Appointment
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#services" className="h-14 px-8 rounded-full bg-white text-slate-700 font-medium hover:bg-slate-50 border border-slate-200 transition-all active:scale-95 w-full sm:w-auto flex items-center justify-center">
              View Treatments
            </a>
          </motion.div>

          <motion.div
            className="mt-8 flex items-center justify-center lg:justify-start gap-4 text-sm font-medium text-slate-500"
          >
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full border-2 border-slate-50 bg-slate-200 flex items-center justify-center text-[10px] bg-cover"
                  style={{
                    backgroundImage: `url(https://i.pravatar.cc/100?img=${i + 10})`,
                  }}
                />
              ))}
            </div>
            <div className="flex items-center gap-1">
              <span className="text-yellow-400 text-lg">★</span>
              <span className="text-slate-700 font-bold">4.9/5 Google Rating</span>
              <span>(Trusted by Patients)</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Realistic 3D Animated Tooth Area */}
        <div ref={containerRef} className="relative h-[400px] lg:h-[600px] flex items-center justify-center perspective-[1200px]">
          <motion.div
            animate={isInView ? {
              rotateY: [0, 20, -20, 0],
              y: [-15, 15, -15],
            } : { rotateY: 0, y: 0 }}
            transition={{
              rotateY: { duration: 15, repeat: Infinity, ease: "linear" },
              y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
            }}
            className="relative w-64 h-64 lg:w-96 lg:h-96 preserve-3d"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Layer 3: Back (Implant base/root) */}
            <motion.div
              initial={false}
              animate={isInView ? { y: 140 } : { y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              style={{ translateZ: "-50px" }}
              className="absolute inset-0 flex items-center justify-center z-10"
            >
              <svg viewBox="0 0 100 200" className="w-24 h-48 lg:w-32 lg:h-64 filter drop-shadow-2xl">
                <defs>
                  <linearGradient id="titanium" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#94a3b8" />
                    <stop offset="20%" stopColor="#cbd5e1" />
                    <stop offset="50%" stopColor="#f1f5f9" />
                    <stop offset="80%" stopColor="#94a3b8" />
                    <stop offset="100%" stopColor="#475569" />
                  </linearGradient>
                  <linearGradient id="thread" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#64748b" />
                    <stop offset="50%" stopColor="#94a3b8" />
                    <stop offset="100%" stopColor="#334155" />
                  </linearGradient>
                </defs>
                {/* Body */}
                <rect x="25" y="80" width="50" height="100" rx="10" fill="url(#titanium)" />
                {/* Threads */}
                <path d="M 20 90 L 80 100 L 80 105 L 20 95 Z" fill="url(#thread)" />
                <path d="M 20 110 L 80 120 L 80 125 L 20 115 Z" fill="url(#thread)" />
                <path d="M 20 130 L 80 140 L 80 145 L 20 135 Z" fill="url(#thread)" />
                <path d="M 20 150 L 80 160 L 80 165 L 20 155 Z" fill="url(#thread)" />
                {/* Connector */}
                <path d="M 35 60 L 65 60 L 60 80 L 40 80 Z" fill="url(#titanium)" />
                <polygon points="30,60 70,60 65,40 35,40" fill="#e2e8f0" />
              </svg>
            </motion.div>

            {/* Layer 2: Middle (Dentin / Core structure) */}
            <motion.div
              initial={false}
              animate={isInView ? { y: 0 } : { y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              style={{ translateZ: "0px" }}
              className="absolute inset-0 flex items-center justify-center z-20 mt-[-20px]"
            >
              <svg viewBox="0 0 200 200" className="w-48 h-48 lg:w-64 lg:h-64 filter drop-shadow-[0_15px_25px_rgba(14,165,233,0.3)]">
                <defs>
                  <radialGradient id="dentin" cx="50%" cy="40%" r="60%" fx="40%" fy="30%">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="50%" stopColor="#f0f9ff" />
                    <stop offset="90%" stopColor="#e0f2fe" />
                    <stop offset="100%" stopColor="#bae6fd" />
                  </radialGradient>
                </defs>
                <path d="M50 80 C 50 30, 90 20, 100 25 C 110 20, 150 30, 150 80 C 150 110, 140 130, 125 150 C 115 170, 125 190, 110 195 C 100 190, 100 170, 100 150 C 100 170, 100 190, 90 195 C 75 190, 85 170, 75 150 C 60 130, 50 110, 50 80 Z" fill="url(#dentin)" stroke="#38bdf8" strokeWidth="1" />
                <path d="M60 80 C 60 40, 90 35, 100 40" fill="none" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" className="filter blur-[4px]" opacity="0.8" />
              </svg>
            </motion.div>

            {/* Layer 1: Front (Enamel / Shiny surface / Aligner) */}
            <motion.div
              initial={false}
              animate={isInView ? { y: -120 } : { y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              style={{ translateZ: "50px" }}
              className="absolute inset-0 flex items-center justify-center z-30 mt-[-20px]"
            >
              <svg viewBox="0 0 200 200" className="w-56 h-56 lg:w-72 lg:h-72 filter drop-shadow-[0_20px_40px_rgba(255,255,255,0.6)]">
                <defs>
                  <linearGradient id="enamel" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="rgba(255,255,255,0.95)" />
                    <stop offset="40%" stopColor="rgba(255,255,255,0.5)" />
                    <stop offset="60%" stopColor="rgba(224,242,254,0.4)" />
                    <stop offset="100%" stopColor="rgba(255,255,255,0.85)" />
                  </linearGradient>
                  <radialGradient id="enamelGlow" cx="30%" cy="30%" r="50%">
                    <stop offset="0%" stopColor="rgba(255,255,255,1)" />
                    <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                  </radialGradient>
                </defs>
                <path d="M40 75 C 40 15, 90 5, 100 15 C 110 5, 160 15, 160 75 C 160 115, 145 140, 130 165 C 115 190, 130 210, 110 215 C 100 210, 100 185, 100 165 C 100 185, 100 210, 90 215 C 70 210, 85 190, 70 165 C 55 140, 40 115, 40 75 Z" 
                      fill="url(#enamel)" 
                      stroke="rgba(255,255,255,1)" strokeWidth="2" 
                      style={{ backdropFilter: 'blur(12px)' }} />
                      
                <path d="M50 75 C 50 25, 90 15, 100 25" fill="none" stroke="url(#enamelGlow)" strokeWidth="12" strokeLinecap="round" className="filter blur-[6px]" />
                <path d="M150 75 C 150 110, 135 130, 125 150" fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth="6" strokeLinecap="round" className="filter blur-[4px]" />
                {/* Added highlight for hyper-realism */}
                <path d="M60 40 C 70 25, 90 20, 100 25" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" className="filter blur-[1px]" opacity="0.9" />
              </svg>
            </motion.div>
          </motion.div>

          {/* Floating labels relative to the scroll animation */}
          <motion.div
            initial={false}
            animate={isInView ? { opacity: 1, y: -120 } : { opacity: 0, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-[15%] left-[0%] lg:left-[5%] glass px-4 py-2 rounded-2xl text-[10px] md:text-sm font-semibold text-slate-700 pointer-events-none shadow-xl border border-white/60 z-40"
          >
            Enamel Shield
          </motion.div>
          <motion.div
            initial={false}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-[45%] lg:top-[50%] right-[0%] lg:right-[-5%] glass px-4 py-2 rounded-2xl text-[10px] md:text-sm font-semibold text-slate-700 pointer-events-none shadow-xl border border-white/60 z-40"
          >
            Dentin Core
          </motion.div>
          <motion.div
            initial={false}
            animate={isInView ? { opacity: 1, y: 140 } : { opacity: 0, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-[40%] md:bottom-[15%] left-[5%] glass px-4 py-2 rounded-2xl text-[10px] md:text-sm font-semibold text-slate-700 pointer-events-none shadow-xl border border-white/60 z-40"
          >
            Titanium Base
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-400"
      >
        <span className="text-xs uppercase tracking-widest font-medium">
          Scroll to explore
        </span>
        <motion.div
          whileInView={{ y: [0, 8, 0] }}
          viewport={{ once: false }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
