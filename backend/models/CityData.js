const mongoose = require('mongoose');

const cityDataSchema = new mongoose.Schema({
  city: {
    type: String,
    required: true,
    index: true
  },
  country: String,
  coordinates: {
    lat: Number,
    lon: Number
  },
  weather: {
    temperature: Number,       // Celsius
    feels_like: Number,
    humidity: Number,          // %
    pressure: Number,          // hPa
    description: String,
    icon: String,
    wind_speed: Number,        // m/s
    visibility: Number         // meters
  },
  aqi: {
    value: Number,             // AQI index
    category: String,          // Good/Moderate/Unhealthy etc.
    pm25: Number,
    pm10: Number,
    no2: Number,
    o3: Number,
    co: Number
  },
  population: {
    total: Number,
    source: String
  },
  currency: {
    code: String,
    name: String,
    rate_to_inr: Number,       // 1 unit = X INR
    rate_to_usd: Number        // 1 unit = X USD
  },
  timestamp: {
    type: Date,
    default: Date.now,
    index: true
  }
});

// Compound index for querying latest data per city
cityDataSchema.index({ city: 1, timestamp: -1 });

module.exports = mongoose.model('CityData', cityDataSchema);
