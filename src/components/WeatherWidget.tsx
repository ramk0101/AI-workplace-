import { useState, useEffect } from 'react';
import { Sun, Moon, CloudSun, CloudRain, CloudDrizzle, CloudFog, MapPin, Wind, Droplets, ThermometerSun } from 'lucide-react';
import { WEATHER_MOCKS } from '../data';
import { WorkspaceSettings } from '../types';

interface WeatherWidgetProps {
  settings: WorkspaceSettings;
}

export function WeatherWidget({ settings }: WeatherWidgetProps) {
  const [cityIndex, setCityIndex] = useState(0);
  const [humidity, setHumidity] = useState(65);
  const [windSpeed, setWindSpeed] = useState(12);

  const currentWeather = WEATHER_MOCKS[cityIndex];

  // Rotate cities or randomize micro stats occasionally for high visual interest
  useEffect(() => {
    const interval = setInterval(() => {
      setHumidity(prev => Math.min(95, Math.max(30, prev + (Math.random() > 0.5 ? 1 : -1))));
      setWindSpeed(prev => Math.min(30, Math.max(2, prev + (Math.random() > 0.5 ? 2 : -2))));
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  const handleCityCycle = () => {
    setCityIndex((prev) => (prev + 1) % WEATHER_MOCKS.length);
  };

  // Weather icon renderer
  const renderWeatherIcon = (iconName: string) => {
    const props = { className: "text-amber-400 group-hover:animate-spin-slow transition-transform duration-300", size: 38 };
    switch (iconName) {
      case 'Sun': return <Sun {...props} />;
      case 'Moon': return <Moon className="text-indigo-300" size={38} />;
      case 'CloudSun': return <CloudSun className="text-sky-300" size={38} />;
      case 'CloudRain': return <CloudRain className="text-blue-400" size={38} />;
      case 'CloudDrizzle': return <CloudDrizzle className="text-cyan-300" size={38} />;
      case 'CloudFog': return <CloudFog className="text-slate-300" size={38} />;
      default: return <Sun {...props} />;
    }
  };

  return (
    <div 
      onClick={handleCityCycle}
      className={`p-4 rounded-2xl border transition-all duration-300 cursor-pointer group flex flex-col justify-between h-full ${
        settings.theme === 'dark'
          ? 'bg-slate-900/40 border-white/5 hover:bg-white/5 hover:border-white/10'
          : 'bg-white/70 border-black/5 hover:bg-white/80 hover:border-black/10'
      }`}
      title="Click to cycle location"
      id="weather-widget"
    >
      {/* City & Pin */}
      <div className="flex items-start justify-between w-full">
        <div className="flex items-center gap-1.5">
          <MapPin size={14} className="text-slate-400" />
          <span className={`text-xs font-mono uppercase tracking-wider ${
            settings.theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
          }`}>
            {currentWeather.location}
          </span>
        </div>
        <span className="text-[10px] font-mono text-slate-500 bg-white/5 px-2 py-0.5 rounded-full group-hover:text-indigo-400 transition-colors duration-200">
          Cycle View
        </span>
      </div>

      {/* Main Temp & Condition */}
      <div className="flex items-center justify-between my-2.5">
        <div className="flex items-baseline gap-1">
          <span className={`font-display font-bold tracking-tight text-3xl md:text-4xl ${
            settings.theme === 'dark' ? 'text-white' : 'text-slate-950'
          }`}>
            {currentWeather.temp}°
          </span>
          <span className={`text-xs font-medium ${
            settings.theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
          }`}>
            C
          </span>
        </div>
        <div>
          {renderWeatherIcon(currentWeather.icon)}
        </div>
      </div>

      {/* Extra details line */}
      <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 border-t border-white/5 pt-2">
        <span className="flex items-center gap-1">
          <Droplets size={11} className="text-blue-400" /> {humidity}% Hum
        </span>
        <span className="flex items-center gap-1">
          <Wind size={11} className="text-emerald-400" /> {windSpeed} km/h
        </span>
        <span className="hidden sm:inline">
          {currentWeather.condition}
        </span>
      </div>
    </div>
  );
}
