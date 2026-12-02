
import { NavLink } from "react-router-dom";

function Navbar({ darkMode, toggleTheme }) {
  return (
    <nav className="navbar">
      <NavLink to="/" className="brand">
        <span className="brand-icon">☀</span>
        <span>SkyCast</span>
      </NavLink>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </div>

      <button className="theme-button" onClick={toggleTheme}>
        {darkMode ? "☀ Light Mode" : "☾ Dark Mode"}
      </button>
    </nav>
  );
}

export default Navbar;
