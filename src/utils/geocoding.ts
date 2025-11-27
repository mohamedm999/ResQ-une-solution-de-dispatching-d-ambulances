/**
 * Geocode an address using OpenStreetMap Nominatim API
 * @param address - Address string to geocode
 * @returns Coordinates { lat, lng } or null if not found
 */
export async function geocodeAddress(
  address: string
): Promise<{ lat: number; lng: number } | null> {
  try {
    const encodedAddress = encodeURIComponent(address)
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodedAddress}&limit=1`
    )

    if (!response.ok) {
      throw new Error('Geocoding failed')
    }

    const data = await response.json()

    if (data && data.length > 0) {
      return {
        lat: parseFloat(data[0].lat),
        lng: parseFloat(data[0].lon),
      }
    }

    return null
  } catch (error) {
    console.error('Geocoding error:', error)
    return null
  }
}

/**
 * Search addresses using OpenStreetMap Nominatim API
 * @param query - Search query
 * @returns Array of address suggestions
 */
export async function searchAddresses(query: string): Promise<
  Array<{
    display_name: string
    lat: string
    lon: string
  }>
> {
  try {
    const encodedQuery = encodeURIComponent(query)
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodedQuery}&limit=5`
    )

    if (!response.ok) {
      throw new Error('Address search failed')
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error('Address search error:', error)
    return []
  }
}
