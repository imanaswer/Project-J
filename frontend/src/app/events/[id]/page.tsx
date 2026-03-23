import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Calendar, MapPin, Users, Trophy, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { EVENTS } from '@/data';

interface Props { params: { id: string } }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const ev = EVENTS.find(e => e.id === params.id);
  return { title: ev?.title ?? 'Event' };
}

export default function EventDetailPage({ params }: Props) {
  const ev = EVENTS.find(e => e.id === params.id);
  if (!ev) notFound();

  return (
    <div className="min-h-screen bg-black-base">
      {/* Hero image */}
      <div className="relative h-[400px] w-full">
        <Image
          src={ev.image}
          alt={ev.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black-base via-black-base/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 px-20 pb-10">
          <div className="max-content">
            <Link href="/events" className="inline-flex items-center gap-2 text-grey-muted hover:text-white-primary transition-colors mb-4 text-sm no-underline">
              <ArrowLeft className="w-4 h-4" /> Back to Events
            </Link>
            <div className="flex items-center gap-2 mb-3">
              <Trophy className="w-5 h-5 text-red-primary" />
              <span className="text-red-primary font-semibold uppercase tracking-wide text-sm">{ev.category}</span>
            </div>
            <h1 className="text-[48px] font-bold text-white-primary font-heading leading-tight">{ev.title}</h1>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-20 py-12">
        <div className="max-content grid grid-cols-3 gap-10">

          {/* Main */}
          <div className="col-span-2 space-y-8">
            <div className="bg-grey-surface rounded-card p-8">
              <h2 className="text-2xl font-semibold text-white-primary font-heading mb-4">About this Event</h2>
              <p className="text-grey-muted text-base leading-relaxed">
                {ev.description ?? `Join us for the ${ev.title}, one of the most exciting ${ev.category.toLowerCase()} events of the season. Athletes from across the country will compete in this premier sporting event, showcasing their skills and determination.`}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Calendar, label: 'Date',         value: ev.date },
                { icon: MapPin,   label: 'Location',     value: ev.location ?? 'TBA' },
                { icon: Trophy,   label: 'Category',     value: ev.category },
                { icon: Users,    label: 'Participants',  value: ev.participants ? `${ev.participants.toLocaleString()} registered` : 'Open registration' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="bg-grey-surface rounded-card p-5 flex items-start gap-4">
                  <div className="w-10 h-10 bg-red-primary/10 rounded-lg flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-red-primary" />
                  </div>
                  <div>
                    <div className="text-grey-muted text-xs uppercase tracking-wide font-semibold mb-1">{label}</div>
                    <div className="text-white-primary font-medium">{value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div>
            <div className="bg-grey-surface rounded-card p-6 sticky top-28 space-y-5">
              <div className="text-center py-4 border-b border-grey-border">
                <div className="text-red-primary text-5xl font-bold font-heading">{ev.daysAway}</div>
                <div className="text-grey-muted text-sm mt-1">days until event</div>
                {/* progress */}
                <div className="mt-4 bg-grey-border rounded-full h-2">
                  <div
                    className="bg-red-primary h-2 rounded-full"
                    style={{ width: `${Math.max(4, 100 - (ev.daysAway / 120) * 100)}%` }}
                  />
                </div>
              </div>
              <Link href="/signin" className="block">
                <Button variant="primary" className="w-full px-6 py-3">
                  Register for this Event
                </Button>
              </Link>
              <Button variant="secondary" className="w-full px-6 py-3">
                Add to Calendar
              </Button>
              {ev.participants && (
                <p className="text-center text-grey-muted text-xs">
                  {ev.participants.toLocaleString()} athletes already registered
                </p>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
