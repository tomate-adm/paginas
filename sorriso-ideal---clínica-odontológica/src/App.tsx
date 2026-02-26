/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  ChevronRight, 
  Star, 
  ShieldCheck, 
  Stethoscope, 
  Sparkles, 
  Smile, 
  Calendar,
  Menu,
  X,
  Instagram,
  Facebook,
  Linkedin,
  Layers,
  Palette,
  Zap,
  Heart,
  Award
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- TEMPLATE 1: PROFESSIONAL BLUE (ORIGINAL) ---
const TemplateProfessional = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-white font-sans text-slate-900">
      <nav className={cn("fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4", isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent")}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-sky-600 rounded-lg flex items-center justify-center"><Smile className="text-white w-6 h-6" /></div>
            <span className="text-xl font-serif font-bold text-sky-700">Sorriso Ideal</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {['Início', 'Serviços', 'Sobre', 'Contato'].map(l => <a key={l} href="#" className="text-sm font-medium text-slate-600 hover:text-sky-600 transition-colors">{l}</a>)}
            <button className="bg-sky-600 text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-sky-700 transition-all">Agendar</button>
          </div>
        </div>
      </nav>

      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-sky-50 -z-10 rounded-l-[100px] hidden lg:block" />
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 text-sky-700 text-xs font-bold uppercase tracking-wider mb-6">
              <Sparkles className="w-3 h-3" /> Excelência em Odontologia
            </div>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-slate-900 leading-[1.1] mb-6">O sorriso que você <br /><span className="text-sky-600 italic">sempre sonhou.</span></h1>
            <p className="text-lg text-slate-600 mb-8 max-w-lg">Tecnologia de ponta e atendimento humanizado para transformar sua saúde bucal.</p>
            <div className="flex gap-4">
              <button className="bg-sky-600 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:bg-sky-700 transition-all flex items-center gap-2">Agendar Avaliação <ChevronRight className="w-5 h-5" /></button>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} className="relative">
            <img src="https://picsum.photos/seed/dentist1/800/1000" alt="Dentista" className="rounded-[40px] shadow-2xl aspect-square object-cover" referrerPolicy="no-referrer" />
          </motion.div>
        </div>
      </section>
    </div>
  );
};

// --- TEMPLATE 2: LUXURY MINIMALIST (CREAM & GOLD) ---
const TemplateLuxury = () => {
  return (
    <div className="bg-[#FAF9F6] min-h-screen font-serif text-[#2C2C2C]">
      <nav className="p-8 flex justify-between items-center border-b border-black/5">
        <span className="text-2xl tracking-[0.2em] uppercase font-light">Sorriso <span className="font-bold">Elite</span></span>
        <div className="space-x-12 text-sm uppercase tracking-widest hidden md:block">
          <a href="#" className="hover:opacity-50 transition-opacity">The Clinic</a>
          <a href="#" className="hover:opacity-50 transition-opacity">Treatments</a>
          <a href="#" className="hover:opacity-50 transition-opacity">Concierge</a>
        </div>
        <button className="border border-black px-8 py-2 text-xs uppercase tracking-widest hover:bg-black hover:text-white transition-all">Book Now</button>
      </nav>

      <section className="py-32 px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2 }}>
          <span className="text-xs uppercase tracking-[0.4em] opacity-60 mb-8 block">Artistry in Dentistry</span>
          <h1 className="text-7xl md:text-9xl font-light leading-none mb-12">Refined <br/><i className="font-serif">Aesthetics</i></h1>
          <div className="max-w-xl mx-auto">
            <p className="text-lg opacity-70 leading-relaxed mb-12 font-sans font-light">A bespoke dental experience designed for those who value precision, privacy, and perfection.</p>
            <button className="bg-[#2C2C2C] text-white px-12 py-5 rounded-full text-sm uppercase tracking-widest hover:scale-105 transition-transform shadow-xl">Inquire Now</button>
          </div>
        </motion.div>
      </section>

      <section className="grid md:grid-cols-3 gap-px bg-black/5 mt-20">
        {[
          { t: "Porcelain Veneers", d: "Hand-crafted masterpieces for a natural, radiant look." },
          { t: "Elite Whitening", d: "Advanced laser technology for immediate, lasting brilliance." },
          { t: "Facial Harmony", d: "Integrating dental aesthetics with facial structure." }
        ].map((s, i) => (
          <div key={i} className="bg-[#FAF9F6] p-16 hover:bg-white transition-colors cursor-pointer group">
            <h3 className="text-2xl mb-4 italic group-hover:translate-x-2 transition-transform">{s.t}</h3>
            <p className="font-sans font-light opacity-60 text-sm leading-relaxed">{s.d}</p>
          </div>
        ))}
      </section>
    </div>
  );
};

