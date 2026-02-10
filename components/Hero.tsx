
import React, { useEffect, useState, useRef } from 'react';

const Hero: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ 
        x: (e.clientX / window.innerWidth - 0.5) * 60, 
        y: (e.clientY / window.innerHeight - 0.5) * 60 
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden bg-[#FAF3EB]">
      {/* Immersive Background Layers */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div 
          className="absolute top-[-20%] left-[-20%] w-[140%] h-[140%] opacity-15 bg-[radial-gradient(circle_at_center,var(--sand)_0%,transparent_70%)] transition-transform duration-[2s] ease-out" 
          style={{ transform: `translate(${-mousePos.x * 0.4}px, ${-mousePos.y * 0.4}px) scale(${1 + scrollY * 0.0003}) rotate(${scrollY * 0.02}deg)` }}
        />
        <div 
          className="absolute inset-0 opacity-[0.02] transition-opacity duration-1000" 
          style={{ 
            backgroundImage: 'radial-gradient(#1A2B4C 1px, transparent 1px)', 
            backgroundSize: '80px 80px',
            transform: `translate(${mousePos.x * 0.1}px, ${mousePos.y * 0.1}px)`
          }} 
        />
        {/* Animated Dust Particles Simulation */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div 
              key={i}
              className="absolute w-1 h-1 bg-[#C5A065]/20 rounded-full animate-pulse"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 10}s`
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 space-y-28 max-w-7xl pt-20">
        <div className="flex flex-col items-center gap-10 animate-fade-in-up">
          <div className="px-10 py-4 border border-[#C5A065]/10 rounded-full glass shadow-xl">
            <div className="flex items-center gap-4">
               <span className="w-10 h-[1px] bg-[#C5A065]/40" />
               <span className="text-[#C5A065] font-black tracking-[1.2em] text-[11px] uppercase">TSD SALD 2026</span>
               <span className="w-10 h-[1px] bg-[#C5A065]/40" />
            </div>
          </div>
          <div className="w-[1px] h-28 bg-gradient-to-b from-[#C5A065] to-transparent opacity-20" />
        </div>

        <div 
          className="space-y-6 transition-transform duration-700 ease-out"
          style={{ transform: `translate(${mousePos.x * 0.8}px, ${mousePos.y * 0.8}px) translateY(${scrollY * 0.15}px)` }}
        >
          <div className="relative inline-block">
             <h1 className="text-[16vw] lg:text-[20rem] font-bold text-[#1A2B4C] font-serif tracking-tighter leading-[0.65] select-none filter drop-shadow-2xl">
              Oasis<br />
              <span className="gold-gradient-text italic font-light block mt-6 relative">
                Collective
                <span className="absolute -right-32 top-10 text-4xl font-sans not-italic font-black text-[#1A2B4C]/5 tracking-[1em] hidden xl:block uppercase">System</span>
              </span>
            </h1>
          </div>
        </div>

        <div 
          className="max-w-3xl mx-auto space-y-20 animate-fade-in-up" 
          style={{ animationDelay: '0.8s' }}
        >
          <p className="text-3xl md:text-5xl text-[#1A2B4C]/30 leading-tight font-serif italic px-12 tracking-tight">
            A minimalist sanctuary designed for architectural discovery and collective sensory experiences.
          </p>
          
          <div className="flex flex-col items-center gap-16">
            <button 
              onClick={() => document.getElementById('discover')?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative px-28 py-12 overflow-hidden rounded-full bg-[#1A2B4C] shadow-[0_40px_80px_rgba(26,43,76,0.3)] hover:scale-105 active:scale-95 transition-all duration-1000"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-[#C5A065] to-[#E8D5B7] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
              <span className="relative z-10 text-white font-black tracking-[0.8em] text-[12px] uppercase group-hover:tracking-[1em] transition-all duration-700">Explore Chapters</span>
              <div className="absolute inset-0 border border-white/5 rounded-full scale-110 group-hover:scale-100 transition-transform duration-1000" />
            </button>
            
            <div className="flex flex-col items-center gap-6 opacity-20 group cursor-pointer" onClick={() => document.getElementById('discover')?.scrollIntoView({ behavior: 'smooth' })}>
              <span className="text-[11px] font-black uppercase tracking-[0.8em] group-hover:tracking-[1em] transition-all duration-700">Scroll into the Mirage</span>
              <div className="w-12 h-12 rounded-full border border-[#1A2B4C] flex items-center justify-center animate-bounce-slow">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 13l-7 7-7-7" /></svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
