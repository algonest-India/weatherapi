# Weather API App

A weather application built with **Express.js** and **EJS** that fetches real-time weather data from [weatherapi.com](https://www.weatherapi.com/).

## Features

- 🌤️ Real-time weather data fetching
- 🔍 Search weather by city name
- 🌡️ Display temperature in both Celsius and Fahrenheit
- 💨 Wind speed, humidity, and pressure information
- 👁️ Visibility and UV index
- 🌍 Air quality data (PM2.5 and PM10)
- 📱 Responsive design
- ⚡ Beautiful gradient UI

## Folder Structure

```
weatherapi/
├── app.js                          # Main application file
├── package.json                    # Project dependencies
├── .env.example                    # Environment variables template
├── .gitignore                      # Git ignore file
├── routes/
│   └── weather.js                  # Weather routes
├── controllers/
│   └── weatherController.js        # Weather logic and API calls
├── views/
│   ├── index.ejs                   # Main page
│   ├── 404.ejs                     # Not found page
│   └── error.ejs                   # Error page
└── public/
    └── style.css                   # Styling
```

## Installation

1. **Clone or navigate to the project folder:**
   ```bash
   cd weatherapi
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create a `.env` file:**
   ```bash
   cp .env.example .env
   ```

4. **Add your API key:**
   - Sign up at [weatherapi.com](https://www.weatherapi.com/)
   - Copy your API key
   - Update the `.env` file:
     ```
     PORT=3000
     WEATHER_API_KEY=your_api_key_here
     NODE_ENV=development
     ```

## Usage

### Start the server:

```bash
npm start
```

Or for development with auto-reload:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## API Endpoints

### Web Routes

- **GET `/`** - Home page with search form
- **POST `/search`** - Search for weather by city

### API Routes

- **GET `/api/weather/:city`** - Get weather data as JSON
  - Example: `http://localhost:3000/api/weather/London`
  - Returns JSON response with weather data

## Dependencies

- **express** - Web framework
- **ejs** - Template engine
- **axios** - HTTP client for API calls
- **dotenv** - Environment variables management
- **nodemon** (dev) - Auto-restart during development

## Sample Response

```json
{
  "success": true,
  "data": {
    "location": {
      "name": "London",
      "region": "City of London, England",
      "country": "United Kingdom",
      "lat": 51.52,
      "lon": -0.11
    },
    "current": {
      "temp_c": 15.5,
      "temp_f": 59.9,
      "feelslike_c": 14.2,
      "condition": {
        "text": "Partly cloudy",
        "icon": "//cdn.weatherapi.com/weather/64x64/day/122.png"
      },
      "humidity": 72,
      "wind_kph": 12.5,
      "uv": 3.5
    }
  }
}
```

## Error Handling

- Invalid city names return an error message
- Missing API key will result in authorization errors
- Network errors are caught and displayed to the user

## License

ISC

## Support

For issues with the weather API, visit [weatherapi.com documentation](https://www.weatherapi.com/docs/)
