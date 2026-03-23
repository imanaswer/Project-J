'use client';
import { useState, useEffect, useCallback } from 'react';
import type { GeoState } from '@/types';

const CACHE_KEY = 'gameon_geo';
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

interface CacheEntry { lat: number; lng: number; ts: number }

function readCache(): CacheEntry | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const entry: CacheEntry = JSON.parse(raw);
    if (Date.now() - entry.ts > CACHE_TTL) { sessionStorage.removeItem(CACHE_KEY); return null; }
    return entry;
  } catch { return null; }
}

function writeCache(lat: number, lng: number) {
  try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ lat, lng, ts: Date.now() })); } catch { /* ignore */ }
}

export function useGeolocation() {
  const [state, setState] = useState<GeoState>({
    lat: null, lng: null,
    error: null,
    loading: false,
    permitted: false,
  });

  // On mount: hydrate from cache so UI doesn't flash
  useEffect(() => {
    const cached = readCache();
    if (cached) {
      setState({ lat: cached.lat, lng: cached.lng, error: null, loading: false, permitted: true });
    }
  }, []);

  const request = useCallback(() => {
    if (!navigator.geolocation) {
      setState(s => ({ ...s, error: 'Geolocation is not supported by your browser.', loading: false }));
      return;
    }
    setState(s => ({ ...s, loading: true, error: null }));

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude: lat, longitude: lng } = pos.coords;
        writeCache(lat, lng);
        setState({ lat, lng, error: null, loading: false, permitted: true });
      },
      (err) => {
        const messages: Record<number, string> = {
          1: 'Location access denied. Enable it in your browser settings.',
          2: 'Location unavailable. Please try again.',
          3: 'Location request timed out. Please try again.',
        };
        setState(s => ({
          ...s,
          error: messages[err.code] ?? 'Unable to get your location.',
          loading: false,
          permitted: false,
        }));
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: CACHE_TTL }
    );
  }, []);

  // Auto-request on mount if not cached
  useEffect(() => {
    const cached = readCache();
    if (!cached) request();
  }, [request]);

  return { ...state, request };
}
