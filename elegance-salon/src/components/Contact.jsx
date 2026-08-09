import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, MessageCircle } from 'lucide-react';
import { salonConfig } from '../data/salonConfig';

function computeOpenNow() {
  const d = new Date();
  const day = d.getDay();
  const hours = d.getHours() + d.getMinutes() / 60;
  if (day === 0) return false;
  if (day === 6) return hours >= 9 && hours < 15;
  return hours >= 9 && hours < 19;
}

export default function Contact() {
  const [open, setOpen] = useState(computeOpenNow());

  useEffect(() => {
    const interval = setInterval(() => setOpen(computeOpenNow()), 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="locatie" className="py-24 sm:py-32 bg-[#0F0F11] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid md:grid-cols-2 gap-10">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6 }}>
          <div className="rounded-3xl border border-white/10 p-8 sm:p-10 bg-zinc-900/70 backdrop-blur-md h-full">
            <span className="text-amber-400 text-xs tracking-[0.25em] uppercase font-semibold">Vizitează-ne</span>
            <h2 className="font-serif text-3xl mt-3 mb-8 text-zinc-50">Te așteptăm în Fălticeni</h2>

            <div className="flex items-start gap-3 mb-5">
              <MapPin size={18} className="text-amber-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-zinc-100 text-sm font-medium">{salonConfig.contact.address}</p>
                <p className="text-zinc-500 text-xs mt-0.5">Locație centrală</p>
              </div>
            </div>

            <div className={`inline-flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full mb-6 ${open ? 'bg-emerald-400/10 text-emerald-400' : 'bg-red-400/10 text-red-400'}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${open ? 'bg-emerald-400' : 'bg-red-400'}`} />
              {open ? 'Deschis acum' : 'Închis acum'}
            </div>

            <div className="border-t border-white/10 pt-5 space-y-2">
              {salonConfig.schedule.map((s) => (
                <div key={s.day} className="flex justify-between text-sm text-zinc-400">
                  <span>{s.day}</span>
                  <span className="text-zinc-200">{s.hours}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-3 mt-8">
              <a
                href={`tel:${salonConfig.contact.phone}`}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-zinc-950 bg-gradient-to-r from-amber-200 to-amber-400"
              >
                <Phone size={15} /> Sună acum
              </a>
              <a
                href={`https://wa.me/${salonConfig.contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-zinc-100 bg-white/5 border border-white/15 hover:bg-white/10 transition-colors"
              >
                <MessageCircle size={15} /> WhatsApp
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="rounded-3xl overflow-hidden border border-white/10 h-full min-h-[320px] relative"
          style={{ background: 'linear-gradient(150deg,#1a1712,#3a2e1a,#0f0f11)' }}
        >
          <div className="absolute inset-0 flex items-center justify-center font-serif italic text-6xl text-amber-400/10">Fălticeni</div>
          <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/70 to-transparent">
            <p className="font-serif italic text-amber-200 text-sm">*hartă locație salon*</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
