
import React from 'react';
import { HIGHLIGHTS_ICONS } from '../constants';
import { WeatherData } from '../types';

interface SidebarProps {
  data: WeatherData;
}

const HighlightCard: React.FC<{ icon: React.ReactNode, title: string, value: string, unit: string, time?: string, subtext?: string }> = ({ icon, title, value, unit, time, subtext }) => (
  <div className="glass p-4 rounded-2xl flex flex-col justify-between hover:bg-white/10 transition-colors">
    <div className="flex items-center gap-2 mb-2">
      {icon}
      <span className="text-xs font-medium uppercase tracking-wider opacity-70">{title}</span>
    </div>
    <div className="flex items-baseline gap-1">
      <span className="text-xl font-bold">{value}</span>
      <span className="text-xs opacity-60 uppercase">{unit}</span>
    </div>
    {time && <div className="text-[10px] opacity-50 mt-1">{time}</div>}
    {subtext && <div className="text-[10px] opacity-80 mt-1">{subtext}</div>}
  </div>
);

export const Sidebar: React.FC<SidebarProps> = ({ data }) => {
  return (
    <aside className="w-80 h-full flex flex-col gap-6 text-white overflow-y-auto custom-scrollbar pr-2">
      <div className="glass-dark p-6 rounded-[2.5rem] flex flex-col gap-6">
        <h2 className="text-lg font-semibold tracking-tight">Today Highlight</h2>
        
        <div className="grid grid-cols-2 gap-4">
          <HighlightCard 
            icon={HIGHLIGHTS_ICONS.wind} 
            title="Wind Status" 
            value={data.windSpeed.toFixed(2)} 
            unit="km/h" 
            time="2:40 PM" 
          />
          <HighlightCard 
            icon={HIGHLIGHTS_ICONS.humidity} 
            title="Humidity" 
            value={`${data.humidity}`} 
            unit="%" 
            subtext="Humidity is good" 
          />
          <HighlightCard 
            icon={HIGHLIGHTS_ICONS.uv} 
            title="UV Index" 
            value={data.uvIndex.toFixed(2)} 
            unit="UV" 
            subtext="Moderate UV" 
          />
          <HighlightCard 
            icon={HIGHLIGHTS_ICONS.visibility} 
            title="Visibility" 
            value={`${data.visibility}`} 
            unit="km" 
            time="2:40 PM" 
          />
        </div>

        <div className="mt-4">
           <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl font-light">🌡️ 7.8%</span>
              <div className="flex gap-1 ml-auto">
                 <div className="w-4 h-4 rounded-full bg-purple-500"></div>
                 <div className="w-4 h-4 rounded-full bg-blue-500"></div>
                 <div className="w-4 h-4 rounded-full bg-cyan-400"></div>
                 <div className="w-4 h-4 rounded-full bg-yellow-400"></div>
              </div>
           </div>
           
           <div className="grid grid-cols-2 text-[10px] gap-4">
              <div className="space-y-2">
                 <p className="font-semibold text-xs opacity-70">Safe</p>
                 <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                    <span>0.00% - 0.9%</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                    <span>0.9% - 11%</span>
                 </div>
              </div>
              <div className="space-y-2">
                 <p className="font-semibold text-xs opacity-70">Dangerous</p>
                 <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-orange-400"></div>
                    <span>12% - 38%</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-red-500"></div>
                    <span>39% - 90%</span>
                 </div>
              </div>
           </div>
        </div>

        <div className="mt-8 space-y-4">
            <h3 className="text-sm font-medium opacity-70">Select Area</h3>
            <div className="relative aspect-square w-full rounded-full border border-white/10 glass flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581291417004-6e7398463c68?auto=format&fit=crop&w=400&q=80')] bg-cover opacity-20 scale-150"></div>
                <div className="relative text-center">
                    <div className="text-xs font-semibold">{data.city}</div>
                </div>
                {/* Simulated pins */}
                <div className="absolute top-1/4 left-1/3 w-2 h-2 bg-yellow-400 rounded-full shadow-[0_0_8px_rgba(250,204,21,1)]"></div>
                <div className="absolute bottom-1/3 right-1/4 w-2 h-2 bg-blue-400 rounded-full shadow-[0_0_8px_rgba(96,165,250,1)]"></div>
                <div className="absolute top-1/2 right-1/2 w-2 h-2 bg-green-400 rounded-full shadow-[0_0_8px_rgba(74,222,128,1)]"></div>
            </div>
        </div>
      </div>
    </aside>
  );
};
