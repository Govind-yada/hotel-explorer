const BASE_URL = 'https://demohotelsapi.pythonanywhere.com'

/**
 * Fetches the full hotel list from the Demo Hotels API.
 * The API returns everything in one call (no server-side pagination
 * or filtering), so all search/sort/filter logic happens client-side.
 */
export async function fetchHotels() {
  const response = await fetch(`${BASE_URL}/hotels/`)

  if (!response.ok) {
    throw new Error(`Hotel service responded with status ${response.status}`)
  }

  const json = await response.json()

  if (!json || !Array.isArray(json.data)) {
    throw new Error('Unexpected response shape from hotel service')
  }

  // Normalize fields: price and rating arrive as strings/numbers inconsistently.
  return json.data.map((hotel) => ({
    ...hotel,
    price: Number(hotel.price),
    rating: Number(hotel.rating),
    photos: Array.isArray(hotel.photos) ? hotel.photos : [],
  }))
}
