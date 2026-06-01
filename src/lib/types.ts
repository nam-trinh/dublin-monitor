export type AlertSeverity = 'info' | 'warning' | 'critical';
export type AlertCategory = 'weather' | 'traffic' | 'event' | 'emergency';

export interface Alert {
  id: string;
  title: string;
  description: string;
  category: AlertCategory;
  severity: AlertSeverity;
  location?: { lat: number; lng: number };
  area: string;
  publishedAt: string;
}

export interface WeatherData {
  temperature: number;
  apparentTemperature: number;
  humidity: number;
  windSpeed: number;
  weatherCode: number;
  precipitation: number;
}
