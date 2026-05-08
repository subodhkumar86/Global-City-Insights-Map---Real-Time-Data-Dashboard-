import React from 'react';
import { formatDate } from '../utils/helpers';

export default function Header({ lastUpdated, countdown, onRefresh, loading }) {
  return (
    <header className="app-header">
      <div className="header-brand">
        <div className="brand-icon">🌍</div>
        <div>
          <h1 className="brand-title">Global City Insights</h1>
          <p className="brand-sub">Real-Time World Data Dashboard</p>
        </div>
      </div>
      <div className="header-status">
        {lastUpdated && (
          <div className="last-updated">
            Last synced: {formatDate(lastUpdated)}
          </div>
        )}
        <div className="poll-countdown">
          <div className="countdown-ring">
            <svg viewBox="0 0 36 36" width="36" height="36">
              <circle cx="18" cy="18" r="15" fill="none" stroke="#1e2a40" strokeWidth="3" />
              <circle
                cx="18" cy="18" r="15"
                fill="none"
                stroke="#00e676"
                strokeWidth="3"
                strokeDasharray={`${(countdown / 30) * 94.25} 94.25`}
                strokeLinecap="round"
                transform="rotate(-90 18 18)"
              />
            </svg>
            <span className="countdown-num">{countdown}s</span>
          </div>
          <span className="countdown-label">next refresh</span>
        </div>
        <button className="refresh-btn" onClick={onRefresh} disabled={loading}>
          {loading ? '⏳' : '↻'} Refresh
        </button>
      </div>
    </header>
  );
}
