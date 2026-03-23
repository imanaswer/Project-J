'use client';
import { useState, useMemo } from 'react';
import { SessionCard }     from '@/components/ui/SessionCard';
import { LocationBanner }  from '@/components/ui/LocationBanner';
import { useGeolocation }  from '@/hooks/useGeolocation';
import { attachDistances } from '@/lib/distance';
import { SESSIONS }        from '@/data';
import type { SportFilter, LevelFilter, SortOption } from '@/types';

export default function SessionsPage() {
  const geo = useGeolocation();

  const [sport, setSport] = useState<SportFilter>('All Sports');
  const [level, setLevel] = useState<LevelFilter>('All Levels');
  const [env,   setEnv]   = useState<'All' | 'Indoor' | 'Outdoor'>('All');
  const [sort,  setSort]  = useState<SortOption>('distance');

  const sessions = useMemo(() => {
    // Attach distances if we have coords
    const base = (geo.lat !== null && geo.lng !== null)
      ? attachDistances(SESSIONS, geo.lat, geo.lng)
      : SESSIONS;

    let list = [...base];

    // Filters
    if (sport !== 'All Sports') list = list.filter(s => s.sport === sport);
    if (level !== 'All Levels') list = list.filter(s => s.skillLevel === level);
    if (env   !== 'All')        list = list.filter(s => s.environment === env);

    // Sort
    if (sort === 'distance' && geo.permitted) {
      list.sort((a, b) => (a.distanceKm ?? Infinity) - (b.distanceKm ?? Infinity));
    } else if (sort === 'price-asc')  {
      list.sort((a, b) => a.priceNum - b.priceNum);
    } else if (sort === 'price-desc') {
      list.sort((a, b) => b.priceNum - a.priceNum);
    }

    return list;
  }, [geo.lat, geo.lng, geo.permitted, sport, level, env, sort]);

  return (
    <div className="min-h-screen bg-black-base">

      {/* Page header */}
      <div className="bg-grey-surface border-b border-grey-border px-20 py-12">
        <div className="max-content">
          <h1 className="text-[48px] font-bold text-white-primary font-heading mb-2">
            Sessions Near You
          </h1>
          <p className="text-grey-muted text-lg mb-6">
            Find the perfect coaching session for your sport and skill level.
          </p>
          {/* Location banner lives in the header */}
          <div className="max-w-xl">
            <LocationBanner
              loading={geo.loading}
              permitted={geo.permitted}
              error={geo.error}
              lat={geo.lat}
              onRequest={geo.request}
            />
          </div>
        </div>
      </div>

      {/* Sticky filter bar */}
      <div className="sticky top-20 z-40 bg-black-base/95 backdrop-blur border-b border-grey-border px-20 py-4">
        <div className="max-content flex items-center gap-3 flex-wrap">
          <span className="text-grey-muted text-sm font-medium">Filter:</span>

          <Select value={sport} onChange={e => setSport(e.target.value as SportFilter)}>
            {['All Sports','Basketball','Tennis','Soccer','Swimming','Running','Yoga','Boxing'].map(o =>
              <option key={o}>{o}</option>
            )}
          </Select>

          <Select value={level} onChange={e => setLevel(e.target.value as LevelFilter)}>
            {['All Levels','Beginner','Intermediate','Advanced','Pro'].map(o =>
              <option key={o}>{o}</option>
            )}
          </Select>

          <Select value={env} onChange={e => setEnv(e.target.value as typeof env)}>
            {['All','Indoor','Outdoor'].map(o => <option key={o}>{o}</option>)}
          </Select>

          {/* Sort */}
          <div className="ml-auto flex items-center gap-2">
            <span className="text-grey-muted text-sm">Sort:</span>
            <Select value={sort} onChange={e => setSort(e.target.value as SortOption)}>
              {geo.permitted && <option value="distance">Nearest first</option>}
              <option value="default">Default</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
            </Select>
          </div>

          <span className="text-grey-muted text-sm shrink-0">
            {sessions.length} session{sessions.length !== 1 ? 's' : ''}
          </span>
        </div>
      </div>

      {/* Grid */}
      <div className="px-20 py-12">
        <div className="max-content">
          {sessions.length > 0 ? (
            <div className="grid grid-cols-3 gap-6">
              {sessions.map(s => <SessionCard key={s.id} {...s} />)}
            </div>
          ) : (
            <div className="text-center py-24">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-white-primary text-xl font-semibold mb-2">No sessions found</h3>
              <p className="text-grey-muted">Try adjusting your filters.</p>
              <button
                onClick={() => { setSport('All Sports'); setLevel('All Levels'); setEnv('All'); }}
                className="mt-4 text-red-primary hover:text-red-hover text-sm font-medium transition-colors"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Select({ value, onChange, children }: {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  children: React.ReactNode;
}) {
  return (
    <select
      value={value}
      onChange={onChange}
      className="bg-grey-surface border-2 border-grey-border rounded-lg px-4 py-2 text-white-primary text-sm outline-none hover:border-red-primary focus:border-red-primary transition-colors cursor-pointer"
    >
      {children}
    </select>
  );
}
