'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';
import { Alert, AlertCategory, AlertSeverity, WeatherData } from '@/lib/types';
import AlertCard from './AlertCard';
import { describeWeatherCode } from '@/lib/weather';

const DublinMap = dynamic(() => import('./DublinMap'), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full bg-gray-800 animate-pulse flex items-center justify-center text-gray-500 text-sm">
      Loading map…
    </div>
  ),
});

// Severity ranking for "worst in group"
const SEVERITY_RANK: Record<AlertSeverity, number> = { critical: 3, warning: 2, info: 1 };

const SEVERITY_TILE_STYLE: Record<AlertSeverity, string> = {
  critical: 'border-red-500/60 bg-red-500/10',
  warning: 'border-amber-400/60 bg-amber-400/10',
  info: 'border-white/10 bg-gray-800',
};

const SEVERITY_BADGE: Record<AlertSeverity, string> = {
  critical: 'bg-red-500 text-white',
  warning: 'bg-amber-400 text-black',
  info: 'bg-blue-400 text-white',
};

const CATEGORY_TILES: { label: string; category: AlertCategory; icon: string }[] = [
  { label: 'Traffic', category: 'traffic', icon: '🚗' },
  { label: 'Events', category: 'event', icon: '📅' },
  { label: 'Emergency', category: 'emergency', icon: '🚨' },
  { label: 'Weather Alerts', category: 'weather', icon: '🌦️' },
];

function worstSeverity(alerts: Alert[]): AlertSeverity {
  return alerts.reduce<AlertSeverity>(
    (best, a) => (SEVERITY_RANK[a.severity] > SEVERITY_RANK[best] ? a.severity : best),
    'info'
  );
}

function timeAgo(iso: string): string {
  const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  return `${Math.floor(diff / 3600)}h ago`;
}

interface Props {
  alerts: Alert[];
  weather: WeatherData | null;
}

export default function Dashboard({ alerts, weather }: Props) {
  const [detail, setDetail] = useState<AlertCategory | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  const detailAlerts = detail ? alerts.filter((a) => a.category === detail) : [];
  const wx = weather ? describeWeatherCode(weather.weatherCode) : null;

  return (
    <div className="flex h-screen bg-gray-950 text-white overflow-hidden">
      {/* ── Left: Tiles or Detail ── */}
      <div className="w-1/2 flex flex-col overflow-hidden bg-gray-900">

        {/* Logo */}
        <div className="shrink-0 px-5 pt-5 pb-3">
          <h1 className="text-2xl font-bold tracking-tight text-white">Dublin Monitor</h1>
          <p className="text-xs text-gray-400 mt-0.5">Live city alerts &amp; events</p>
        </div>

        {detail === null ? (
          /* ── Grid view ── */
          <div className="flex-1 overflow-y-auto px-3 pb-3 space-y-3">

            {/* Weather tile */}
            {weather && wx ? (
              <div className="rounded-xl bg-gradient-to-br from-blue-900/60 to-gray-800 border border-white/10 p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-5xl">{wx.emoji}</span>
                  <div>
                    <div className="text-3xl font-bold">{weather.temperature}°C</div>
                    <div className="text-sm text-gray-300">{wx.label}</div>
                  </div>
                </div>
                <div className="text-right text-sm text-gray-400 space-y-1">
                  <div>Feels like <span className="text-white font-medium">{weather.apparentTemperature}°C</span></div>
                  <div>💧 <span className="text-white font-medium">{weather.humidity}%</span> humidity</div>
                  <div>💨 <span className="text-white font-medium">{weather.windSpeed} km/h</span></div>
                  {weather.precipitation > 0 && (
                    <div>🌧️ <span className="text-white font-medium">{weather.precipitation} mm</span></div>
                  )}
                </div>
              </div>
            ) : (
              <div className="rounded-xl bg-gray-800 border border-white/10 p-4 text-sm text-gray-500">
                Weather unavailable
              </div>
            )}

            {/* Category tiles — 2-column grid */}
            <div className="grid grid-cols-2 gap-3">
              {CATEGORY_TILES.map(({ label, category, icon }) => {
                const group = alerts.filter((a) => a.category === category);
                const worst = worstSeverity(group);
                const latest = group[0];
                return (
                  <button
                    key={category}
                    onClick={() => { setDetail(category); setActiveId(null); }}
                    className={`text-left rounded-xl border p-4 transition-all hover:brightness-125 flex flex-col gap-2 ${SEVERITY_TILE_STYLE[worst]}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{icon}</span>
                        <span className="font-semibold text-sm">{label}</span>
                      </div>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${SEVERITY_BADGE[worst]}`}>
                        {group.length}
                      </span>
                    </div>
                    {latest ? (
                      <>
                        <p className="text-sm text-white font-medium leading-snug line-clamp-1">
                          {latest.title}
                        </p>
                        <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
                          {latest.description}
                        </p>
                        <p className="text-xs text-gray-500">{latest.area} · {timeAgo(latest.publishedAt)}</p>
                      </>
                    ) : (
                      <p className="text-xs text-gray-500 mt-1">No active alerts</p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          /* ── Detail view ── */
          <div className="flex flex-col flex-1 overflow-hidden">
            <div className="shrink-0 flex items-center gap-3 px-3 py-3 border-b border-white/10">
              <button
                onClick={() => { setDetail(null); setActiveId(null); }}
                className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-1"
              >
                ← Back
              </button>
              <span className="font-semibold text-sm">
                {CATEGORY_TILES.find((t) => t.category === detail)?.icon}{' '}
                {CATEGORY_TILES.find((t) => t.category === detail)?.label}
              </span>
              <span className="ml-auto text-xs text-gray-500">{detailAlerts.length} alert{detailAlerts.length !== 1 ? 's' : ''}</span>
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {detailAlerts.length === 0 ? (
                <p className="text-gray-500 text-sm text-center mt-10">No active alerts.</p>
              ) : (
                detailAlerts.map((alert) => (
                  <AlertCard
                    key={alert.id}
                    alert={alert}
                    active={activeId === alert.id}
                    onClick={() => setActiveId((prev) => (prev === alert.id ? null : alert.id))}
                  />
                ))
              )}
            </div>
          </div>
        )}
      </div>

      {/* ── Right: Map ── */}
      <div className="w-1/2 shrink-0 relative">
        <DublinMap
          alerts={detail ? detailAlerts : alerts}
          activeId={activeId}
          onAlertClick={(id) => setActiveId((prev) => (prev === id ? null : id))}
        />
      </div>
    </div>
  );
}
