import React from 'react'
import WeatherStat from './WeatherStat'

function WeatherCard({ city, temperature, humidity, wind, rain }) {
  return (
    <div className="weather-card">
      <h2 className="city">{city}</h2>
      <p className="temperature-label">Temperature</p>
      <p className="temperature">{temperature}</p>
      <WeatherStat label="Humidity" value={humidity} />
      <WeatherStat label="Wind Speed" value={wind} />
      <WeatherStat label="Rain Chance" value={rain} />
    </div>
  );
}

export default WeatherCard;
