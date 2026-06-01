import { WeatherData } from '@/lib/types';
import { describeWeatherCode } from '@/lib/weather';

interface Props {
  weather: WeatherData | null;
}

export default function WeatherWidget({ weather }: Props) {
  if (!weather) {
    return (
      <div className="flex items-center gap-2 text-sm text-gray-400">
        Weather unavailable
      </div>
    );
  }

  const { label, emoji } = describeWeatherCode(weather.weatherCode);

  return (
    <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm">
      <span className="text-3xl">{emoji}</span>
      <div>
        <div className="font-semibold text-white text-lg">
          {weather.temperature}°C
          <span className="ml-2 text-sm font-normal text-gray-400">
            feels like {weather.apparentTemperature}°C
          </span>
        </div>
        <div className="text-gray-400">{label}</div>
      </div>
      <div className="hidden sm:flex flex-col gap-0.5 text-gray-400 border-l border-white/10 pl-4">
        <span>💧 {weather.humidity}% humidity</span>
        <span>💨 {weather.windSpeed} km/h wind</span>
        {weather.precipitation > 0 && (
          <span>🌧️ {weather.precipitation} mm</span>
        )}
      </div>
    </div>
  );
}
