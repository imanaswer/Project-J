import type { Metadata } from 'next';
import { EventCard } from '@/components/ui/EventCard';
import { EVENTS } from '@/data';

export const metadata: Metadata = {
  title: 'Events',
  description: 'Upcoming tournaments, marathons and championships.',
};

export default function EventsPage() {
  return (
    <div className="min-h-screen bg-black-base">
      <div className="bg-grey-surface border-b border-grey-border px-20 py-12">
        <div className="max-content">
          <h1 className="text-[48px] font-bold text-white-primary font-heading mb-2">
            Upcoming Events
          </h1>
          <p className="text-grey-muted text-lg">
            Compete in curated tournaments, marathons and championships.
          </p>
        </div>
      </div>

      <div className="px-20 py-12">
        <div className="max-content grid grid-cols-4 gap-6">
          {EVENTS.map(e => <EventCard key={e.id} {...e} />)}
        </div>
      </div>
    </div>
  );
}