// --- TEMPLATE 3: TECH DIGITAL (DARK MODE) ---
const TemplateTech = () => {
  return (
    <div className="bg-[#0A0A0A] min-h-screen text-white font-mono selection:bg-cyan-500 selection:text-black">
      <nav className="p-6 flex justify-between items-center border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-cyan-500 rounded-sm animate-pulse" />
          <span className="font-bold tracking-tighter text-xl">DIGITAL_DENTISTRY_V2</span>
        </div>
        <div className="hidden md:flex gap-8 text-[10px] uppercase tracking-tighter opacity-50">
          <span>[ 01 ] SERVICES</span>
          <span>[ 02 ] LAB_TECH</span>
          <span>[ 03 ] CONTACT</span>
        </div>
      </nav>

      <section className="py-40 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="grid grid-cols-12 h-full border-x border-white/10">
            {Array.from({length: 12}).map((_, i) => <div key={i} className="border-r border-white/10" />)}
          </div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-block border border-cyan-500/30 text-cyan-400 px-3 py-1 text-[10px] mb-8">SYSTEM_STATUS: OPTIMAL</div>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-none mb-8">
              PRECISION <br/> <span className="text-cyan-500">ENGINEERED</span> <br/> SMILES
            </h1>
            <p className="max-w-md text-sm opacity-50 mb-12 leading-relaxed">Utilizing AI-driven diagnostics and 3D printing to deliver surgical precision in every procedure.</p>
            <div className="flex gap-4">
              <button className="bg-cyan-500 text-black px-8 py-4 font-bold text-xs hover:bg-cyan-400 transition-colors">INITIALIZE_CONSULTATION</button>
              <button className="border border-white/20 px-8 py-4 text-xs hover:bg-white/5 transition-colors">VIEW_PROTOCOLS</button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="p-6 grid md:grid-cols-4 gap-6">
        {[
          { n: "01", t: "3D_SCANNING", d: "No more molds. 100% digital impressions." },
          { n: "02", t: "AI_DIAGNOSIS", d: "Early detection using neural networks." },
          { n: "03", t: "ROBOTIC_SURGERY", d: "Unmatched precision in implant placement." },
          { n: "04", t: "BIO_PRINTING", d: "Custom ceramic restorations in 60 minutes." }
        ].map((s, i) => (
          <div key={i} className="border border-white/10 p-8 hover:border-cyan-500/50 transition-all group cursor-crosshair">
            <span className="text-cyan-500 text-[10px] mb-4 block">{s.n}</span>
            <h3 className="font-bold mb-4 group-hover:text-cyan-400 transition-colors">{s.t}</h3>
            <p className="text-xs opacity-40">{s.d}</p>
          </div>
        ))}
      </section>
    </div>
  );
};

// --- TEMPLATE 4: SOFT & FRIENDLY (FAMILY/PEDIATRIC) ---
const TemplateFriendly = () => {
  return (
    <div className="bg-[#FDF8F5] min-h-screen font-sans text-[#4A4A4A]">
      <nav className="p-6 max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-teal-400 rounded-full flex items-center justify-center shadow-lg shadow-teal-200">
            <Heart className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold text-teal-600 tracking-tight">Sorriso <span className="text-rose-400">Feliz</span></span>
        </div>
        <div className="hidden md:flex gap-8 font-medium">
          <a href="#" className="text-teal-600">Para Crianças</a>
          <a href="#" className="hover:text-teal-600 transition-colors">Para Pais</a>
          <a href="#" className="hover:text-teal-600 transition-colors">Nossa Equipe</a>
        </div>
        <button className="bg-rose-400 text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-rose-200 hover:scale-105 transition-transform">Agendar Agora</button>
      </nav>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}>
            <div className="bg-teal-100 text-teal-700 px-4 py-1 rounded-full text-sm font-bold inline-block mb-6">Odontologia com Carinho</div>
            <h1 className="text-5xl md:text-6xl font-bold text-slate-800 leading-tight mb-6">Cuidando do sorriso de <span className="text-teal-500 underline decoration-rose-300 decoration-4">toda a família</span></h1>
            <p className="text-xl opacity-80 mb-10 leading-relaxed">Um ambiente lúdico e acolhedor onde ir ao dentista vira uma aventura divertida para os pequenos.</p>
            <div className="flex gap-4">
              <button className="bg-teal-500 text-white px-10 py-5 rounded-3xl font-bold text-lg shadow-xl shadow-teal-100 hover:bg-teal-600 transition-all">Começar Aventura</button>
            </div>
          </motion.div>
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-rose-100 rounded-full blur-3xl opacity-50 animate-pulse" />
            <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-teal-100 rounded-full blur-3xl opacity-50 animate-pulse" />
            <img src="https://picsum.photos/seed/kids-dent/800/800" className="rounded-[60px] relative z-10 shadow-2xl border-8 border-white aspect-square object-cover" referrerPolicy="no-referrer" />
          </div>
        </div>
      </section>
    </div>
  );
};

