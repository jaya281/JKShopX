
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./AnnouncementBar.css";

const images = [
  {
    src: "/images/image1.jpg",
    title: "JK NEW COLLECTION",
    text: "Discover the Art of Timeless Fashion",
    button: "EXPLORE COLLECTION",
  },
  {
    src: "/images/image2.jpg",
    title: "MEN'S COLLECTION",
    text: "Modern Style. Timeless Confidence.",
    button: "SHOP MEN",
  },
  {
    src: "/images/image3.jpg",
    title: "WOMEN'S COLLECTION",
    text: "Elegance Begins With You",
    button: "SHOP WOMEN",
  },
  {
    src: "/images/image4.jpg",
    title: "TRENDING STYLES",
    text: "Redefine Your Everyday Look",
    button: "DISCOVER MORE",
  },
  {
    src: "/images/image5.jpg",
    title: "PREMIUM COLLECTION",
    text: "Luxury Meets Comfort",
    button: "SHOP NOW",
  },
];

export default function AnnouncementBar() {
  return (
    <section className="jk-luxury-hero">

      <div
        id="fashionCarousel"
        className="carousel slide carousel-fade"
        data-bs-ride="carousel"
        data-bs-interval="3000"
      >

        <div className="carousel-indicators">
          {images.map((image, index) => (
            <button
              key={index}
              type="button"
              data-bs-target="#fashionCarousel"
              data-bs-slide-to={index}
              className={index === 0 ? "active" : ""}
              aria-current={index === 0 ? "true" : undefined}
              aria-label={`Slide ${index + 1}`}
            />
          ))}
        </div>

        <div className="carousel-inner">

          {images.map((image, index) => (
            <div
              className={`carousel-item ${
                index === 0 ? "active" : ""
              }`}
              key={index}
            >

              <img
                src={image.src}
                className="d-block w-100 jk-hero-image"
                alt={image.title}
              />

              <div className="jk-hero-overlay"></div>

              <div className="carousel-caption jk-hero-caption">

                <span className="jk-hero-subtitle">
                  EXCLUSIVE JK FASHION
                </span>

                <h1>{image.title}</h1>

                <p>{image.text}</p>

                <a href="#shop" className="jk-hero-button">
                  {image.button}
                  <span> ↗</span>
                </a>

              </div>

            </div>
          ))}

        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#fashionCarousel"
          data-bs-slide="prev"
          aria-label="Previous slide"
        >
          <span className="carousel-control-prev-icon" />
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#fashionCarousel"
          data-bs-slide="next"
          aria-label="Next slide"
        >
          <span className="carousel-control-next-icon" />
        </button>

      </div>
    </section>
  );
}
