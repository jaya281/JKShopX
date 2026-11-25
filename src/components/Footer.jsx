
import "./Footer.css";
import {
  FaLinkedinIn,
  FaFacebookF,
  FaInstagram,
  FaPinterestP,
} from "react-icons/fa";

export default function Footer({ onToast }) {
  return (
    <footer className="jk-footer" id="footer">

      <div className="footer-newsletter">
        <span className="footer-eyebrow">THE JK EXPERIENCE</span>
        <h2>Stay in Style.</h2>

        <p>
          Discover new arrivals, exclusive collections
          and timeless fashion inspiration.
        </p>

        <button
          className="footer-subscribe"
          onClick={() => onToast("Thank you for your interest in JK Fashion!")}
        >
          EXPLORE COLLECTION ↗
        </button>
      </div>

      <div className="footer-divider"></div>

      <div className="footer-main">

        <div className="footer-brand">

          <a className="footer-logo" href="#top">
            JK<span>.</span>
          </a>

          <p>
            Redefining everyday fashion
            through timeless elegance.
          </p>

          {/* SOCIAL MEDIA ICONS */}
          <div className="footer-socials">

            <a
              href="https://www.linkedin.com/in/jaya-kumarjk-jk/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn />
            </a>

            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <FaFacebookF />
            </a>

            <a
              href="https://www.instagram.com/darkwolf._007?bqrl=MTd6MDZ6NjR6dDZx"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>

            <a
              href="https://www.pinterest.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pinterest"
            >
              <FaPinterestP />
            </a>

          </div>
        </div>

        <div className="footer-column">
          <h3>SHOP</h3>
          <a href="#shop">All Collections</a>
          <a href="#shop">Men's Fashion</a>
          <a href="#shop">Women's Fashion</a>
          <a href="#shop">Accessories</a>
        </div>

        <div className="footer-column">
          <h3>EXPLORE</h3>
          <a href="#story">Our Story</a>
          <a href="#shop">New Arrivals</a>
          <a href="#shop">Trending Styles</a>
          <a href="#top">Home</a>
        </div>

        <div className="footer-column">
          <h3>CONTACT</h3>

          <button
            onClick={() =>
              onToast("Contact us at hello@jkfashion.com")
            }
          >
            Email Us
          </button>

          <a href="#footer">Customer Support</a>
          <a href="#footer">Privacy Policy</a>
          <a href="#footer">Terms & Conditions</a>
        </div>

      </div>

      <div className="footer-bottom">
        <span>© 2026 JK FASHION. ALL RIGHTS RESERVED.</span>

        <p>CRAFTED WITH STYLE. WORN WITH CONFIDENCE.</p>

        <a href="#top">BACK TO TOP ↑</a>
      </div>

    </footer>
  );
}
