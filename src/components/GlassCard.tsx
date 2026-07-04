import { useState, useRef, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Star } from 'lucide-react';
import { WorkspaceItem, WorkspaceSettings } from '../types';
import { LucideIcon } from './LucideIcon';

interface GlassCardProps {
  key?: string;
  item: WorkspaceItem;
  settings: WorkspaceSettings;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onLaunch: (id: string) => void;
}

export function GlassCard({
  item,
  settings,
  isFavorite,
  onToggleFavorite,
  onLaunch
}: GlassCardProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // Mouse move handler for premium spotlight/glow effect
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleLaunchClick = (e: MouseEvent) => {
    // Avoid double trigger if clicking launch button vs entire card
    e.stopPropagation();
    onLaunch(item.id);
    window.open(item.url, '_blank', 'noopener,noreferrer');
  };

  // Accent mapping for custom active gradient colors
  const accentGradients = {
    indigo: 'from-indigo-500/20 to-purple-500/5 hover:border-indigo-500/40 text-indigo-400',
    cyan: 'from-cyan-500/20 to-blue-500/5 hover:border-cyan-500/40 text-cyan-400',
    violet: 'from-violet-500/20 to-fuchsia-500/5 hover:border-violet-500/40 text-violet-400',
    emerald: 'from-emerald-500/20 to-teal-500/5 hover:border-emerald-500/40 text-emerald-400',
    rose: 'from-rose-500/20 to-pink-500/5 hover:border-rose-500/40 text-rose-400',
    amber: 'from-amber-500/20 to-orange-500/5 hover:border-amber-500/40 text-amber-400'
  };

  const activeAccent = accentGradients[settings.accentColor];

  // Dynamic card padding/sizing based on compact setting
  const paddingClasses = {
    compact: 'p-3.5 min-h-[140px]',
    comfortable: 'p-5 min-h-[180px]',
    spacious: 'p-6 min-h-[220px]'
  }[settings.cardSize];

  const titleSizes = {
    compact: 'text-sm',
    comfortable: 'text-base',
    spacious: 'text-lg'
  }[settings.cardSize];

  const descSizes = {
    compact: 'text-xs line-clamp-2 mt-1',
    comfortable: 'text-xs md:text-sm line-clamp-2 mt-2',
    spacious: 'text-sm line-clamp-3 mt-2.5'
  }[settings.cardSize];

  // Blur intensity mapping
  const blurClasses = {
    low: 'backdrop-blur-sm',
    medium: 'backdrop-blur-md',
    high: 'backdrop-blur-xl'
  }[settings.blurIntensity];

  const cardStyle = settings.theme === 'dark'
    ? `relative overflow-hidden rounded-2xl border transition-all duration-300 group cursor-pointer bg-slate-900/40 border-white/5 ${blurClasses} ${settings.animationsEnabled ? 'glass-card-hover' : ''}`
    : `relative overflow-hidden rounded-2xl border transition-all duration-300 group cursor-pointer bg-white/70 border-black/5 ${blurClasses} ${settings.animationsEnabled ? 'glass-card-hover-light' : ''}`;

  return (
    <motion.div
      ref={cardRef}
      className={cardStyle}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleLaunchClick}
      id={`card-${item.id}`}
      layout={settings.animationsEnabled}
      initial={settings.animationsEnabled ? { opacity: 0, y: 10 } : undefined}
      animate={settings.animationsEnabled ? { opacity: 1, y: 0 } : undefined}
      exit={settings.animationsEnabled ? { opacity: 0, y: -10 } : undefined}
      transition={{ duration: 0.3 }}
    >
      {/* Dynamic Cursor Spotlight / Radial Mouse Glow Effect */}
      {settings.animationsEnabled && isHovered && (
        <div
          className="absolute pointer-events-none transition-opacity duration-300 opacity-100"
          style={{
            width: '250px',
            height: '250px',
            background: settings.theme === 'dark'
              ? `radial-gradient(circle, var(--spotlight-color, rgba(255,255,255,0.06)) 0%, transparent 70%)`
              : `radial-gradient(circle, rgba(0,0,0,0.03) 0%, transparent 70%)`,
            left: `${mousePosition.x - 125}px`,
            top: `${mousePosition.y - 125}px`,
          }}
        />
      )}

      {/* Glow highlight on active hover */}
      {settings.animationsEnabled && (
        <div className={`absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none ${activeAccent}`} />
      )}

      <div className={`relative flex flex-col justify-between h-full z-10 ${paddingClasses}`}>
        {/* Top Header: Icon + Favorite Action */}
        <div className="flex items-start justify-between w-full">
          <div className={`p-2 rounded-xl transition-colors duration-300 ${
            settings.theme === 'dark' 
              ? 'bg-white/5 group-hover:bg-white/10 text-white' 
              : 'bg-black/5 group-hover:bg-black/10 text-slate-800'
          }`}>
            <LucideIcon name={item.iconName} className="transition-transform duration-300 group-hover:scale-110" size={settings.cardSize === 'compact' ? 18 : 22} />
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(item.id);
            }}
            id={`fav-btn-${item.id}`}
            className={`p-1.5 rounded-lg transition-all duration-200 ${
              isFavorite
                ? 'text-amber-400 bg-amber-400/10'
                : 'text-slate-400 hover:text-white bg-transparent hover:bg-white/5'
            }`}
            title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
          >
            <Star size={16} fill={isFavorite ? 'currentColor' : 'none'} />
          </button>
        </div>

        {/* Middle Section: Title + Description */}
        <div className="flex-1 flex flex-col justify-end mt-4">
          <h3 className={`font-display font-semibold tracking-tight transition-colors duration-300 ${
            settings.theme === 'dark' ? 'text-white' : 'text-slate-950'
          } ${titleSizes}`}>
            {item.name}
          </h3>
          <p className={`${
            settings.theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
          } ${descSizes}`}>
            {item.description}
          </p>
        </div>

        {/* Footer: Tags / Launch Button */}
        <div className="flex items-center justify-between w-full mt-4 pt-3 border-t border-white/5">
          <span className="text-[10px] font-mono tracking-wider uppercase text-slate-500 line-clamp-1">
            {item.category}
          </span>
          
          <span className={`inline-flex items-center gap-1 text-xs font-medium transition-all duration-300 ${
            settings.theme === 'dark' ? 'text-slate-300 group-hover:text-white' : 'text-slate-700 group-hover:text-black'
          }`}>
            Launch
            <ExternalLink size={12} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </motion.div>
  );
}
