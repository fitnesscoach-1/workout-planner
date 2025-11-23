import { useState } from "react";

function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      {/* Hamburger icon */}
      <button
        onClick={() => setOpen(!open)}
        style={{
          background: "transparent",
          border: "none",
          fontSize: "30px",
          cursor: "pointer",
          display: "none"   // we will show it ONLY on mobile using CSS
        }}
        className="menu-icon"
      >
        ☰
      </button>

      {/* Mobile menu */}
      {open && (
        <div className="mobile-menu">
          <p>HOME</p>
          <p>FEATURES</p>
          <p>CONTACT</p>
        </div>
      )}
    </div>
  );
}

export default MobileMenu;
