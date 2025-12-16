import { useState } from "react";
import api from "../services/api";
import "../Weather.css"

function Weather() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const getWeather = async () => {
    if (!city) return;
    try {
      setLoading(true);
      setError("");
      const res = await api.get(`weather/?city=${city}`);
      setData(res.data);
    } catch {
      setData(null);
      setError("City not found");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>🌤 Weather App</h2>

        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button onClick={getWeather}>Get Weather</button>

        {loading && <p className="info">Loading...</p>}
        {error && <p className="error">{error}</p>}

        {data && (
          <div className="result">
            <h3>{data.city}</h3>
            <p>🌡 Temperature: {data.temperature}°C</p>
            <p>💧 Humidity: {data.humidity}%</p>
            <p>☁ {data.description}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Weather;
