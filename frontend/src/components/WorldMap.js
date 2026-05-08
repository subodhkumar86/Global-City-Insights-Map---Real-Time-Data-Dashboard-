import React from 'react';
import { MapContainer, TileLayer, CircleMarker, Tooltip as LeafletTooltip } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { getAQIColor, getTempColor } from '../utils/helpers';

export default function WorldMap({ cities, onCityClick }) {
  return (
    <MapContainer
      center={[20, 0]}
      zoom={2}
      minZoom={2}
      maxZoom={10}
      style={{ width: '100%', height: '100%', background: '#0a0f1e' }}
      zoomControl={true}
      scrollWheelZoom={true}
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://carto.com/">CARTO</a>'
      />
      {cities.map(city => {
        const coords = city.coordinates;
        if (!coords) return null;
        const aqiColor = getAQIColor(city.aqi?.value);
        const tempColor = getTempColor(city.weather?.temperature ?? 20);

        return (
          <CircleMarker
            key={city.city}
            center={[coords.lat, coords.lon]}
            radius={14}
            pathOptions={{
              color: aqiColor,
              fillColor: tempColor,
              fillOpacity: 0.8,
              weight: 2
            }}
            eventHandlers={{
              click: () => onCityClick(city)
            }}
          >
            <LeafletTooltip direction="top" offset={[0, -16]} opacity={0.95}>
              <div style={{ fontFamily: 'Syne, sans-serif', minWidth: 120 }}>
                <strong style={{ fontSize: 13 }}>{city.city}</strong>
                <div style={{ fontSize: 11, marginTop: 2 }}>
                  🌡 {city.weather?.temperature ?? '—'}°C &nbsp;|&nbsp;
                  <span style={{ color: aqiColor }}>AQI {city.aqi?.value ?? '—'}</span>
                </div>
              </div>
            </LeafletTooltip>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}
