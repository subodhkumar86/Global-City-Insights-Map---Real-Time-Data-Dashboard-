import React, { useState } from 'react';
import { useCityData } from './hooks/useCityData';
import WorldMap from './components/WorldMap';
import CityCards from './components/CityCards';
import CityModal from './components/CityModal';
import Header from './components/Header';
import './App.css';

export default function App() {
  const { cities, loading, error, lastUpdated, countdown, refresh } = useCityData();
  const [selectedCity, setSelectedCity] = useState(null);

  return (
    <div className="app">
      <Header
        lastUpdated={lastUpdated}
        countdown={countdown}
        onRefresh={refresh}
        loading={loading}
      />

      <main className="app-main">
        {/* Map area */}
        <div className="map-container">
          {loading && cities.length === 0 ? (
            <div className="loading-screen">
              <div className="spinner" />
              <p>Fetching global city data...</p>
            </div>
          ) : error ? (
            <div className="error-screen">
              <p>⚠️ {error}</p>
              <button onClick={refresh} className="retry-btn">Retry</button>
            </div>
          ) : (
            <WorldMap cities={cities} onCityClick={setSelectedCity} />
          )}
        </div>

        {/* Sidebar */}
        <aside className="sidebar">
          <div className="sidebar-header">
            <h2>10 Cities</h2>
            <span className="live-badge">LIVE</span>
          </div>
          {loading && cities.length === 0 ? (
            <div className="sidebar-loading">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="skeleton-card" />
              ))}
            </div>
          ) : (
            <CityCards cities={cities} onCityClick={setSelectedCity} />
          )}
        </aside>
      </main>

      <div className="legend">
        <span className="legend-title">Marker Guide:</span>
        <span>🔵 Fill = Temperature</span>
        <span>🟢 Border = AQI Level</span>
        <span>Click any marker for details</span>
      </div>

      {selectedCity && (
        <CityModal city={selectedCity} onClose={() => setSelectedCity(null)} />
      )}
    </div>
  );
}
