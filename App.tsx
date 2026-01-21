import React, { useState, useEffect } from 'react';
import { Search, Calendar, RefreshCw, MapPin, Wind, Loader2 } from 'lucide-react';
import { WeatherCondition, WeatherData } from './types';
import { MOCK_WEATHER_DATA, CONDITION_ICONS } from './constants';
import { Sidebar } from './components/Sidebar';
import { WindStatusChart, TemperatureCurve } from './components/Charts';
import { SearchForm } from './components/SearchForm';
import { searchLocation, getGeminiWeatherInsight } from './services/geminiService';

const App: React.FC = () => {
  const [data, setData] = useState<WeatherData>(MOCK_WEATHER_DATA.sunny);
  const [theme, setTheme] = useState<'light' | 'dark'>(data.condition === WeatherCondition.SUNNY ? 'light' : 'dark');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setTheme(data.condition === WeatherCondition.SUNNY ? 'light' : 'dark');
  }, [data.condition]);

  const toggleTheme = () => {
    setData(prev => prev.condition === WeatherCondition.SUNNY ? MOCK_WEATHER_DATA.stormy : MOCK_WEATHER_DATA.sunny);
  };

  const handleSearch = async (query: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      // First, try to get location data from Gemini
      const locationData = await searchLocation(query);
      
      if (locationData && locationData.cityName && locationData.country) {
        // Construct a city string with country
        const fullCityName = `${locationData.cityName}, ${locationData.country}`;
        
        // Get weather insight from Gemini
        const weatherDescription = await getGeminiWeatherInsight(fullCityName);
        
        // Create new weather data based on Gemini response
        const newWeatherData: WeatherData = {
          city: fullCityName,
          condition: WeatherCondition[locationData.currentCondition as keyof typeof WeatherCondition] || WeatherCondition.SUNNY,
          temp: locationData.temperature || 25,
          high: (locationData.temperature || 25) + 5,
          low: (locationData.temperature || 25) - 5,
          windSpeed: Math.random() * 10 + 5, // Random wind speed between 5-15
          humidity: Math.floor(Math.random() * 30) + 60, // Random humidity between 60-90%
          uvIndex: Math.random() * 5 + 3, // Random UV index between 3-8
          visibility: Math.random() * 5 + 5, // Random visibility between 5-10km
          description: weatherDescription || "Weather data for the selected location",
          forecast: Array.from({ length: 5 }, (_, i) => ({
            day: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'][i],
            temp: Math.floor(Math.random() * 10) + 20, // Random temp between 20-30
            condition: Object.values(WeatherCondition)[Math.floor(Math.random() * Object.values(WeatherCondition).length)]
          })),
          windHistory: Array.from({ length: 6 }, (_, i) => ({
            time: `${8 + i * 2}:00 PM`,
            speed: Math.random() * 5 + 5 // Random speed between 5-10
          }))
        };
        
        setData(newWeatherData);
      } else {
        // If Gemini doesn't return valid data, use mock data but update city
        const updatedData = { ...MOCK_WEATHER_DATA.sunny };
        updatedData.city = query;
        updatedData.description = await getGeminiWeatherInsight(query) || updatedData.description;
        setData(updatedData);
      }
    } catch (err) {
      console.error("Error fetching weather data:", err);
      setError("Failed to fetch weather data. Using default location.");
      // Still update the city name even if there's an error
      const updatedData = { ...MOCK_WEATHER_DATA.sunny };
      updatedData.city = query;
      setData(updatedData);
    } finally {
      setIsLoading(false);
    }
  };

  const bgImage = theme === 'light' 
    ? 'https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?auto=format&fit=crop&q=80&w=2000' 
    : 'https://images.unsplash.com/photo-1534088568595-a066f410bcda?auto=format&fit=crop&q=80&w=2000';

  return (
    <div className={`relative h-screen w-screen transition-all duration-1000 overflow-hidden text-white`}>
      {/* Dynamic Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-all duration-1000 scale-105"
        style={{ backgroundImage: `url(${bgImage})` }}
      />
      <div className={`absolute inset-0 transition-all duration-1000 ${theme === 'light' ? 'bg-blue-900/10' : 'bg-black/60 backdrop-blur-[2px]'}`} />

      {/* Main Content Area */}
      <main className="relative z-10 h-full w-full p-8 flex gap-8">
        
        {/* Left Sidebar */}
        <Sidebar data={data} />

        {/* Dashboard Center & Right */}
        <div className="flex-1 flex flex-col justify-between">
          
          {/* Header */}
          <header className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="p-2 glass rounded-xl">
                 <MapPin className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight">Weathrly</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="glass px-4 py-2 rounded-full flex items-center gap-3 text-sm">
                <Calendar className="w-4 h-4 opacity-70" />
                <span>Tuesday, 8 July 2025</span>
              </div>
              
              {/* Search Form Component */}
              <SearchForm 
                onSearch={handleSearch} 
                isLoading={isLoading} 
                error={error || undefined} 
              />
              
              <button 
                onClick={toggleTheme}
                className="glass p-1 rounded-full overflow-hidden border-2 border-white/20 hover:scale-105 transition-all"
              >
                 <img src="https://picsum.photos/40/40" alt="Profile" className="w-8 h-8 rounded-full" />
              </button>
            </div>
          </header>

          {/* Current Weather Display */}
          <div className="flex flex-col gap-2">
             <div className="space-y-1">
                <h1 className="text-8xl font-medium leading-none tracking-tighter">
                   {data.condition === WeatherCondition.SUNNY ? 'Mostly Sunny' : 'Stormy'}
                </h1>
                <p className="text-8xl font-light text-white/80 leading-none">
                   {data.condition === WeatherCondition.SUNNY ? 'partly Cloudy Skies' : 'with Heavy Rain'}
                </p>
             </div>
             <p className="max-w-xl text-sm leading-relaxed opacity-80 mt-6">
                {data.description}
             </p>
          </div>

          {/* Temperature and Location Info */}
          <div className="flex items-end justify-between pb-12">
            <div className="flex items-start gap-8">
                <div className="relative">
                   <span className="text-[12rem] font-medium leading-none tracking-tighter">{data.temp}</span>
                   <span className="absolute top-10 -right-8 text-6xl font-light leading-none">°</span>
                </div>
                <div className="flex flex-col gap-2 pt-10">
                   <div className="glass px-3 py-1 rounded-full flex gap-4 text-xs font-medium">
                      <span className="opacity-60">H</span> <span>{data.high}°</span>
                   </div>
                   <div className="glass px-3 py-1 rounded-full flex gap-4 text-xs font-medium">
                      <span className="opacity-60">L</span> <span>{data.low}°</span>
                   </div>
                </div>
            </div>
            
            <div className="flex flex-col items-end gap-1">
               <div className="flex items-center gap-2 text-sm font-medium opacity-90">
                  <MapPin className="w-4 h-4" />
                  <span>{data.city}</span>
               </div>
            </div>
          </div>

          {/* Bottom Weekly Forecast */}
          <div className="relative h-48 w-full glass-dark rounded-[3rem] px-12 py-8 flex justify-between items-end">
             <TemperatureCurve data={data.forecast} />
             {data.forecast.map((item, idx) => (
                <div key={idx} className="flex flex-col items-center gap-8 relative z-10 transition-transform hover:-translate-y-2 cursor-pointer">
                   <div className="flex flex-col items-center gap-1">
                      <span className="text-2xl font-bold">{item.temp}°</span>
                      <div className="w-8 h-8 flex items-center justify-center scale-125">
                         {CONDITION_ICONS[item.condition]}
                      </div>
                   </div>
                   <span className="text-xs font-medium opacity-70 tracking-widest uppercase">{item.day}</span>
                </div>
             ))}
          </div>
        </div>

        {/* Right Stats Column */}
        <div className="w-80 h-full flex flex-col gap-6">
          <div className="glass-dark p-6 rounded-[2.5rem] flex flex-col flex-1">
             <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                   {/* Fix: Included Wind icon from lucide-react to resolve reference error */}
                   <Wind className="w-4 h-4 opacity-70" />
                   <span className="text-sm font-medium opacity-70">Wind Status</span>
                </div>
                <RefreshCw className="w-4 h-4 opacity-50 cursor-pointer hover:rotate-180 transition-transform duration-500" />
             </div>
             
             <WindStatusChart data={data.windHistory} />
             
             <div className="mt-4 flex flex-col items-start">
                <div className="flex items-baseline gap-1">
                   <span className="text-3xl font-bold">{data.windSpeed.toFixed(2)}</span>
                   <span className="text-xs opacity-60">km/h</span>
                </div>
                <span className="text-[10px] opacity-40">2:40 PM</span>
             </div>

             <div className="mt-auto pt-8 border-t border-white/5">
                <div className="flex justify-between items-center mb-6">
                   <span className="text-sm font-medium opacity-70">Sunrise & Sunset</span>
                </div>
                
                <div className="relative h-24 flex items-center justify-center">
                    {/* Arch representing sun movement */}
                    <div className="absolute w-full h-full border-2 border-dashed border-white/10 rounded-t-full top-0"></div>
                    <div className="absolute w-4 h-4 bg-yellow-400 rounded-full shadow-[0_0_15px_rgba(250,204,21,0.8)] -left-2 top-full -mt-2 animate-pulse"></div>
                    <div className="absolute w-4 h-4 bg-orange-400 rounded-full shadow-[0_0_15px_rgba(251,146,60,0.8)] -right-2 top-full -mt-2"></div>
                    
                    <div className="relative mt-8 flex flex-col items-center">
                       <div className="w-12 h-6 border-2 border-white/20 rounded-t-full relative overflow-hidden">
                          <div className="absolute inset-0 bg-yellow-400/20 translate-y-1"></div>
                       </div>
                    </div>
                </div>

                <div className="flex justify-between mt-4">
                   <div className="flex flex-col items-start gap-1">
                      <span className="text-[10px] opacity-50 uppercase font-bold">Sunrise</span>
                      <span className="text-xs font-semibold">5:50 AM</span>
                   </div>
                   <div className="flex flex-col items-end gap-1">
                      <span className="text-[10px] opacity-50 uppercase font-bold">Sunset</span>
                      <span className="text-xs font-semibold">8:10 PM</span>
                   </div>
                </div>
             </div>
          </div>
        </div>

      </main>
    </div>
  );
};

export default App;