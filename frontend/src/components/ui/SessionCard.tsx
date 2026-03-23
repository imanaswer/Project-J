'use client';
import { useState } from 'react';
import Image from 'next/image';
import { MapPin, Clock, User, Shield, Navigation } from 'lucide-react';
import { Button } from './Button';
import { BookingModal } from '@/components/modals/BookingModal';
import { formatDistance } from '@/lib/distance';
import type { Session } from '@/types';

export function SessionCard(session: Session) {
  const [open, setOpen] = useState(false);
  const hasDistance = session.distanceKm !== undefined;

  return (
    <>
      <div className="
        bg-grey-surface rounded-card p-4
        border-2 border-transparent
        transition-all duration-300
        hover:shadow-[0_25px_50px_rgba(177,18,38,0.2)]
        hover:-translate-y-2
        hover:border-red-primary
        group cursor-pointer
      ">
        {/* Image */}
        <div className="relative w-full h-48 rounded-xl overflow-hidden mb-4">
          <Image
            src={session.image}
            alt={session.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, 33vw"
          />

          {/* Distance badge — top left */}
          {hasDistance && (
            <div className="absolute top-2 left-2 flex items-center gap-1 bg-black-base/80 backdrop-blur-sm text-white-primary px-2 py-1 rounded-full text-xs font-semibold">
              <Navigation className="w-3 h-3 text-red-primary" />
              {formatDistance(session.distanceKm!)}
            </div>
          )}

          {/* Verified badge — top right */}
          {session.verified && (
            <div className="absolute top-2 right-2 bg-emerald-500 text-white px-2 py-1 rounded-full flex items-center gap-1 text-xs font-medium">
              <Shield className="w-3 h-3" />
              Verified
            </div>
          )}
        </div>

        {/* Content */}
        <div className="space-y-3">
          <h3 className="text-2xl font-semibold text-white-primary font-heading leading-tight">
            {session.title}
          </h3>

          <div className="space-y-2 text-sm text-grey-muted">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 shrink-0" />
              {session.location}
              {hasDistance && (
                <span className="ml-auto text-xs text-red-primary font-semibold shrink-0">
                  {formatDistance(session.distanceKm!)} away
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 shrink-0" />
              {session.time}
            </div>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 shrink-0" />
              {session.coach}
            </div>
          </div>

          {/* Tags */}
          <div className="flex gap-2 flex-wrap">
            <span className="bg-grey-border text-white-primary px-3 py-1 rounded-full text-xs">{session.skillLevel}</span>
            <span className="bg-grey-border text-white-primary px-3 py-1 rounded-full text-xs">{session.environment}</span>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-2 border-t border-grey-border">
            <span className="text-white-primary font-semibold text-xl">{session.price}</span>
            <Button variant="primary" size="sm" className="px-4 py-2 text-sm" onClick={() => setOpen(true)}>
              Book Now
            </Button>
          </div>
        </div>
      </div>

      <BookingModal session={session} open={open} onClose={() => setOpen(false)} />
    </>
  );
}
