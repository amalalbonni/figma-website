
import { useState } from "react";
import "./Header.css";

import Vector2 from "../../assets/images/Vector2.svg";
import Vector1 from "../../assets/images/Vector1.svg";
import logo from "../../assets/images/logo.svg";
import tab from "../../assets/images/tab.svg";
import menuIcon from "../../assets/images/tabler_menu-deep.svg";

const navigationLinks = [
  { label: "Overview", href: "#frame-1710" },
  { label: "Leadership", href: "#awards" },
  { label: "Strategic Review", href: "#certifications" },
  { label: "Business Review", href: "#financial-highlights" },
  { label: "Sustainability Review ", href: "#financial-highlights" },
  { label: "Financial Statments", href: "#financial-highlights" },
  
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={`site-header ${menuOpen ? "menu-is-open" : ""}`}>
      <div className="header-language">
        <span>العربية</span>
        <img src={tab} alt="" />
      </div>

      <div className="header-logo">
        <img src={logo} alt="SAIB Logo" />
        
      </div>

      <button
        className="header-menu"
        type="button"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? (
          <span className="menu-close-icon">×</span>
        ) : (
          <>
            <span>MENU</span>
            <img src={menuIcon} alt="" />
          </>
        )}
      </button>

      {menuOpen && (
        <nav className="header-dropdown">
          <div className="menu-mountain-track" aria-hidden="true">
            <img src={Vector2} alt="" />
            <img src={Vector1} alt="" />

            
          </div>

          <div className="menu-links">
            {navigationLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

export default Header;
