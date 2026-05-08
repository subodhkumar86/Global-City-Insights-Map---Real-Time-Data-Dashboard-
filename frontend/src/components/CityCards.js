import React from 'react';
import { getAQIColor, getAQILabel, getTempColor } from '../utils/helpers';

export default function CityCards({ cities, onCityClick }) {
  return (
    <div className="city-cards">
      {cities.map(city => {
        const aqiColor = getAQIColor(city.aqi?.value);
        const tempColor = getTempColor(city.weather?.temperature ?? 20);
        return (
          <div key={city.city} className="city-card" onClick={() => onCityClick(city)}>
            <div className="card-top">
              <div>
                <div className="card-city">{city.city}</div>
                <div className="card-country">{city.country}</div>
              </div>
              <div className="card-temp" style={{ color: tempColor }}>
                {city.weather?.temperature ?? '—'}°
              </div>
            </div>
            <div className="card-bottom">
              <div className="card-aqi">
                <span className="aqi-dot-sm" style={{ background: aqiColor }} />
                <span style={{ color: aqiColor, fontSize: 11 }}>
                  {getAQILabel(city.aqi?.value)}
                </span>
              </div>
              <div className="card-humidity">💧 {city.weather?.humidity ?? '—'}%</div>
              <div className="card-wind">💨 {city.weather?.wind_speed ?? '—'} m/s</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
