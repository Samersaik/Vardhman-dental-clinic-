import { motion } from "motion/react";

export default function BeforeAfter() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-display font-semibold text-slate-900 mb-4">
          Real Results. Real Smiles.
        </h2>
        <p className="text-slate-500 mb-12 max-w-xl mx-auto">
          See the transformation a perfect smile can make. Experience the life-changing impact of expert dental care.
        </p>

        <motion.div
          initial={{ y: 40 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          className="relative w-full h-[400px] md:h-[600px] rounded-3xl overflow-hidden glass shadow-2xl shadow-sky-900/10 bg-slate-100"
        >
          <img
            src="https://lh3.googleusercontent.com/p/AF1QipOg5S6VVRZ_XM45p-5bMa2hp6-ZQmGDmzD30Kzm=w1200-h928-k-no"
            alt="Beautiful Transformed Smile"
            className="w-full h-full object-contain"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent flex flex-col justify-end p-8 text-left">
            <h3 className="text-white text-2xl font-semibold mb-2">A Complete Transformation</h3>
            <p className="text-slate-200">Restoring confidence with precision dentistry and personalized care.</p>
          </div>
          <div className="absolute top-6 right-6 bg-white/90 backdrop-blur text-xs font-bold px-4 py-2 rounded-full text-sky-600 shadow-[0_0_15px_rgba(255,255,255,0.5)]">
            Transformed Smile
          </div>
        </motion.div>
      </div>
    </section>
  );
}
