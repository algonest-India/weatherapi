const express = require('express');
const router = express.Router();
const { getWeather, searchCities } = require('../controllers/weatherController');

// Home page
router.get('/', (req, res) => {
  res.render('index', { weather: null, error: null, city: '' });
});

// Search for weather
router.post('/search', async (req, res) => {
  const city = req.body.city?.trim();

  if (!city) {
    return res.render('index', { 
      weather: null, 
      error: 'Please enter a city name', 
      city: '' 
    });
  }

  try {
    const weatherData = await getWeather(city);
    res.render('index', { 
      weather: weatherData, 
      error: null, 
      city: city 
    });
  } catch (error) {
    res.render('index', { 
      weather: null, 
      error: error.message, 
      city: city 
    });
  }
});

// API endpoint for weather data
router.get('/api/weather/:city', async (req, res) => {
  const city = req.params.city;

  try {
    const weatherData = await getWeather(city);
    res.json({
      success: true,
      data: weatherData
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router;
