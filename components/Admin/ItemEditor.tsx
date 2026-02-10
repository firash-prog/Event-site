
import React, { useState, useEffect, useRef } from 'react';
import { useData } from '../../App';
import { ExperienceItem, SubItem, Category } from '../../types';
import { CATEGORIES } from '../../constants';

interface Props {
  item: ExperienceItem;
}

const ImageMagnifier: React.FC<{ 
  src: string; 
  alt: string; 
  className?: string; 
  onInspect: () => void;
  isUploading?: boolean;
}> = ({ src, alt, className = "", onInspect, isUploading = false }) => {
  const [zoom, setZoom] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsLoading(true);
    setHasError(false);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px', threshold: 0.01 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [src]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.pageX - left - window.scrollX) / width) * 100;
    const y = ((e.pageY - top - window.scrollY) / height) * 100;
    setPosition({ x, y });
  };

  return (
    <div 
      ref={containerRef}
      className={`relative overflow-hidden group/magnifier cursor-zoom-in ${className} bg-slate-50 transition-all duration-700`}
      onMouseEnter={() => setZoom(true)}
      onMouseLeave={() => setZoom(false)}
      onMouseMove={handleMouseMove}
      onClick={onInspect}
    >
      {isVisible && !hasError && (
        <>
          <img 
            src={src} 
            alt={alt} 
            loading="lazy"
            className={`w-full h-full object-cover transition-all duration-[1.5s] ${zoom ? 'scale-110 blur-[4px]' : 'scale-100'} ${isLoading ? 'opacity-0 scale-110' : 'opacity-100 scale-100'}`} 
            onLoad={() => setIsLoading(false)}
            onError={() => {
              setIsLoading(false);
              setHasError(true);
            }}
          />
          {zoom && !isUploading && !isLoading && (
            <div 
              className="absolute inset-0 pointer-events-none transition-opacity duration-500 animate-fade-in"
              style={{
                backgroundImage: `url(${src})`,
                backgroundPosition: `${position.x}% ${position.y}%`,
                backgroundSize: '250%',
                backgroundRepeat: 'no-repeat'
              }}
            />
          )}
        </>
      )}
      {(isLoading || isUploading || !isVisible || hasError) && (
        <div className={`absolute inset-0 flex flex-col items-center justify-center z-10 p-8 text-center transition-all duration-1000 ${hasError ? 'bg-rose-50' : 'bg-slate-50 shimmer'}`}>
           {!isVisible ? null : hasError ? (
             <div className="space-y-4 flex flex-col items-center animate-fade-in">
                <div className="w-14 h-14 rounded-full bg-rose-100 flex items-center justify-center text-rose-400">
                   <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                </div>
                <span className="text-[10px] font-black tracking-[0.4em] text-rose-300 uppercase leading-relaxed">
                  Asset manifestation failed
                </span>
             </div>
           ) : (
             <div className="space-y-6 flex flex-col items-center">
                <div className="w-16 h-16 border-4 border-[#1A2B4C]/5 border-t-[#C5A065] rounded-full animate-spin" />
                <span className="text-[10px] font-black tracking-[0.6em] text-[#1A2B4C]/30 uppercase">
                  {isUploading ? 'Synchronizing Asset' : 'Manifesting Vision'}
                </span>
             </div>
           )}
        </div>
      )}
      {!hasError && !isLoading && (
        <div className="absolute inset-0 bg-[#1A2B4C]/15 opacity-0 group-hover/magnifier:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[6px]">
            <div className="w-24 h-24 bg-white/20 border border-white/40 rounded-full flex items-center justify-center text-white scale-0 group-hover/magnifier:scale-100 transition-transform duration-500 shadow-3xl">
              <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H9" /></svg>
            </div>
        </div>
      )}
    </div>
  );
};

