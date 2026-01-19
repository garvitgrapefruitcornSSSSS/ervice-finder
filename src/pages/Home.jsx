// =====================================================
// FILE: src/pages/Home.jsx
// PURPOSE: Main page - orchestrates all components
// =====================================================

import React, { useState, useEffect } from "react";
import { LoadScript } from "@react-google-maps/api";
import MapView from "../components/MapView";
import Filters from "../components/Filters";
import PlaceCard from "../components/PlaceCard";
import { fetchNearbyPlaces, SERVICE_TYPES } from "../utils/placesApi";
const LIBRARIES = ["places"];
const API_KEY = import.meta.env.VITE_APP_GOOGLE_MAPS_API_KEY;

// Google Maps configuration
// const LIBRARIES = ['places'];
// const API_KEY = process.env.REACT_APP_GOOGLE_MAPS_API_KEY;

const Home = () => {
  // ========== STATE MANAGEMENT ==========
  const [userLocation, setUserLocation] = useState(null);
  const [selectedService, setSelectedService] = useState("restaurant");
  const [places, setPlaces] = useState([]);
  const [filteredPlaces, setFilteredPlaces] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [map, setMap] = useState(null);
  const [selectedPlace, setSelectedPlace] = useState(null);

  // Filter states
  const [filterRating, setFilterRating] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);

  // ========== GET USER LOCATION ON MOUNT ==========
  useEffect(() => {
    if ("geolocation" in navigator) {
      setLoading(true);
      navigator.geolocation.getCurrentPosition(
        // Success callback
        (position) => {
          const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          setUserLocation(location);
          setError(null);
          setLoading(false);
        },
        // Error callback
        (err) => {
          console.error("Geolocation error:", err);
          // Fallback to Jaipur coordinates
          setUserLocation({ lat: 26.9124, lng: 75.7873 });
          setError("Location access denied. Using default location (Jaipur).");
          setLoading(false);
        },
        // Options
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 },
      );
    } else {
      setError("Geolocation not supported by your browser.");
      setUserLocation({ lat: 26.9124, lng: 75.7873 });
    }
  }, []);

  // ========== FETCH PLACES WHEN SERVICE/LOCATION CHANGES ==========
  useEffect(() => {
    if (map && userLocation) {
      loadPlaces();
    }
  }, [map, userLocation, selectedService]);

  // Function to fetch places
  const loadPlaces = async () => {
    setLoading(true);
    setError(null);

    try {
      const serviceType = SERVICE_TYPES[selectedService].type;
      const results = await fetchNearbyPlaces(map, userLocation, serviceType);
      setPlaces(results);
      setFilteredPlaces(results);
    } catch (err) {
      setError(err.message);
      setPlaces([]);
      setFilteredPlaces([]);
    } finally {
      setLoading(false);
    }
  };

  // ========== APPLY FILTERS ==========
  useEffect(() => {
    let filtered = [...places];

    // Filter by rating >= 4
    if (filterRating) {
      filtered = filtered.filter((place) => place.rating && place.rating >= 4);
    }

    // Filter by open now
    if (filterOpen) {
      filtered = filtered.filter(
        (place) => place.opening_hours && place.opening_hours.open_now,
      );
    }

    setFilteredPlaces(filtered);
  }, [filterRating, filterOpen, places]);

  // ========== LOADING STATE ==========
  if (!userLocation) {
    return (
      <div className="loading-screen">
        <div className="loading-content">
          <div className="spinner"></div>
          <p>Detecting your location...</p>
        </div>
      </div>
    );
  }

  // ========== MAIN RENDER ==========
  return (
    <LoadScript googleMapsApiKey={API_KEY} libraries={LIBRARIES}>
      <div className="app">
        {/* ========== HEADER ========== */}
        <header className="header">
          <div className="container">
            <div className="header-content">
              <div className="header-left">
                <span className="header-icon">📍</span>
                <h1 className="header-title">Service Finder</h1>
              </div>
              <div className="header-right">
                <span className="location-icon">🧭</span>
                <span>Using your current location</span>
              </div>
            </div>
          </div>
        </header>

        {/* ========== MAIN CONTENT ========== */}
        <main className="main-content">
          <div className="container">
            {/* Error message */}
            {error && (
              <div className="error-message">
                <span className="error-icon">⚠️</span>
                <p>{error}</p>
              </div>
            )}

            {/* ========== SERVICE TYPE SELECTOR ========== */}
            <div className="section">
              <h2 className="section-title">Select Service Type</h2>
              <div className="service-grid">
                {Object.entries(SERVICE_TYPES).map(([key, { label, icon }]) => (
                  <button
                    key={key}
                    onClick={() => setSelectedService(key)}
                    className={`service-btn ${selectedService === key ? "active" : ""}`}
                  >
                    <div className="service-icon">{icon}</div>
                    <div className="service-label">{label}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* ========== FILTERS ========== */}
            <Filters
              filterRating={filterRating}
              filterOpen={filterOpen}
              onRatingChange={setFilterRating}
              onOpenChange={setFilterOpen}
            />

            {/* ========== MAP VIEW ========== */}
            <div className="section">
              <h2 className="section-title">Map View</h2>
              <MapView
                center={userLocation}
                places={filteredPlaces}
                selectedPlace={selectedPlace}
                onPlaceSelect={setSelectedPlace}
                onMapLoad={setMap}
              />
            </div>

            {/* ========== RESULTS SECTION ========== */}
            <div className="results-section">
              <div className="results-header">
                <h2 className="section-title">
                  Nearby {SERVICE_TYPES[selectedService].label}
                </h2>
                <span className="results-count">
                  {filteredPlaces.length} place
                  {filteredPlaces.length !== 1 ? "s" : ""} found
                </span>
              </div>

              {/* Loading spinner */}
              {loading && (
                <div className="loading-container">
                  <div className="spinner"></div>
                </div>
              )}

              {/* No results message */}
              {!loading && filteredPlaces.length === 0 && (
                <div className="no-results">
                  <p>
                    No places found matching your criteria. Try adjusting the
                    filters.
                  </p>
                </div>
              )}

              {/* Place cards grid */}
              {!loading && filteredPlaces.length > 0 && (
                <div className="places-grid">
                  {filteredPlaces.map((place) => (
                    <PlaceCard key={place.place_id} place={place} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </main>

        {/* ========== FOOTER ========== */}
        <footer className="footer">
          <div className="container">
            <p>Built with React & Google Maps API</p>
          </div>
        </footer>
      </div>
    </LoadScript>
  );
};

export default Home;
