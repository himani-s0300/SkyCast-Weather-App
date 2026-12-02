
function WeatherCard({ weather, temperatureUnit }) {
  const temperature =
    temperatureUnit === "F"
      ? (weather.temperature * 9) / 5 + 32
      : weather.temperature;

  return (
    <div className="weather-card">
      <div className="weather-card-top">
        <span className="weather-label">CURRENT WEATHER</span>
        <span className="weather-symbol">✦</span>
      </div>

      <div className="weather-location">
        <h2>{weather.city}</h2>
        <span className="location-label">Weather report</span>
      </div>

      <div className="temperature-section">
        <div>
          <h1>
            {temperature.toFixed(1)}°
            <span>{temperatureUnit}</span>
          </h1>
          <p>{weather.description}</p>
        </div>

        <img
          src={`https://openweathermap.org/img/wn/${weather.icon}@4x.png`}
          alt={weather.description}
        />
      </div>

      <div className="weather-divider"></div>

      <div className="weather-details">
        <div className="weather-detail">
          <span className="detail-icon">💧</span>
          <div>
            <small>Humidity</small>
            <strong>{weather.humidity}%</strong>
          </div>
        </div>

        <div className="weather-detail">
          <span className="detail-icon">☁</span>
          <div>
            <small>Conditions</small>
            <strong>{weather.condition}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;
