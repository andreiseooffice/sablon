import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { salonConfig } from '../data/salonConfig';

const FILTERS = ['Toate', 'Hair', 'Nails', 'Makeup'];

export default function Gallery() {
  const [filter, setFilter] = useState('Toate');
  const [lightbox, setLightbox] = useState(null);
  const items = filter === 'Toate' ? salonConfig.gallery : salonConfig.gallery.filter((g) => g.category === filter);

  return (
    <section id="galerie" className="py-24 sm:py-32 bg-[#0F0F11] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10"
        >
          <div>
            <span className="text-amber-400 text-xs tracking-[0.25em] uppercase font-semibold">Portofoliu</span>
            <h2 className="font-serif text-3xl sm:text-4xl mt-3 text-zinc-50">Munca noastră vorbește</h2>
          </div>
          <div className="flex gap-2">
            {FILTERS.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`px-4 py-2 rounded-full text-xs font-medium border transition-all ${
                  filter === c ? 'bg-amber-400 text-zinc-950 border-transparent' : 'text-zinc-400 border-white/10 hover:text-zinc-100'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          <AnimatePresence>
            {items.map((g, i) => (
              <motion.button
                key={g.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
                whileHover={{ scale: 1.03 }}
                onClick={() => setLightbox(g)}
                className="group relative w-full aspect-square rounded-2xl overflow-hidden border border-white/10 block"
                style={{ background: g.gradient }}
              >
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white text-sm font-medium px-3 text-center">{g.label}</span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/85 backdrop-blur-sm"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
              className="relative max-w-lg w-full rounded-2xl overflow-hidden border border-white/10 aspect-[4/5]"
              style={{ background: lightbox.gradient }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors"
              >
                <X size={18} />
              </button>
              <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                <span className="text-[11px] uppercase tracking-widest text-amber-300">{lightbox.category}</span>
                <p className="font-serif text-xl text-white mt-1">{lightbox.label}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
