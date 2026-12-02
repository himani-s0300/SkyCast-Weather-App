
import { useEffect, useState } from "react";
import { getWeather } from "../services/weatherApi";
import WeatherCard from "../components/WeatherCard";

function Home({ temperatureUnit, setTemperatureUnit }) {
  const [city, setCity] = useState("Kathmandu,np");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchWeather() {
      try {
        setLoading(true);
        setError("");
        const data = await getWeather(city);
        setWeather(data);
      } catch (err) {
        setError(err.message);
        setWeather(null);
      } finally {
        setLoading(false);
      }
    }

    fetchWeather();
  }, [city]);

  return (
    <main className="home">
      <section className="hero-layout">
        <div className="hero-copy">
          <span className="eyebrow">YOUR WEATHER COMPANION</span>

          <h1>
            Discover the weather.
            <span>Plan your day.</span>
          </h1>

          <p>
            Stay one step ahead of the weather with live
            conditions and forecasts from cities around
            the world.
          </p>

          <div className="city-controls">
            <label htmlFor="city">Explore a city</label>

            <div className="control-row">
              <select
                id="city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              >
                <option value="Kathmandu,np">Kathmandu</option>
                <option value="London,uk">London</option>
                <option value="Tokyo,jp">Tokyo</option>
                <option value="New York,us">New York</option>
                <option value="Sydney,au">Sydney</option>
                <option value="Dubai,ae">Dubai</option>
              </select>

              <button
                className="unit-button"
                onClick={() =>
                  setTemperatureUnit(
                    temperatureUnit === "C" ? "F" : "C"
                  )
                }
              >
                °{temperatureUnit === "C" ? "F" : "C"}
              </button>
            </div>
          </div>

          <div className="hero-note">
            <span className="live-dot"></span>
            Live weather information
          </div>
        </div>

        <div className="weather-area">
          <div className="weather-decoration decoration-one"></div>
          <div className="weather-decoration decoration-two"></div>

          {loading && (
            <div className="status-card">
              <p>Getting the latest weather...</p>
            </div>
          )}

          {error && <p className="error">{error}</p>}

          {weather && !loading && (
            <WeatherCard
              weather={weather}
              temperatureUnit={temperatureUnit}
            />
          )}
        </div>
      </section>

      <section className="bottom-note">
        <div>
          <span className="bottom-icon">✦</span>
          <p>Weather updates for your favourite cities</p>
        </div>
        <span>Powered by OpenWeather</span>
      </section>
    </main>
  );
}

export default Home;
