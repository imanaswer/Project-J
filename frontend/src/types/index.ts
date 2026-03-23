export interface Session {
  id: string;
  image: string;
  title: string;
  location: string;
  lat: number;       // venue latitude
  lng: number;       // venue longitude
  time: string;
  coach: string;
  skillLevel: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels' | 'Pro';
  environment: 'Indoor' | 'Outdoor';
  price: string;
  priceNum: number;
  verified: boolean;
  sport: string;
  distanceKm?: number;  // set at runtime after geolocation
}

export interface GameEvent {
  id: string;
  image: string;
  title: string;
  date: string;
  countdown: string;
  category: 'Marathon' | 'Cycling' | 'Tournament' | 'Championship';
  description?: string;
  location?: string;
  participants?: number;
  daysAway: number;
}

export type SportFilter = 'All Sports' | 'Basketball' | 'Tennis' | 'Soccer' | 'Swimming' | 'Running' | 'Yoga' | 'Boxing';
export type LevelFilter = 'All Levels' | 'Beginner' | 'Intermediate' | 'Advanced' | 'Pro';
export type SortOption  = 'distance' | 'price-asc' | 'price-desc' | 'default';

export interface GeoState {
  lat: number | null;
  lng: number | null;
  error: string | null;
  loading: boolean;
  permitted: boolean;
}
