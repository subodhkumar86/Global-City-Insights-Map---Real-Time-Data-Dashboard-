import React, { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { fetchCityHistory } from '../utils/api';
import { getAQIColor, getAQILabel, getTempColor, formatNumber, formatDate } from '../utils/helpers';

function TempGauge({ temp }) {
  const min = -20, max = 50;
  const pct = Math.max(0, Math.min(100, ((temp - min) / (max - min)) * 100));
  const color = getTempColor(temp);
  return (
    <div className="gauge-wrap">
      <div className="gauge-label">Temperature</div>
      <div className="gauge-bar">
        <div className="gauge-fill" style={{ width: `${pct}%`, background: color }} />
        <span className="gauge-value">{temp}°C</span>
      </div>
      <div className="gauge-range"><span>{min}°C</span><span>{max}°C</span></div>
    </div>
  );
}

function AQIBadge({ aqi }) {
  const color = getAQIColor(aqi?.value);
  const label = getAQILabel(aqi?.value);
  return (
    <div className="aqi-badge" style={{ borderColor: color, boxShadow: `0 0 12px ${color}44` }}>
      <div className="aqi-dot" style={{ background: color }} />
      <div>
        <div className="aqi-score">{aqi?.value ?? '—'} <span>AQI</span></div>
        <div className="aqi-cat" style={{ color }}>{label}</div>
      </div>
    </div>
  );
}

export default function CityModal({ city, onClose }) {
  const [history, setHistory] = useState([]);
  const [histDays, setHistDays] = useState(7);
  const [loadingHist, setLoadingHist] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (!city) return;
    setLoadingHist(true);
    fetchCityHistory(city.city, histDays)
      .then(r => setHistory(r.data || []))
      .catch(() => setHistory([]))
      .finally(() => setLoadingHist(false));
  }, [city, histDays]);

  if (!city) return null;
  const w = city.weather || {};
  const aqi = city.aqi || {};
  const cur = city.currency || {};

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>

        <div className="modal-header">
          <div>
            <h2 className="modal-city">{city.city}</h2>
            <p className="modal-country">{city.country}</p>
          </div>
          <div className="modal-ts">Updated: {formatDate(city.timestamp)}</div>
        </div>

        <div className="modal-tabs">
          {['overview', 'metrics', 'trends'].map(tab => (
            <button key={tab} className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}>
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="tab-content">
            <TempGauge temp={w.temperature ?? 0} />
            <div className="overview-row">
              <AQIBadge aqi={aqi} />
              <div className="currency-box">
                <div className="currency-title">Currency</div>
                <div className="currency-code">{cur.code} — {cur.name}</div>
                <div className="currency-rate">
                  1 {cur.code} = <strong>{cur.rate_to_inr != null ? `₹${cur.rate_to_inr}` : 'N/A'}</strong>
                </div>
                <div className="currency-rate-small">
                  = {cur.rate_to_usd != null ? `$${cur.rate_to_usd}` : 'N/A'} USD
                </div>
              </div>
            </div>
            <div className="pop-row">
              <span>🏙 Population</span>
              <strong>{formatNumber(city.population?.total)}</strong>
            </div>
          </div>
        )}

        {activeTab === 'metrics' && (
          <div className="tab-content">
            <table className="data-table">
              <thead><tr><th>Metric</th><th>Value</th></tr></thead>
              <tbody>
                <tr><td>Temperature</td><td>{w.temperature ?? '—'}°C</td></tr>
                <tr><td>Feels Like</td><td>{w.feels_like ?? '—'}°C</td></tr>
                <tr><td>Humidity</td><td>{w.humidity ?? '—'}%</td></tr>
                <tr><td>Pressure</td><td>{w.pressure ?? '—'} hPa</td></tr>
                <tr><td>Wind Speed</td><td>{w.wind_speed ?? '—'} m/s</td></tr>
                <tr><td>Visibility</td><td>{w.visibility ? `${(w.visibility/1000).toFixed(1)} km` : '—'}</td></tr>
                <tr><td>Condition</td><td style={{textTransform:'capitalize'}}>{w.description || '—'}</td></tr>
                <tr><td colSpan={2} className="table-sep">Air Quality</td></tr>
                <tr><td>AQI Index</td><td style={{color: getAQIColor(aqi.value)}}>{aqi.value ?? '—'} — {getAQILabel(aqi.value)}</td></tr>
                <tr><td>PM2.5</td><td>{aqi.pm25 ?? '—'} µg/m³</td></tr>
                <tr><td>PM10</td><td>{aqi.pm10 ?? '—'} µg/m³</td></tr>
                <tr><td>NO₂</td><td>{aqi.no2 ?? '—'} µg/m³</td></tr>
                <tr><td>O₃ (Ozone)</td><td>{aqi.o3 ?? '—'} µg/m³</td></tr>
                <tr><td>CO</td><td>{aqi.co ?? '—'} µg/m³</td></tr>
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'trends' && (
          <div className="tab-content">
            <div className="trend-controls">
              <span>Show last:</span>
              {[7, 10, 15].map(d => (
                <button key={d} className={`day-btn ${histDays === d ? 'active' : ''}`}
                  onClick={() => setHistDays(d)}>{d} days</button>
              ))}
            </div>
            {loadingHist ? (
              <div className="chart-loading">Loading trend data...</div>
            ) : history.length === 0 ? (
              <div className="chart-empty">No historical data yet. Check back after some time.</div>
            ) : (
              <>
                <p className="chart-label">Temperature (°C)</p>
                <ResponsiveContainer width="100%" height={150}>
                  <LineChart data={history}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e2a40" />
                    <XAxis dataKey="timestamp" tickFormatter={v => new Date(v).toLocaleDateString('en-GB', {day:'2-digit',month:'short'})}
                      tick={{fill:'#7c8da3', fontSize:10}} />
                    <YAxis tick={{fill:'#7c8da3', fontSize:10}} />
                    <Tooltip contentStyle={{background:'#101828',border:'1px solid #1e2a40'}} labelFormatter={v => formatDate(v)} />
                    <Line type="monotone" dataKey="temperature" stroke="#ff7043" dot={false} strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>

                <p className="chart-label" style={{marginTop:16}}>AQI Index</p>
                <ResponsiveContainer width="100%" height={150}>
                  <LineChart data={history}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e2a40" />
                    <XAxis dataKey="timestamp" tickFormatter={v => new Date(v).toLocaleDateString('en-GB', {day:'2-digit',month:'short'})}
                      tick={{fill:'#7c8da3', fontSize:10}} />
                    <YAxis domain={[1, 5]} tick={{fill:'#7c8da3', fontSize:10}} />
                    <Tooltip contentStyle={{background:'#101828',border:'1px solid #1e2a40'}} labelFormatter={v => formatDate(v)} />
                    <Line type="monotone" dataKey="aqi" stroke="#ab47bc" dot={false} strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
