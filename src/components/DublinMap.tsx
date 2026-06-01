'use client';

import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Alert, AlertSeverity } from '@/lib/types';

const SEVERITY_COLOR: Record<AlertSeverity, string> = {
  critical: '#ef4444',
  warning: '#f59e0b',
  info: '#60a5fa',
};

interface Props {
  alerts: Alert[];
  activeId?: string | null;
  onAlertClick?: (id: string) => void;
}

export default function DublinMap({ alerts, activeId, onAlertClick }: Props) {
  const pinned = alerts.filter((a) => a.location);

  return (
    <MapContainer
      center={[53.3498, -6.2603]}
      zoom={13}
      className="h-full w-full"
      scrollWheelZoom
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {pinned.map((alert) => (
        <CircleMarker
          key={alert.id}
          center={[alert.location!.lat, alert.location!.lng]}
          radius={activeId === alert.id ? 16 : 11}
          pathOptions={{
            color: SEVERITY_COLOR[alert.severity],
            fillColor: SEVERITY_COLOR[alert.severity],
            fillOpacity: 0.85,
            weight: activeId === alert.id ? 3 : 2,
          }}
          eventHandlers={{ click: () => onAlertClick?.(alert.id) }}
        >
          <Popup>
            <div className="text-sm">
              <p className="font-semibold">{alert.title}</p>
              <p className="text-gray-600 mt-1">{alert.description}</p>
              <p className="text-gray-400 text-xs mt-1">{alert.area}</p>
            </div>
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
