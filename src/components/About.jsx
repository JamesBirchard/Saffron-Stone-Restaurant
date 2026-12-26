import { aboutStats } from '../data/menuData';
import './About.css';

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container about-grid">
        <div className="about-media">
          <img
            src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80"
            alt="Warm dining room interior at Saffron & Stone"
            className="about-image"
            loading="lazy"
          />
          <div className="about-image-accent" aria-hidden="true" />
        </div>

        <div className="about-content">
          <span className="section-eyebrow">Our Story</span>
          <h2 className="section-title">
            Rooted in Fire, Seasonality &amp; Good Company
          </h2>
          <p className="about-text">
            Saffron &amp; Stone began with a simple idea: bring people together
            around an open wood hearth and serve honest food shaped by the
            Pacific Northwest harvest. Every morning starts with fresh dough,
            house-made sauces, and produce delivered straight from local farms.
          </p>
          <p className="about-text">
            Whether you are stopping in for a weeknight plate of pasta or
            celebrating a milestone around a full table, our dining room is
            built to feel warm, unhurried, and welcoming.
          </p>

          <div className="about-stats">
            {aboutStats.map((stat) => (
              <div key={stat.label} className="about-stat">
                <span className="about-stat-value">{stat.value}</span>
                <span className="about-stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}