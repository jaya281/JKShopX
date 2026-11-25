
import Icon from "./Icon";
import "./Header.css";

export default function Header({
  cartCount,
  mobileMenuOpen,
  onCartOpen,
  onCategorySelect,
  onMobileMenuClose,
  onMobileMenuToggle,
  onSearchChange,
  onWishlistClick,
  search,
  searchOpen,
  setSearchOpen,
  wishlistCount,
}) {
  return (
    <header className="site-header" id="top">

      {/* MOBILE MENU */}
      <button
        className="icon-button mobile-menu-button"
        aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        onClick={onMobileMenuToggle}
      >
        <Icon name={mobileMenuOpen ? "close" : "menu"} />
      </button>

      {/* LOGO */}
      <a className="wordmark" href="#top" aria-label="JK Fashion home">
        <span className="logo-main">JK</span>
        <span className="logo-dot">.</span>
        <span className="logo-subtitle">FASHION HOUSE</span>
      </a>

      {/* NAVIGATION */}
      <nav
        className={`main-nav ${mobileMenuOpen ? "is-open" : ""}`}
        aria-label="Main navigation"
      >
        <button onClick={() => {
          onCategorySelect("Everything");
          onMobileMenuClose();
        }}>
          SHOP ALL
        </button>

        <button onClick={() => {
          onCategorySelect("Women");
          onMobileMenuClose();
        }}>
         HOME
        </button>

        <button onClick={() => {
          onCategorySelect("Men");
          onMobileMenuClose();
        }}>
          BOOKS
        </button>

        <button onClick={() => {
          onCategorySelect("Accessories");
          onMobileMenuClose();
        }}>
          ACCESSORIES
        </button>

        <a href="#story" onClick={onMobileMenuClose}>
          OUR STORY
        </a>
      </nav>

      {/* HEADER ACTIONS */}
      <div className="header-actions">

        {/* SEARCH */}
        <form
          className={`search-control ${searchOpen ? "is-open" : ""}`}
          onSubmit={(event) => {
            event.preventDefault();

            document.getElementById("shop")?.scrollIntoView({
              behavior: "smooth"
            });

            onMobileMenuClose();
          }}
        >
          {searchOpen && (
            <input
              autoFocus
              aria-label="Search products"
              placeholder="Search collection..."
              value={search}
              onChange={(event) =>
                onSearchChange(event.target.value)
              }
            />
          )}

          <button
            className="icon-button"
            type={searchOpen ? "submit" : "button"}
            aria-label={searchOpen ? "Search products" : "Open search"}
            onClick={() => {
              if (!searchOpen) setSearchOpen(true);
              else if (!search) setSearchOpen(false);
            }}
          >
            <Icon name="search" />
          </button>
        </form>

        {/* WISHLIST */}
        <button
          className="icon-button wishlist-header"
          aria-label={`Saved items, ${wishlistCount}`}
          onClick={onWishlistClick}
        >
          <Icon name="heart" />

          {wishlistCount > 0 && (
            <span className="header-count">{wishlistCount}</span>
          )}
        </button>

        {/* CART */}
        <button
          className="icon-button bag-button"
          aria-label={`Open bag, ${cartCount} items`}
          onClick={onCartOpen}
        >
          <Icon name="bag" />
          <span className="bag-label">BAG</span>
          <span className="header-count">{cartCount}</span>
        </button>

      </div>
    </header>
  );
}
