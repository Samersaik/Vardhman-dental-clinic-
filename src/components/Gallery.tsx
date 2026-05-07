import { motion } from "motion/react";

const photos = [
  "https://lh3.googleusercontent.com/p/AF1QipO6b8N6VVoLKxDTSQn9pLx_koT6CNrZ8_-TdILQ=w1200-h800-k-no",
  "https://lh3.googleusercontent.com/p/AF1QipNVwTRQu0gGtRYN4aJU-HMj41NNiUVCwPO7_iKR=w1200-h800-k-no",
  "https://lh3.googleusercontent.com/p/AF1QipPuFmqNLsu5VLWq7uqAKmXRCAuM0QVhKl_vmEtU=w1200-h800-k-no",
  "https://lh3.googleusercontent.com/p/AF1QipMuW7YCY4SMwfpfe5ddSe0lkuBOGFcPpQ426loJ=w1200-h800-k-no"
];

export default function Gallery() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-sky-600 font-semibold tracking-wider uppercase text-sm mb-3 block">
            Our Setup
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-semibold text-slate-900 tracking-tight">
            Clinic Gallery
          </h2>
          <p className="mt-4 text-slate-500 max-w-2xl mx-auto text-lg font-light leading-relaxed">
            Take a look inside our state-of-the-art facility designed for your utmost comfort and care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {photos.map((photo, index) => (
            <motion.div
              key={index}
              initial={{ y: 20 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative group rounded-3xl overflow-hidden aspect-square bg-slate-100"
            >
              <img
                src={photo}
                alt={`Clinic interior view ${index + 1}`}
                className={`w-full h-full object-cover transition-transform duration-700 ${index === 3 ? "scale-[1.15] lg:scale-[1.25] group-hover:scale-[1.3] object-top" : "group-hover:scale-105"}`}
              />
              <div className="absolute inset-0 bg-sky-900/0 group-hover:bg-sky-900/10 transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
