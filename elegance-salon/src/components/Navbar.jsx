import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import { salonConfig } from '../data/salonConfig';

const LINKS = [
  { label: 'Acasă', id: 'hero' },
  { label: 'Servicii', id: 'servicii' },
  { label: 'Despre', id: 'despre' },
  { label: 'Galerie', id: 'galerie' },
  { label: 'Locație', id: 'locatie' },
];

export default function Navbar({ onBook }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-black/70 backdrop-blur-md border-b border-white/10' : 'bg-black/20 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
        <button onClick={() => scrollTo('hero')} className="flex items-center gap-2">
          <motion.span
            className="w-2 h-2 rounded-full bg-amber-400"
            animate={{ opacity: [0.5, 1, 0.5], boxShadow: ['0 0 0 0 rgba(212,175,55,0.4)', '0 0 10px 2px rgba(212,175,55,0.3)', '0 0 0 0 rgba(212,175,55,0.4)'] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <span className="font-serif text-lg sm:text-xl tracking-wide text-zinc-100">
            Elegance <em className="text-amber-400 not-italic italic">Salon</em> Fălticeni
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-8">
          {LINKS.map((l) => (
            <button key={l.id} onClick={() => scrollTo(l.id)} className="relative group text-sm text-zinc-300 hover:text-zinc-50 transition-colors">
              {l.label}
              <span className="absolute left-0 -bottom-1.5 h-px w-0 bg-amber-400 group-hover:w-full transition-all duration-300" />
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <motion.button
            onClick={onBook}
            whileHover={{ y: -2 }}
            className="hidden sm:inline-flex relative overflow-hidden group items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold text-zinc-950 bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-600 shadow-[0_0_20px_rgba(212,175,55,0.2)] hover:shadow-[0_0_28px_rgba(212,175,55,0.4)] transition-shadow"
          >
            <span className="relative z-10 flex items-center gap-1.5">
              Programare Online <ArrowRight size={15} />
            </span>
            <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-12" />
          </motion.button>
          <button className="md:hidden text-zinc-200" onClick={() => setOpen(!open)}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-zinc-950/95 border-t border-white/10 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {LINKS.map((l) => (
                <button key={l.id} onClick={() => scrollTo(l.id)} className="text-left text-zinc-200 text-base py-1">
                  {l.label}
                </button>
              ))}
              <button
                onClick={() => {
                  onBook();
                  setOpen(false);
                }}
                className="mt-2 rounded-full px-5 py-3 text-sm font-semibold text-zinc-950 bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-600"
              >
                Programare Online
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
