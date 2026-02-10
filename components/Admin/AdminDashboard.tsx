
import React, { useState, useMemo, useEffect } from 'react';
import { useData } from '../../App';
import ItemEditor from './ItemEditor';
import { ExperienceItem } from '../../types';

const AdminDashboard: React.FC = () => {
  const { items, addItem, resetToDefault, notify } = useData();
  const [isAuth, setIsAuth] = useState(false);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [activeItemId, setActiveItemId] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    return items.filter(i => 
      i.name.toLowerCase().includes(search.toLowerCase()) || 
      i.category.toLowerCase().includes(search.toLowerCase())
    );
  }, [items, search]);

  const stats = useMemo(() => {
    return {
      total: items.length,
      elements: items.reduce((acc, curr) => acc + curr.subItems.length, 0),
      storage: (JSON.stringify(items).length / 1024).toFixed(1)
    };
  }, [items]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === '2255') {
      setIsAuth(true);
      setError('');
      notify("Studio session established", "success");
    } else {
      setError('AUTHORIZATION REFUSED');
      setPin('');
      notify("Invalid curator credentials", "error");
    }
  };

  const createNewItem = () => {
    const newItem: Omit<ExperienceItem, 'id'> = {
      name: 'Unwritten Narrative',
      description: 'Articulate the architectural soul and sensory path of this sequence...',
      category: 'architecture',
      image: 'https://images.unsplash.com/photo-1519167758481-83f29da8c8e0?w=1200',
      coverPhoto: 'https://images.unsplash.com/photo-1519167758481-83f29da8c8e0?w=1200',
      subItems: []
    };
    addItem(newItem);
  };

  const activeItem = useMemo(() => 
    items.find(i => i.id === activeItemId) || null, 
    [items, activeItemId]
  );

  useEffect(() => {
    if (!activeItemId && filteredItems.length > 0) {
      setActiveItemId(filteredItems[0].id);
    }
  }, [filteredItems, activeItemId]);

  if (!isAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8 bg-[#FAF3EB] relative overflow-hidden">
        {/* Artistic ambient blobs */}
        <div className="absolute top-[-10%] right-[-10%] w-[70vw] h-[70vw] bg-[#C5A065]/5 rounded-full blur-[140px] animate-pulse" />
        <div className="absolute bottom-[-15%] left-[-15%] w-[60vw] h-[60vw] bg-[#1A2B4C]/5 rounded-full blur-[120px]" />
        
        <div className="glass p-16 md:p-24 rounded-[5rem] shadow-[0_100px_200px_rgba(0,0,0,0.1)] max-w-xl w-full text-center space-y-16 animate-zoom-in relative z-10 border border-white/60">
          <div className="space-y-8">
            <div className="w-24 h-24 bg-[#1A2B4C] text-[#C5A065] rounded-[2.8rem] flex items-center justify-center mx-auto mb-10 shadow-3xl transition-all hover:rotate-[360deg] duration-1000">
              <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h2 className="text-6xl font-bold text-[#1A2B4C] font-serif tracking-tight leading-none">Studio Portal</h2>
            <p className="text-[#1A2B4C]/40 text-[11px] font-black uppercase tracking-[0.8em]">Curator Validation Required</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-12">
            <div className="space-y-4">
              <input
                type="password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="STUDIO PIN"
                autoComplete="off"
                className="w-full bg-white/40 border border-[#1A2B4C]/5 rounded-[2.5rem] p-10 text-center text-5xl tracking-[1em] focus:outline-none focus:ring-[1.5rem] focus:ring-[#C5A065]/10 focus:bg-white transition-all font-sans shadow-inner placeholder:text-[10px] placeholder:tracking-widest placeholder:opacity-30"
                autoFocus
              />
              {error && <p className="text-rose-500 text-[11px] font-black uppercase tracking-[0.4em] animate-bounce">{error}</p>}
            </div>
            <button className="w-full py-8 bg-[#1A2B4C] text-white rounded-[2.5rem] font-black text-[11px] tracking-[0.6em] hover:bg-[#C5A065] hover:shadow-[0_40px_80px_rgba(197,160,101,0.4)] transition-all uppercase active:scale-[0.98]">
              Initialize Session
            </button>
          </form>
          
          <a href="#/" className="inline-flex items-center gap-4 text-[11px] font-black uppercase tracking-[0.5em] text-[#1A2B4C]/30 hover:text-[#1A2B4C] transition-all group">
            <svg className="w-5 h-5 group-hover:-translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            Public Landscape
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFBF9] flex flex-col lg:flex-row h-screen overflow-hidden">
      {/* Studio Navigation Sidebar */}
      <aside className="w-full lg:w-[480px] bg-white border-r border-[#1A2B4C]/5 flex flex-col z-50 shadow-2xl relative overflow-hidden">
        <div className="p-12 md:p-14 space-y-12 flex-1 overflow-y-auto custom-scrollbar">
          <div className="flex justify-between items-end">
            <div className="space-y-1">
              <h2 className="text-6xl font-bold font-serif text-[#1A2B4C] tracking-tighter">Studio</h2>
              <p className="text-[10px] font-black tracking-[0.5em] uppercase text-[#C5A065]">Inventory Control</p>
            </div>
            <button 
              onClick={createNewItem}
              className="w-16 h-16 bg-[#1A2B4C] text-white rounded-[2rem] flex items-center justify-center shadow-2xl hover:bg-[#C5A065] transition-all hover:scale-110 active:scale-90"
              title="Add New Narrative"
            >
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" /></svg>
            </button>
          </div>

          <div className="relative group">
            <input 
              type="text"
              placeholder="Search by chapter name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-50 border border-transparent rounded-[2.2rem] px-14 py-7 text-sm focus:bg-white focus:ring-[1rem] focus:ring-[#C5A065]/5 focus:border-[#C5A065]/20 transition-all placeholder:text-slate-300"
            />
            <svg className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-300 group-focus-within:text-[#C5A065] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </div>

          <div className="space-y-5">
            {filteredItems.map(item => (
              <button
                key={item.id}
                onClick={() => setActiveItemId(item.id)}
                className={`w-full group p-7 rounded-[3.5rem] border transition-all duration-700 flex items-center gap-6 text-left relative overflow-hidden
                  ${activeItemId === item.id 
                    ? 'bg-[#1A2B4C] border-[#1A2B4C] text-white shadow-[0_40px_80px_rgba(26,43,76,0.25)] translate-x-3' 
                    : 'bg-white border-[#1A2B4C]/5 hover:border-[#C5A065]/40 hover:bg-slate-50'}`}
              >
                <div className={`w-16 h-16 rounded-[1.8rem] overflow-hidden flex-shrink-0 shadow-lg transition-transform duration-700 ${activeItemId === item.id ? 'scale-110' : 'group-hover:scale-105'}`}>
                  <img src={item.image} className="w-full h-full object-cover" alt="" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className={`text-[9px] font-black uppercase tracking-[0.2em] block mb-1.5 ${activeItemId === item.id ? 'text-[#C5A065]' : 'text-slate-300'}`}>
                    {item.category}
                  </span>
                  <h4 className="font-bold truncate text-xl font-serif tracking-tight">{item.name}</h4>
                </div>
                {activeItemId === item.id && (
                  <div className="w-2.5 h-2.5 rounded-full bg-[#C5A065] animate-pulse shadow-[0_0_15px_rgba(197,160,101,1)]" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Studio Control & Statistics */}
        <div className="p-12 border-t border-[#1A2B4C]/5 bg-[#FDFBF9] space-y-10">
           <div className="grid grid-cols-2 gap-10">
              <div className="space-y-2">
                 <span className="text-[9px] font-black uppercase tracking-[0.5em] text-slate-300">Live Pipeline</span>
                 <div className="flex items-center gap-2.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_15px_rgba(52,211,153,0.6)]" />
                    <span className="text-[12px] font-bold text-[#1A2B4C] tracking-wide">Cloud Stream</span>
                 </div>
              </div>
              <div className="space-y-2 text-right">
                 <span className="text-[9px] font-black uppercase tracking-[0.5em] text-slate-300">Curation Volume</span>
                 <p className="text-[12px] font-bold text-[#1A2B4C] tracking-wide">{stats.storage} KB Synchronized</p>
              </div>
           </div>
           
           <div className="flex gap-5">
             <button 
              onClick={() => { if(confirm("This will permanently purge current narrative and restore original blueprint. Proceed?")) resetToDefault(); }}
              className="flex-1 py-5 bg-white border border-rose-100 text-rose-400 rounded-[1.5rem] text-[10px] font-black tracking-widest hover:bg-rose-500 hover:text-white transition-all uppercase shadow-sm"
             >
               Purge Narrative
             </button>
             <a 
              href="#/" 
              className="flex-1 py-5 bg-[#1A2B4C] text-white rounded-[1.5rem] text-[10px] font-black tracking-widest hover:bg-[#C5A065] transition-all uppercase text-center shadow-lg hover:-translate-y-1"
             >
               Studio Exit
             </a>
           </div>
        </div>
      </aside>

      {/* Main Studio Workbench */}
      <main className="flex-1 bg-[#FDFBF9] overflow-y-auto custom-scrollbar relative h-full">
        {activeItem ? (
          <div className="max-w-7xl mx-auto p-12 md:p-24 pb-60">
             <div className="flex items-center gap-8 mb-20 opacity-30 select-none">
                <span className="text-[10px] font-black uppercase tracking-[0.6em]">Refining Sequence:</span>
                <span className="h-[1px] flex-1 bg-[#1A2B4C]/10" />
                <span className="text-[12px] font-black uppercase tracking-[0.8em] font-serif italic text-[#C5A065]">"{activeItem.name}"</span>
             </div>
             <ItemEditor key={activeItem.id} item={activeItem} />
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-16 animate-fade-in px-10">
             <div className="relative">
                <div className="text-[18vw] font-serif font-black text-[#1A2B4C]/5 leading-none select-none tracking-tighter">OASIS</div>
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="w-56 h-56 rounded-full border border-[#C5A065]/20 flex items-center justify-center animate-spin-slow">
                      <div className="w-44 h-44 rounded-full border border-dashed border-[#C5A065]/40" />
                   </div>
                </div>
             </div>
             <div className="space-y-8 max-w-xl mx-auto">
                <h2 className="text-7xl font-serif font-bold text-[#1A2B4C]/15 italic leading-tight">Workbench Latency</h2>
                <p className="text-slate-300 text-xl leading-relaxed font-light">Select a narrative sequence from the curation sidebar or initialize a new chapter to begin refinement.</p>
             </div>
             <button 
              onClick={createNewItem}
              className="px-16 py-8 bg-[#C5A065] text-white rounded-full text-[12px] font-black tracking-[0.8em] hover:bg-[#1A2B4C] hover:shadow-[0_50px_100px_rgba(26,43,76,0.3)] transition-all uppercase shadow-2xl hover:-translate-y-2"
             >
               Initialize Draft
             </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
