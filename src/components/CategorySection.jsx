
import { categories } from "../data/products";
import Icon from "./Icon";
import "./CategorySection.css";

export default function CategorySection({
  activeCategory,
  onCategorySelect
}) {
  return (
    <section
      className="category-section section-wrap"
      aria-labelledby="category-title"
      id="collections"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">
            THE WORLD OF JK FASHION
          </p>

          <h2 id="category-title">
            Discover Your <em>Style.</em>
          </h2>

          <p className="category-subtitle">
            Explore exclusive collections crafted for every occasion.
          </p>
        </div>

        <button
          className="text-link"
          onClick={() => onCategorySelect("Everything")}
        >
          Explore All Collections
          <Icon name="arrow" size={16} />
        </button>
      </div>

      <div className="category-grid">
        {categories.map((category, index) => (
          <button
            className={`category-card category-${index} ${
              activeCategory === category.name ? "selected" : ""
            }`}
            key={category.name}
            onClick={() => onCategorySelect(category.name)}
            aria-pressed={activeCategory === category.name}
          >
            <img
              src={`https://images.unsplash.com/${category.image}?auto=format&fit=crop&w=700&q=80`}
              alt={category.name}
              loading="lazy"
            />

            <span className="category-card-label">
              <span>{category.name}</span>
              <Icon name="arrow" size={17} />
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
