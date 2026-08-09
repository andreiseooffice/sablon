import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Clock, ChevronRight } from 'lucide-react';
import { salonConfig } from '../data/salonConfig';

export default function Services({ onSelectService }) {
  const [activeTab, setActiveTab] = useState(salonConfig.categories[0]);
  const [query, setQuery] = useState('');

  const flatServices = Object.entries(salonConfig.services).flatMap(([cat, list]) => list.map((s) => ({ ...s, category: cat })));
  const searching = query.trim().length > 0;
  const results = searching
    ? flatServices.filter((s) => s.name.toLowerCase().includes(query.toLowerCase()))
    : salonConfig.services[activeTab].map((s) => ({ ...s, category: activeTab }));

  return (
    <section id="servicii" className="relative py-24 sm:py-32 bg-[#0F0F11]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-12"
        >
          <span className="text-amber-400 text-xs tracking-[0.25em] uppercase font-semibold">Meniu de Servicii</span>
          <h2 className="font-serif text-3xl sm:text-4xl mt-3 text-zinc-50">Îngrijire de lux, la fiecare pas</h2>
          <p className="text-zinc-400 mt-4">Prețuri clare, timp dedicat fiecărei cliente. Alege categoria sau caută direct serviciul dorit.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative mb-8 max-w-md"
        >
          <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Caută un serviciu (ex. balayage, machiaj...)"
            className="w-full pl-11 pr-4 py-3 rounded-full bg-zinc-900/80 border border-white/10 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-amber-400/50 transition-colors"
          />
        </motion.div>

        {!searching && (
          <div className="relative flex flex-wrap gap-2 mb-10">
            {salonConfig.categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`relative px-4 py-2.5 rounded-full text-sm font-medium transition-colors border ${
                  activeTab === cat ? 'text-zinc-950 border-transparent' : 'bg-zinc-900/60 text-zinc-400 border-white/10 hover:text-zinc-100 hover:border-white/20'
                }`}
              >
                {activeTab === cat && (
                  <motion.span
                    layoutId="tab-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-600 shadow-[0_0_16px_rgba(212,175,55,0.25)]"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            ))}
          </div>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="wait">
            {results.map((s, i) => (
              <motion.div
                key={s.id + activeTab + query}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                whileHover={{ scale: 1.02 }}
                className="group h-full rounded-2xl p-6 bg-zinc-900/70 border border-white/10 backdrop-blur-md hover:border-amber-400/30 hover:shadow-[0_0_0_1px_rgba(212,175,55,0.15)] transition-colors flex flex-col"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-serif text-lg text-zinc-50">{s.name}</h3>
                  <span className="shrink-0 text-[11px] font-medium text-zinc-400 bg-white/5 border border-white/10 rounded-full px-2.5 py-1 flex items-center gap-1">
                    <Clock size={11} /> {s.duration} min
                  </span>
                </div>
                {searching && <span className="text-[11px] text-amber-400/80 mt-1">{s.category}</span>}
                <p className="text-sm text-zinc-400 mt-3 leading-relaxed flex-1">{s.description}</p>
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/10">
                  <span className="font-serif text-xl text-amber-400">{s.price} RON</span>
                  <button
                    onClick={() => onSelectService(s)}
                    className="text-sm font-semibold text-zinc-950 bg-gradient-to-r from-amber-200 to-amber-400 rounded-full px-4 py-2 hover:shadow-lg hover:shadow-amber-400/30 transition-shadow flex items-center gap-1"
                  >
                    Alege <ChevronRight size={14} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {results.length === 0 && <p className="text-zinc-500 col-span-full text-center py-10">Niciun serviciu găsit pentru &quot;{query}&quot;.</p>}
        </div>
      </div>
    </section>
  );
}
