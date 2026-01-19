// =====================================================
// FILE: src/utils/placesApi.js
// PURPOSE: Google Places API integration
// =====================================================

/**
 * Fetches nearby places using Google Places API
 * @param {Object} map - Google Map instance
 * @param {Object} location - { lat, lng }
 * @param {string} serviceType - 'restaurant' | 'pharmacy' | 'electric_vehicle_charging_station'
 * @returns {Promise<Array>} Array of place objects
 */
export const fetchNearbyPlaces = (map, location, serviceType) => {
  return new Promise((resolve, reject) => {
    // Validate inputs
    if (!map || !location || !serviceType) {
      reject(new Error('Missing required parameters'));
      return;
    }

    // Create Places Service instance
    const service = new window.google.maps.places.PlacesService(map);

    // Build request object
    const request = {
      location: new window.google.maps.LatLng(location.lat, location.lng),
      radius: 3000, // 3km radius
      type: serviceType
    };

    // Make API call
    service.nearbySearch(request, (results, status) => {
      if (status === window.google.maps.places.PlacesServiceStatus.OK) {
        resolve(results);
      } else {
        reject(new Error(`Places API error: ${status}`));
      }
    });
  });
};

/**
 * Gets photo URL from Google Places photo reference
 * @param {Object} place - Place object from Google Places API
 * @returns {string} Photo URL or placeholder
 */
export const getPlacePhotoUrl = (place) => {
  if (place.photos && place.photos.length > 0) {
    return place.photos[0].getUrl({ maxWidth: 400, maxHeight: 300 });
  }
  return 'https://via.placeholder.com/400x300?text=No+Image+Available';
};

/**
 * Service type configuration
 */
export const SERVICE_TYPES = {
  restaurant: {
    type: 'restaurant',
    label: 'Restaurants',
    icon: '🍽️'
  },
  medical: {
    type: 'pharmacy',
    label: 'Medical Stores',
    icon: '⚕️'
  },
  charging: {
    type: 'electric_vehicle_charging_station',
    label: 'EV Charging',
    icon: '⚡'
  }
};


