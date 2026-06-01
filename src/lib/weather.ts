import { WeatherData } from './types';

const DUBLIN_LAT = 53.3498;
const DUBLIN_LNG = -6.2603;

export async function fetchDublinWeather(): Promise<WeatherData | null> {
  try {
    const url = new URL('https://api.open-meteo.com/v1/forecast');
    url.searchParams.set('latitude', String(DUBLIN_LAT));
    url.searchParams.set('longitude', String(DUBLIN_LNG));
    url.searchParams.set(
      'current',
      'temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code,precipitation'
    );
    url.searchParams.set('wind_speed_unit', 'kmh');
    url.searchParams.set('timezone', 'Europe/Dublin');

    const res = await fetch(url.toString(), { next: { revalidate: 600 } });
    if (!res.ok) return null;

    const json = await res.json();
    const c = json.current;

    return {
      temperature: Math.round(c.temperature_2m),
      apparentTemperature: Math.round(c.apparent_temperature),
      humidity: c.relative_humidity_2m,
      windSpeed: Math.round(c.wind_speed_10m),
      weatherCode: c.weather_code,
      precipitation: c.precipitation,
    };
  } catch {
    return null;
  }
}

export function describeWeatherCode(code: number): { label: string; emoji: string } {
  if (code === 0) return { label: 'Clear sky', emoji: '☀️' };
  if (code === 1) return { label: 'Mainly clear', emoji: '🌤️' };
  if (code === 2) return { label: 'Partly cloudy', emoji: '⛅' };
  if (code === 3) return { label: 'Overcast', emoji: '☁️' };
  if (code <= 48) return { label: 'Fog', emoji: '🌫️' };
  if (code <= 55) return { label: 'Drizzle', emoji: '🌦️' };
  if (code <= 65) return { label: 'Rain', emoji: '🌧️' };
  if (code <= 77) return { label: 'Snow', emoji: '❄️' };
  if (code <= 82) return { label: 'Rain showers', emoji: '🌦️' };
  if (code <= 86) return { label: 'Snow showers', emoji: '🌨️' };
  return { label: 'Thunderstorm', emoji: '⛈️' };
}
