
import Icon from "./Icon";
import "./StorySection.css";

export default function StorySection({ onToast }) {
  return (
    <section className="story-section" id="story">

      <div className="story-image-wrap">
        <div
          className="story-image"
          role="img"
          aria-label="Luxury fashion editorial collection"
        />

        <div className="story-image-label">
          <span>JK FASHION</span>
          <span>EST. 2026</span>
        </div>

        <div className="story-image-number">01</div>
      </div>

      <div className="story-copy">

        <p className="story-eyebrow">
          <span className="eyebrow-line" />
          THE JK PHILOSOPHY
        </p>

        <span className="story-small-title">
          BEYOND FASHION. BEYOND TRENDS.
        </span>

        <h2>
          Style is<br />
          <em>an identity.</em>
        </h2>

        <div className="story-gold-line" />

        <p className="story-description">
          At JK Fashion, we believe true luxury is more than
          what you wear. It is confidence, individuality and
          the freedom to express your own story.
        </p>

        <p className="story-description">
          Discover thoughtfully selected styles that bring
          timeless elegance into every moment.
        </p>

        <button
          className="story-link"
          onClick={() =>
            onToast?.("Welcome to the world of JK Fashion.")
          }
        >
          Discover Our Story
          <Icon name="arrow" size={17} />
        </button>

        <div className="story-signature">
          <span>JK</span>
          <p>YOUR STYLE. YOUR LEGACY.</p>
        </div>

      </div>

      <span className="story-doodle" aria-hidden="true"></span>

    </section>
  );
}
