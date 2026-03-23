import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Star, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn about the GameOn platform and our mission.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-black-base">
      {/* Hero */}
      <div className="bg-grey-surface border-b border-grey-border px-20 py-16">
        <div className="max-content grid grid-cols-2 gap-16 items-center">
          <div>
            <h1 className="text-[56px] font-bold text-white-primary font-heading leading-tight mb-6">
              Built for Athletes,<br />
              <span className="text-red-primary">by Athletes.</span>
            </h1>
            <p className="text-grey-muted text-lg leading-relaxed">
              GameOn connects athletes with world-class coaches and competitive events.
              We believe every athlete deserves access to expert guidance and a supportive
              community — regardless of location or budget.
            </p>
          </div>
          <div className="relative h-80 rounded-card overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800"
              alt="Athletes training"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="px-20 py-16">
        <div className="max-content">
          <div className="bg-grey-surface rounded-card p-12">
            <h2 className="text-[36px] font-semibold text-white-primary mb-12 text-center font-heading">
              Trusted by Athletes Everywhere
            </h2>
            <div className="grid grid-cols-3 gap-12 text-center mb-12">
              {[
                { num: '10,000+', label: 'Active Players' },
                { num: '500+',    label: 'Training Sessions' },
                { num: '50+',     label: 'Expert Coaches' },
              ].map(({ num, label }) => (
                <div key={label}>
                  <div className="text-red-primary text-5xl font-bold mb-2">{num}</div>
                  <div className="text-grey-muted text-lg">{label}</div>
                </div>
              ))}
            </div>
            {/* Testimonials */}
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
      </div>

      {/* Values */}
      <div className="px-20 py-16 bg-grey-surface/30">
        <div className="max-content">
          <h2 className="text-[36px] font-semibold text-white-primary mb-10 text-center font-heading">Our Values</h2>
          <div className="grid grid-cols-3 gap-6">
            {[
              { title: 'Quality First',     desc: 'Every coach and session is vetted by our team before appearing on the platform.' },
              { title: 'Community Driven',  desc: 'We build tools that connect athletes, coaches and fans into a thriving community.' },
              { title: 'Accessible Sport',  desc: 'We believe great coaching should be available to everyone, everywhere.' },
            ].map(({ title, desc }) => (
              <div key={title} className="bg-grey-surface rounded-card p-8">
                <CheckCircle className="w-10 h-10 text-red-primary mb-4" />
                <h3 className="text-xl font-semibold text-white-primary font-heading mb-2">{title}</h3>
                <p className="text-grey-muted text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="px-20 py-24">
        <div className="max-content">
          <div className="bg-gradient-to-r from-red-primary to-red-hover rounded-card p-16 text-center">
            <h2 className="text-[48px] font-bold text-white-primary mb-4 font-heading">Ready to Start?</h2>
            <p className="text-white-primary opacity-90 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of athletes achieving their goals with GameOn.
            </p>
            <Link href="/signin">
              <Button variant="white" size="lg">Create Free Account</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
