import { useState } from 'react';
import { menuCategories, menuItems } from '../data/menuData';
import './Menu.css';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems =
    activeCategory === 'All'
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="section menu-section">
      <div className="container">
        <div className="menu-header">
          <span className="section-eyebrow">Seasonal Kitchen</span>
          <h2 className="section-title">Our Menu</h2>
          <p className="section-subtitle">
            Crafted daily with ingredients from local Pacific Northwest farms
            and finished over our open wood hearth.
          </p>
        </div>

        <div className="menu-tabs" role="tablist" aria-label="Menu categories">
          {menuCategories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`menu-tab ${activeCategory === category ? 'is-active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="menu-grid">
          {filteredItems.map((item) => (
            <article key={item.id} className="menu-card">
              <div className="menu-card-top">
                <h3 className="menu-card-title">{item.name}</h3>
                <span className="menu-card-price">{item.price}</span>
              </div>
              <p className="menu-card-desc">{item.description}</p>
              <div className="menu-card-meta">
                <span className="menu-card-category">{item.category}</span>
                {item.badge && (
                  <span
                    className={`menu-badge ${
                      item.badge === 'Vegetarian' || item.badge === 'Vegan'
                        ? 'menu-badge-olive'
                        : ''
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}