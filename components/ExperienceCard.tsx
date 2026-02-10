
import React, { useState, useEffect, useRef } from 'react';
import { ExperienceItem } from '../types';

interface Props {
  item: ExperienceItem;
  index: number;
}

const ExperienceCard: React.FC<Props> = ({ item, index }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={cardRef}
      className={`group flex flex-col h-full transition-all duration-[1.5s] ease-out
        ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-20 scale-95'}`} 
      style={{ transitionDelay: `${index * 0.15}s` }}
    >
      <div className="relative rounded-[4rem] overflow-hidden shadow-[0_40px_90px_rgba(0,0,0,0.08)] aspect-[3/4.2] bg-[#1A2B4C] transition-all duration-1000 hover:-translate-y-6 hover:shadow-[0_60px_120px_rgba(0,0,0,0.15)]">
        <img 
          src={item.image} 
          alt={item.name} 
          className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-[2.5s] ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A2B4C] via-[#1A2B4C]/20 to-transparent opacity-95 group-hover:opacity-60 transition-all duration-1000" />
        
        <div className="absolute inset-0 p-14 flex flex-col justify-end">
          <div className="space-y-8">
            <div className="flex items-center gap-5">
               <span className="w-16 h-[1px] bg-[#C5A065]" />
               <span className="text-[#C5A065] text-[12px] font-black uppercase tracking-[0.8em]">
                 CH {index + 1} &bull; {item.category}
               </span>
            </div>
            
            <h3 className="text-6xl md:text-7xl font-bold text-white font-serif leading-[0.85] tracking-tighter filter drop-shadow-xl">{item.name}</h3>
            
            <p className="text-white/60 text-lg leading-relaxed font-serif italic line-clamp-2 group-hover:line-clamp-none transition-all duration-1000">
              {item.description}
            </p>
            
            <div className="pt-10 flex items-center justify-between">
              {item.subItems.length > 0 && (
                <button 
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="flex items-center gap-6 text-white group/btn bg-white/5 hover:bg-white/10 px-10 py-5 rounded-full backdrop-blur-xl transition-all duration-700 border border-white/10"
                >
                  <div className={`w-12 h-12 rounded-full border border-white/20 flex items-center justify-center transition-all duration-1000 ${isExpanded ? 'rotate-180 bg-[#C5A065] border-transparent' : 'group-hover/btn:border-[#C5A065]'}`}>
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" /></svg>
                  </div>
                  <span className="text-[12px] font-black uppercase tracking-[0.4em]">
                    {isExpanded ? 'Collapse' : `View ${item.subItems.length} Element${item.subItems.length > 1 ? 's' : ''}`}
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {isExpanded && item.subItems.length > 0 && (
        <div className="mt-12 space-y-8 px-8 animate-fade-in-up pb-12">
          {item.subItems.map((sub, i) => (
            <div 
              key={sub.id} 
              className="glass p-10 rounded-[3.5rem] flex items-center gap-10 hover:bg-white transition-all duration-700 shadow-2xl border border-[#1A2B4C]/5 group/subcard hover:translate-x-2"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="w-28 h-28 rounded-[2.2rem] overflow-hidden flex-shrink-0 shadow-xl group-hover/subcard:scale-110 transition-transform duration-1000 bg-slate-100">
                <img src={sub.image} className="w-full h-full object-cover" alt={sub.name} />
              </div>
              <div className="min-w-0 flex-1 space-y-3">
                <h4 className="text-sm font-black uppercase tracking-[0.3em] text-[#1A2B4C] group-hover/subcard:text-[#C5A065] transition-colors">{sub.name}</h4>
                <p className="text-[14px] text-[#1A2B4C]/50 leading-relaxed font-serif italic">{sub.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ExperienceCard;
