
import Icon from "./Icon";
import "./Newsletter.css";

export default function Newsletter({ onToast }) {
  function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const email = new FormData(form).get("email");

    if (email) {
      onToast?.("Welcome to the JK Fashion private circle!");
      form.reset();
    }
  }

  return (
    <section className="newsletter" id="newsletter">

      <div className="newsletter-frame">

        <div className="newsletter-top">
          <span>JK / PRIVATE COLLECTION</span>
          <span>EST. 2026</span>
        </div>

        <div className="newsletter-content">

          <div className="newsletter-left">
            <p className="newsletter-eyebrow">
              THE ART OF BEING DIFFERENT
            </p>

            <h2>
              Beyond<br />
              <em>Ordinary.</em>
            </h2>

            <div className="newsletter-gold-line"></div>

            <p className="newsletter-description">
              A private invitation to discover exceptional style,
              exclusive arrivals and timeless fashion.
            </p>

            <span className="newsletter-signature">
              JK FASHION — YOUR STYLE, YOUR LEGACY.
            </span>
          </div>

          <div className="newsletter-right">
            <div className="newsletter-monogram">JK</div>

            <p className="newsletter-join">
              JOIN THE INNER CIRCLE
            </p>

            <form onSubmit={handleSubmit}>
              <input
                type="email"
                name="email"
                placeholder="Your email address"
                aria-label="Your email address"
                required
              />

              <button type="submit" aria-label="Subscribe">
                <Icon name="arrow" size={20} />
              </button>
            </form>

            <span className="newsletter-privacy">
              PRIVATE NOTES. EXCLUSIVE STYLE. NO SPAM.
            </span>
          </div>

        </div>

        <div className="newsletter-bottom">
          <span>DISCOVER THE EXTRAORDINARY</span>
          <span>JK  FASHION</span>
        </div>

      </div>
    </section>
  );
}
