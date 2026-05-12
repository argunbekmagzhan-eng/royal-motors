import { useState } from "react";
import { Link } from "react-router-dom";

const models = [
  {
    id: 1,
    name: "LX Series",
    desc: "Luxury defined",
    image:
      "https://i.pinimg.com/736x/50/d6/e7/50d6e78cc7bf8fdb54d118e041d36add.jpg",
  },
  {
    id: 2,
    name: "SX Series",
    desc: "Sporty. Bold. Dynamic.",
    image:
      "https://i.pinimg.com/736x/6d/fd/58/6dfd585e0540821f599459a7a30e79ad.jpg",
  },
  {
    id: 3,
    name: "EX Series",
    desc: "Electric. Clean. Powerful.",
    image:
      "https://i.pinimg.com/1200x/a4/ed/36/a4ed36fa4989bfc7d456cf3e3f5f260e.jpg",
  },
  {
    id: 4,
    name: "RX Series",
    desc: "Modern premium performance",
    image:
      "https://i.pinimg.com/736x/49/df/98/49df984da187e4cb2354b89c361205b3.jpg",
  },
];

const colorCars = {
  black: {
    label: "Midnight Black",
    image:
      "https://i.pinimg.com/1200x/f6/fb/1e/f6fb1ef5c7cc34792203ee66e83a8681.jpg",
  },
  blue: {
    label: "Ocean Blue",
    image:
      "https://i.pinimg.com/1200x/18/a2/8b/18a28b1775309dbccbd73ddd95f97912.jpg",
  },
  red: {
    label: "Racing Red",
    image:
      "https://i.pinimg.com/736x/bf/41/a0/bf41a00107e62edbbb1c7eb17499ab27.jpg",
  },
  silver: {
    label: "Silver Storm",
    image:
      "https://i.pinimg.com/1200x/54/d1/c6/54d1c6a1bab321e430e3758620b07463.jpg",
  },
};

