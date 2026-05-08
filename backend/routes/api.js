const express = require('express');
const router = express.Router();
const CityData = require('../models/CityData');
const { CITIES } = require('../services/cities');
const { fetchAndStoreAllCities } = require('../services/dataFetcher');

// GET /api/cities - Get latest data for all 10 cities
router.get('/cities', async (req, res) => {
  try {
    // Aggregate: latest record per city
    const latestData = await CityData.aggregate([
      { $sort: { timestamp: -1 } },
      {
        $group: {
          _id: '$city',
          doc: { $first: '$$ROOT' }
        }
      },
      { $replaceRoot: { newRoot: '$doc' } },
      { $sort: { city: 1 } }
    ]);

    res.json({ success: true, data: latestData, count: latestData.length });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/cities/:cityName - Get latest data for a specific city
router.get('/cities/:cityName', async (req, res) => {
  try {
    const city = decodeURIComponent(req.params.cityName);
    const latest = await CityData.findOne({ city })
      .sort({ timestamp: -1 })
      .lean();

    if (!latest) {
      return res.status(404).json({ success: false, error: 'City not found' });
    }

    res.json({ success: true, data: latest });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/cities/:cityName/history - Get last 7-15 days of data for trend graphs
router.get('/cities/:cityName/history', async (req, res) => {
  try {
    const city = decodeURIComponent(req.params.cityName);
    const days = Math.min(parseInt(req.query.days) || 7, 15);
    const since = new Date();
    since.setDate(since.getDate() - days);

    // Get one data point per hour (to avoid flooding; group by hour)
    const history = await CityData.aggregate([
      {
        $match: {
          city,
          timestamp: { $gte: since }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$timestamp' },
            month: { $month: '$timestamp' },
            day: { $dayOfMonth: '$timestamp' },
            hour: { $hour: '$timestamp' }
          },
          temperature: { $avg: '$weather.temperature' },
          humidity: { $avg: '$weather.humidity' },
          aqi: { $avg: '$aqi.value' },
          timestamp: { $first: '$timestamp' }
        }
      },
      { $sort: { timestamp: 1 } },
      {
        $project: {
          _id: 0,
          timestamp: 1,
          temperature: { $round: ['$temperature', 1] },
          humidity: { $round: ['$humidity', 0] },
          aqi: { $round: ['$aqi', 1] }
        }
      }
    ]);

    res.json({ success: true, city, days, data: history });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/refresh - Manually trigger a data refresh
router.post('/refresh', async (req, res) => {
  try {
    res.json({ success: true, message: 'Data refresh initiated' });
    // Run async without blocking response
    fetchAndStoreAllCities().catch(console.error);
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/stats - Dashboard statistics
router.get('/stats', async (req, res) => {
  try {
    const totalRecords = await CityData.countDocuments();
    const oldest = await CityData.findOne().sort({ timestamp: 1 }).select('timestamp').lean();
    const newest = await CityData.findOne().sort({ timestamp: -1 }).select('timestamp').lean();
    const citiesTracked = await CityData.distinct('city');

    res.json({
      success: true,
      stats: {
        totalRecords,
        citiesTracked: citiesTracked.length,
        oldestRecord: oldest?.timestamp,
        newestRecord: newest?.timestamp
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
