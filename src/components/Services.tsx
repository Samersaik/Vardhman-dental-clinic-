import { MouseEvent, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";

interface ServiceProps {
  title: string;
  description: string;
  image: string;
  highlight?: boolean;
}

const services: ServiceProps[] = [
  {
    title: "Dental Implants",
    description:
      "Permanent, natural-looking tooth replacements using premium titanium fixtures.",
    image:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800",
    highlight: true,
  },
  {
    title: "Root Canal Treatment",
    description:
      "Painless computerized RCT to save your natural teeth in a single sitting.",
    image:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Invisible Aligners",
    description:
      "Straighten your smile discreetly without traditional metal braces.",
    image:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Teeth Whitening",
    description:
      "Professional laser whitening for a brilliantly bright smile in 45 minutes.",
    image:
      "https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?auto=format&fit=crop&q=80&w=800",
  },
];

function ServiceCard({
  service,
  index,
}: {
  service: ServiceProps;
  index: number;
  key?: any;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="relative w-full h-[400px] border border-slate-200/60 rounded-3xl overflow-hidden group cursor-pointer shadow-lg bg-white"
    >
      {/* Background Image Parallax Effect */}
      <motion.div
        style={{
          translateZ: "30px", // Push image slightly back
        }}
        className="absolute inset-0 z-0"
      >
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-40 group-hover:opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{
          translateZ: "60px", // Pop content forward
        }}
        className="absolute inset-0 z-10 flex flex-col justify-end p-8"
      >
        {service.highlight && (
          <span className="bg-sky-500 text-white text-[10px] uppercase font-bold tracking-widest py-1 px-3 rounded-full self-start mb-4 shadow-lg shadow-sky-500/30">
            Premium Care
          </span>
        )}
        <h3 className="text-2xl font-display font-semibold text-white mb-2">
          {service.title}
        </h3>
        <p className="text-slate-300 text-sm leading-relaxed mb-6">
          {service.description}
        </p>

        
      </motion.div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section
      id="services"
      className="py-32 bg-slate-50 overflow-hidden perspective-[2000px]"
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex items-end justify-between mb-16"
        >
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-display font-semibold text-slate-900 tracking-tight mb-4">
              Advanced Treatments. <br />{" "}
              <span className="text-slate-400 font-light">
                Elevated Experience.
              </span>
            </h2>
            <p className="text-lg text-slate-600 font-light">
              We leverage the latest global standards in dentistry to provide
              virtually painless procedures.
            </p>
          </div>
          <button className="hidden md:flex items-center gap-2 text-sky-600 font-medium hover:text-sky-700 transition-colors cursor-pointer">
            View All Services <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 perspective-[2000px]">
          {services.map((service, idx) => (
            <ServiceCard key={idx} service={service} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
