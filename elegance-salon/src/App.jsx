import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [presetService, setPresetService] = useState(null);

  const openBooking = (service = null) => {
    setPresetService(service);
    setBookingOpen(true);
  };
  const closeBooking = () => setBookingOpen(false);

  const scrollToServices = () => {
    document.getElementById('servicii')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0F0F11] text-zinc-100">
      <Navbar onBook={() => openBooking(null)} />
      <Hero onBook={() => openBooking(null)} onSeeServices={scrollToServices} />
      <Services onSelectService={(s) => openBooking(s)} />
      <About />
      <Gallery />
      <Contact />
      <Footer />
      <BookingModal open={bookingOpen} onClose={closeBooking} initialService={presetService} />
    </div>
  );
}
