
export enum WeatherCondition {
  SUNNY = 'SUNNY',
  STORMY = 'STORMY',
  CLOUDY = 'CLOUDY',
  RAINY = 'RAINY'
}

export interface WeatherData {
  city: string;
  condition: WeatherCondition;
  temp: number;
  high: number;
  low: number;
  windSpeed: number;
  humidity: number;
  uvIndex: number;
  visibility: number;
  description: string;
  forecast: DailyForecast[];
  windHistory: { time: string; speed: number }[];
}

export interface DailyForecast {
  day: string;
  temp: number;
  condition: WeatherCondition;
}
