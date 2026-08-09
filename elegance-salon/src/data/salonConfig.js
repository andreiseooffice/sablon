export const salonConfig = {
  name: 'Elegance Salon Fălticeni',
  tagline: 'Refugiul Tău de Frumusețe și Răsfăț în Fălticeni',
  subtitle:
    'Servicii premium de coafură, manichiură, cosmetică și machiaj profesional. Experiență personalizată, produse de lux și atmosferă exclusivistă.',
  badge: 'Salonul #1 de Înfrumusețare din Fălticeni',

  stats: [
    { value: 1500, suffix: '+', decimals: 0, label: 'Cliente Mulțumite' },
    { value: 4.9, suffix: '★', decimals: 1, label: 'Rating Mediu' },
    { value: 100, suffix: '%', decimals: 0, label: 'Produse Premium' },
  ],

  categories: [
    'Coafură & Stilizare',
    'Manichiură & Pedichiură',
    'Cosmetică & Faciale',
    'Machiaj Profesional',
  ],

  services: {
    'Coafură & Stilizare': [
      { id: 'h1', name: 'Tuns & Styling', duration: 45, price: 120, description: 'Tuns personalizat și styling final, adaptat formei feței.' },
      { id: 'h2', name: 'Vopsit complet', duration: 120, price: 350, description: 'Vopsire uniformă rădăcină-vârf cu produse premium.' },
      { id: 'h3', name: 'Balayage', duration: 150, price: 450, description: 'Tehnică de luminare manuală, pentru un efect natural, sun-kissed.' },
      { id: 'h4', name: 'Tratament Keratină', duration: 90, price: 280, description: 'Netezire și hrănire profundă, pentru păr strălucitor.' },
    ],
    'Manichiură & Pedichiură': [
      { id: 'm1', name: 'Manichiură clasică', duration: 40, price: 70, description: 'Îngrijire completă a cuticulelor și lac clasic sau french.' },
      { id: 'm2', name: 'Manichiură gel', duration: 60, price: 120, description: 'Culoare gel rezistentă, impecabilă până la 3 săptămâni.' },
      { id: 'm3', name: 'Pedichiură spa', duration: 70, price: 140, description: 'Baie relaxantă, exfoliere și masaj scurt.' },
      { id: 'm4', name: 'Extensii unghii', duration: 90, price: 180, description: 'Construcție pe șablon, lungime și formă la alegere.' },
    ],
    'Cosmetică & Faciale': [
      { id: 'f1', name: 'Curățare facială', duration: 60, price: 160, description: 'Curățare profundă și mască personalizată tipului de ten.' },
      { id: 'f2', name: 'Tratament anti-aging', duration: 75, price: 220, description: 'Protocol cu active concentrate, pentru fermitate și luminozitate.' },
      { id: 'f3', name: 'Masaj facial', duration: 30, price: 90, description: 'Masaj relaxant pentru tonifierea mușchilor faciali.' },
    ],
    'Machiaj Profesional': [
      { id: 'mu1', name: 'Machiaj de zi', duration: 45, price: 150, description: 'Machiaj natural și luminos, potrivit pentru orice ocazie de zi.' },
      { id: 'mu2', name: 'Machiaj eveniment', duration: 75, price: 250, description: 'Machiaj rezistent, adaptat ținutei și evenimentului tău.' },
      { id: 'mu3', name: 'Machiaj mireasă', duration: 90, price: 350, description: 'Include probă în avans și machiaj final în ziua nunții.' },
    ],
  },

  specialists: [
    { id: 's1', name: 'Ioana Popescu', role: 'Hair Stylist Senior', initials: 'IP', gradient: 'from-amber-300 to-amber-600' },
    { id: 's2', name: 'Andreea Munteanu', role: 'Nail Artist', initials: 'AM', gradient: 'from-rose-300 to-amber-500' },
    { id: 's3', name: 'Cristina Rusu', role: 'Esteticiană', initials: 'CR', gradient: 'from-yellow-300 to-orange-500' },
    { id: 's4', name: 'Diana Ionescu', role: 'Make-up Artist', initials: 'DI', gradient: 'from-amber-200 to-rose-500' },
  ],

  features: [
    { title: 'Echipă Certificată', text: 'Specialiști cu formare continuă și certificări internaționale.' },
    { title: 'Produse Organice', text: 'Linii profesionale, fără compromisuri asupra sănătății pielii și părului.' },
    { title: 'Atmosferă Relaxantă', text: 'Un spațiu gândit pentru liniște, departe de agitația zilei.' },
    { title: 'Cafea Premium Gratuită', text: 'Un ritual mic, oferit la fiecare vizită în salon.' },
  ],

  gallery: [
    { id: 1, category: 'Hair', label: 'Balayage caramel', gradient: 'linear-gradient(150deg,#3a2e1e,#d4af37)' },
    { id: 2, category: 'Nails', label: 'Manichiură gel nude', gradient: 'linear-gradient(150deg,#241f1a,#e6c78a)' },
    { id: 3, category: 'Makeup', label: 'Machiaj eveniment', gradient: 'linear-gradient(150deg,#2a1a22,#c98a7d)' },
    { id: 4, category: 'Hair', label: 'Tuns & styling', gradient: 'linear-gradient(150deg,#1c1c1e,#a67c3d)' },
    { id: 5, category: 'Nails', label: 'Extensii unghii', gradient: 'linear-gradient(150deg,#20140f,#f0d9a8)' },
    { id: 6, category: 'Makeup', label: 'Machiaj mireasă', gradient: 'linear-gradient(150deg,#241b12,#f3e0b8)' },
    { id: 7, category: 'Hair', label: 'Vopsit uniform', gradient: 'linear-gradient(150deg,#171512,#b8935a)' },
    { id: 8, category: 'Nails', label: 'Pedichiură spa', gradient: 'linear-gradient(150deg,#1e1a14,#d9b98a)' },
    { id: 9, category: 'Makeup', label: 'Machiaj natural', gradient: 'linear-gradient(150deg,#231a1c,#e0b48c)' },
  ],

  timeSlots: ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'],
  bookedSlots: ['11:00', '15:00'],

  schedule: [
    { day: 'Luni – Vineri', hours: '09:00 – 19:00' },
    { day: 'Sâmbătă', hours: '09:00 – 15:00' },
    { day: 'Duminică', hours: 'Închis' },
  ],

  contact: {
    address: 'Str. Republicii, Fălticeni, Suceava',
    phone: '+40230100200',
    phoneDisplay: '0230 100 200',
    whatsapp: '40712345678',
    email: 'contact@elegancesalon.ro',
  },

  legal: {
    companyLine: 'S.C. Elegance Salon Fălticeni S.R.L. | C.U.I.: RO12345678 | Reg. Com.: J33/123/2026',
    anpcSal: 'https://anpc.ro/',
    anpcSol: 'https://ec.europa.eu/consumers/odr',
  },
};
