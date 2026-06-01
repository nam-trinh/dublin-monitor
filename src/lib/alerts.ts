import { Alert } from './types';

export const MOCK_ALERTS: Alert[] = [
  {
    id: '1',
    title: "Road Closure — O'Connell Street",
    description:
      "Northbound lanes closed due to St. Patrick's Festival parade. Diversions via Parnell Street.",
    category: 'traffic',
    severity: 'warning',
    location: { lat: 53.3498, lng: -6.2603 },
    area: 'Dublin 1',
    publishedAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    title: 'Status Yellow Rain Warning',
    description:
      'Met Éireann has issued a Status Yellow rain warning for Dublin. Expect 20–30mm over 12 hours.',
    category: 'weather',
    severity: 'warning',
    location: { lat: 53.3382, lng: -6.2591 },
    area: 'Greater Dublin',
    publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '3',
    title: 'Phoenix Park — Ironman Event',
    description:
      'Ironman Triathlon in Phoenix Park. Main road through the park closed until 18:00.',
    category: 'event',
    severity: 'info',
    location: { lat: 53.3562, lng: -6.3304 },
    area: 'Dublin 8',
    publishedAt: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
  },
  {
    id: '4',
    title: 'Water Supply Disruption — Rathmines',
    description:
      'Irish Water reports low pressure in Rathmines due to emergency maintenance on the main supply pipe.',
    category: 'emergency',
    severity: 'critical',
    location: { lat: 53.3244, lng: -6.2651 },
    area: 'Dublin 6',
    publishedAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
  },
  {
    id: '5',
    title: 'Dublin Port — HGV Delays',
    description:
      'Significant delays for HGV traffic due to increased customs checks. Allow extra time.',
    category: 'traffic',
    severity: 'info',
    location: { lat: 53.3477, lng: -6.2241 },
    area: 'Dublin 3',
    publishedAt: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
  },
  {
    id: '6',
    title: 'Grafton Street — Street Performance',
    description:
      'Large outdoor performance event on Grafton Street 14:00–20:00. Pedestrian congestion expected.',
    category: 'event',
    severity: 'info',
    location: { lat: 53.3394, lng: -6.2598 },
    area: 'Dublin 2',
    publishedAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
  },
];
