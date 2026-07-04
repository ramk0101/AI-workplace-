import { motion } from 'motion/react';
import { Sliders, Sun, Moon, Sparkles, Check, Sparkle, RefreshCw, X } from 'lucide-react';
import { WorkspaceSettings } from '../types';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  settings: WorkspaceSettings;
  setSettings: (updater: (prev: WorkspaceSettings) => WorkspaceSettings) => void;
  onReset: () => void;
}

export function SettingsPanel({
  isOpen,
  onClose,
  settings,
  setSettings,
  onReset
}: SettingsPanelProps) {
  const accentColors: { id: WorkspaceSettings['accentColor']; name: string; colorClass: string }[] = [
    { id: 'indigo', name: 'Indigo', colorClass: 'bg-indigo-500' },
    { id: 'cyan', name: 'Cyan', colorClass: 'bg-cyan-500' },
    { id: 'violet', name: 'Violet', colorClass: 'bg-violet-500' },
    { id: 'emerald', name: 'Emerald', colorClass: 'bg-emerald-500' },
    { id: 'rose', name: 'Rose', colorClass: 'bg-rose-500' },
    { id: 'amber', name: 'Amber', colorClass: 'bg-amber-500' }
  ];

  const cardSizes: { id: WorkspaceSettings['cardSize']; name: string; desc: string }[] = [
    { id: 'compact', name: 'Compact', desc: 'High density, smaller text' },
    { id: 'comfortable', name: 'Comfortable', desc: 'Balanced card style' },
    { id: 'spacious', name: 'Spacious', desc: 'Spacious cards with room' }
  ];

  const blurIntensities: { id: WorkspaceSettings['blurIntensity']; name: string; blurClass: string }[] = [
    { id: 'low', name: 'Low', blurClass: 'backdrop-blur-sm' },
    { id: 'medium', name: 'Medium', blurClass: 'backdrop-blur-md' },
    { id: 'high', name: 'High', blurClass: 'backdrop-blur-xl' }
  ];

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop overlay */}
      <div 
        className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Settings Drawer Panel */}
      <motion.div
        className={`fixed top-0 right-0 h-full w-full max-w-sm z-50 shadow-2xl border-l flex flex-col justify-between ${
          settings.theme === 'dark' 
            ? 'bg-slate-950/90 border-white/10 text-white' 
            : 'bg-white/95 border-black/10 text-slate-900'
        }`}
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      >
        {/* Panel Header */}
        <div className="p-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Sliders className="text-indigo-400" size={20} />
            <h2 className="font-display font-semibold tracking-tight text-lg">
              Workspace Settings
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors duration-200"
          >
            <X size={18} />
          </button>
        </div>

        {/* Panel Content Scrollable */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6 no-scrollbar">
          {/* Theme customizer */}
          <div className="space-y-3">
            <label className="text-xs font-mono uppercase tracking-wider text-slate-500 block">
              Interface Theme
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setSettings(prev => ({ ...prev, theme: 'dark' }))}
                className={`flex items-center justify-center gap-2 py-2 px-3 rounded-xl border text-sm transition-all duration-200 ${
                  settings.theme === 'dark'
                    ? 'bg-white/10 border-indigo-500/50 text-white font-medium'
                    : 'bg-transparent border-white/5 text-slate-400 hover:text-slate-200'
                }`}
              >
                <Moon size={16} />
                Dark Mode
              </button>
              <button
                onClick={() => setSettings(prev => ({ ...prev, theme: 'light' }))}
                className={`flex items-center justify-center gap-2 py-2 px-3 rounded-xl border text-sm transition-all duration-200 ${
                  settings.theme === 'light'
                    ? 'bg-black/5 border-indigo-500/50 text-slate-900 font-medium'
                    : 'bg-transparent border-black/5 text-slate-500 hover:text-slate-800'
                }`}
              >
                <Sun size={16} />
                Light Mode
              </button>
            </div>
          </div>

          {/* Accent Color customizer */}
          <div className="space-y-3">
            <label className="text-xs font-mono uppercase tracking-wider text-slate-500 block">
              Accent Highlight
            </label>
            <div className="grid grid-cols-3 gap-2">
              {accentColors.map((color) => {
                const isSelected = settings.accentColor === color.id;
                return (
                  <button
                    key={color.id}
                    onClick={() => setSettings(prev => ({ ...prev, accentColor: color.id }))}
                    className={`flex flex-col items-center gap-1.5 p-2.5 rounded-xl border transition-all duration-200 text-xs ${
                      isSelected
                        ? settings.theme === 'dark'
                          ? 'border-white/20 bg-white/5 font-medium'
                          : 'border-black/25 bg-black/5 font-medium'
                        : 'border-transparent hover:bg-white/5'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full ${color.colorClass} shadow-inner flex items-center justify-center text-white`}>
                      {isSelected && <Check size={12} />}
                    </div>
                    <span>{color.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Card Density customizer */}
          <div className="space-y-3">
            <label className="text-xs font-mono uppercase tracking-wider text-slate-500 block">
              Card Spacing & Layout
            </label>
            <div className="space-y-2">
              {cardSizes.map((size) => {
                const isSelected = settings.cardSize === size.id;
                return (
                  <button
                    key={size.id}
                    onClick={() => setSettings(prev => ({ ...prev, cardSize: size.id }))}
                    className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all duration-200 text-left ${
                      isSelected
                        ? settings.theme === 'dark'
                          ? 'bg-white/5 border-indigo-500/50 text-white'
                          : 'bg-black/5 border-indigo-500/50 text-slate-900 font-medium'
                        : 'bg-transparent border-white/5 text-slate-400 hover:bg-white/5'
                    }`}
                  >
                    <div>
                      <div className="text-sm font-medium">{size.name}</div>
                      <div className="text-xs text-slate-500">{size.desc}</div>
                    </div>
                    {isSelected && (
                      <div className="p-1 rounded-full bg-indigo-500/20 text-indigo-400">
                        <Check size={14} />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Micro-animations Customizer */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-mono uppercase tracking-wider text-slate-500">
                Performance & Motion
              </label>
              <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                settings.animationsEnabled ? 'bg-emerald-500/15 text-emerald-400' : 'bg-slate-500/15 text-slate-400'
              }`}>
                {settings.animationsEnabled ? 'ANIMATIONS ON' : 'OPTIMIZED'}
              </span>
            </div>

            <button
              onClick={() => setSettings(prev => ({ ...prev, animationsEnabled: !prev.animationsEnabled }))}
              className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all duration-200 text-left ${
                settings.animationsEnabled
                  ? settings.theme === 'dark'
                    ? 'bg-white/5 border-indigo-500/30 text-white'
                    : 'bg-black/5 border-indigo-500/30 text-slate-900 font-medium'
                  : 'bg-transparent border-white/5 text-slate-400 hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Sparkles className="text-indigo-400 shrink-0" size={18} />
                <div>
                  <div className="text-sm font-medium">Desktop Animations</div>
                  <div className="text-xs text-slate-500">Enable premium dynamic scaling and page card entry</div>
                </div>
              </div>
              <div className={`w-9 h-5 rounded-full p-0.5 transition-colors duration-200 cursor-pointer ${
                settings.animationsEnabled ? 'bg-indigo-500' : 'bg-slate-700'
              }`}>
                <div className={`w-4 h-4 rounded-full bg-white transition-transform duration-200 ${
                  settings.animationsEnabled ? 'translate-x-4' : 'translate-x-0'
                }`} />
              </div>
            </button>
          </div>

          {/* Blur intensity customizer */}
          <div className="space-y-3">
            <label className="text-xs font-mono uppercase tracking-wider text-slate-500 block">
              Backdrop Blur Density
            </label>
            <div className="grid grid-cols-3 gap-2">
              {blurIntensities.map((blur) => {
                const isSelected = settings.blurIntensity === blur.id;
                return (
                  <button
                    key={blur.id}
                    onClick={() => setSettings(prev => ({ ...prev, blurIntensity: blur.id }))}
                    className={`py-2 px-3 rounded-xl border text-xs text-center transition-all duration-200 ${
                      isSelected
                        ? settings.theme === 'dark'
                          ? 'bg-white/10 border-indigo-500/50 text-white font-medium'
                          : 'bg-black/5 border-indigo-500/50 text-slate-900 font-medium'
                        : 'bg-transparent border-white/5 text-slate-500 hover:text-slate-200'
                    }`}
                  >
                    {blur.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Panel Footer Actions */}
        <div className="p-5 border-t border-white/10 flex items-center gap-3">
          <button
            onClick={onReset}
            className="flex-1 py-2.5 rounded-xl border border-white/10 text-xs font-mono text-slate-400 hover:text-white hover:bg-white/5 transition-all duration-200 flex items-center justify-center gap-2"
          >
            <RefreshCw size={12} />
            Reset Defaults
          </button>
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white text-xs font-semibold shadow-lg transition-all duration-200 text-center"
          >
            Apply Settings
          </button>
        </div>
      </motion.div>
    </>
  );
}
