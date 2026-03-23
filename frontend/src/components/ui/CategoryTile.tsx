import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';

interface CategoryTileProps {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
}

export function CategoryTile({ icon: Icon, title, description, href }: CategoryTileProps) {
  return (
    <Link
      href={href}
      className="
        block bg-grey-surface rounded-card p-8 text-center
        border-2 border-transparent
        transition-all duration-300
        hover:scale-105 hover:border-red-primary
        cursor-pointer group no-underline
      "
    >
      <div className="flex justify-center mb-4">
        <div className="w-16 h-16 rounded-full bg-grey-border flex items-center justify-center group-hover:bg-red-primary transition-colors duration-300">
          <Icon className="w-8 h-8 text-white-primary" />
        </div>
      </div>
      <h3 className="text-2xl font-semibold text-white-primary mb-2 font-heading">
        {title}
      </h3>
      <p className="text-sm text-grey-muted">{description}</p>
    </Link>
  );
}
