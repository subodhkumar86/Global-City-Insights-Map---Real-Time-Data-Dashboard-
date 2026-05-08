import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchAllCities } from '../utils/api';

const POLL_INTERVAL = parseInt(process.env.REACT_APP_POLL_INTERVAL) || 30000;

export function useCityData() {
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [countdown, setCountdown] = useState(POLL_INTERVAL / 1000);
  const countdownRef = useRef(null);
  const pollRef = useRef(null);

  const load = useCallback(async () => {
    try {
      setError(null);
      const result = await fetchAllCities();
      if (result.success) {
        setCities(result.data);
        setLastUpdated(new Date());
      }
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  }, []);

  const resetCountdown = useCallback(() => {
    setCountdown(POLL_INTERVAL / 1000);
  }, []);

  useEffect(() => {
    load();

    // Poll every POLL_INTERVAL ms
    pollRef.current = setInterval(() => {
      load();
      resetCountdown();
    }, POLL_INTERVAL);

    // Countdown tick
    countdownRef.current = setInterval(() => {
      setCountdown(c => (c > 0 ? c - 1 : 0));
    }, 1000);

    return () => {
      clearInterval(pollRef.current);
      clearInterval(countdownRef.current);
    };
  }, [load, resetCountdown]);

  return { cities, loading, error, lastUpdated, countdown, refresh: load };
}
