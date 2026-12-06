# Weather Forecast (React)

A simple weather app built with React. Search for any city and see its current weather.

## Features

- Search weather by city name
- Shows temperature, humidity, wind speed and chance of rain
- Loads Dehradun's weather automatically on startup
- Loading indicator while data is being fetched
- Error message when a city is not found

## Tech Stack

- React (with Vite)
- Open-Meteo API (geocoding + weather forecast, no API key needed)
- CSS

## How It Works

1. The user types a city name and clicks Search.
2. The geocoding API converts the city name into latitude and longitude.
3. The weather API uses those coordinates to return the current weather.
4. The data is saved in state, and React re-renders the page.

## React Concepts Used

- Components and props (`App`, `SearchBar`, `WeatherCard`, `WeatherStat`)
- `useState` for weather, loading and error state
- `useEffect` to load a default city on first render
- Controlled input
- Passing a function as a prop (child to parent communication)
- `async` / `await` with `fetch`
- Error handling with `try` / `catch` / `finally`

## Run Locally

```bash
git clone https://github.com/tusharsinghrathore10/weather-forecast-react.git
cd weather-forecast-react
npm install
npm run dev
```

## Future Improvements

- 5-day forecast
- Search by current location
- Temperature unit toggle (°C / °F)
