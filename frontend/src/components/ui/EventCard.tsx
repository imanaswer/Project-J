import Image from 'next/image';
import Link from 'next/link';
import { Calendar, Trophy } from 'lucide-react';
import type { GameEvent } from '@/types';

export function EventCard(event: GameEvent) {
  return (
    <div className="
      bg-grey-surface rounded-card overflow-hidden min-w-[320px]
      border-2 border-transparent
      transition-all duration-300
      hover:shadow-[0_25px_50px_rgba(177,18,38,0.2)]
      hover:-translate-y-1
      hover:border-red-primary
    ">
      <div className="relative h-48">
        <Image
          src={event.image}
          alt={event.title}
          fill
          className="object-cover"
          sizes="320px"
        />
        <div className="absolute top-3 left-3 bg-red-primary text-white px-3 py-1 rounded-lg flex items-center gap-2 text-sm font-medium">
          <Calendar className="w-4 h-4" />
          {event.date}
        </div>
      </div>

      <div className="p-4 space-y-3">
        <div className="flex items-center gap-2">
          <Trophy className="w-4 h-4 text-red-primary" />
          <span className="text-grey-muted text-xs font-medium uppercase tracking-wide">{event.category}</span>
        </div>

        <h3 className="text-xl font-semibold text-white-primary font-heading leading-snug">
          {event.title}
        </h3>

        <div className="flex items-center justify-between pt-2 border-t border-grey-border">
          <span className="text-grey-muted text-sm">{event.countdown}</span>
          <Link
            href={`/events/${event.id}`}
            className="text-red-primary font-medium text-sm hover:text-red-hover transition-colors inline-flex items-center gap-1 group"
          >
            View Details
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
