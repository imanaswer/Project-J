'use client';
import { useMemo } from 'react';
import Link from 'next/link';
import { Navigation } from 'lucide-react';
import { SessionCard }    from '@/components/ui/SessionCard';
import { LocationBanner } from '@/components/ui/LocationBanner';
import { useGeolocation } from '@/hooks/useGeolocation';
import { attachDistances } from '@/lib/distance';
import { SESSIONS } from '@/data';

export function NearbySessionsSection() {
  const geo = useGeolocation();

  const sessions = useMemo(() => {
    if (geo.lat === null || geo.lng === null) {
      // No location yet — show default order
      return SESSIONS.slice(0, 6);
    }
    // Attach distances + sort nearest first + take top 6
    return attachDistances(SESSIONS, geo.lat, geo.lng)
      .sort((a, b) => (a.distanceKm ?? Infinity) - (b.distanceKm ?? Infinity))
      .slice(0, 6);
  }, [geo.lat, geo.lng]);

  return (
    <section className="py-16 px-20">
      <div className="max-content">

        {/* Header row */}
        <div className="flex items-start justify-between mb-6 gap-4 flex-wrap">
          <div>
            <h2 className="text-[36px] font-semibold text-white-primary font-heading flex items-center gap-3">
              Sessions Near You
              {geo.permitted && geo.lat !== null && (
                <span className="flex items-center gap-1.5 text-sm font-normal text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full">
                  <Navigation className="w-3.5 h-3.5" />
                  Sorted by distance
                </span>
              )}
            </h2>
            {geo.permitted && geo.lat !== null && (
              <p className="text-grey-muted text-sm mt-1">
                Showing the 6 closest sessions to your current location
              </p>
            )}
          </div>
          <Link href="/sessions" className="text-red-primary hover:text-red-hover text-sm font-medium transition-colors shrink-0 mt-2">
            View all sessions →
          </Link>
        </div>

        {/* Location banner — only shown when not yet permitted */}
        {!geo.permitted && !geo.loading && (
          <div className="mb-6">
            <LocationBanner
              loading={geo.loading}
              permitted={geo.permitted}
              error={geo.error}
              lat={geo.lat}
              onRequest={geo.request}
            />
          </div>
        )}

        {/* Loading shimmer */}
        {geo.loading && !geo.permitted && (
          <div className="mb-6">
            <LocationBanner loading permitted={false} error={null} lat={null} onRequest={() => {}} />
          </div>
        )}

        {/* Cards grid */}
        <div className="grid grid-cols-3 gap-6">
          {sessions.map(s => <SessionCard key={s.id} {...s} />)}
        </div>

      </div>
    </section>
  );
}
