
function About() {
  return (
    <main className="page about-page">
      <span className="eyebrow">ABOUT SKYCAST</span>

      <h1>Weather at a glance.</h1>

      <p className="about-intro">
        SkyCast is a weather application that brings current
        weather information for cities around the world into
        one convenient place. It helps users check temperatures,
        humidity, and weather conditions with ease.
      </p>

      <section className="about-section">
        <h2>Our Features</h2>
        <p>
          Explore weather information for different cities,
          switch between Celsius and Fahrenheit, and choose
          between light and dark display modes.
        </p>
      </section>

      <section className="about-section">
        <h2>Technology</h2>
        <p>
          Developed with React and Vite, using React Router
          for navigation and the OpenWeather API for weather data.
        </p>
      </section>
    </main>
  );
}

export default About;
