import { MOCK_ALERTS } from '@/lib/alerts';
import { fetchDublinWeather } from '@/lib/weather';
import Dashboard from '@/components/Dashboard';

export const revalidate = 300;

export default async function Page() {
  const weather = await fetchDublinWeather();
  return <Dashboard alerts={MOCK_ALERTS} weather={weather} />;
}
