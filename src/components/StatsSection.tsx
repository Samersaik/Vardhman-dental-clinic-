import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "motion/react";
import { Users, Award, Stethoscope, Microscope } from "lucide-react";

function Counter({
  from = 0,
  to,
  duration = 2,
}: {
  from?: number;
  to: number;
  duration?: number;
}) {
  const [count, setCount] = useState(from);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    const updateCount = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;

      // Easing function outExpo
      const easeProgress =
        progress === duration * 1000
          ? 1
          : 1 - Math.pow(2, (-10 * progress) / (duration * 1000));

      if (progress < duration * 1000) {
        setCount(Math.floor(from + (to - from) * easeProgress));
        requestAnimationFrame(updateCount);
      } else {
        setCount(to);
      }
    };

    requestAnimationFrame(updateCount);
  }, [isInView, from, to, duration]);

  return <span ref={ref}>{count}</span>;
}

const stats = [
  { label: "Smiles Transformed", value: 1000, suffix: "+", icon: Users },
  { label: "Years Experience", value: 10, suffix: "+", icon: Award },
  { label: "Successful Implants", value: 500, suffix: "+", icon: Stethoscope },
  { label: "Advanced Equipments", value: 20, suffix: "+", icon: Microscope },
];

export default function StatsSection() {
  return (
    <section className="py-24 bg-white relative z-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 divide-x divide-slate-100">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ y: 20 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center pl-0 md:pl-8 first:pl-0"
              >
                <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-500 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 stroke-[1.5]" />
                </div>
                <div className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-2 tracking-tight">
                  <Counter to={stat.value} duration={2} />
                  {stat.suffix}
                </div>
                <div className="text-sm font-medium text-slate-500 uppercase tracking-wide">
                  {stat.label}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
