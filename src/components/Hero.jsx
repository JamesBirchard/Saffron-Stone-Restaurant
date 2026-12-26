import { restaurantInfo } from '../data/menuData';
import './Hero.css';

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-overlay" />
      <div className="container hero-content">
        <span className="hero-eyebrow">Portland, Oregon · Est. 2021</span>
        <h1 className="hero-title">
          Wood-Fired Plates, <em>Crafted for Gathering.</em>
        </h1>
        <p className="hero-subtitle">
          {restaurantInfo.tagline} Locally sourced ingredients, open-hearth
          cooking, and a menu that shifts with the seasons.
        </p>
        <div className="hero-actions">
          <a href="#reservation" className="btn btn-primary">
            Reserve a Table
          </a>
          <a href="#menu" className="btn hero-btn-outline">
            Explore Menu
          </a>
        </div>
      </div>
    </section>
  );
}