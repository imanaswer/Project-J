'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Dumbbell } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { href: '/sessions', label: 'Explore' },
  { href: '/events',   label: 'Events'  },
  { href: '/about',    label: 'About'   },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black-base/95 backdrop-blur-md border-b border-grey-border">
      <div className="max-content px-20">
        <div className="h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 no-underline group">
            <div className="w-10 h-10 bg-red-primary rounded-lg flex items-center justify-center transition-transform group-hover:scale-105">
              <Dumbbell className="w-6 h-6 text-white-primary" />
            </div>
            <span className="text-white-primary font-bold text-xl font-heading">GameOn</span>
          </Link>

          {/* Nav links */}
          <div className="flex items-center gap-8">
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  'font-medium transition-colors duration-200 no-underline text-base',
                  pathname === href || pathname.startsWith(href)
                    ? 'text-red-primary'
                    : 'text-white-primary hover:text-red-primary'
                )}
              >
                {label}
              </Link>
            ))}
            <Link href="/signin">
              <Button variant="secondary" className="px-6 py-2">Sign In</Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
