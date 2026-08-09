import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, User, Phone, Mail, Calendar as CalendarIcon, ChevronRight, ArrowLeft } from 'lucide-react';
import { salonConfig } from '../data/salonConfig';

function buildGCalUrl(service, specialist, date, time) {
  if (!service || !date || !time) return '#';
  const start = new Date(`${date}T${time}:00`);
  const end = new Date(start.getTime() + (service.duration || 60) * 60000);
  const fmt = (d) => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const dates = `${fmt(start)}/${fmt(end)}`;
  const text = encodeURIComponent(`Programare — ${service.name} @ ${salonConfig.name}`);
  const details = encodeURIComponent(`Programare la ${salonConfig.name} pentru serviciul: ${service.name}, cu ${specialist?.name || ''}.`);
  const location = encodeURIComponent(salonConfig.contact.address);
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${text}&dates=${dates}&details=${details}&location=${location}`;
}

export default function BookingModal({ open, onClose, initialService }) {
  const [step, setStep] = useState(1);
  const [service, setService] = useState(null);
  const [specialist, setSpecialist] = useState(null);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [form, setForm] = useState({ name: '', phone: '', email: '', note: '' });
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (open) {
      if (initialService) {
        setService(initialService);
        setStep(2);
      } else {
        setStep(1);
      }
    }
  }, [open, initialService]);

  const reset = () => {
    setStep(1);
    setService(null);
    setSpecialist(null);
    setDate('');
    setTime('');
    setForm({ name: '', phone: '', email: '', note: '' });
    setSuccess(false);
  };

  const handleClose = () => {
    onClose();
    setTimeout(reset, 300);
  };

  const canNext =
    (step === 1 && service) || (step === 2 && specialist) || (step === 3 && date && time) || (step === 4 && form.name && form.phone);

  const minDate = new Date().toISOString().split('T')[0];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <motion.div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={handleClose} />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
            className="relative w-full max-w-lg max-h-[88vh] overflow-y-auto rounded-3xl bg-zinc-900 border border-white/10 shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-5 border-b border-white/10 bg-zinc-900/95 backdrop-blur-md">
              <h3 className="font-serif text-lg text-zinc-50">{success ? 'Programare confirmată' : 'Programare Online'}</h3>
              <button onClick={handleClose} className="text-zinc-400 hover:text-zinc-100">
                <X size={20} />
              </button>
            </div>

            {!success && (
              <div className="flex items-center gap-2 px-6 pt-5">
                {[1, 2, 3, 4].map((n) => (
                  <motion.div
                    key={n}
                    className="h-1 flex-1 rounded-full bg-white/10 overflow-hidden"
                  >
                    <motion.div
                      className="h-full bg-amber-400"
                      initial={false}
                      animate={{ width: n <= step ? '100%' : '0%' }}
                      transition={{ duration: 0.4 }}
                    />
                  </motion.div>
                ))}
              </div>
            )}

            <div className="p-6">
              <AnimatePresence mode="wait">
                {success ? (
                  <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-4">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                      className="w-16 h-16 rounded-full bg-emerald-400/20 flex items-center justify-center mx-auto mb-5"
                    >
                      <Check size={28} className="text-emerald-400" />
                    </motion.div>
                    <p className="text-zinc-200 mb-1">Te așteptăm, {form.name.split(' ')[0] || ''}!</p>
                    <p className="text-sm text-zinc-500 mb-6">
                      {service?.name} · {specialist?.name} · {date} la {time}
                    </p>
                    <div className="rounded-2xl bg-zinc-950/60 border border-white/10 p-4 text-left text-sm text-zinc-400 space-y-1.5 mb-6">
                      <p>
                        <span className="text-zinc-500">Serviciu:</span> <span className="text-zinc-200">{service?.name} ({service?.duration} min)</span>
                      </p>
                      <p>
                        <span className="text-zinc-500">Specialist:</span> <span className="text-zinc-200">{specialist?.name}</span>
                      </p>
                      <p>
                        <span className="text-zinc-500">Preț estimativ:</span> <span className="text-amber-400">{service?.price} RON</span>
                      </p>
                    </div>
                    <a
                      href={buildGCalUrl(service, specialist, date, time)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-zinc-950 bg-gradient-to-r from-amber-200 to-amber-400 w-full justify-center"
                    >
                      <CalendarIcon size={15} /> Salvează în Google Calendar
                    </a>
                    <button onClick={handleClose} className="mt-3 text-sm text-zinc-500 hover:text-zinc-300">
                      Închide
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key={`step-${step}`}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.25 }}
                  >
                    {step === 1 && (
                      <div className="space-y-5">
                        <p className="text-sm text-zinc-400">Alege serviciul dorit.</p>
                        {salonConfig.categories.map((cat) => (
                          <div key={cat}>
                            <p className="text-xs uppercase tracking-widest text-amber-400/80 mb-2">{cat}</p>
                            <div className="space-y-2">
                              {salonConfig.services[cat].map((s) => (
                                <button
                                  key={s.id}
                                  onClick={() => setService(s)}
                                  className={`w-full text-left rounded-xl px-4 py-3 border transition-all flex items-center justify-between ${
                                    service?.id === s.id ? 'border-amber-400 bg-amber-400/10' : 'border-white/10 bg-zinc-950/40 hover:border-white/25'
                                  }`}
                                >
                                  <span className="text-sm text-zinc-100">{s.name}</span>
                                  <span className="text-xs text-zinc-500">
                                    {s.duration} min · {s.price} RON
                                  </span>
                                </button>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {step === 2 && (
                      <div>
                        <p className="text-sm text-zinc-400 mb-4">Alege specialistul preferat.</p>
                        <div className="grid grid-cols-2 gap-3">
                          {salonConfig.specialists.map((sp) => (
                            <button
                              key={sp.id}
                              onClick={() => setSpecialist(sp)}
                              className={`rounded-2xl p-4 border text-left transition-all ${
                                specialist?.id === sp.id ? 'border-amber-400 bg-amber-400/10' : 'border-white/10 bg-zinc-950/40 hover:border-white/25'
                              }`}
                            >
                              <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${sp.gradient} flex items-center justify-center text-zinc-950 text-xs font-bold mb-2`}>
                                {sp.initials}
                              </div>
                              <p className="text-sm text-zinc-100 font-medium">{sp.name}</p>
                              <p className="text-xs text-zinc-500">{sp.role}</p>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {step === 3 && (
                      <div>
                        <p className="text-sm text-zinc-400 mb-3">Alege data și ora.</p>
                        <input
                          type="date"
                          min={minDate}
                          value={date}
                          onChange={(e) => {
                            setDate(e.target.value);
                            setTime('');
                          }}
                          className="w-full mb-5 px-4 py-3 rounded-xl bg-zinc-950/60 border border-white/10 text-zinc-100 text-sm focus:outline-none focus:border-amber-400/50"
                        />
                        {date && (
                          <div className="grid grid-cols-3 gap-2">
                            {salonConfig.timeSlots.map((t) => {
                              const booked = salonConfig.bookedSlots.includes(t);
                              return (
                                <button
                                  key={t}
                                  disabled={booked}
                                  onClick={() => setTime(t)}
                                  className={`py-2.5 rounded-xl text-sm border transition-all ${
                                    booked
                                      ? 'border-white/5 text-zinc-600 cursor-not-allowed line-through'
                                      : time === t
                                      ? 'border-amber-400 bg-amber-400/10 text-amber-300'
                                      : 'border-white/10 text-zinc-300 hover:border-white/25'
                                  }`}
                                >
                                  {t}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    )}

                    {step === 4 && (
                      <div className="space-y-4">
                        <p className="text-sm text-zinc-400">Detaliile tale de contact.</p>
                        <div className="relative">
                          <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
                          <input
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            placeholder="Nume complet"
                            className="w-full pl-11 pr-4 py-3 rounded-xl bg-zinc-950/60 border border-white/10 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-amber-400/50"
                          />
                        </div>
                        <div className="relative">
                          <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
                          <input
                            value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                            placeholder="Telefon"
                            className="w-full pl-11 pr-4 py-3 rounded-xl bg-zinc-950/60 border border-white/10 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-amber-400/50"
                          />
                        </div>
                        <div className="relative">
                          <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
                          <input
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            placeholder="Email (opțional)"
                            className="w-full pl-11 pr-4 py-3 rounded-xl bg-zinc-950/60 border border-white/10 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-amber-400/50"
                          />
                        </div>
                        <textarea
                          value={form.note}
                          onChange={(e) => setForm({ ...form, note: e.target.value })}
                          placeholder="Notă pentru specialist (opțional)"
                          rows={3}
                          className="w-full px-4 py-3 rounded-xl bg-zinc-950/60 border border-white/10 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-amber-400/50 resize-none"
                        />
                        <div className="rounded-xl bg-zinc-950/60 border border-white/10 p-4 text-xs text-zinc-400 space-y-1">
                          <p>
                            {service?.name} · {service?.duration} min · <span className="text-amber-400">{service?.price} RON</span>
                          </p>
                          <p>
                            {specialist?.name} · {date} la {time}
                          </p>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {!success && (
              <div className="flex items-center justify-between px-6 py-5 border-t border-white/10">
                <button
                  onClick={() => (step === 1 ? handleClose() : setStep(step - 1))}
                  className="inline-flex items-center gap-1 text-sm text-zinc-400 hover:text-zinc-200"
                >
                  <ArrowLeft size={15} /> {step === 1 ? 'Anulează' : 'Înapoi'}
                </button>
                <motion.button
                  disabled={!canNext}
                  whileHover={canNext ? { scale: 1.03 } : {}}
                  whileTap={canNext ? { scale: 0.97 } : {}}
                  onClick={() => (step === 4 ? setSuccess(true) : setStep(step + 1))}
                  className={`inline-flex items-center gap-1.5 rounded-full px-6 py-2.5 text-sm font-semibold transition-colors ${
                    canNext
                      ? 'text-zinc-950 bg-gradient-to-r from-amber-200 to-amber-400 hover:shadow-lg hover:shadow-amber-400/30'
                      : 'text-zinc-600 bg-white/5 cursor-not-allowed'
                  }`}
                >
                  {step === 4 ? 'Confirmă Programarea' : 'Continuă'} <ChevronRight size={15} />
                </motion.button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
