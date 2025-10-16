import React, { useState } from "react";

const Weather = () => {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState("");

  // 🔑 Replace with your actual OpenWeatherMap API key
  const apiKey = "9136c93731ba46c4c6183c262017da49";

  const handleFetchWeather = async () => {
    if (!city) {
      setError("Please enter a city name");
      setWeatherData(null);
      return;
    }
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );
      const data = await response.json();
      if (data.cod === 200) {
        setWeatherData(data);
        setError("");
      } else {
        setError("City not found");
        setWeatherData(null);
      }
    } catch (err) {
      setError("Error fetching weather");
      setWeatherData(null);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Weather App</h1>
      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{ padding: "10px", width: "200px" }}
      />
      <button
        onClick={handleFetchWeather}
        style={{ padding: "10px 20px", marginLeft: "10px" }}
      >
        Get Weather
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {weatherData && (
        <div style={{ marginTop: "30px" }}>
          <h2>{weatherData.name}</h2>
          <p>Temperature: {weatherData.main.temp}°C</p>
          <p>Humidity: {weatherData.main.humidity}%</p>
          <p>Condition: {weatherData.weather[0].main}</p>
        </div>
      )}
    </div>
  );
};

export default Weather;