const ItemEditor: React.FC<Props> = ({ item }) => {
  const { updateItem, deleteItem, notify } = useData();
  const [uploadingIds, setUploadingIds] = useState<Set<string>>(new Set());
  const [inspectedImage, setInspectedImage] = useState<string | null>(null);

  const handleChange = (updates: Partial<ExperienceItem>) => {
    updateItem(item.id, updates);
  };

  const handleFileUpload = (field: 'image' | 'coverPhoto', e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        notify("Asset exceeds 5MB limit.", "error");
        return;
      }
      const uploadId = `${item.id}-${field}`;
      setUploadingIds(prev => new Set(prev).add(uploadId));
      const reader = new FileReader();
      reader.onload = () => {
        // Aesthetic simulated sync time
        setTimeout(() => {
          handleChange({ [field]: reader.result as string });
          setUploadingIds(prev => {
            const next = new Set(prev);
            next.delete(uploadId);
            return next;
          });
          notify(`${field === 'image' ? 'Primary' : 'Hero'} visual synchronized`, "success");
        }, 1500);
      };
      reader.readAsDataURL(file);
    }
  };

  const updateSubItem = (subId: string, updates: Partial<SubItem>) => {
    const newSubs = item.subItems.map(s => s.id === subId ? { ...s, ...updates } : s);
    handleChange({ subItems: newSubs });
  };

  const addSubItem = () => {
    const newSub: SubItem = {
      id: Date.now().toString(),
      name: 'Interior Detail',
      description: 'Detail the unique architectural or sensory facet of this choice...',
      image: 'https://images.unsplash.com/photo-1512101176959-c557f3516787?w=400'
    };
    handleChange({ subItems: [...item.subItems, newSub] });
    notify("Interior Facet initialized", "success");
  };

  const deleteSubItem = (subId: string) => {
    if (confirm("Permanently archive this detail from the narrative?")) {
      handleChange({ subItems: item.subItems.filter(s => s.id !== subId) });
      notify("Facet archived", "info");
    }
  };

  const handleSubFileUpload = (subId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadingIds(prev => new Set(prev).add(subId));
      const reader = new FileReader();
      reader.onload = () => {
        setTimeout(() => {
          updateSubItem(subId, { image: reader.result as string });
          setUploadingIds(prev => {
             const next = new Set(prev);
             next.delete(subId);
             return next;
          });
          notify("Component visual synchronized", "success");
        }, 1200);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <>
      <div className="bg-white rounded-[6.5rem] shadow-[0_100px_200px_rgba(0,0,0,0.06)] border border-[#1A2B4C]/5 overflow-hidden animate-fade-in-up">
        <div className="flex flex-col xl:flex-row min-h-[1050px]">
          {/* Main Visual Display */}
          <div className="xl:w-[48%] relative h-[750px] xl:h-auto overflow-hidden border-r border-[#1A2B4C]/5">
            <ImageMagnifier 
              src={item.image} 
              alt={item.name} 
              className="w-full h-full" 
              onInspect={() => setInspectedImage(item.image)}
              isUploading={uploadingIds.has(`${item.id}-image`)}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A2B4C] via-[#1A2B4C]/35 to-transparent p-20 flex flex-col justify-end">
              <div className="flex items-center gap-10 mb-14">
                <span className="w-20 h-[1px] bg-[#C5A065]" />
                <span className="text-[13px] font-black uppercase tracking-[1em] text-[#C5A065]">{item.category}</span>
              </div>
              <h3 className="text-9xl font-bold text-white font-serif leading-[0.75] tracking-tighter drop-shadow-3xl">{item.name}</h3>
            </div>
            
            <div className="absolute top-16 right-16 flex gap-6">
              <label className="w-20 h-20 glass rounded-full flex items-center justify-center hover:bg-white transition-all cursor-pointer group shadow-3xl">
                <svg className="w-10 h-10 text-white group-hover:text-[#1A2B4C] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload('image', e)} />
              </label>
              <button 
                onClick={() => { if(confirm("Permanently delete this chapter sequence?")) deleteItem(item.id); }}
                className="w-20 h-20 glass rounded-full flex items-center justify-center text-rose-300 hover:bg-rose-500 hover:text-white transition-all shadow-3xl"
                title="Archive Narrative"
              >
                <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 7l-.867 12.142A2 2 0 0 1 16.138 21H7.862a2 2 0 0 1-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v3M4 7h16" /></svg>
              </button>
            </div>
          </div>

          {/* Curation Configuration Workspace */}
          <div className="flex-1 p-16 lg:p-32 space-y-48 bg-[#FDFBF9]/40 overflow-y-auto max-h-[1400px] custom-scrollbar">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-40">
               <div className="space-y-32">
                  <div className="space-y-12">
                    <label className="text-[12px] font-black uppercase tracking-[0.8em] text-slate-300">Chapter Title</label>
                    <input 
                      value={item.name}
                      onChange={(e) => handleChange({ name: e.target.value })}
                      className="text-7xl font-bold font-serif w-full bg-transparent border-b-2 border-transparent focus:border-[#C5A065]/50 focus:outline-none pb-10 transition-all tracking-tighter text-[#1A2B4C]"
                      placeholder="e.g. Celestial Vault"
                    />
                  </div>
                  <div className="space-y-12">
                    <label className="text-[12px] font-black uppercase tracking-[0.8em] text-slate-300">Narrative Substance</label>
                    <textarea 
                      value={item.description}
                      onChange={(e) => handleChange({ description: e.target.value })}
                      className="w-full bg-white p-16 rounded-[5.5rem] h-[35rem] resize-none text-3xl text-[#1A2B4C]/65 focus:outline-none focus:ring-[2rem] focus:ring-[#C5A065]/5 transition-all leading-[1.3] font-serif italic border border-[#1A2B4C]/5 shadow-sm"
                      placeholder="Articulate the core vision..."
                    />
                  </div>
               </div>

               <div className="space-y-32">
                  <div className="space-y-14">
                    <label className="text-[12px] font-black uppercase tracking-[0.8em] text-slate-300">Taxonomy Mapping</label>
                    <div className="flex flex-wrap gap-5">
                      {CATEGORIES.map(c => (
                        <button
                          key={c.value}
                          onClick={() => handleChange({ category: c.value as Category })}
                          className={`px-14 py-6 rounded-full text-[11px] font-black uppercase tracking-[0.2em] transition-all duration-1000
                            ${item.category === c.value 
                              ? 'bg-[#1A2B4C] text-white shadow-3xl scale-110 translate-y-[-8px]' 
                              : 'bg-white border border-[#1A2B4C]/5 text-slate-400 hover:border-[#C5A065]/50 hover:text-[#1A2B4C] shadow-sm'}`}
                        >
                          {c.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-14">
                    <label className="text-[12px] font-black uppercase tracking-[0.8em] text-slate-300">Alternate Context (Hero)</label>
                    <div className="flex gap-14 items-start">
                       <div className="w-64 h-64 rounded-[5rem] overflow-hidden shadow-3xl bg-white relative group/cov border border-[#1A2B4C]/5 flex-shrink-0">
                          <img src={item.coverPhoto} className="w-full h-full object-cover transition-all duration-[3s] group-hover/cov:scale-150" alt="Cover" />
                          <div className="absolute inset-0 bg-[#1A2B4C]/75 opacity-0 group-hover/cov:opacity-100 flex items-center justify-center transition-all cursor-pointer backdrop-blur-xl">
                              {uploadingIds.has(`${item.id}-coverPhoto`) ? (
                                  <div className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full animate-spin" />
                              ) : (
                                  <svg className="w-16 h-16 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                              )}
                              <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload('coverPhoto', e)} />
                          </div>
                       </div>
                       <div className="flex-1 space-y-10">
                          <input 
                            type="text" 
                            value={item.coverPhoto} 
                            onChange={(e) => handleChange({ coverPhoto: e.target.value })}
                            placeholder="Hero Asset Source..."
                            className="w-full bg-white p-10 rounded-[3rem] text-[12px] font-mono text-slate-400 focus:outline-none focus:text-[#1A2B4C] transition-all border border-[#1A2B4C]/5 shadow-sm"
                          />
                          <p className="text-[11px] text-slate-300 uppercase tracking-[0.4em] leading-relaxed">High fidelity landscapes recommended for immersive depth (16:9 ratio preferred).</p>
                       </div>
                    </div>
                  </div>
               </div>
            </div>

            {/* Interior Element Studio Workbench */}
            <div className="pt-48 border-t border-[#1A2B4C]/5">
               <div className="flex justify-between items-end mb-32">
                  <div className="space-y-6">
                    <h4 className="text-8xl font-bold font-serif text-[#1A2B4C] tracking-tight">Interior Elements</h4>
                    <p className="text-[12px] font-black tracking-[1em] uppercase text-[#C5A065]">Sub-narrative components</p>
                  </div>
                  <button 
                    onClick={addSubItem}
                    className="flex items-center gap-8 px-16 py-8 bg-[#C5A065] text-white rounded-[4.5rem] text-[13px] font-black tracking-[0.3em] hover:bg-[#1A2B4C] hover:shadow-[0_60px_120px_rgba(197,160,101,0.3)] transition-all active:scale-[0.92]"
                  >
                    <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                    MANIFEST DETAIL
                  </button>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
                  {item.subItems.map((sub, idx) => (
                    <div 
                      key={sub.id} 
                      className="group/sub bg-white p-16 rounded-[6.5rem] border border-[#1A2B4C]/5 hover:border-[#C5A065]/40 hover:shadow-[0_120px_240px_rgba(0,0,0,0.1)] transition-all duration-[2.5s] flex flex-col h-full relative overflow-hidden animate-fade-in-up"
                      style={{ animationDelay: `${idx * 0.1}s` }}
                    >
                       <div className="flex gap-14 mb-14">
                          <div className="relative w-64 h-64 rounded-[4.5rem] overflow-hidden flex-shrink-0 shadow-3xl bg-slate-50 group-hover/sub:scale-105 transition-transform duration-[2s] border border-[#1A2B4C]/5">
                             <ImageMagnifier 
                              src={sub.image} 
                              alt={sub.name} 
                              className="w-full h-full"
                              onInspect={() => setInspectedImage(sub.image)}
                              isUploading={uploadingIds.has(sub.id)}
                             />
                             <label className="absolute inset-0 bg-[#1A2B4C]/85 opacity-0 group-hover/sub:opacity-100 flex items-center justify-center cursor-pointer transition-all z-20 backdrop-blur-3xl">
                                {uploadingIds.has(sub.id) ? (
                                  <div className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full animate-spin" />
                                ) : (
                                  <svg className="w-16 h-16 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                                )}
                                <input type="file" className="hidden" accept="image/*" onChange={(e) => handleSubFileUpload(sub.id, e)} />
                             </label>
                          </div>
                          <div className="flex-1 space-y-12">
                             <input 
                              value={sub.name}
                              onChange={(e) => updateSubItem(sub.id, { name: e.target.value })}
                              className="text-6xl font-bold bg-transparent border-b-2 border-transparent focus:border-[#C5A065]/40 focus:outline-none w-full pb-6 text-[#1A2B4C] font-serif tracking-tight"
                              placeholder="Detail Designation"
                             />
                             <textarea 
                              value={sub.description}
                              onChange={(e) => updateSubItem(sub.id, { description: e.target.value })}
                              className="text-2xl text-[#1A2B4C]/50 bg-transparent h-56 w-full resize-none focus:outline-none leading-[1.4] font-serif italic"
                              placeholder="Refine the interior nuance..."
                             />
                          </div>
                       </div>
                       <div className="mt-auto pt-16 flex justify-between items-center opacity-0 group-hover/sub:opacity-100 transition-all translate-y-16 group-hover/sub:translate-y-0 duration-[1.5s]">
                          <div className="flex-1 mr-12">
                            <input 
                              value={sub.image}
                              onChange={(e) => updateSubItem(sub.id, { image: e.target.value })}
                              className="text-[12px] font-mono text-slate-300 w-full truncate bg-[#FDFBF9] px-12 py-7 rounded-[3.5rem] border border-[#1A2B4C]/5 focus:border-[#C5A065]/50 focus:outline-none"
                            />
                          </div>
                          <button 
                            onClick={() => deleteSubItem(sub.id)}
                            className="w-28 h-28 rounded-[4rem] bg-rose-50 text-rose-300 hover:bg-rose-500 hover:text-white flex items-center justify-center transition-all shadow-3xl active:scale-90"
                            title="Remove Detail"
                          >
                            <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" /></svg>
                          </button>
                       </div>
                    </div>
                  ))}
                  
                  {item.subItems.length === 0 && (
                     <div className="col-span-full py-48 border-2 border-dashed border-slate-100 rounded-[7rem] flex flex-col items-center justify-center text-center space-y-14 bg-slate-50/10 transition-all hover:bg-slate-50/40">
                        <div className="w-40 h-40 bg-white rounded-full flex items-center justify-center text-slate-200 shadow-2xl border border-slate-50">
                           <svg className="w-20 h-20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.5} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        </div>
                        <div className="space-y-6">
                          <p className="text-[16px] font-black uppercase tracking-[1em] text-slate-300">Interior Void</p>
                          <button 
                            onClick={addSubItem}
                            className="text-[14px] font-black uppercase tracking-[1.2em] text-[#C5A065] hover:text-[#1A2B4C] transition-all"
                          >
                            INITIALIZE DETAIL SEQUENCE
                          </button>
                        </div>
                     </div>
                  )}
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* High Fidelity Visual Refinement Inspection */}
      {inspectedImage && (
        <div 
          className="fixed inset-0 z-[10005] flex items-center justify-center p-14 md:p-40 backdrop-blur-[70px] animate-fade-in"
          onClick={() => setInspectedImage(null)}
        >
          <div className="absolute inset-0 bg-[#1A2B4C]/98" />
          <div className="relative w-full h-full max-w-[130rem] rounded-[12rem] overflow-hidden shadow-[0_180px_360px_rgba(0,0,0,0.85)] animate-zoom-in group/modal bg-black/40 border border-white/5">
            <img src={inspectedImage} className="w-full h-full object-contain" alt="Studio Inspection" />
            <div className="absolute top-24 right-24">
               <button className="w-40 h-40 rounded-full glass flex items-center justify-center text-white hover:bg-white hover:text-[#1A2B4C] transition-all duration-1000 hover:rotate-[360deg] shadow-3xl">
                  <svg className="w-20 h-20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M6 18L18 6M6 6l12 12" /></svg>
               </button>
            </div>
            <div className="absolute bottom-24 left-24 flex items-center gap-16">
               <div className="w-40 h-[1px] bg-[#C5A065]" />
               <span className="text-white/25 text-[16px] font-black uppercase tracking-[2.5em] select-none">Studio Asset Refinement Mode</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ItemEditor;
