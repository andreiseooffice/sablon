import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Star, Sparkles, ArrowRight } from 'lucide-react';
import { salonConfig } from '../data/salonConfig';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

function Counter({ target, decimals = 0, suffix = '' }) {
  const ref = useRef(null);
  const [val, setVal] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          let start = null;
          const duration = 1600;
          function step(ts) {
            if (!start) start = ts;
            const progress = Math.min((ts - start) / duration, 1);
            setVal(progress * target);
            if (progress < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [started, target]);

  return (
    <span ref={ref}>
      {val.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export default function Hero({ onBook, onSeeServices }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const yGold = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const yRose = useTransform(scrollYProgress, [0, 1], [0, -70]);

  return (
    <section id="hero" ref={sectionRef} className="relative min-h-screen flex items-center overflow-hidden bg-[#0F0F11] pt-20">
      <motion.div
        style={{ y: yGold, background: 'radial-gradient(circle, #D4AF37 0%, transparent 70%)' }}
        className="absolute -top-40 -right-40 w-[560px] h-[560px] rounded-full opacity-30 blur-3xl"
      />
      <motion.div
        style={{ y: yRose, background: 'radial-gradient(circle, #c98a7d 0%, transparent 70%)' }}
        className="absolute bottom-0 -left-40 w-[420px] h-[420px] rounded-full opacity-20 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 w-full grid md:grid-cols-2 gap-12 items-center py-20">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div
            variants={item}
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 bg-zinc-900/80 border border-amber-400/30 text-amber-300 text-xs font-medium tracking-wide"
          >
            <Star size={13} className="fill-amber-400 text-amber-400" /> {salonConfig.badge}
          </motion.div>

          <motion.h1 variants={item} className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-tight mt-6 text-zinc-50">
            Refugiul Tău de{' '}
            <span className="italic bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-600 bg-clip-text text-transparent">Frumusețe</span> și
            Răsfăț în Fălticeni
          </motion.h1>

          <motion.p variants={item} className="mt-6 text-zinc-400 text-base sm:text-lg leading-relaxed max-w-lg">
            {salonConfig.subtitle}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-4">
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={onBook}
              className="relative overflow-hidden group inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold text-zinc-950 bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-600 shadow-[0_0_20px_rgba(212,175,55,0.2)] hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] transition-shadow"
            >
              <span className="relative z-10 flex items-center gap-2">
                Programează-te Acum <ArrowRight size={17} />
              </span>
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-12" />
            </motion.button>
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={onSeeServices}
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold text-zinc-100 bg-white/5 border border-white/15 backdrop-blur-md hover:bg-white/10 transition-colors"
            >
              Vezi Meniul de Servicii
            </motion.button>
          </motion.div>

          <motion.div variants={item} className="mt-14 grid grid-cols-3 gap-6 max-w-md">
            {salonConfig.stats.map((s) => (
              <div key={s.label}>
                <div className="font-serif text-2xl sm:text-3xl text-amber-400">
                  <Counter target={s.value} decimals={s.decimals} suffix={s.suffix} />
                </div>
                <div className="text-xs text-zinc-500 mt-1">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative hidden md:block"
        >
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
            style={{ background: 'linear-gradient(155deg, #2a2418, #3a2e1a 45%, #0f0f11 100%)' }}
          >
            <div className="absolute inset-0 flex items-center justify-center font-serif italic text-8xl text-amber-400/10">ES</div>
            <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/70 to-transparent">
              <p className="font-serif italic text-amber-200 text-sm">*imaginea salonului*</p>
            </div>
          </motion.div>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
            className="absolute -bottom-6 -left-8 bg-zinc-900/95 backdrop-blur-md border border-white/10 rounded-2xl px-5 py-4 shadow-xl"
          >
            <div className="flex items-center gap-2 text-sm text-zinc-200">
              <Sparkles size={15} className="text-amber-400" /> Produse 100% Organice
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
