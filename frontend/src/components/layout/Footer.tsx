import Link from 'next/link';
import { Dumbbell, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const COLS = [
  {
    title: 'Sports',
    links: ['Basketball', 'Tennis', 'Soccer', 'Swimming', 'Running'],
  },
  {
    title: 'Cities',
    links: ['New York', 'Los Angeles', 'Chicago', 'Boston', 'Miami'],
  },
  {
    title: 'Company',
    links: ['About Us', 'Become a Coach', 'Contact', 'Privacy Policy', 'Terms of Service'],
  },
];

const SOCIALS = [
  { Icon: Facebook,  label: 'Facebook'  },
  { Icon: Twitter,   label: 'Twitter'   },
  { Icon: Instagram, label: 'Instagram' },
  { Icon: Linkedin,  label: 'LinkedIn'  },
];

export function Footer() {
  return (
    <footer className="bg-grey-surface border-t border-grey-border py-12 px-20">
      <div className="max-content">
        <div className="grid grid-cols-4 gap-12 mb-8">
          {COLS.map(col => (
            <div key={col.title}>
              <h4 className="text-white-primary font-semibold mb-4 font-heading">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map(link => (
                  <li key={link}>
                    <Link href="#" className="text-grey-muted hover:text-red-primary transition-colors no-underline text-sm">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="text-white-primary font-semibold mb-4 font-heading">Follow Us</h4>
            <div className="flex gap-3">
              {SOCIALS.map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-10 h-10 bg-grey-border rounded-lg flex items-center justify-center hover:bg-red-primary transition-colors"
                >
                  <Icon className="w-5 h-5 text-white-primary" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-grey-border pt-8 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 no-underline">
            <div className="w-8 h-8 bg-red-primary rounded-lg flex items-center justify-center">
              <Dumbbell className="w-4 h-4 text-white-primary" />
            </div>
            <span className="text-white-primary font-bold font-heading">GameOn</span>
          </Link>
          <p className="text-grey-muted text-sm">
            © 2026 GameOn. All rights reserved. Designed for athletes, by athletes.
          </p>
        </div>
      </div>
    </footer>
  );
}
