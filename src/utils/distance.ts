/**
 * Calculate the Haversine distance between two coordinates
 * @param lat1 - Latitude of first point
 * @param lng1 - Longitude of first point
 * @param lat2 - Latitude of second point
 * @param lng2 - Longitude of second point
 * @returns Distance in kilometers
 */
export function calculateDistance(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371 // Earth's radius in km
  const dLat = toRad(lat2 - lat1)
  const dLng = toRad(lng2 - lng1)

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2)

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  const distance = R * c

  return Math.round(distance * 100) / 100 // Round to 2 decimal places
}

/**
 * Convert degrees to radians
 */
function toRad(degrees: number): number {
  return (degrees * Math.PI) / 180
}

/**
 * Estimate arrival time based on distance
 * Assumes average speed of 60 km/h in urban areas
 * @param distanceKm - Distance in kilometers
 * @returns ETA in minutes
 */
export function calculateETA(distanceKm: number): number {
  const averageSpeedKmh = 60
  const timeHours = distanceKm / averageSpeedKmh
  const timeMinutes = Math.ceil(timeHours * 60)
  return timeMinutes
}

/**
 * Format ETA for display
 * @param minutes - ETA in minutes
 * @returns Formatted string (e.g., "5 min" or "1h 15min")
 */
export function formatETA(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} min`
  }
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  return mins > 0 ? `${hours}h ${mins}min` : `${hours}h`
}