// --- TEMPLATE 5: BOLD EDITORIAL (HIGH CONTRAST) ---
const TemplateBold = () => {
  return (
    <div className="bg-white min-h-screen font-sans text-black selection:bg-black selection:text-white">
      <nav className="p-10 flex justify-between items-end border-b-2 border-black">
        <h1 className="text-4xl font-black tracking-tighter leading-none">SMILE.<br/>STUDIO</h1>
        <div className="flex gap-12 text-xs font-black uppercase">
          <a href="#" className="underline decoration-4 underline-offset-8">Cases</a>
          <a href="#">Method</a>
          <a href="#">Book</a>
        </div>
      </nav>

      <section className="grid lg:grid-cols-2 min-h-[80vh]">
        <div className="p-10 lg:p-20 border-r-2 border-black flex flex-col justify-between">
          <div>
            <span className="text-xs font-black uppercase mb-10 block tracking-widest">Est. 2026 / São Paulo</span>
            <h2 className="text-[12vw] lg:text-[8vw] font-black leading-[0.85] tracking-tighter mb-12">
              WE DESIGN <br/> <span className="italic font-serif font-light">CONFIDENCE.</span>
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-xl font-medium mb-12 leading-tight">High-performance dentistry for the modern individual. No compromises. Just results.</p>
            <button className="w-full bg-black text-white py-8 text-2xl font-black uppercase hover:bg-white hover:text-black border-2 border-black transition-all">
              Start Transformation
            </button>
          </div>
        </div>
        <div className="bg-slate-100 relative group overflow-hidden">
          <img 
            src="https://picsum.photos/seed/bold-smile/1000/1200" 
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100" 
            referrerPolicy="no-referrer"
          />
          <div className="absolute bottom-10 left-10 right-10 bg-white p-8 border-2 border-black">
            <div className="flex justify-between items-center">
              <span className="text-xs font-black uppercase">Featured Case: Aligner Therapy</span>
              <span className="text-xs font-black">01 / 04</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// --- MAIN APP COMPONENT ---
export default function App() {
  const [currentOption, setCurrentOption] = useState(1);
  const [showSwitcher, setShowSwitcher] = useState(true);

  const options = [
    { id: 1, name: 'Profissional', icon: <Award className="w-4 h-4" />, color: 'bg-sky-500' },
    { id: 2, name: 'Luxo', icon: <Palette className="w-4 h-4" />, color: 'bg-amber-600' },
    { id: 3, name: 'Digital', icon: <Zap className="w-4 h-4" />, color: 'bg-cyan-500' },
    { id: 4, name: 'Familiar', icon: <Heart className="w-4 h-4" />, color: 'bg-rose-400' },
    { id: 5, name: 'Editorial', icon: <Layers className="w-4 h-4" />, color: 'bg-black' },
  ];

  const renderTemplate = () => {
    switch (currentOption) {
      case 1: return <TemplateProfessional />;
      case 2: return <TemplateLuxury />;
      case 3: return <TemplateTech />;
      case 4: return <TemplateFriendly />;
      case 5: return <TemplateBold />;
      default: return <TemplateProfessional />;
    }
  };

  return (
    <div className="relative">
      {/* Option Switcher UI */}
      <div className={cn(
        "fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] transition-all duration-500",
        showSwitcher ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
      )}>
        <div className="bg-white/80 backdrop-blur-xl border border-slate-200 p-2 rounded-2xl shadow-2xl flex items-center gap-2">
          <div className="px-3 py-2 border-r border-slate-100 mr-1">
            <span className="text-[10px] font-black uppercase text-slate-400 block">Opções de Design</span>
          </div>
          {options.map((opt) => (
            <button
              key={opt.id}
              onClick={() => setCurrentOption(opt.id)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all",
                currentOption === opt.id 
                  ? `${opt.color} text-white shadow-lg` 
                  : "text-slate-600 hover:bg-slate-100"
              )}
            >
              {opt.icon}
              <span className="hidden md:inline">{opt.name}</span>
            </button>
          ))}
          <button 
            onClick={() => setShowSwitcher(false)}
            className="p-2 text-slate-400 hover:text-slate-600 ml-2"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {!showSwitcher && (
        <button 
          onClick={() => setShowSwitcher(true)}
          className="fixed bottom-8 left-8 z-[100] bg-white p-4 rounded-full shadow-xl border border-slate-100 text-slate-600 hover:scale-110 transition-transform"
        >
          <Palette className="w-6 h-6" />
        </button>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={currentOption}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4 }}
        >
          {renderTemplate()}
        </motion.div>
      </AnimatePresence>

      {/* Global WhatsApp Button */}
      <a 
        href="#" 
        className="fixed bottom-8 right-8 z-[90] w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-green-600 transition-all hover:scale-110 active:scale-95 group"
      >
        <Phone className="w-8 h-8" />
      </a>
    </div>
  );
}
