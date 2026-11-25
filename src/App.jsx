import { useMemo, useState } from "react";
import AnnouncementBar from "./components/AnnouncementBar";
import CartDrawer from "./components/CartDrawer";
import CategorySection from "./components/CategorySection";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Newsletter from "./components/Newsletter";
import ProductSection from "./components/ProductSection";
import StorySection from "./components/StorySection";
import Toast from "./components/Toast";
import { products } from "./data/products";

export default function App() {
  const [activeCategory, setActiveCategory] = useState("Everything");
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [cart, setCart] = useState({});
  const [wishlist, setWishlist] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState("");

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    const matches = products.filter((product) => {
      const categoryMatches =
        activeCategory === "Everything" || product.category === activeCategory;
      const searchMatches =
        !query ||
        `${product.name} ${product.category}`.toLowerCase().includes(query);
      return categoryMatches && searchMatches;
    });

    if (sort === "price-low") return [...matches].sort((a, b) => a.price - b.price);
    if (sort === "price-high") return [...matches].sort((a, b) => b.price - a.price);
    return matches;
  }, [activeCategory, search, sort]);

  const cartCount = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);

  function showToast(message) {
    setToast(message);
    window.clearTimeout(showToast.timeout);
    showToast.timeout = window.setTimeout(() => setToast(""), 2400);
  }

  function addToCart(product) {
    setCart((current) => ({
      ...current,
      [product.id]: (current[product.id] || 0) + 1,
    }));
    showToast(`${product.name} added to your bag`);
  }

  function changeQuantity(productId, amount) {
    setCart((current) => {
      const next = { ...current };
      const quantity = (next[productId] || 0) + amount;
      if (quantity <= 0) delete next[productId];
      else next[productId] = quantity;
      return next;
    });
  }

  function toggleWishlist(product) {
    const isSaved = wishlist.includes(product.id);
    setWishlist((current) =>
      isSaved
        ? current.filter((id) => id !== product.id)
        : [...current, product.id],
    );
    showToast(isSaved ? "Removed from saved pieces" : "Saved for later");
  }

  function selectCategory(category) {
    setActiveCategory(category);
    setMobileMenuOpen(false);
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
  }

  function handleWishlistClick() {
    setActiveCategory("Everything");
    setSearch("");
    showToast(
      wishlist.length
        ? `${wishlist.length} ${wishlist.length === 1 ? "piece" : "pieces"} saved for later`
        : "Tap a heart to save your favorite pieces",
    );
  }

  function clearFilters() {
    setSearch("");
    setActiveCategory("Everything");
  }

  return (
    <div className="app-shell">
      <AnnouncementBar />
      <Header
        cartCount={cartCount}
        mobileMenuOpen={mobileMenuOpen}
        onCartOpen={() => setCartOpen(true)}
        onCategorySelect={selectCategory}
        onMobileMenuClose={() => setMobileMenuOpen(false)}
        onMobileMenuToggle={() => setMobileMenuOpen((open) => !open)}
        onSearchChange={setSearch}
        onWishlistClick={handleWishlistClick}
        search={search}
        searchOpen={searchOpen}
        setSearchOpen={setSearchOpen}
        wishlistCount={wishlist.length}
      />
      <main id="top">
        <Hero onShopClick={() => selectCategory("Everything")} />
        <CategorySection
          activeCategory={activeCategory}
          onCategorySelect={selectCategory}
        />
        <ProductSection
          activeCategory={activeCategory}
          filteredProducts={filteredProducts}
          onAddToCart={addToCart}
          onCategoryChange={setActiveCategory}
          onClearFilters={clearFilters}
          onToggleWishlist={toggleWishlist}
          setSort={setSort}
          sort={sort}
          wishlist={wishlist}
        />
        <StorySection onToast={showToast} />
        <Newsletter onToast={showToast} />
      </main>
      <Footer onToast={showToast} />
      <Toast message={toast} />
      {cartOpen && (
        <CartDrawer
          cart={cart}
          cartCount={cartCount}
          onChangeQuantity={changeQuantity}
          onClose={() => setCartOpen(false)}
          onToast={showToast}
        />
      )}
    </div>
  );
}
