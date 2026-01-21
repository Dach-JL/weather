
import { GoogleGenAI } from "@google/genai";

// Initialize the client without an API key initially
let ai: GoogleGenAI | null = null;

// Function to initialize the client with the API key
const initializeClient = (): GoogleGenAI => {
  if (!ai) {
    const apiKey = typeof window !== 'undefined' ? window.process?.env?.GEMINI_API_KEY || import.meta.env.GEMINI_API_KEY : process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is not set. Using mock data.");
      return {} as GoogleGenAI; // Return a mock object
    }
    ai = new GoogleGenAI(apiKey);
  }
  return ai;
};

export const getGeminiWeatherInsight = async (city: string) => {
  try {
    const apiKey = typeof window !== 'undefined' ? window.process?.env?.GEMINI_API_KEY || import.meta.env.GEMINI_API_KEY : process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is not set. Returning mock data.");
      return `Weather data for ${city}. Temperature is 25°C with partly cloudy skies. High of 28°C and low of 22°C. Wind speed is 6.4 km/h from the east.`;
    }

    const ai = new GoogleGenAI(apiKey);
    const model = ai.getGenerativeModel({ model: "gemini-1.5-flash" });
    const prompt = `Generate a short weather summary for ${city}. Make it sound poetic like a weather dashboard description. Include current temp, high/low, and wind conditions. Format as a brief paragraph.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return text || `Weather data for ${city}. Temperature is 25°C with partly cloudy skies. High of 28°C and low of 22°C. Wind speed is 6.4 km/h from the east.`;
  } catch (error) {
    console.error("Gemini Error:", error);
    return `Weather data for ${city}. Temperature is 25°C with partly cloudy skies. High of 28°C and low of 22°C. Wind speed is 6.4 km/h from the east.`;
  }
};

export const searchLocation = async (query: string) => {
  try {
    const apiKey = typeof window !== 'undefined' ? window.process?.env?.GEMINI_API_KEY || import.meta.env.GEMINI_API_KEY : process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is not set. Returning mock data.");
      return {
        cityName: query,
        country: "USA",
        currentCondition: "SUNNY",
        temperature: 25
      };
    }

    const ai = new GoogleGenAI(apiKey);
    const model = ai.getGenerativeModel({ model: "gemini-1.5-flash" });
    const prompt = `Given the search query "${query}", return a JSON object with:
    1. cityName (string)
    2. country (string)
    3. currentCondition (SUNNY, STORMY, CLOUDY, RAINY)
    4. temperature (number)

    Respond with only the JSON object, nothing else.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text().trim();

    // Extract JSON from response if it contains other text
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    } else {
      // If parsing fails, return a default object
      return {
        cityName: query,
        country: "USA",
        currentCondition: "SUNNY",
        temperature: 25
      };
    }
  } catch (error) {
    console.error("Search Error:", error);
    // Return a default object in case of error
    return {
      cityName: query,
      country: "USA",
      currentCondition: "SUNNY",
      temperature: 25
    };
  }
};
