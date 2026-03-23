'use client';
import { Navigation, MapPin, AlertCircle, Loader2, X } from 'lucide-react';
import { useState } from 'react';

interface LocationBannerProps {
  loading:   boolean;
  permitted: boolean;
  error:     string | null;
  lat:       number | null;
  onRequest: () => void;
}

export function LocationBanner({ loading, permitted, error, lat, onRequest }: LocationBannerProps) {
  const [dismissed, setDismissed] = useState(false);

  // Already have location — show a slim green confirmation strip
  if (permitted && lat !== null) {
    if (dismissed) return null;
    return (
      <div className="flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl px-4 py-3 text-sm">
        <Navigation className="w-4 h-4 text-emerald-400 shrink-0" />
        <span className="text-emerald-400 font-medium">Using your location — sessions sorted by distance</span>
        <button
          onClick={() => setDismissed(true)}
          className="ml-auto text-emerald-400/60 hover:text-emerald-400 transition-colors"
          aria-label="Dismiss"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    );
  }

  // Loading
  if (loading) {
    return (
      <div className="flex items-center gap-3 bg-grey-surface border border-grey-border rounded-xl px-4 py-3 text-sm">
        <Loader2 className="w-4 h-4 text-grey-muted animate-spin shrink-0" />
        <span className="text-grey-muted">Detecting your location…</span>
      </div>
    );
  }

  // Error / denied
  if (error) {
    return (
      <div className="flex items-center gap-3 bg-red-primary/10 border border-red-primary/30 rounded-xl px-4 py-3 text-sm flex-wrap">
        <AlertCircle className="w-4 h-4 text-red-primary shrink-0" />
        <span className="text-grey-muted flex-1">{error}</span>
        <button
          onClick={onRequest}
          className="text-red-primary font-semibold hover:text-red-hover transition-colors shrink-0"
        >
          Try again
        </button>
      </div>
    );
  }

  // Not yet requested (shouldn't normally show — hook auto-requests)
  return (
    <button
      onClick={onRequest}
      className="
        w-full flex items-center gap-3
        bg-grey-surface border-2 border-dashed border-grey-border
        hover:border-red-primary
        rounded-xl px-4 py-3 text-sm
        transition-colors group
      "
    >
      <MapPin className="w-4 h-4 text-grey-muted group-hover:text-red-primary transition-colors shrink-0" />
      <span className="text-grey-muted group-hover:text-white-primary transition-colors">
        Enable location to see sessions sorted by distance
      </span>
      <span className="ml-auto text-red-primary font-semibold text-xs">Enable →</span>
    </button>
  );
}