export default function Home() {
  const [startIndex, setStartIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState("blue");
  const [isAnimating, setIsAnimating] = useState(false);

  const nextModels = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setStartIndex((prev) => (prev + 1) % models.length);
      setIsAnimating(false);
    }, 180);
  };

  const prevModels = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setStartIndex((prev) => (prev - 1 + models.length) % models.length);
      setIsAnimating(false);
    }, 180);
  };

  const currentModel = models[startIndex];

  return (
    <>
     <section className="video-hero">
  <video autoPlay muted loop playsInline className="hero-video">
    <source src="/videos/car.mp4" type="video/mp4" />
  </video>

  <div className="video-overlay"></div>

  <div className="hero-content">
    <p className="section-mini">Premium Luxury Car Showroom</p>
    <h1>ROYAL MOTORS</h1>
    <p>Premium cars with modern design and powerful performance.</p>

   <div className="hero-buttons">
  <Link to="/cars" className="btn hero-main-btn">
    Explore Cars →
  </Link>

  <a href="#about" className="btn outline-btn hero-second-btn">
    Book Test Drive
  </a>
</div>

  </div>
</section>

      <section className="models-showcase-section" id="models">
        <div className="section-title-box">
          <p className="section-mini">Our Collection</p>
          <h2>Our Models</h2>
        </div>

        <div className="single-model-slider">
          <button
            className="slider-btn slider-left"
            onClick={prevModels}
            type="button"
          >
            ‹
          </button>

          <div
            key={currentModel.id}
            className={`single-model-card ${
              isAnimating ? "model-card-exit" : "model-card-enter"
            }`}
          >
            <img src={currentModel.image} alt={currentModel.name} />
            <h3>{currentModel.name}</h3>
            <p>{currentModel.desc}</p>
            <Link to="/cars">Explore →</Link>
          </div>

          <button
            className="slider-btn slider-right"
            onClick={nextModels}
            type="button"
          >
            ›
          </button>
        </div>
      </section>

      <section className="interactive-car-section">
        <div className="section-title-box">
          <p className="section-mini">Interactive Showcase</p>
          <h2>Choose Your Color</h2>
        </div>

        <div className="interactive-car-card">
          <div className="interactive-left">
            <p className="section-mini">Premium Selection</p>
            <h3>Royal Sport Edition</h3>
            <p className="interactive-desc">
              Select a color theme and preview your future luxury ride with a
              dynamic premium showcase.
            </p>

            <div className="color-palette">
              <button
                type="button"
                className={`color-dot black ${
                  selectedColor === "black" ? "active-color" : ""
                }`}
                onClick={() => setSelectedColor("black")}
              ></button>

              <button
                type="button"
                className={`color-dot blue ${
                  selectedColor === "blue" ? "active-color" : ""
                }`}
                onClick={() => setSelectedColor("blue")}
              ></button>

              <button
                type="button"
                className={`color-dot red ${
                  selectedColor === "red" ? "active-color" : ""
                }`}
                onClick={() => setSelectedColor("red")}
              ></button>

              <button
                type="button"
                className={`color-dot silver ${
                  selectedColor === "silver" ? "active-color" : ""
                }`}
                onClick={() => setSelectedColor("silver")}
              ></button>
            </div>

            <div className="interactive-info-box">
              <span>Selected color</span>
              <strong>{colorCars[selectedColor].label}</strong>
            </div>

            <div className="hero-buttons">
              <Link to="/cars" className="btn">
                View Cars
              </Link>
              <button className="btn outline-btn">Reserve Now</button>
            </div>
          </div>

          <div className="interactive-right">
            <div className="floating-glow"></div>
            <img
              key={selectedColor}
              src={colorCars[selectedColor].image}
              alt={colorCars[selectedColor].label}
              className="interactive-car-image"
            />
          </div>
        </div>
      </section>

      <section className="technology-section" id="technology">
        <div className="technology-left">
          <p className="section-mini">Technology</p>
          <h2>Built with modern performance systems</h2>
          <p>
            Royal Motors delivers innovation through intelligent safety,
            efficient engineering and premium digital experience.
          </p>
        </div>

        <div className="technology-grid">
          <div className="tech-box">
            <span>01</span>
            <h3>Smart Drive</h3>
            <p>Advanced driver assistance and modern digital controls.</p>
          </div>

          <div className="tech-box">
            <span>02</span>
            <h3>Electric Future</h3>
            <p>Clean and efficient power with premium performance.</p>
          </div>

          <div className="tech-box">
            <span>03</span>
            <h3>Luxury Interior</h3>
            <p>Comfort, ambient lighting and elegant premium materials.</p>
          </div>

          <div className="tech-box">
            <span>04</span>
            <h3>Safety First</h3>
            <p>Reliable technology designed for confidence on every road.</p>
          </div>
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-card-large">
          <div className="about-left">
            <p className="section-mini">About Royal Motors</p>
            <h2>A modern luxury car marketplace</h2>
            <p>
              Royal Motors is designed as a premium car platform where users can
              explore models, view car details, place orders and enjoy a modern
              luxury experience.
            </p>
          </div>

          <div className="about-right">
            <div className="about-stat">
              <h3>120+</h3>
              <p>Luxury Cars</p>
            </div>
            <div className="about-stat">
              <h3>25+</h3>
              <p>Brands</p>
            </div>
            <div className="about-stat">
              <h3>24/7</h3>
              <p>Support</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="custom-footer">
        <div className="footer-grid">
          <div>
            <h3>Royal Motors</h3>
            <p>
              Premium automotive experience with modern design, luxury models
              and advanced technology.
            </p>
          </div>

          <div>
            <h4>Navigation</h4>
            <p>Home</p>
            <p>Cars</p>
            <p>Technology</p>
            <p>About</p>
          </div>

          <div>
            <h4>Contact</h4>
            <p>Almaty, Kazakhstan</p>
            <p>+7 700 000 00 00</p>
            <p>royalmotors@email.com</p>
          </div>
        </div>

        <div className="footer-bottom">
          © 2026 Royal Motors. All rights reserved.
        </div>
      </footer>
    </>
  );
}