import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import './App.css'

function App() {

  const [weather, setWeather] = useState({
  city: "Dehradun",
  temperature: "30°C",
  humidity: "62%",
  wind: "12 km/h",
  rain: "40%",
});

useEffect(() => {
  handleSearch("Dehradun");
}, []);

  const [loading,setLoading] = useState(false);

  const [error, setError] = useState("");

async function handleSearch(cityName) {
  setLoading(true);
  setError("");

  try {
    const geoResponse = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1`
    );
    const geoData = await geoResponse.json();

    const latitude = geoData.results[0].latitude;
    const longitude = geoData.results[0].longitude;

    const weatherResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m&daily=precipitation_probability_max&timezone=auto&forecast_days=1`
    );
    const weatherData = await weatherResponse.json();

    setWeather({
      city: geoData.results[0].name,
      temperature: weatherData.current.temperature_2m + "°C",
      humidity: weatherData.current.relative_humidity_2m + "%",
      wind: weatherData.current.wind_speed_10m + " km/h",
      rain: weatherData.daily.precipitation_probability_max[0] + "%",
    });
  } catch (error) {
    setError("City not found. Please try again.");
  } finally {
    setLoading(false);
  }
}

  return (
    <div className="app">
    <h1>Weather Forecast</h1>
    <SearchBar onSearch={handleSearch} />
    {loading && <p>Loading...</p>}
    {error && <p>{error}</p>}
    <WeatherCard
    city={weather.city}
    temperature={weather.temperature}
    humidity={weather.humidity}
    wind={weather.wind}
    rain={weather.rain}
   />
    </div>
  )
}

export default App
