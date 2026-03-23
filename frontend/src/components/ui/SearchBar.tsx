'use client';
import { Search, MapPin } from 'lucide-react';
import { Button } from './Button';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

interface SearchBarProps {
  onSearch?: (query: string, location: string) => void;
  defaultQuery?: string;
  defaultLocation?: string;
}

export function SearchBar({ onSearch, defaultQuery = '', defaultLocation = '' }: SearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState(defaultQuery);
  const [location, setLocation] = useState(defaultLocation);

  const handleSearch = () => {
    if (onSearch) {
      onSearch(query, location);
    } else {
      const params = new URLSearchParams();
      if (query)    params.set('q', query);
      if (location) params.set('location', location);
      router.push(`/sessions?${params.toString()}`);
    }
  };

  return (
    <div className="bg-grey-surface rounded-pill p-2 flex items-center gap-2 border-2 border-grey-border hover:border-red-primary transition-colors duration-300 shadow-lg">
      <div className="flex items-center gap-3 flex-1 px-4">
        <Search className="w-5 h-5 text-grey-muted shrink-0" />
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSearch()}
          placeholder="Search sports, coaching, events..."
          className="bg-transparent border-none outline-none text-white-primary placeholder:text-grey-muted flex-1 font-sans text-base"
        />
      </div>

      <div className="flex items-center gap-2 px-4 border-l-2 border-grey-border">
        <MapPin className="w-5 h-5 text-grey-muted shrink-0" />
        <select
          value={location}
          onChange={e => setLocation(e.target.value)}
          className="bg-transparent border-none outline-none text-white-primary cursor-pointer font-sans text-base"
        >
          <option value="">Location</option>
          <option value="nadakkavu">Nadakkavu</option>
          <option value="mananchira">Mananchira</option>
          <option value="medical-college">Medical College</option>
          <option value="eranhipalam">Eranhipalam</option>
          <option value="mavoor-road">Mavoor Road</option>

          <option value="karaparamba">Karaparamba</option>
          <option value="vellimadukunnu">Vellimadukunnu</option>
          <option value="malaparamba">Malaparamba</option>
          <option value="kuthiravattom">Kuthiravattom</option>

          <option value="puthiyara">Puthiyara</option>
          <option value="ramanattukara">Ramanattukara</option>
          <option value="feroke">Feroke</option>
          <option value="beypore">Beypore</option>

          <option value="chevayur">Chevayur</option>
          <option value="west-hill">West Hill</option>


        </select>
      </div>

      <Button variant="primary" size="sm" onClick={handleSearch} className="whitespace-nowrap px-6 py-2">
        Search
      </Button>
    </div>
  );
}
