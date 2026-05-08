const axios = require('axios');
const CityData = require('../models/CityData');
const { CITIES, AQI_CATEGORIES } = require('./cities');

const OWM_KEY = process.env.OPENWEATHER_API_KEY;
const EXCHANGE_KEY = process.env.EXCHANGE_RATE_API_KEY;

// Fetch weather from OpenWeatherMap
async function fetchWeather(city) {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${city.lat}&lon=${city.lon}&appid=${OWM_KEY}&units=metric`;
    const { data } = await axios.get(url, { timeout: 8000 });
    return {
      temperature: Math.round(data.main.temp),
      feels_like: Math.round(data.main.feels_like),
      humidity: data.main.humidity,
      pressure: data.main.pressure,
      description: data.weather[0]?.description || '',
      icon: data.weather[0]?.icon || '',
      wind_speed: data.wind?.speed || 0,
      visibility: data.visibility || 0
    };
  } catch (err) {
    console.error(`Weather fetch failed for ${city.name}:`, err.message);
    return null;
  }
}

// Fetch AQI from OpenWeatherMap Air Pollution API
async function fetchAQI(city) {
  try {
    const url = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${city.lat}&lon=${city.lon}&appid=${OWM_KEY}`;
    const { data } = await axios.get(url, { timeout: 8000 });
    const components = data.list[0]?.components || {};
    const aqiIndex = data.list[0]?.main?.aqi || 1;
    const category = AQI_CATEGORIES[aqiIndex] || AQI_CATEGORIES[1];
    return {
      value: aqiIndex,
      category: category.label,
      color: category.color,
      pm25: components.pm2_5 || 0,
      pm10: components.pm10 || 0,
      no2: components.no2 || 0,
      o3: components.o3 || 0,
      co: components.co || 0
    };
  } catch (err) {
    console.error(`AQI fetch failed for ${city.name}:`, err.message);
    return null;
  }
}

// Fetch exchange rates vs INR
async function fetchExchangeRates() {
  try {
    // Using exchangerate-api.com free tier (base INR)
    const url = `https://v6.exchangerate-api.com/v6/${EXCHANGE_KEY}/latest/INR`;
    const { data } = await axios.get(url, { timeout: 8000 });
    if (data.result === 'success') {
      return data.conversion_rates; // rates relative to 1 INR
    }
    return null;
  } catch (err) {
    console.error('Exchange rate fetch failed:', err.message);
    // Fallback to free API without key
    try {
      const { data } = await axios.get('https://open.er-api.com/v6/latest/INR', { timeout: 8000 });
      return data.rates;
    } catch {
      return null;
    }
  }
}

// Main function: fetch all data for all cities and save to DB
async function fetchAndStoreAllCities() {
  console.log(`[${new Date().toISOString()}] Fetching data for all cities...`);
  const exchangeRates = await fetchExchangeRates();
  const timestamp = new Date();

  for (const city of CITIES) {
    try {
      const [weather, aqi] = await Promise.all([
        fetchWeather(city),
        fetchAQI(city)
      ]);

      // Build currency info
      let currencyData = {
        code: city.currency.code,
        name: city.currency.name,
        rate_to_inr: null,
        rate_to_usd: null
      };

      if (exchangeRates) {
        const inrRate = exchangeRates[city.currency.code];
        const usdRate = exchangeRates['USD'];
        if (inrRate && usdRate) {
          // 1 city_currency = ? INR
          currencyData.rate_to_inr = inrRate > 0 ? parseFloat((1 / inrRate).toFixed(4)) : null;
          // 1 city_currency = ? USD (via INR base)
          currencyData.rate_to_usd = (inrRate && usdRate) ? parseFloat((usdRate / inrRate).toFixed(4)) : null;
        }
      }

      const doc = new CityData({
        city: city.name,
        country: city.country,
        coordinates: { lat: city.lat, lon: city.lon },
        weather,
        aqi,
        population: { total: city.population, source: 'World Population Review 2024' },
        currency: currencyData,
        timestamp
      });

      await doc.save();
      console.log(`  ✓ Saved ${city.name}`);
    } catch (err) {
      console.error(`  ✗ Error saving ${city.name}:`, err.message);
    }
  }
  console.log('Fetch cycle complete.');
}

module.exports = { fetchAndStoreAllCities };
