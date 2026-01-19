// =====================================================
// FILE: src/components/MapView.jsx
// PURPOSE: Google Map with markers
// =====================================================

import React from 'react';
import { GoogleMap, Marker, InfoWindow } from '@react-google-maps/api';

const MapView = ({ 
  center, 
  places, 
  selectedPlace, 
  onPlaceSelect, 
  onMapLoad 
}) => {
  // Map container styling
  const mapContainerStyle = {
    width: '100%',
    height: '400px',
    borderRadius: '8px'
  };

  // Map options
  const mapOptions = {
    disableDefaultUI: false,
    zoomControl: true,
    streetViewControl: false,
    mapTypeControl: false,
    fullscreenControl: true
  };

  return (
    <GoogleMap
      mapContainerStyle={mapContainerStyle}
      center={center}
      zoom={14}
      options={mapOptions}
      onLoad={onMapLoad}
    >
      {/* User location marker (blue) */}
      <Marker
        position={center}
        icon={{
          url: 'http://maps.google.com/mapfiles/ms/icons/blue-dot.png'
        }}
        title="Your Location"
      />

      {/* Place markers (red) */}
      {places.map((place) => (
        <Marker
          key={place.place_id}
          position={{
            lat: place.geometry.location.lat(),
            lng: place.geometry.location.lng()
          }}
          onClick={() => onPlaceSelect(place)}
          icon={{
            url: 'http://maps.google.com/mapfiles/ms/icons/red-dot.png'
          }}
        />
      ))}

      {/* Info window on marker click */}
      {selectedPlace && (
        <InfoWindow
          position={{
            lat: selectedPlace.geometry.location.lat(),
            lng: selectedPlace.geometry.location.lng()
          }}
          onCloseClick={() => onPlaceSelect(null)}
        >
          <div style={{ padding: '8px' }}>
            <h3 style={{ margin: 0, fontSize: '14px', fontWeight: 'bold' }}>
              {selectedPlace.name}
            </h3>
            <p style={{ margin: '4px 0', fontSize: '12px', color: '#666' }}>
              {selectedPlace.vicinity}
            </p>
            {selectedPlace.rating && (
              <p style={{ margin: '4px 0', fontSize: '12px', color: '#f59e0b' }}>
                ⭐ {selectedPlace.rating}
              </p>
            )}
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
};

export default MapView;


