import React from 'react';
import { salonConfig } from '../data/salonConfig';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0F0F11] py-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div>
          <p className="font-serif text-zinc-200">
            Elegance <span className="text-amber-400 italic">Salon</span> Fălticeni
          </p>
          <p className="text-xs text-zinc-500 mt-1">{salonConfig.legal.companyLine}</p>
        </div>
        <div className="flex gap-5 text-xs text-zinc-500">
          <a href={salonConfig.legal.anpcSal} target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">
            A.N.P.C. – SAL
          </a>
          <a href={salonConfig.legal.anpcSol} target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">
            A.N.P.C. – SOL
          </a>
        </div>
      </div>
    </footer>
  );
}
