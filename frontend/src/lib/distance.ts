/**
 * Haversine formula — returns distance in km between two lat/lng points.
 * Accurate to within ~0.5% for distances up to a few thousand km.
 */
export function haversineKm(
  lat1: number, lng1: number,
  lat2: number, lng2: number,
): number {
  const R    = 6371;                            // Earth radius in km
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a    =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function toRad(deg: number) { return (deg * Math.PI) / 180; }

/** Format km distance for display: "0.4 km" or "12.3 km" */
export function formatDistance(km: number): string {
  if (km < 1)  return `${(km * 1000).toFixed(0)} m`;
  if (km < 10) return `${km.toFixed(1)} km`;
  return `${km.toFixed(0)} km`;
}

/** Attach distanceKm to each session given user coords */
export function attachDistances<T extends { lat: number; lng: number; distanceKm?: number }>(
  items: T[],
  userLat: number,
  userLng: number,
): T[] {
  return items.map(item => ({
    ...item,
    distanceKm: haversineKm(userLat, userLng, item.lat, item.lng),
  }));
}
