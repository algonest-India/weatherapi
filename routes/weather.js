import express from 'express';
import { getWeather } from '../controllers/weatherController.js';

const router = express.Router();

/**
 * Home page route
 */
router.get('/', (req, res) => {
  res.render('index', { 
    weather: null, 
    error: null, 
    city: '' 
  });
});

/**
 * Search for weather (POST)
 * Handles form submissions from the home page
 */
router.post('/search', async (req, res, next) => {
  try {
    const city = req.body.city?.trim();

    if (!city) {
      return res.render('index', { 
        weather: null, 
        error: 'Please enter a city name', 
        city: '' 
      });
    }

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
      city: req.body.city?.trim() || '' 
    });
  }
});

/**
 * API endpoint for weather data (GET)
 * Returns JSON response for programmatic access
 */
router.get('/api/weather/:city', async (req, res, next) => {
  try {
    const city = decodeURIComponent(req.params.city);
    
    if (!city) {
      return res.status(400).json({
        success: false,
        error: 'City parameter is required'
      });
    }

    const weatherData = await getWeather(city);
    
    res.json({
      success: true,
      data: weatherData
    });
  } catch (error) {
    // Determine appropriate status code based on error type
    const statusCode = error.message.includes('not found') ? 404 : 
                      error.message.includes('API key') ? 401 : 400;
    
    res.status(statusCode).json({
      success: false,
      error: error.message
    });
  }
});

export default router;
