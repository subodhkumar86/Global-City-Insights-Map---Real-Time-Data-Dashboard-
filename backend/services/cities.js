// 10 global cities with coordinates, population, and currency info
const CITIES = [
  {
    name: 'Tokyo',
    country: 'Japan',
    lat: 35.6762,
    lon: 139.6503,
    population: 13960000,
    currency: { code: 'JPY', name: 'Japanese Yen' },
    owm_id: 1850147
  },
  {
    name: 'New York',
    country: 'USA',
    lat: 40.7128,
    lon: -74.0060,
    population: 8336817,
    currency: { code: 'USD', name: 'US Dollar' },
    owm_id: 5128581
  },
  {
    name: 'London',
    country: 'UK',
    lat: 51.5074,
    lon: -0.1278,
    population: 8982000,
    currency: { code: 'GBP', name: 'British Pound' },
    owm_id: 2643743
  },
  {
    name: 'Mumbai',
    country: 'India',
    lat: 19.0760,
    lon: 72.8777,
    population: 20667656,
    currency: { code: 'INR', name: 'Indian Rupee' },
    owm_id: 1275339
  },
  {
    name: 'Dubai',
    country: 'UAE',
    lat: 25.2048,
    lon: 55.2708,
    population: 3331420,
    currency: { code: 'AED', name: 'UAE Dirham' },
    owm_id: 292223
  },
  {
    name: 'Sydney',
    country: 'Australia',
    lat: -33.8688,
    lon: 151.2093,
    population: 5312000,
    currency: { code: 'AUD', name: 'Australian Dollar' },
    owm_id: 2147714
  },
  {
    name: 'Paris',
    country: 'France',
    lat: 48.8566,
    lon: 2.3522,
    population: 2161000,
    currency: { code: 'EUR', name: 'Euro' },
    owm_id: 2988507
  },
  {
    name: 'São Paulo',
    country: 'Brazil',
    lat: -23.5505,
    lon: -46.6333,
    population: 12325232,
    currency: { code: 'BRL', name: 'Brazilian Real' },
    owm_id: 3448439
  },
  {
    name: 'Cairo',
    country: 'Egypt',
    lat: 30.0444,
    lon: 31.2357,
    population: 10107125,
    currency: { code: 'EGP', name: 'Egyptian Pound' },
    owm_id: 360630
  },
  {
    name: 'Singapore',
    country: 'Singapore',
    lat: 1.3521,
    lon: 103.8198,
    population: 5850342,
    currency: { code: 'SGD', name: 'Singapore Dollar' },
    owm_id: 1880252
  }
];

// AQI category mapping
const AQI_CATEGORIES = {
  1: { label: 'Good', color: '#00e400' },
  2: { label: 'Fair', color: '#ffff00' },
  3: { label: 'Moderate', color: '#ff7e00' },
  4: { label: 'Poor', color: '#ff0000' },
  5: { label: 'Very Poor', color: '#8f3f97' }
};

module.exports = { CITIES, AQI_CATEGORIES };
