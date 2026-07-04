import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Clock, Settings, Search, Star, Command, 
  Sparkles, Layers, Flame, AlertCircle, 
  RefreshCw
} from 'lucide-react';
import { WORKSPACE_ITEMS, QUOTES } from './data';
import { WorkspaceItem, WorkspaceSettings, RecentActivity } from './types';
import { GlassCard } from './components/GlassCard';
import { CommandPalette } from './components/CommandPalette';
import { SettingsPanel } from './components/SettingsPanel';
import { WeatherWidget } from './components/WeatherWidget';

export default function App() {
  // ------------------ LOCAL STORAGE HOOKS & INIT ------------------
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('bhardwaj_favorites');
    return saved ? JSON.parse(saved) : ['chatgpt', 'claude', 'google-ai-studio', 'cursor', 'github'];
  });

  const [recentlyOpened, setRecentlyOpened] = useState<RecentActivity[]>(() => {
    const saved = localStorage.getItem('bhardwaj_recent');
    return saved ? JSON.parse(saved) : [];
  });

  const [launchCounts, setLaunchCounts] = useState<Record<string, number>>(() => {
    const saved = localStorage.getItem('bhardwaj_counts');
    return saved ? JSON.parse(saved) : { chatgpt: 12, claude: 8, cursor: 15, github: 6 };
  });

  const [settings, setSettings] = useState<WorkspaceSettings>(() => {
    const saved = localStorage.getItem('bhardwaj_settings');
    return saved ? JSON.parse(saved) : {
      theme: 'dark',
      accentColor: 'indigo',
      cardSize: 'comfortable',
      animationsEnabled: true,
      blurIntensity: 'medium'
    };
  });

  // Save states to LocalStorage on updates
  useEffect(() => {
    localStorage.setItem('bhardwaj_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('bhardwaj_recent', JSON.stringify(recentlyOpened));
  }, [recentlyOpened]);

  useEffect(() => {
    localStorage.setItem('bhardwaj_counts', JSON.stringify(launchCounts));
  }, [launchCounts]);

  useEffect(() => {
    localStorage.setItem('bhardwaj_settings', JSON.stringify(settings));
    if (settings.theme === 'light') {
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
    }
  }, [settings]);

  // ------------------ COMPONENT STATE ------------------
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [settingsPanelOpen, setSettingsPanelOpen] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [quoteIndex, setQuoteIndex] = useState(0);

  // Pick a random quote of the day on load
  useEffect(() => {
    setQuoteIndex(Math.floor(Math.random() * QUOTES.length));
  }, []);

  // Update time clock every second
  useEffect(() => {
    const timer = setInterval(() => setCurrentDate(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Listen to keyboard shortcut Ctrl+K or Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // ------------------ CORE BUSINESS LOGIC ------------------
  // Handle launch website tracking
  const handleLaunchItem = (id: string) => {
    const newActivity: RecentActivity = { itemId: id, timestamp: Date.now() };
    setRecentlyOpened(prev => {
      const filtered = prev.filter(item => item.itemId !== id);
      return [newActivity, ...filtered].slice(0, 8); // Keep last 8 items
    });

    setLaunchCounts(prev => ({
      ...prev,
      [id]: (prev[id] || 0) + 1
    }));
  };

  // Toggle favorite / pin
  const handleToggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id) 
        : [...prev, id]
    );
  };

  // Reorder / Rearrange Favorites
  const moveFavorite = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === favorites.length - 1) return;

    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    const reordered = [...favorites];
    const temp = reordered[index];
    reordered[index] = reordered[targetIndex];
    reordered[targetIndex] = temp;
    setFavorites(reordered);
  };

  // Recently Opened list (mapped objects)
  const recentlyOpenedItems = useMemo(() => {
    return recentlyOpened
      .map(act => WORKSPACE_ITEMS.find(item => item.id === act.itemId))
      .filter((item): item is WorkspaceItem => !!item);
  }, [recentlyOpened]);

  // All category items list
  const filteredCatalog = useMemo(() => {
    return WORKSPACE_ITEMS.filter(item => {
      if (activeCategory !== 'all' && activeCategory !== 'favorites') {
        if (item.category !== activeCategory) return false;
      }
      if (activeCategory === 'favorites') {
        if (!favorites.includes(item.id)) return false;
      }

      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesDesc = item.description.toLowerCase().includes(query);
        const matchesCategory = item.category.toLowerCase().includes(query);
        const matchesTags = item.tags.some(tag => tag.toLowerCase().includes(query));
        return matchesName || matchesDesc || matchesCategory || matchesTags;
      }

      return true;
    });
  }, [activeCategory, searchQuery, favorites]);

  // Theme reset defaults
  const resetSettings = () => {
    setSettings({
      theme: 'dark',
      accentColor: 'indigo',
      cardSize: 'comfortable',
      animationsEnabled: true,
      blurIntensity: 'medium'
    });
  };

  // Accent styles selector
  const accentClasses = {
    indigo: {
      text: 'text-indigo-400',
      bg: 'bg-indigo-500',
      border: 'border-indigo-500/20',
      hover: 'hover:bg-indigo-600',
      glow: 'shadow-indigo-500/20',
      badge: 'bg-indigo-500/10 text-indigo-400',
      borderFocus: 'focus-within:border-indigo-500/50',
      ring: 'focus:ring-indigo-500/20'
    },
    cyan: {
      text: 'text-cyan-400',
      bg: 'bg-cyan-500',
      border: 'border-cyan-500/20',
      hover: 'hover:bg-cyan-600',
      glow: 'shadow-cyan-500/20',
      badge: 'bg-cyan-500/10 text-cyan-400',
      borderFocus: 'focus-within:border-cyan-500/50',
      ring: 'focus:ring-cyan-500/20'
    },
    violet: {
      text: 'text-violet-400',
      bg: 'bg-violet-500',
      border: 'border-violet-500/20',
      hover: 'hover:bg-violet-600',
      glow: 'shadow-violet-500/20',
      badge: 'bg-violet-500/10 text-violet-400',
      borderFocus: 'focus-within:border-violet-500/50',
      ring: 'focus:ring-violet-500/20'
    },
    emerald: {
      text: 'text-emerald-400',
      bg: 'bg-emerald-500',
      border: 'border-emerald-500/20',
      hover: 'hover:bg-emerald-600',
      glow: 'shadow-emerald-500/20',
      badge: 'bg-emerald-500/10 text-emerald-400',
      borderFocus: 'focus-within:border-emerald-500/50',
      ring: 'focus:ring-emerald-500/20'
    },
    rose: {
      text: 'text-rose-400',
      bg: 'bg-rose-500',
      border: 'border-rose-500/20',
      hover: 'hover:bg-rose-600',
      glow: 'shadow-rose-500/20',
      badge: 'bg-rose-500/10 text-rose-400',
      borderFocus: 'focus-within:border-rose-500/50',
      ring: 'focus:ring-rose-500/20'
    },
    amber: {
      text: 'text-amber-400',
      bg: 'bg-amber-500',
      border: 'border-amber-500/20',
      hover: 'hover:bg-amber-600',
      glow: 'shadow-amber-500/20',
      badge: 'bg-amber-500/10 text-amber-400',
      borderFocus: 'focus-within:border-amber-500/50',
      ring: 'focus:ring-amber-500/20'
    }
  }[settings.accentColor];

  return (
    <div className={`min-h-screen relative overflow-x-hidden flex flex-col ${
      settings.theme === 'dark' 
        ? 'bg-[#020617] text-slate-200' 
        : 'bg-slate-50 text-slate-900'
    } font-sans`}>
      
      {/* Aurora Background Blobs */}
      {settings.animationsEnabled && (
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
          <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] bg-indigo-600/20 blur-[120px] rounded-full animate-pulse-slow" />
          <div className="absolute bottom-[-100px] right-[-100px] w-[600px] h-[600px] bg-cyan-600/10 blur-[120px] rounded-full animate-aurora-blob-three" />
          <div className="absolute top-[20%] right-[10%] w-[300px] h-[300px] bg-purple-600/15 blur-[100px] rounded-full animate-aurora-blob-two" />
        </div>
      )}

      {/* Floating Action Buttons */}
      <div className="fixed bottom-8 right-8 z-30 flex flex-col gap-3">
        <button 
          onClick={() => setCommandPaletteOpen(true)}
          className={`w-12 h-12 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform ${accentClasses.bg} text-white`}
          title="Command Palette (Ctrl+K)"
        >
          <Command size={18} />
        </button>
        <button 
          onClick={() => setSettingsPanelOpen(true)}
          className="w-12 h-12 rounded-full bg-cyan-500/20 backdrop-blur-md border border-cyan-500/30 text-cyan-400 flex items-center justify-center shadow-2xl hover:bg-cyan-500/40 transition-all hover:scale-110"
          title="Workspace Settings"
        >
          <Settings size={18} />
        </button>
      </div>

      {/* Top Navigation Bar */}
      <nav className={`relative z-10 flex items-center justify-between px-6 py-4 border-b backdrop-blur-md transition-colors duration-300 ${
        settings.theme === 'dark' 
          ? 'border-white/5 bg-white/5' 
          : 'border-black/5 bg-white/70'
      }`}>
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}>
            <span className="text-2xl text-cyan-400">⚡</span>
            <span className={`font-bold text-lg tracking-tight font-display bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent`}>
              Bhardwaj Workspace
            </span>
          </div>
          <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-400">
            <button 
              onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
              className={`transition-colors ${activeCategory === 'all' && searchQuery === '' ? 'text-cyan-400' : 'hover:text-white'}`}
            >
              Home
            </button>
            <button 
              onClick={() => { setActiveCategory('ai'); }}
              className={`transition-colors ${activeCategory === 'ai' ? 'text-cyan-400' : 'hover:text-white'}`}
            >
              AI Tools
            </button>
            <button 
              onClick={() => { setActiveCategory('developer'); }}
              className={`transition-colors ${activeCategory === 'developer' ? 'text-indigo-400' : 'hover:text-white'}`}
            >
              Developer
            </button>
            <button 
              onClick={() => { setActiveCategory('learning'); }}
              className={`transition-colors ${activeCategory === 'learning' ? 'text-amber-400' : 'hover:text-white'}`}
            >
              Learning
            </button>
            <button 
              onClick={() => { setActiveCategory('job'); }}
              className={`transition-colors ${activeCategory === 'job' ? 'text-rose-400' : 'hover:text-white'}`}
            >
              Jobs
            </button>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className={`flex items-center gap-3 border px-3 py-1.5 rounded-full text-xs transition-colors ${
            settings.theme === 'dark' ? 'bg-white/5 border-white/10 text-slate-300' : 'bg-black/5 border-black/5 text-slate-700'
          }`}>
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="font-mono">{currentDate.toLocaleTimeString('en-US', { hour12: false })}</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500 to-indigo-600 border border-white/20 flex items-center justify-center font-bold text-xs text-white">
            B
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 grid grid-cols-12 gap-6 p-6 max-w-7xl w-full mx-auto">
        
        {/* Sidebar / Activity / Favorites (3 Cols) */}
        <aside className="col-span-12 lg:col-span-3 flex flex-col gap-4">
          {/* Quick Greeting */}
          <div className={`p-5 rounded-3xl border backdrop-blur-xl flex flex-col justify-between min-h-[140px] transition-colors ${
            settings.theme === 'dark' ? 'bg-white/5 border-white/10 text-white' : 'bg-white border-black/5'
          }`}>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Quick Greeting</h3>
              <p className={`text-xl font-semibold font-display ${settings.theme === 'dark' ? 'text-white' : 'text-slate-950'}`}>
                Good {currentDate.getHours() < 12 ? 'Morning' : currentDate.getHours() < 18 ? 'Afternoon' : 'Evening'}, <span className="text-cyan-400">Bhardwaj</span>
              </p>
            </div>
            <p className="text-xs text-slate-400 italic mt-3">
              "{QUOTES[quoteIndex]?.text}"
            </p>
          </div>

          {/* Favorites List */}
          <div className={`flex-1 p-5 rounded-3xl border backdrop-blur-xl flex flex-col min-h-[300px] transition-colors ${
            settings.theme === 'dark' ? 'bg-white/5 border-white/10 text-white' : 'bg-white border-black/5'
          }`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500">Pinned Shortcuts</h3>
              <span className="text-[10px] font-mono text-slate-500">({favorites.length} saved)</span>
            </div>
            
            <div className="space-y-2 max-h-[350px] overflow-y-auto no-scrollbar pr-1">
              {favorites.length === 0 ? (
                <p className="text-xs text-slate-500 italic py-6 text-center">No pinned items. Click star on any tool below to pin it here.</p>
              ) : (
                favorites.map((favId, index) => {
                  const item = WORKSPACE_ITEMS.find(i => i.id === favId);
                  if (!item) return null;
                  return (
                    <div 
                      key={`sidebar-fav-${item.id}`}
                      onClick={() => {
                        handleLaunchItem(item.id);
                        window.open(item.url, '_blank', 'noopener,noreferrer');
                      }}
                      className={`flex items-center justify-between p-2 rounded-xl border cursor-pointer transition-all duration-200 group ${
                        settings.theme === 'dark' 
                          ? 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-cyan-500/30' 
                          : 'bg-slate-50 border-slate-100 hover:bg-slate-100 hover:border-cyan-500/30'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-bold ${
                          settings.theme === 'dark' ? 'bg-indigo-500/20 text-indigo-400' : 'bg-indigo-100 text-indigo-700'
                        }`}>
                          {item.name.substring(0, 2).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <p className={`text-xs font-semibold truncate ${settings.theme === 'dark' ? 'text-slate-200' : 'text-slate-800'}`}>{item.name}</p>
                          <p className="text-[9px] text-slate-500 font-mono capitalize">{item.category}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            moveFavorite(index, 'up');
                          }}
                          disabled={index === 0}
                          className="p-1 rounded text-slate-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed text-[10px]"
                          title="Move Up"
                        >
                          ▲
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            moveFavorite(index, 'down');
                          }}
                          disabled={index === favorites.length - 1}
                          className="p-1 rounded text-slate-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed text-[10px]"
                          title="Move Down"
                        >
                          ▼
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggleFavorite(item.id);
                          }}
                          className="p-1 text-amber-400 hover:text-rose-400"
                          title="Unpin"
                        >
                          ★
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div className="mt-auto pt-4 border-t border-white/5">
              <WeatherWidget settings={settings} />
            </div>
          </div>
        </aside>

        {/* Main Grid (9 Cols) */}
        <div className="col-span-12 lg:col-span-9 flex flex-col gap-6">
          {/* Search Bar */}
          <div className="relative group">
            <div className={`flex items-center gap-3 px-6 py-4 rounded-2xl border transition-all duration-300 backdrop-blur-xl ${
              settings.theme === 'dark'
                ? 'bg-white/5 border-white/10 focus-within:border-cyan-500/50'
                : 'bg-white border-black/10 focus-within:border-cyan-500/50'
            }`}>
              <Search className="text-slate-400 shrink-0" size={22} />
              <input 
                type="text" 
                placeholder="Search anything... (Ctrl + K)" 
                className={`w-full bg-transparent border-none outline-none text-lg placeholder:text-slate-500 focus:ring-0 ${
                  settings.theme === 'dark' ? 'text-white' : 'text-slate-900'
                }`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <div className="absolute right-6 top-1/2 -translate-y-1/2 flex gap-1.5 pointer-events-none">
                <kbd className="px-2 py-1 bg-white/10 rounded text-[9px] border border-white/10 text-slate-400 font-mono">CTRL</kbd>
                <kbd className="px-2 py-1 bg-white/10 rounded text-[9px] border border-white/10 text-slate-400 font-mono">K</kbd>
              </div>
            </div>
          </div>

          {/* Quick Analytics Counters Banner */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className={`p-4 rounded-2xl border transition-colors ${
              settings.theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-white border-black/5'
            }`}>
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500">Workspace Index</span>
              <p className="text-2xl font-bold tracking-tight text-cyan-400 mt-1">{WORKSPACE_ITEMS.length} Tools</p>
            </div>
            <div className={`p-4 rounded-2xl border transition-colors ${
              settings.theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-white border-black/5'
            }`}>
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500">Favorite Shortcuts</span>
              <p className="text-2xl font-bold tracking-tight text-indigo-400 mt-1">{favorites.length} Pinned</p>
            </div>
            <div className={`p-4 rounded-2xl border transition-colors ${
              settings.theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-white border-black/5'
            }`}>
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500">Cumulative Launches</span>
              <p className="text-2xl font-bold tracking-tight text-purple-400 mt-1">
                {Object.values(launchCounts).reduce((a, b) => (a as number) + (b as number), 0)}
              </p>
            </div>
          </div>

          {/* Recently Launched Platforms bar */}
          {recentlyOpenedItems.length > 0 && (
            <div className={`p-4 rounded-2xl border transition-colors ${
              settings.theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-white border-black/5'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500">Recent Launches</span>
                <button 
                  onClick={() => setRecentlyOpened([])} 
                  className="text-[10px] font-mono text-rose-400 hover:underline"
                >
                  Clear History
                </button>
              </div>
              <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
                {recentlyOpenedItems.map((item) => (
                  <a
                    key={`recent-${item.id}`}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleLaunchItem(item.id)}
                    className={`flex items-center gap-2 py-1 px-3 rounded-lg border text-xs transition-colors ${
                      settings.theme === 'dark' ? 'bg-white/5 border-white/5 text-slate-300 hover:text-white' : 'bg-slate-100 border-black/5 text-slate-700 hover:text-black'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                    <span className="font-medium truncate">{item.name}</span>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Catalog view with tabs */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/5 pb-2">
              <div className="flex items-center gap-1 overflow-x-auto pb-1 no-scrollbar text-sm font-medium">
                {[
                  { id: 'all', label: 'All Tools', count: WORKSPACE_ITEMS.length },
                  { id: 'ai', label: 'AI Tools', count: WORKSPACE_ITEMS.filter(i=>i.category==='ai').length },
                  { id: 'developer', label: 'Developer', count: WORKSPACE_ITEMS.filter(i=>i.category==='developer').length },
                  { id: 'learning', label: 'Learning', count: WORKSPACE_ITEMS.filter(i=>i.category==='learning').length },
                  { id: 'job', label: 'Jobs', count: WORKSPACE_ITEMS.filter(i=>i.category==='job').length },
                  { id: 'productivity', label: 'Productivity', count: WORKSPACE_ITEMS.filter(i=>i.category==='productivity').length },
                  { id: 'social', label: 'Socials', count: WORKSPACE_ITEMS.filter(i=>i.category==='social').length }
                ].map((tab) => {
                  const isActive = activeCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveCategory(tab.id)}
                      className={`py-1.5 px-3 rounded-xl shrink-0 transition-all duration-200 text-xs md:text-sm ${
                        isActive
                          ? `${accentClasses.badge} font-semibold border ${accentClasses.border}`
                          : 'text-slate-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {tab.label}
                      <span className="ml-1 opacity-60 text-[10px] font-mono">({tab.count})</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Catalog grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <AnimatePresence>
                {filteredCatalog.map((item) => (
                  <GlassCard 
                    key={item.id}
                    item={item}
                    settings={settings}
                    isFavorite={favorites.includes(item.id)}
                    onToggleFavorite={handleToggleFavorite}
                    onLaunch={handleLaunchItem}
                  />
                ))}
              </AnimatePresence>
            </div>

            {/* Empty state */}
            {filteredCatalog.length === 0 && (
              <div className="py-16 text-center space-y-3">
                <AlertCircle className="mx-auto text-slate-500 animate-bounce" size={42} />
                <h3 className="text-base font-semibold text-slate-300">
                  No matching workspace items found
                </h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  No items match "<span className="font-semibold text-indigo-400">{searchQuery}</span>" in this category.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Bottom Status Bar */}
      <footer className="relative z-10 px-6 py-2 border-t border-white/5 flex items-center justify-between bg-black/20 text-[10px] text-slate-500">
        <div className="flex items-center gap-6">
          <span>Session: Online</span>
          <span>Storage: Local Persistence</span>
          <span>API status: Active</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span> Bhardwaj Workspace
          </span>
        </div>
      </footer>

      {/* COMMAND PALETTE & SETTINGS OVERLAYS */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        settings={settings}
        setSettings={setSettings}
        onLaunch={handleLaunchItem}
      />

      <SettingsPanel
        isOpen={settingsPanelOpen}
        onClose={() => setSettingsPanelOpen(false)}
        settings={settings}
        setSettings={setSettings}
        onReset={resetSettings}
      />
    </div>
  );
}
