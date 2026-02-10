
import React, { useState, useEffect, createContext, useContext, useCallback, useMemo } from 'react';
import { INITIAL_ITEMS } from './constants';
import { ExperienceItem } from './types';
import Home from './components/Home';
import AdminDashboard from './components/Admin/AdminDashboard';
import ErrorBoundary from './components/UI/ErrorBoundary';

interface Notification {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface DataContextType {
  items: ExperienceItem[];
  setItems: React.Dispatch<React.SetStateAction<ExperienceItem[]>>;
  updateItem: (id: string, updates: Partial<ExperienceItem>) => void;
  addItem: (item: Omit<ExperienceItem, 'id'>) => void;
  deleteItem: (id: string) => void;
  resetToDefault: () => void;
  notify: (message: string, type?: 'success' | 'error' | 'info') => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error("useData must be used within DataProvider");
  return context;
};

const App: React.FC = () => {
  const [items, setItems] = useState<ExperienceItem[]>(() => {
    try {
      const saved = localStorage.getItem('oasis_items_v5');
      return saved ? JSON.parse(saved) : INITIAL_ITEMS;
    } catch (e) {
      console.error("Corrupted local storage detected. Resetting to defaults.");
      return INITIAL_ITEMS;
    }
  });
  
  const [view, setView] = useState<'home' | 'admin'>(() => {
    return window.location.hash === '#admin' ? 'admin' : 'home';
  });

  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      setIsTransitioning(true);
      // Wait for the exit animation
      setTimeout(() => {
        const nextView = window.location.hash === '#admin' ? 'admin' : 'home';
        setView(nextView);
        window.scrollTo({ top: 0, behavior: 'instant' });
        // Trigger reveal animation
        setTimeout(() => setIsTransitioning(false), 50);
      }, 600);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('oasis_items_v5', JSON.stringify(items));
    } catch (e) {
      notify("Local storage full. Changes may not persist.", "error");
    }
  }, [items]);

  const notify = useCallback((message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Math.random().toString(36).substr(2, 9);
    setNotifications(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 4500);
  }, []);

  const updateItem = useCallback((id: string, updates: Partial<ExperienceItem>) => {
    setItems(prev => {
      const exists = prev.some(item => item.id === id);
      if (!exists) {
        notify("Attempted to update a non-existent chapter.", "error");
        return prev;
      }
      return prev.map(item => item.id === id ? { ...item, ...updates } : item);
    });
  }, [notify]);

  const addItem = useCallback((item: Omit<ExperienceItem, 'id'>) => {
    const newItem = { ...item, id: Date.now().toString() };
    setItems(prev => [...prev, newItem]);
    notify(`Chapter "${item.name}" synchronized`, 'success');
  }, [notify]);

  const deleteItem = useCallback((id: string) => {
    setItems(prev => prev.filter(i => i.id !== id));
    notify("Chapter archived successfully", "info");
  }, [notify]);

  const resetToDefault = useCallback(() => {
    setItems(INITIAL_ITEMS);
    notify("Oasis restored to original blueprint", "info");
  }, [notify]);

  const contextValue = useMemo(() => ({
    items, setItems, updateItem, addItem, deleteItem, resetToDefault, notify
  }), [items, updateItem, addItem, deleteItem, resetToDefault, notify]);

  return (
    <ErrorBoundary>
      <DataContext.Provider value={contextValue}>
        <div className={`view-transition-wrapper min-h-screen ${isTransitioning ? 'view-hidden' : 'animate-fade-in'}`}>
          {view === 'home' ? <Home /> : <AdminDashboard />}
        </div>
        
        {/* Aesthetic Notification Tray */}
        <div className="fixed bottom-10 right-10 z-[10005] flex flex-col gap-4 pointer-events-none">
          {notifications.map(n => (
            <div 
              key={n.id} 
              className={`px-8 py-6 rounded-[2.5rem] shadow-2xl glass min-w-[340px] pointer-events-auto border-l-[12px] transition-all duration-700 animate-fade-in-up flex items-center justify-between
                ${n.type === 'success' ? 'border-emerald-400' : n.type === 'error' ? 'border-rose-400' : 'border-[#C5A065]'}`}
            >
              <div className="flex flex-col">
                <span className="text-[9px] uppercase font-black tracking-[0.3em] opacity-30 mb-1">{n.type}</span>
                <span className="text-[13px] font-bold text-[#1A2B4C]">{n.message}</span>
              </div>
              <button 
                onClick={() => setNotifications(prev => prev.filter(x => x.id !== n.id))}
                className="w-8 h-8 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center transition-all"
              >✕</button>
            </div>
          ))}
        </div>
      </DataContext.Provider>
    </ErrorBoundary>
  );
};

export default App;
