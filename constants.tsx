
import React from 'react';
import { Cloud, Sun, CloudRain, CloudLightning, Wind, Droplets, Eye, SunDim } from 'lucide-react';
import { WeatherCondition } from './types';

export const CONDITION_ICONS = {
  [WeatherCondition.SUNNY]: <Sun className="text-yellow-400" />,
  [WeatherCondition.STORMY]: <CloudLightning className="text-blue-200" />,
  [WeatherCondition.CLOUDY]: <Cloud className="text-gray-300" />,
  [WeatherCondition.RAINY]: <CloudRain className="text-blue-300" />,
};

export const HIGHLIGHTS_ICONS = {
  wind: <Wind className="w-5 h-5 opacity-70" />,
  humidity: <Droplets className="w-5 h-5 opacity-70" />,
  uv: <SunDim className="w-5 h-5 opacity-70" />,
  visibility: <Eye className="w-5 h-5 opacity-70" />,
};

export const MOCK_WEATHER_DATA = {
  sunny: {
    city: "Los Angeles, California, USA",
    condition: WeatherCondition.SUNNY,
    temp: 27,
    high: 30,
    low: 12,
    windSpeed: 6.40,
    humidity: 85,
    uvIndex: 5.60,
    visibility: 9.2,
    description: "Mostly sunny with scattered clouds. Daytime highs near 29°C and lows around 23°C. Winds from the east at 10 to 20 km/h. Rain chance 70% with possible late storms.",
    forecast: [
      { day: "Sunday", temp: 23, condition: WeatherCondition.CLOUDY },
      { day: "Monday", temp: 28, condition: WeatherCondition.CLOUDY },
      { day: "Tuesday", temp: 27, condition: WeatherCondition.SUNNY },
      { day: "Wednesday", temp: 24, condition: WeatherCondition.CLOUDY },
      { day: "Thursday", temp: 23, condition: WeatherCondition.STORMY },
    ],
    windHistory: [
      { time: "2:00 PM", speed: 4.2 },
      { time: "2:10 PM", speed: 5.8 },
      { time: "2:20 PM", speed: 4.1 },
      { time: "2:30 PM", speed: 6.4 },
      { time: "2:40 PM", speed: 6.4 },
      { time: "2:50 PM", speed: 5.2 },
    ]
  },
  stormy: {
    city: "Los Angeles, California, USA",
    condition: WeatherCondition.STORMY,
    temp: 24,
    high: 30,
    low: 12,
    windSpeed: 9.40,
    humidity: 88,
    uvIndex: 4.60,
    visibility: 8.2,
    description: "Partly cloudy with rain showers. Temperatures peak at 30°C and drop to 24°C. Northeastern winds range 15 to 25 km/h. Rain chance is 80%, with possible storms overnight.",
    forecast: [
      { day: "Sunday", temp: 23, condition: WeatherCondition.CLOUDY },
      { day: "Monday", temp: 28, condition: WeatherCondition.CLOUDY },
      { day: "Tuesday", temp: 24, condition: WeatherCondition.RAINY },
      { day: "Wednesday", temp: 29, condition: WeatherCondition.CLOUDY },
      { day: "Thursday", temp: 23, condition: WeatherCondition.STORMY },
    ],
    windHistory: [
      { time: "8:00 PM", speed: 7.2 },
      { time: "8:10 PM", speed: 8.8 },
      { time: "8:20 PM", speed: 9.1 },
      { time: "8:30 PM", speed: 8.4 },
      { time: "8:40 PM", speed: 9.4 },
      { time: "8:50 PM", speed: 8.2 },
    ]
  }
};
