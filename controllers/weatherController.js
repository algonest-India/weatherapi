const axios = require('axios');

const API_KEY = process.env.WEATHER_API_KEY;
const BASE_URL = 'https://api.weatherapi.com/v1/current.json';

const getWeather = async (city) => {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        key: API_KEY,
        q: city,
        aqi: 'yes' // Include air quality data
      }
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error?.message || 'Unable to fetch weather data');
  }
};

const searchCities = async (query) => {
  try {
    const response = await axios.get('https://api.weatherapi.com/v1/current.json', {
      params: {
        key: API_KEY,
        q: query
      }
    });
    return response.data;
  } catch (error) {
    throw new Error('City not found');
  }
};

module.exports = {
  getWeather,
  searchCities
};
