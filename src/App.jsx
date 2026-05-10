import axios from "axios";
import { useState } from "react";
import { CircleFlag } from "react-circle-flags";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const key = import.meta.env.VITE_WEATHER_API_KEY;

  const getWeather = async () => {
    if (!city.trim()) {
      alert("Preencha o valor da cidade");
      return;
    }

    if (!key) {
      setError("Por favor, configure sua chave da API do OpenWeatherMap");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather`,
        {
          params: {
            q: city,
            appid: key,
            units: "metric",
            lang: "pt_br",
          },
        },
      );

      setWeather(response.data);
    } catch (error) {
      if (error.response && error.response.status === 404)
        setError("Cidade não encontrada");
      else setError("Erro ao buscar dados do clima");

      setWeather(null);
    }
    setLoading(false);
  };

  function handleSubmit(e) {
    e.preventDefault();
    getWeather();
  }

  return (
    <div className="app">
      <div className="container">
        <h1>Clima Tempo</h1>
        <form className="search-form" onSubmit={handleSubmit}>
          <input
            type="text"
            className="city-input"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Digite o nome da cidade"
          />

          <button type="submit" disabled={loading} className="search-btn">
            {loading ? "Buscando..." : "Procurar"}
          </button>
        </form>
        {error && (
          <div className="error">
            <p>{error}</p>
            {error.includes("chave da API") && (
              <p>
                <a
                  href="https://openweathermap.org/api"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Clique aqui para obter uma chave gratuita
                </a>
              </p>
            )}
          </div>
        )}
        {weather && (
          <div className="weather-card">
            <h2>
              {weather.name}, {weather.sys.country}
              <CircleFlag
                className="country-flag"
                countryCode={weather.sys.country.toLowerCase()}
              />
            </h2>
            <div className="temperature">
              {Math.round(weather.main.temp)} °C
            </div>
            <div className="description">{weather.weather[0].description}</div>
            <div className="details">
              {weather.main.feels_like && (
                <div className="detail">
                  <span>Sensação térmica:</span>
                  <span>{Math.round(weather.main.feels_like)} °C</span>
                </div>
              )}
              <div className="detail">
                <span>Umidade:</span>
                <span>{weather.main.humidity}%</span>
              </div>
              <div className="detail">
                <span>Vento:</span>
                <span>{weather.wind.speed} m/s</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
