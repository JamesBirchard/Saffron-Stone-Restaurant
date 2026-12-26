import { useState } from 'react';
import { restaurantInfo } from '../data/menuData';
import './Navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#hero" className="navbar-brand" onClick={closeMenu}>
          {restaurantInfo.name}
        </a>

        <button
          type="button"
          className={`navbar-toggle ${menuOpen ? 'is-open' : ''}`}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`navbar-links ${menuOpen ? 'is-open' : ''}`}>
          <a href="#menu" onClick={closeMenu}>
            Menu
          </a>
          <a href="#about" onClick={closeMenu}>
            About
          </a>
          <a href="#footer" onClick={closeMenu}>
            Hours &amp; Location
          </a>
          <a href="#reservation" className="btn btn-primary navbar-cta" onClick={closeMenu}>
            Reserve a Table
          </a>
        </nav>
      </div>
    </header>
  );
}