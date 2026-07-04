import { useEffect, useState, useRef, KeyboardEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Command, ArrowUp, ArrowDown, CornerDownLeft, Sparkles, Laptop, GraduationCap, Briefcase, Settings, Sliders, Moon, Sun, Check, ExternalLink } from 'lucide-react';
import { WorkspaceItem, WorkspaceSettings } from '../types';
import { WORKSPACE_ITEMS } from '../data';
import { LucideIcon } from './LucideIcon';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  settings: WorkspaceSettings;
  setSettings: (updater: (prev: WorkspaceSettings) => WorkspaceSettings) => void;
  onLaunch: (id: string) => void;
}

export function CommandPalette({
  isOpen,
  onClose,
  settings,
  setSettings,
  onLaunch
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setQuery('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // Handle outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [isOpen, onClose]);

  // Compile items & commands
  const filteredItems: (WorkspaceItem | { id: string; name: string; description: string; action: () => void; isCommand: true; icon: any })[] = [];

  // 1. Add matching tools
  const matchingTools = WORKSPACE_ITEMS.filter(item =>
    item.name.toLowerCase().includes(query.toLowerCase()) ||
    item.description.toLowerCase().includes(query.toLowerCase()) ||
    item.category.toLowerCase().includes(query.toLowerCase()) ||
    item.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
  ).slice(0, 8); // limit for scannable speed

  filteredItems.push(...matchingTools);

  // 2. Add relevant system commands
  const commands = [
    {
      id: 'cmd-toggle-theme',
      name: `Switch to ${settings.theme === 'dark' ? 'Light' : 'Dark'} Mode`,
      description: 'System appearance settings toggle',
      isCommand: true as const,
      icon: settings.theme === 'dark' ? Sun : Moon,
      action: () => {
        setSettings(prev => ({ ...prev, theme: prev.theme === 'dark' ? 'light' : 'dark' }));
        onClose();
      }
    },
    {
      id: 'cmd-accent-indigo',
      name: 'Accent Color: Indigo',
      description: 'Change theme highlights to premium Indigo',
      isCommand: true as const,
      icon: Check,
      action: () => {
        setSettings(prev => ({ ...prev, accentColor: 'indigo' }));
        onClose();
      }
    },
    {
      id: 'cmd-accent-cyan',
      name: 'Accent Color: Cyan',
      description: 'Change theme highlights to electric Cyan',
      isCommand: true as const,
      icon: Check,
      action: () => {
        setSettings(prev => ({ ...prev, accentColor: 'cyan' }));
        onClose();
      }
    },
    {
      id: 'cmd-accent-violet',
      name: 'Accent Color: Violet',
      description: 'Change theme highlights to vivid Violet',
      isCommand: true as const,
      icon: Check,
      action: () => {
        setSettings(prev => ({ ...prev, accentColor: 'violet' }));
        onClose();
      }
    },
    {
      id: 'cmd-accent-rose',
      name: 'Accent Color: Rose',
      description: 'Change theme highlights to radiant Rose',
      isCommand: true as const,
      icon: Check,
      action: () => {
        setSettings(prev => ({ ...prev, accentColor: 'rose' }));
        onClose();
      }
    },
    {
      id: 'cmd-card-compact',
      name: 'Layout: Compact Card Sizing',
      description: 'Maximize screen space with high density cards',
      isCommand: true as const,
      icon: Sliders,
      action: () => {
        setSettings(prev => ({ ...prev, cardSize: 'compact' }));
        onClose();
      }
    },
    {
      id: 'cmd-card-comfortable',
      name: 'Layout: Comfortable Card Sizing',
      description: 'Standard elegant spacing and descriptions',
      isCommand: true as const,
      icon: Sliders,
      action: () => {
        setSettings(prev => ({ ...prev, cardSize: 'comfortable' }));
        onClose();
      }
    },
    {
      id: 'cmd-toggle-animations',
      name: `Turn Animations ${settings.animationsEnabled ? 'OFF' : 'ON'}`,
      description: 'Optimize rendering speeds and transitions',
      isCommand: true as const,
      icon: Sparkles,
      action: () => {
        setSettings(prev => ({ ...prev, animationsEnabled: !prev.animationsEnabled }));
        onClose();
      }
    }
  ];

  const matchingCommands = commands.filter(cmd =>
    cmd.name.toLowerCase().includes(query.toLowerCase()) ||
    cmd.description.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 4);

  filteredItems.push(...matchingCommands);

  // Handle Keyboard Navigation
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev + 1) % filteredItems.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev - 1 + filteredItems.length) % filteredItems.length);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredItems[selectedIndex]) {
        const selected = filteredItems[selectedIndex];
        if ('isCommand' in selected) {
          selected.action();
        } else {
          onLaunch(selected.id);
          window.open(selected.url, '_blank', 'noopener,noreferrer');
          onClose();
        }
      }
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 overflow-y-auto">
        {/* Backdrop glass blur */}
        <motion.div
          className="fixed inset-0 bg-slate-950/70 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />

        {/* Command Box */}
        <motion.div
          ref={containerRef}
          className={`relative w-full max-w-2xl overflow-hidden rounded-2xl border glass-panel shadow-2xl ${
            settings.theme === 'dark' 
              ? 'bg-slate-900/95 border-white/10 text-white' 
              : 'bg-white/95 border-black/10 text-slate-900'
          }`}
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
        >
          {/* Header Search Input */}
          <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/5">
            <Search className="text-slate-400 shrink-0" size={20} />
            <input
              ref={inputRef}
              type="text"
              placeholder="Search tools, platforms, guides or type a command..."
              className="w-full bg-transparent border-none outline-none text-sm md:text-base focus:ring-0 placeholder:text-slate-500"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSelectedIndex(0);
              }}
              onKeyDown={handleKeyDown}
            />
            <div className="flex items-center gap-1 text-[10px] font-mono bg-white/5 px-2 py-1 rounded-md text-slate-400">
              ESC
            </div>
          </div>

          {/* Results List */}
          <div className="max-h-[360px] overflow-y-auto p-2 no-scrollbar">
            {filteredItems.length === 0 ? (
              <div className="py-12 text-center text-slate-400 text-sm">
                No tools or commands matching "<span className="font-semibold">{query}</span>" found.
              </div>
            ) : (
              <div className="space-y-0.5">
                {filteredItems.map((item, index) => {
                  const isSelected = index === selectedIndex;
                  const isCmd = 'isCommand' in item;

                  return (
                    <div
                      key={item.id}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-150 ${
                        isSelected
                          ? settings.theme === 'dark'
                            ? 'bg-white/10 text-white'
                            : 'bg-black/5 text-slate-900 font-medium'
                          : 'hover:bg-white/5'
                      }`}
                      onClick={() => {
                        if (isCmd) {
                          item.action();
                        } else {
                          onLaunch(item.id);
                          window.open(item.url, '_blank', 'noopener,noreferrer');
                          onClose();
                        }
                      }}
                      onMouseEnter={() => setSelectedIndex(index)}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${
                          isSelected 
                            ? 'bg-indigo-500/10 text-indigo-400' 
                            : settings.theme === 'dark'
                              ? 'bg-white/5 text-slate-400'
                              : 'bg-black/5 text-slate-600'
                        }`}>
                          {isCmd ? (
                            <item.icon size={16} />
                          ) : (
                            <LucideIcon name={(item as WorkspaceItem).iconName} size={16} />
                          )}
                        </div>
                        <div>
                          <div className="text-sm font-medium">{item.name}</div>
                          <div className="text-xs text-slate-500 line-clamp-1">{item.description}</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 text-slate-500">
                        {isCmd ? (
                          <span className="text-[10px] font-mono bg-white/5 border border-white/5 px-1.5 py-0.5 rounded uppercase">
                            Command
                          </span>
                        ) : (
                          <div className="flex items-center gap-1 text-[10px] font-mono">
                            <span className="capitalize bg-white/5 px-1.5 py-0.5 rounded">{(item as WorkspaceItem).category}</span>
                            <ExternalLink size={10} />
                          </div>
                        )}
                        {isSelected && (
                          <CornerDownLeft size={12} className="text-slate-400" />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Footer Guide */}
          <div className="flex items-center justify-between px-4 py-2 bg-slate-950/20 border-t border-white/5 text-[10px] font-mono text-slate-500">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-0.5"><ArrowUp size={10} /><ArrowDown size={10} /> Navigate</span>
              <span className="flex items-center gap-0.5"><CornerDownLeft size={10} /> Select</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span>Bhardwaj Workspace</span>
              <Command size={10} />
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
