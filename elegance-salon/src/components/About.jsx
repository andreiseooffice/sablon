import React from 'react';
import { motion } from 'framer-motion';
import { Award, Leaf, Users, Coffee } from 'lucide-react';
import { salonConfig } from '../data/salonConfig';

const ICONS = [Award, Leaf, Users, Coffee];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

export default function About() {
  return (
    <section id="despre" className="py-24 sm:py-32 bg-[#0F0F11] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid md:grid-cols-2 gap-14 items-center">
        <div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-amber-400 text-xs tracking-[0.25em] uppercase font-semibold">Experiența Elegance</span>
            <h2 className="font-serif text-3xl sm:text-4xl mt-3 mb-8 text-zinc-50">De ce ne aleg clientele din Fălticeni</h2>
          </motion.div>

          <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="grid sm:grid-cols-2 gap-4">
            {salonConfig.features.map((f, i) => {
              const Icon = ICONS[i];
              return (
                <motion.div
                  key={f.title}
                  variants={item}
                  whileHover={{ scale: 1.02 }}
                  className="rounded-2xl p-5 bg-zinc-900/70 border border-white/10 hover:border-amber-400/30 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-400/10 flex items-center justify-center text-amber-400 mb-3">
                    <Icon size={18} />
                  </div>
                  <h4 className="font-serif text-zinc-100 mb-1">{f.title}</h4>
                  <p className="text-sm text-zinc-400 leading-relaxed">{f.text}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 gap-3"
        >
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className={`relative rounded-2xl overflow-hidden border border-white/10 ${i === 0 ? 'col-span-2 aspect-[16/10]' : 'aspect-square'}`}
              style={{ background: `linear-gradient(${140 + i * 20}deg, #1c1712, #b8935a)` }}
            >
              <div className="absolute inset-0 flex items-end p-4 bg-gradient-to-t from-black/60 to-transparent">
                <span className="font-serif italic text-amber-200 text-xs">*imaginea salonului*</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
