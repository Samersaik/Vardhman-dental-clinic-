import { motion } from "motion/react";
import { Copy, MapPin, Map } from "lucide-react";

export default function ClinicExperience() {
  return (
    <section id="about" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Parallax Image Collage */}
          <div className="relative h-[500px] sm:h-[600px]">
            <motion.div
              initial={{ scale: 0.9 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="absolute top-0 right-10 w-3/4 h-[70%] rounded-3xl overflow-hidden shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800"
                alt="Modern Dental Clinic"
                className="w-full h-full object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ x: -30, y: 30 }}
              whileInView={{ x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute bottom-0 left-0 w-3/5 h-[50%] rounded-3xl overflow-hidden shadow-2xl border-4 border-white"
            >
              <img
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800"
                alt="Dental Equipment"
                className="w-full h-full object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, type: "spring", delay: 0.4 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-white rounded-full flex flex-col items-center justify-center shadow-xl z-20"
            >
              <span className="text-3xl font-display font-bold text-sky-500 mb-1">
                100%
              </span>
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold">
                Sterile
              </span>
            </motion.div>
          </div>

          {/* Content */}
          <div className="flex flex-col justify-center">
            <span className="text-sky-500 font-semibold tracking-widest text-xs uppercase mb-4 block">
              The Experience
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-semibold text-slate-900 mb-6 tracking-tight leading-tight">
              An Atmosphere That Removes the Anxiety.
            </h2>
            <p className="text-slate-500 mb-8 leading-relaxed">
              We have designed Vardhman Dental Care to feel less like a clinic
              and more like a wellness retreat. Enjoy our calming ambience,
              ergonomic chairs, and entertainment options while we take care of
              your smile.
            </p>

            <div className="space-y-6">
              {[
                {
                  title: "Class B Autoclave Sterilization",
                  desc: "Highest international standards for hygiene.",
                },
                {
                  title: "3D CBCT Scanning",
                  desc: "Precise diagnostics with minimal radiation.",
                },
                {
                  title: "Conscious Sedation",
                  desc: "For completely pain-free, relaxed procedures.",
                },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ x: 20 }}
                  whileInView={{ x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className="pl-6 border-l-2 border-sky-200"
                >
                  <h4 className="text-lg font-semibold text-slate-800">
                    {item.title}
                  </h4>
                  <p className="text-sm text-slate-500 mt-1">{item.desc}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-10 p-6 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-sky-50 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-sky-500" />
              </div>
              <div className="flex-1 w-full relative">
                <h4 className="font-semibold text-slate-900 mb-1 flex items-center gap-2">
                  Located in Odhav, Ahmedabad
                </h4>
                <p className="text-sm text-slate-500 leading-relaxed mb-4">
                  Vardhman dental care and implant center,<br/>
                  Rajendra Park Rd, near gurukrupa hospital,<br/>
                  near variya Prajapati ni vadi, New Kamdar Society,<br/>
                  Ramrajya Nagar, Odhav, Ahmedabad, Gujarat 382415
                </p>
                <div className="w-full h-48 rounded-xl overflow-hidden border border-slate-200">
                  <iframe 
                    src="https://maps.google.com/maps?q=Vardhman%20dental%20care%20and%20implant%20center,%20Odhav,%20Ahmedabad&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade">
                  </iframe>
                </div>
                <a 
                  href="https://www.google.com/maps/place/Vardhman+dental+care+and+implant+center,+Rajendra+Park+Rd,+near+gurukrupa+hospital,+near+variya+Prajapati+ni+vadi,+New+Kamdar+Society,+Ramrajya+Nagar,+Odhav,+Ahmedabad,+Gujarat+382415/@23.0147395,72.641028,16z/data=!4m6!3m5!1s0x395e8718b0c6664b:0x77dd93b3d03575c!8m2!3d23.0147395!4d72.641028!16s%2Fg%2F11pkkgnsw9?utm_campaign=ml-ardl&g_ep=Eg1tbF8yMDI2MDUwM18wIJvbDyoASAJQAQ%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 text-sky-600 text-sm font-medium hover:text-sky-700 flex items-center gap-1 group inline-flex"
                >
                  <Map className="w-4 h-4 group-hover:scale-110 transition-transform" /> 
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
