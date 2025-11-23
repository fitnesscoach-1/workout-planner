import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  return (
    <>
      {/* NAVBAR */}
      <div className="navbar-container">
        <div className="navbar-logo">Fitness with Shahzad</div>

        {/* Desktop Links */}
        <div className="navbar-links">
          <Link to="/home" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/workouts" onClick={() => setMenuOpen(false)}>Workouts</Link>
          <Link to="/diet plans" onClick={() => setMenuOpen(false)}>Diet Plans</Link>
          <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
        </div>

        {/* Mobile Menu Icon */}
        <div
          className="menu-icon"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          ☰
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? "active" : ""}`}>
        <Link to="/home" onClick={() => setMenuOpen(false)}>Home</Link>
        <Link to="/workouts" onClick={() => setMenuOpen(false)}>Workouts</Link>
        <Link to="/diet" onClick={() => setMenuOpen(false)}>Diet Plans</Link>
        <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
      </div>
    </>
  );
}
