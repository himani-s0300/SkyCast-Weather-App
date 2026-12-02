
import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });

  const [temperatureUnit, setTemperatureUnit] = useState(() => {
    return localStorage.getItem("temperatureUnit") || "C";
  });

  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem("temperatureUnit", temperatureUnit);
  }, [temperatureUnit]);

  function toggleTheme() {
    setDarkMode((previous) => !previous);
  }

  return (
    <BrowserRouter>
      <div className={darkMode ? "app dark" : "app"}>
        <Navbar
          darkMode={darkMode}
          toggleTheme={toggleTheme}
        />

        <Routes>
          <Route
            path="/"
            element={
              <Home
                temperatureUnit={temperatureUnit}
                setTemperatureUnit={setTemperatureUnit}
              />
            }
          />

          <Route path="/about" element={<About />} />

          <Route path="/contact" element={<Contact />} />

          <Route
            path="*"
            element={<h2 className="page">Page Not Found</h2>}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
