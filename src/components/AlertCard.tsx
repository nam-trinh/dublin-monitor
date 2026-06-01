import { Alert, AlertCategory, AlertSeverity } from '@/lib/types';

const SEVERITY_STYLES: Record<AlertSeverity, string> = {
  critical: 'border-red-500 bg-red-500/10',
  warning: 'border-amber-400 bg-amber-400/10',
  info: 'border-blue-400 bg-blue-400/10',
};

const SEVERITY_BADGE: Record<AlertSeverity, string> = {
  critical: 'bg-red-500 text-white',
  warning: 'bg-amber-400 text-black',
  info: 'bg-blue-400 text-white',
};

const CATEGORY_ICON: Record<AlertCategory, string> = {
  weather: '🌦️',
  traffic: '🚗',
  event: '📅',
  emergency: '🚨',
};

function timeAgo(iso: string): string {
  const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  return `${Math.floor(diff / 3600)}h ago`;
}

interface Props {
  alert: Alert;
  active?: boolean;
  onClick?: () => void;
}

export default function AlertCard({ alert, active, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left border rounded-xl p-3 transition-all ${SEVERITY_STYLES[alert.severity]} ${active ? 'ring-2 ring-white/30' : 'hover:brightness-110'}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-base">{CATEGORY_ICON[alert.category]}</span>
          <span className="font-semibold text-white text-sm leading-snug">
            {alert.title}
          </span>
        </div>
        <span
          className={`shrink-0 text-xs font-bold uppercase px-2 py-0.5 rounded-full ${SEVERITY_BADGE[alert.severity]}`}
        >
          {alert.severity}
        </span>
      </div>
      <p className="mt-1 text-xs text-gray-300 line-clamp-2">
        {alert.description}
      </p>
      <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
        <span>{alert.area}</span>
        <span>·</span>
        <span>{timeAgo(alert.publishedAt)}</span>
      </div>
    </button>
  );
}
