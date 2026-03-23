import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: {
    default: 'GameOn — Find Your Game. Train. Compete.',
    template: '%s | GameOn',
  },
  description: 'Connect with expert coaches, join practice sessions, and compete in curated events. Your sports journey starts here.',
  keywords: ['sports', 'coaching', 'training', 'events', 'fitness'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
