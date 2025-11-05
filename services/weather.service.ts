import Constants from 'expo-constants';

const OPENWEATHER_API_KEY = Constants.expoConfig?.extra?.openWeatherApiKey;
const BASE = 'https://api.openweathermap.org/data/2.5';

export async function fetchCurrentWeather(city: string) {
  const url = `${BASE}/weather?q=${encodeURIComponent(city)}&units=metric&lang=fr&appid=${OPENWEATHER_API_KEY}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`OpenWeather error: ${res.status}`);
  return res.json();
}

export async function fetchForecast(city: string) {
  const url = `${BASE}/forecast?q=${encodeURIComponent(city)}&units=metric&lang=fr&appid=${OPENWEATHER_API_KEY}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`OpenWeather error: ${res.status}`);
  return res.json();
}
