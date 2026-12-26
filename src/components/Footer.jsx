import { restaurantInfo } from '../data/menuData';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="footer" className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <h3>{restaurantInfo.name}</h3>
          <p>{restaurantInfo.tagline}</p>
        </div>

        <div className="footer-column">
          <h4>Explore</h4>
          <ul>
            <li><a href="#hero">Home</a></li>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#about">Our Story</a></li>
            <li><a href="#reservation">Reserve a Table</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Visit Us</h4>
          <p>{restaurantInfo.address}</p>
          <p>{restaurantInfo.city}</p>
          <p className="footer-contact">{restaurantInfo.phone}</p>
          <p className="footer-contact">{restaurantInfo.email}</p>
        </div>

        <div className="footer-column">
          <h4>Hours</h4>
          <ul className="footer-hours">
            {restaurantInfo.hours.map((entry) => (
              <li key={entry.days}>
                <span>{entry.days}</span>
                <span>{entry.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>&copy; {year} {restaurantInfo.name}. All rights reserved.</p>
          <p className="footer-credit">Portfolio Concept · Built with React &amp; Vite</p>
        </div>
      </div>
    </footer>
  );
}