import { motion } from "motion/react";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Rajesh Kumar",
    text: "I was terrified of dental implants, but Dr. Siddharth made it completely painless. The clinic looks like a luxury hotel!",
    rating: 5,
    tag: "Dental Implant",
  },
  {
    name: "Sneha Patel",
    text: "Got my invisible aligners from here. The 3D scanning technology they use is mind-blowing. Highly recommend this place.",
    rating: 5,
    tag: "Aligners",
  },
  {
    name: "Amit Desai",
    text: "Single sitting root canal without any discomfort. The doctors are incredibly patient and explain everything clearly.",
    rating: 5,
    tag: "Root Canal",
  },
];

export default function Testimonials() {
  return (
    <section id="reviews" className="py-24 relative overflow-hidden bg-white">
      {/* Aesthetic grid background */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <h2 className="text-4xl md:text-5xl font-display font-semibold text-slate-900 mb-4 tracking-tight">
          Words of Trust
        </h2>
        <p className="text-slate-500 mb-16 max-w-xl mx-auto text-lg">
          Join thousands of happy patients who trust us with their smiles.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ y: 30 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-slate-100/50 text-left hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="flex gap-1 mb-6 text-yellow-400">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-slate-600 leading-relaxed mb-8 italic">
                "{review.text}"
              </p>
              <div className="flex items-center justify-between border-t border-slate-50 pt-6 mt-auto">
                <span className="font-semibold text-slate-900">
                  {review.name}
                </span>
                <span className="px-3 py-1 bg-sky-50 text-sky-600 rounded-full text-xs font-semibold">
                  {review.tag}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
