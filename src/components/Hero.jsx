
import Icon from "./Icon";
import "./Hero.css";

export default function Hero({ onShopClick }) {
  return (
    <section className="hero" id="home">

      <div className="hero-copy">
        <p className="eyebrow">
          <span className="eyebrow-line" />
          THE ART OF LUXURY FASHION
        </p>

        <h1>
          Elegance in<br />
          <em>Every Detail.</em>
        </h1>

        <p className="hero-description">
          Discover timeless fashion, refined collections and
          statement pieces designed to make every moment special.
        </p>

        <button
          className="button button-dark"
          onClick={onShopClick}
        >
          Explore Collection
          <Icon name="arrow" size={17} />
        </button>

        <div className="hero-note">
          <div className="avatar-stack" aria-hidden="true">
            <span>J</span>
            <span>K</span>
            <span>R</span>
          </div>
          <span>
            Discover <strong>Premium Style</strong>
          </span>
        </div>
      </div>

      <div
        className="hero-art"
        role="img"
        aria-label="Luxury fashion collection"
      >
        <div className="hero-image" />

        <div className="hero-sticker">
          <span>JK</span>
          <strong>Luxury<br />Collection</strong>
          <span></span>
        </div>

        <div className="hero-image-caption">
          <span>THE LUXURY HOME</span>
          <span>01 / 01</span>
        </div>
      </div>

    </section>
  );
}
