import { useState } from "react";

const heroCars = [
  {
    name: "Apex GT",
    image:
      "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=1600&q=85",
  },
  {
    name: "Vantage S",
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=85",
  },
  {
    name: "Terra G",
    image:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1600&q=85",
  },
];

function Hero() {
  const [active, setActive] = useState(0);

  const nextCar = () => {
    setActive((prev) => (prev + 1) % heroCars.length);
  };

  const previousCar = () => {
    setActive(
      (prev) => (prev - 1 + heroCars.length) % heroCars.length
    );
  };

  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="eyebrow">
          PREMIUM AUTOMOTIVE COLLECTION
        </p>

        <h1>
          DRIVE
          <br />
          <span>BEYOND</span>
          <br />
          LIMITS.
        </h1>

        <p className="hero-text">
          Performance engineered for those who don't follow
          the road. Discover extraordinary machines built for
          extraordinary journeys.
        </p>

        <div className="hero-buttons">
          <button
            className="primary-btn"
            onClick={() =>
              document
                .getElementById("cars")
                .scrollIntoView({ behavior: "smooth" })
            }
          >
            Explore Collection →
          </button>

          <button className="link-btn">
            Book Test Drive ↗
          </button>
        </div>
      </div>

      <div className="hero-car">
        <div className="glow"></div>

        <img
          key={heroCars[active].image}
          src={heroCars[active].image}
          alt={heroCars[active].name}
        />

        <div className="hero-car-name">
          {heroCars[active].name}
        </div>
      </div>

      <div className="slider-controls">
        <button onClick={previousCar}>←</button>

        {heroCars.map((_, index) => (
          <span
            key={index}
            className={index === active ? "active-dot" : ""}
            onClick={() => setActive(index)}
          ></span>
        ))}

        <button onClick={nextCar}>→</button>
      </div>
    </section>
  );
}

export default Hero;