
import React, { useState, useMemo, useEffect } from 'react';
import Hero from './Hero';
import ExperienceGrid from './ExperienceGrid';
import FloatingElements from './UI/FloatingElements';
import { useData } from '../App';
import { CATEGORIES } from '../constants';
import { Category } from '../types';

const Home: React.FC = () => {
  const { items } = useData();
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>('all');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return items;
    return items.filter(item => item.category === activeCategory);
  }, [items, activeCategory]);

  return (
    <div className="relative overflow-x-hidden min-h-screen bg-[#FAF3EB]">
      <FloatingElements />
      
      {/* Dynamic Navigation Bar */}
      <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-1000 px-8 py-6 flex justify-between items-center ${isScrolled ? 'py-4 translate-y-2' : 'py-10'}`}>
        <div className={`glass px-10 py-3 rounded-full border border-white/20 transition-all duration-700 ${isScrolled ? 'shadow-2xl' : ''}`}>
          <div className="flex items-center gap-4">
            <div className="w-2 h-2 rounded-full bg-[#C5A065] animate-ping" />
            <span className="text-[11px] font-black tracking-[0.7em] uppercase text-[#1A2B4C]">TSD OASIS</span>
          </div>
        </div>
        
        <div className="flex gap-4">
          <a 
            href="#admin"
            className="group relative glass px-12 py-3 rounded-full overflow-hidden transition-all duration-500 hover:bg-[#1A2B4C] hover:text-white"
          >
            <span className="relative z-10 text-[10px] font-black tracking-[0.4em] uppercase group-hover:tracking-[0.6em] transition-all">Curator Access</span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#C5A065] to-[#E8D5B7] translate-y-full group-hover:translate-y-0 transition-transform duration-500 opacity-20" />
          </a>
        </div>
      </nav>

      <Hero />

      <section id="discover" className="py-40 px-6 md:px-12 max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col items-center mb-32 space-y-16">
          <div className="text-center space-y-6 max-w-2xl">
             <div className="flex items-center justify-center gap-6 mb-6 opacity-40">
                <div className="w-16 h-[1px] bg-[#1A2B4C]" />
                <span className="text-[11px] font-black tracking-[1em] uppercase">The Collection</span>
                <div className="w-16 h-[1px] bg-[#1A2B4C]" />
             </div>
             <h2 className="text-7xl md:text-9xl font-bold text-[#1A2B4C] font-serif tracking-tight leading-none">Curated Journeys</h2>
             <p className="text-2xl text-[#1A2B4C]/50 font-serif italic leading-relaxed">
               Each chapter is a bespoke intersection of desert tranquility and structural innovation.
             </p>
          </div>

          {/* Aesthetic Filter Pills */}
          <div className="flex flex-wrap justify-center gap-4 glass p-4 rounded-[4rem] border border-white/40 shadow-xl">
            <button 
              onClick={() => setActiveCategory('all')}
              className={`px-10 py-5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-700 ${activeCategory === 'all' ? 'bg-[#1A2B4C] text-white scale-105' : 'hover:bg-white/50 text-[#1A2B4C]/40 hover:text-[#1A2B4C]'}`}
            >
              All Chapters
            </button>
            {CATEGORIES.map(cat => (
              <button 
                key={cat.value}
                onClick={() => setActiveCategory(cat.value as Category)}
                className={`px-10 py-5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-700 ${activeCategory === cat.value ? 'bg-[#1A2B4C] text-white scale-105 shadow-xl' : 'hover:bg-white/50 text-[#1A2B4C]/40 hover:text-[#1A2B4C]'}`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <ExperienceGrid items={filteredItems} />
        
        {filteredItems.length === 0 && (
          <div className="py-60 text-center animate-fade-in space-y-8">
            <div className="text-8xl opacity-10">🏜️</div>
            <h3 className="text-5xl font-serif text-[#1A2B4C]/20 italic">The desert remains silent in this category...</h3>
            <button 
              onClick={() => setActiveCategory('all')}
              className="text-[11px] font-black uppercase tracking-[0.6em] text-[#C5A065] hover:text-[#1A2B4C] transition-all"
            >
              Return to All
            </button>
          </div>
        )}
      </section>

      <footer className="py-40 border-t border-[#1A2B4C]/5 text-center relative z-10 bg-white/40 backdrop-blur-xl">
        <div className="space-y-20">
           <div className="text-[18vw] font-serif font-black text-[#1A2B4C]/5 leading-none tracking-tighter select-none">OASIS STUDIO</div>
           
           <div className="flex flex-col items-center gap-12 max-w-lg mx-auto">
              <div className="w-1 h-24 bg-gradient-to-b from-[#C5A065] to-transparent opacity-30" />
              <div className="space-y-4">
                <p className="text-2xl font-serif italic text-[#1A2B4C]/40">Manage the desert's architecture.</p>
                <a 
                  href="#admin"
                  className="inline-block px-14 py-5 rounded-full bg-[#1A2B4C] text-white text-[11px] font-black uppercase tracking-[0.5em] hover:bg-[#C5A065] transition-all duration-700 shadow-2xl hover:-translate-y-2"
                >
                  Enter Studio Mode
                </a>
              </div>
              <p className="text-[#1A2B4C]/20 text-[10px] font-black uppercase tracking-[0.8em] mt-10">&copy; 2026 TSD SALD ENGAGEMENT DAY</p>
           </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
