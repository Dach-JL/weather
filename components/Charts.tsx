
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

interface WindChartProps {
  data: { time: string; speed: number }[];
  color?: string;
}

export const WindStatusChart: React.FC<WindChartProps> = ({ data, color = "#fff" }) => {
  return (
    <div className="w-full h-24 mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorWind" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.4}/>
              <stop offset="95%" stopColor={color} stopOpacity={0}/>
            </linearGradient>
          </defs>
          <Area 
            type="monotone" 
            dataKey="speed" 
            stroke={color} 
            strokeWidth={2}
            fillOpacity={1} 
            fill="url(#colorWind)" 
          />
        </AreaChart>
      </ResponsiveContainer>
      <div className="flex justify-between items-center mt-2 px-1">
         <div className="flex gap-1 h-4 items-end overflow-hidden opacity-40">
            {Array.from({length: 30}).map((_, i) => (
                <div key={i} className="w-0.5 bg-white" style={{ height: `${Math.random() * 100}%` }} />
            ))}
         </div>
      </div>
    </div>
  );
};

export const TemperatureCurve: React.FC<{ data: any[] }> = ({ data }) => {
  return (
    <div className="absolute inset-x-0 bottom-12 h-16 pointer-events-none opacity-40">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 0, right: 20, left: 20, bottom: 0 }}>
          <Area 
            type="monotone" 
            dataKey="temp" 
            stroke="#fff" 
            strokeWidth={3} 
            fill="transparent" 
            dot={{ r: 4, fill: '#fff', strokeWidth: 0 }}
            activeDot={{ r: 6 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
