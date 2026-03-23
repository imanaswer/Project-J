import Link from 'next/link';
import Image from 'next/image';
import {
  GraduationCap, Users, Trophy, Target,
  CheckCircle, Star, ArrowRight,
} from 'lucide-react';
import { Button }        from '@/components/ui/Button';
import { SearchBar }     from '@/components/ui/SearchBar';
import { CategoryTile }  from '@/components/ui/CategoryTile';
import { EventCard }     from '@/components/ui/EventCard';
import { NearbySessionsSection } from '@/components/sections/NearbySessionsSection';
import { EVENTS }        from '@/data';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black-base font-sans">

      {/* ── HERO ── */}
      <section className="pt-16 pb-16 px-20">
        <div className="max-content">
          <div className="grid grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h1 className="text-[56px] font-bold text-white-primary leading-tight tracking-tight font-heading">
                Find Your Game.<br />
                Train. Compete.
              </h1>
              <p className="text-grey-muted text-lg">
                Connect with expert coaches, join practice sessions, and compete in curated events.
                Your sports journey starts here.
              </p>
              <SearchBar />
              <div className="flex gap-4">
                <Link href="/sessions">
                  <Button variant="primary" className="px-8 py-3">Explore Sessions</Button>
                </Link>
                <Link href="/events">
                  <Button variant="secondary" className="px-8 py-3">View Events</Button>
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-card overflow-hidden shadow-2xl shadow-red-primary/30">
                <Image
                  src="https://images.unsplash.com/photo-1646613798518-d87b000104bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080"
                  alt="Athlete running"
                  width={1080} height={600}
                  className="w-full h-[600px] object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── QUICK ACTIONS ── */}
      <section id="explore" className="py-16 px-20 bg-grey-surface/30">
        <div className="max-content">
          <h2 className="text-[36px] font-semibold text-white-primary mb-12 text-center font-heading">
            What are you looking for?
          </h2>
          <div className="grid grid-cols-4 gap-6">
            <CategoryTile icon={GraduationCap} title="Coaching"    description="Learn from expert coaches" href="/sessions?type=coaching"  />
            <CategoryTile icon={Users}         title="Practice"    description="Join group sessions"        href="/sessions?type=practice"  />
            <CategoryTile icon={Trophy}        title="Tournaments" description="Compete and win"            href="/events?type=tournament"  />
            <CategoryTile icon={Target}        title="Marathons"   description="Challenge yourself"         href="/events?type=marathon"    />
          </div>
        </div>
      </section>

      {/* ── SESSIONS NEAR YOU — client component handles geolocation ── */}
      <NearbySessionsSection />

      {/* ── EVENTS ── */}
      <section id="events" className="py-16 px-20 bg-grey-surface/30">
        <div className="max-content">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-[36px] font-semibold text-white-primary font-heading">
              Upcoming Events
            </h2>
            <Link href="/events" className="text-red-primary hover:text-red-hover text-sm font-medium transition-colors">
              View all events →
            </Link>
          </div>
          <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
            {EVENTS.map(e => <EventCard key={e.id} {...e} />)}
          </div>
        </div>
      </section>

      {/* ── TRUST / STATS ── */}
      <section className="py-16 px-20">
        <div className="max-content">
          <div className="bg-grey-surface rounded-card p-12">
            <h2 className="text-[36px] font-semibold text-white-primary mb-12 text-center font-heading">
              Trusted by Athletes Everywhere
            </h2>
            <div className="grid grid-cols-3 gap-12 text-center mb-12">
              {[
                { num: '10,000+', label: 'Active Players'    },
                { num: '500+',    label: 'Training Sessions' },
                { num: '50+',     label: 'Expert Coaches'    },
              ].map(({ num, label }) => (
                <div key={label}>
                  <div className="text-red-primary text-5xl font-bold mb-2">{num}</div>
                  <div className="text-grey-muted text-lg">{label}</div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-6">
              {[
                { text: 'GameOn completely transformed my training routine. The coaches are top-notch and the community is amazing!', author: 'Sarah M., Basketball Player' },
                { text: 'Found the perfect training program that fits my schedule. The platform is easy to use and very professional.', author: 'James T., Marathon Runner' },
              ].map(({ text, author }) => (
                <div key={author} className="bg-black-base rounded-lg p-6">
                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-red-primary text-red-primary" />
                    ))}
                  </div>
                  <p className="text-white-primary mb-4">&ldquo;{text}&rdquo;</p>
                  <div className="text-grey-muted text-sm">— {author}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CURATION ── */}
      <section className="py-16 px-20 bg-grey-surface/30">
        <div className="max-content text-center">
          <div className="max-w-3xl mx-auto">
            <CheckCircle className="w-16 h-16 text-red-primary mx-auto mb-6" />
            <h2 className="text-[36px] font-semibold text-white-primary mb-4 font-heading">
              Carefully Curated Events &amp; Coaching Programs
            </h2>
            <p className="text-grey-muted text-lg mb-8">
              Every session and event on our platform is vetted by our team to ensure quality,
              safety, and the best experience for our community.
            </p>
            <Link href="/sessions">
              <Button variant="primary" className="px-8 py-3">
                Explore All Programs
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section id="about" className="py-24 px-20">
        <div className="max-content">
          <div className="bg-gradient-to-r from-red-primary to-red-hover rounded-card p-16 text-center">
            <h2 className="text-[48px] font-bold text-white-primary mb-4 font-heading">
              Start Playing Today
            </h2>
            <p className="text-white-primary text-lg mb-8 max-w-2xl mx-auto opacity-90">
              Join thousands of athletes who are training smarter, competing harder,
              and achieving their goals with GameOn.
            </p>
            <Link href="/signin">
              <Button variant="white" size="lg">Sign Up Now</Button>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
