
import { products } from "../data/products";
import Icon from "./Icon";

function ProductCard({ product, isSaved, onAddToCart, onToggleWishlist }) {
  return (
    <article className="product-card">
      <div className={`product-image ${product.tone}`}>
        <img src={product.image} alt={product.name} loading="lazy" />

        {product.label && (
          <span className="product-label">{product.label}</span>
        )}

        <button
          className={`favorite-button ${isSaved ? "is-saved" : ""}`}
          onClick={() => onToggleWishlist(product)}
          aria-label={isSaved ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={isSaved}
        >
          <Icon name="heart" size={18} />
        </button>

        <button className="quick-add" onClick={() => onAddToCart(product)}>
          <Icon name="plus" size={17} /> Quick Add
        </button>
      </div>

      <div className="product-meta">
        <div>
          <h3>{product.name}</h3>
          <span>{product.category}</span>
        </div>

        <p className="product-price">
          {product.oldPrice && <del>${product.oldPrice}</del>}
          ${product.price}
        </p>
      </div>
    </article>
  );
}

export default function ProductSection({
  activeCategory,
  filteredProducts,
  onAddToCart,
  onCategoryChange,
  onClearFilters,
  onToggleWishlist,
  setSort,
  sort,
  wishlist,
}) {
  const categories = [
    "Everything",
    "Home",
    "Books",
    "Accessories",
  ];

  return (
    <section className="product-section section-wrap" id="shop">

      <div className="section-heading product-heading">
        <div>
          <p className="eyebrow">THE LUXURY COLLECTION</p>
          <h2 id="shop-title">Curated For You.</h2>
          <p className="shop-description">
            Discover timeless pieces made for your style.
          </p>
        </div>

        <label className="sort-control">
          <span>Sort by</span>
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value)}
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </label>
      </div>

      <div className="shop-toolbar">
        <div className="filter-list">
          {categories.map((category) => (
            <button
              key={category}
              className={activeCategory === category ? "active" : ""}
              onClick={() => onCategoryChange(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <span className="results-count">
          {filteredProducts.length} Products
        </span>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isSaved={wishlist.includes(product.id)}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
            />
          ))}
        </div>
      ) : (
        <div className="empty-results">
          <p>No products found in this collection.</p>
          <button className="text-link" onClick={onClearFilters}>
            Clear Filters <Icon name="arrow" size={16} />
          </button>
        </div>
      )}
    </section>
  );
}
