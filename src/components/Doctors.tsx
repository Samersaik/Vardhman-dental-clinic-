import { motion } from "motion/react";
import { Linkedin, Mail } from "lucide-react";

const doctors = [
  {
    name: "Dr. Manisha Jain",
    role: "Chief Dental Surgeon & Specialist",
    degrees: "BDS, MDS",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=600",
    description:
      "With years of dedication to advanced, pain-free dentistry, Dr. Manisha Jain specializes in delivering world-class dental care, implants, and comprehensive oral rehabilitation.",
  }
];

export default function Doctors() {
  return (
    <section
      id="doctors"
      className="py-24 bg-slate-900 text-white relative overflow-hidden"
    >
      {/* Abstract Background Element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-sky-900/40 to-transparent pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-sky-500/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-sky-400 font-semibold tracking-widest text-xs uppercase mb-2 block">
            Meet The Experts
          </span>
          <h2 className="text-4xl font-display font-semibold mb-4">
            World-Class Doctors. <br className="hidden md:block" /> Personalized
            Care.
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Our team of specialists combine extensive global training with a
            compassionate approach to dental health.
          </p>
        </div>

        <div className="grid md:grid-cols-1 gap-8 md:gap-12 max-w-4xl mx-auto">
          {doctors.map((doctor, idx) => (
            <motion.div
              key={idx}
              initial={{ y: 30 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="group glass-dark rounded-3xl overflow-hidden flex flex-col sm:flex-row relative"
            >
              <div className="w-full sm:w-2/5 aspect-square sm:aspect-auto relative overflow-hidden">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-8 sm:w-3/5 flex flex-col justify-center">
                <h3 className="text-2xl font-display font-medium mb-1">
                  {doctor.name}
                </h3>
                <div className="text-sky-400 text-sm font-medium mb-4">
                  {doctor.role}
                </div>
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 border-b border-white/10 pb-4">
                  {doctor.degrees}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  {doctor.description}
                </p>
                <div className="flex items-center gap-3 mt-auto">
                  <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-sky-500 hover:border-sky-500 transition-colors">
                    <Linkedin className="w-4 h-4" />
                  </button>
                  <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-sky-500 hover:border-sky-500 transition-colors">
                    <Mail className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
