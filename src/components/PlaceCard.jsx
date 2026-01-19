// =====================================================
// FILE: src/components/PlaceCard.jsx
// PURPOSE: Individual place card with ride buttons
// =====================================================

import React from 'react';
import { getPlacePhotoUrl } from '../utils/placesApi';

const PlaceCard = ({ place }) => {
  // Get place coordinates
  const lat = place.geometry.location.lat();
  const lng = place.geometry.location.lng();

  // Ride service deep link generators
  const getRideLinks = () => ({
    uber: `https://m.uber.com/ul/?action=setPickup&dropoff[latitude]=${lat}&dropoff[longitude]=${lng}`,
    ola: `https://book.olacabs.com/?lat=${lat}&lng=${lng}`,
    rapido: `https://www.rapido.bike/ride?drop_lat=${lat}&drop_lng=${lng}`
  });

  const rideLinks = getRideLinks();

  // Check if place is currently open
  const isOpen = place.opening_hours?.open_now;

  return (
    <div className="place-card">
      {/* Place image */}
      <div className="place-image-container">
        <img
          src={getPlacePhotoUrl(place)}
          alt={place.name}
          className="place-image"
        />
        {/* Open/Closed badge */}
        {place.opening_hours && (
          <span className={`status-badge ${isOpen ? 'open' : 'closed'}`}>
            {isOpen ? 'Open' : 'Closed'}
          </span>
        )}
      </div>

      {/* Place details */}
      <div className="place-details">
        {/* Name */}
        <h3 className="place-name">{place.name}</h3>

        {/* Rating */}
        {place.rating && (
          <div className="place-rating">
            <span className="rating-star">⭐</span>
            <span className="rating-value">{place.rating.toFixed(1)}</span>
            {place.user_ratings_total && (
              <span className="rating-count">
                ({place.user_ratings_total} reviews)
              </span>
            )}
          </div>
        )}

        {/* Address */}
        <div className="place-address">
          <span className="address-icon">📍</span>
          <p className="address-text">{place.vicinity}</p>
        </div>

        {/* Ride buttons */}
        <div className="ride-section">
          <p className="ride-label">Book a ride:</p>
          <div className="ride-buttons">
            <a
              href={rideLinks.uber}
              target="_blank"
              rel="noopener noreferrer"
              className="ride-btn uber"
            >
              Uber
            </a>
            <a
              href={rideLinks.ola}
              target="_blank"
              rel="noopener noreferrer"
              className="ride-btn ola"
            >
              Ola
            </a>
            <a
              href={rideLinks.rapido}
              target="_blank"
              rel="noopener noreferrer"
              className="ride-btn rapido"
            >
              Rapido
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaceCard;

