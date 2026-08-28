import { useMemo, useState } from "react";
import "./index.css";

const cars = [
  {
    id: 1,
    name: "BMW M4 Competition",
    brand: "BMW",
    type: "Sports",
    price: 14500000,
    power: "503 HP",
    speed: "290 KM/H",
    zero: "3.9 SEC",
    mileage: "10.2 KM/L",
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: 2,
    name: "Mercedes AMG GT",
    brand: "Mercedes",
    type: "Luxury",
    price: 23500000,
    power: "577 HP",
    speed: "315 KM/H",
    zero: "3.2 SEC",
    mileage: "8.5 KM/L",
    image:
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: 3,
    name: "Porsche 911 Carrera",
    brand: "Porsche",
    type: "Sports",
    price: 18500000,
    power: "379 HP",
    speed: "293 KM/H",
    zero: "4.2 SEC",
    mileage: "11.2 KM/L",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: 4,
    name: "Audi RS5",
    brand: "Audi",
    type: "Luxury",
    price: 11200000,
    power: "444 HP",
    speed: "250 KM/H",
    zero: "3.9 SEC",
    mileage: "9.5 KM/L",
    image:
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: 5,
    name: "Range Rover Sport",
    brand: "Range Rover",
    type: "SUV",
    price: 17500000,
    power: "523 HP",
    speed: "242 KM/H",
    zero: "4.5 SEC",
    mileage: "8.2 KM/L",
    image:
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: 6,
    name: "Lamborghini Huracan",
    brand: "Lamborghini",
    type: "Supercar",
    price: 39000000,
    power: "631 HP",
    speed: "325 KM/H",
    zero: "2.9 SEC",
    mileage: "7.5 KM/L",
    image:
      "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: 7,
    name: "Tesla Model S",
    brand: "Tesla",
    type: "Electric",
    price: 9500000,
    power: "670 HP",
    speed: "322 KM/H",
    zero: "3.2 SEC",
    mileage: "EV",
    image:
      "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: 8,
    name: "Toyota Land Cruiser",
    brand: "Toyota",
    type: "SUV",
    price: 21000000,
    power: "326 HP",
    speed: "210 KM/H",
    zero: "6.7 SEC",
    mileage: "8.0 KM/L",
    image:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1400&q=90",
  },
];

const gallery = [
  "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=90",
  "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1000&q=90",
  "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1000&q=90",
  "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=90",
  "https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=1000&q=90",
  "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1000&q=90",
];

function formatPrice(price) {
  return `₹${(price / 100000).toFixed(2)} Lakh`;
}

function App() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedCar, setSelectedCar] = useState(null);
  const [liked, setLiked] = useState([]);
  const [slide, setSlide] = useState(0);
  const [emiPrice, setEmiPrice] = useState(1500000);
  const [downPayment, setDownPayment] = useState(300000);
  const [interest, setInterest] = useState(8.5);
  const [years, setYears] = useState(5);
  const [booking, setBooking] = useState(false);

  const filteredCars = useMemo(() => {
    return cars.filter((car) => {
      const matchCategory =
        category === "All" || car.type === category;

      const matchSearch = car.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchCategory && matchSearch;
    });
  }, [category, search]);

  const toggleLike = (id) => {
    setLiked((old) =>
      old.includes(id)
        ? old.filter((item) => item !== id)
        : [...old, id]
    );
  };

  const loan = Math.max(emiPrice - downPayment, 0);
  const monthlyRate = interest / 12 / 100;
  const months = years * 12;

  const emi =
    loan > 0
      ? (loan *
          monthlyRate *
          Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1)
      : 0;

  const heroCars = cars.slice(0, 4);

  return (
    <div className="app">
      {/* NAVBAR */}

      <header className="navbar">
        <div className="logo">
          VELOCITY<span>.</span>
        </div>

        <nav>
          <a href="#home">Home</a>
          <a href="#inventory">Inventory</a>
          <a href="#brands">Brands</a>
          <a href="#experience">Experience</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </nav>

        <button
          className="nav-button"
          onClick={() => setBooking(true)}
        >
          Book Test Drive
        </button>
      </header>

      {/* HERO */}

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">PREMIUM AUTOMOTIVE COLLECTION</p>

          <h1>
            DRIVE
            <br />
            <span>BEYOND</span>
            <br />
            LIMITS.
          </h1>

          <p className="hero-description">
            Discover an extraordinary collection of premium
            automobiles engineered for performance, luxury and
            unforgettable experiences.
          </p>

          <div className="hero-actions">
            <a href="#inventory" className="primary-button">
              Explore Collection →
            </a>

            <button
              className="secondary-button"
              onClick={() => setBooking(true)}
            >
              Book Test Drive ↗
            </button>
          </div>
        </div>

        <div className="hero-car">
          <div className="hero-glow"></div>

          <img
            key={heroCars[slide].id}
            src={heroCars[slide].image}
            alt={heroCars[slide].name}
          />

          <div className="hero-car-title">
            {heroCars[slide].name}
          </div>
        </div>

        <div className="slider">
          <button
            onClick={() =>
              setSlide(
                (slide - 1 + heroCars.length) %
                  heroCars.length
              )
            }
          >
            ←
          </button>

          {heroCars.map((car, index) => (
            <span
              key={car.id}
              className={
                index === slide ? "slider-dot active" : "slider-dot"
              }
              onClick={() => setSlide(index)}
            />
          ))}

          <button
            onClick={() =>
              setSlide((slide + 1) % heroCars.length)
            }
          >
            →
          </button>
        </div>
      </section>

      {/* STATS */}

      <section className="stats">
        <div>
          <strong>12+</strong>
          <span>Years Excellence</span>
        </div>

        <div>
          <strong>250+</strong>
          <span>Premium Cars</span>
        </div>

        <div>
          <strong>98%</strong>
          <span>Happy Clients</span>
        </div>

        <div>
          <strong>24/7</strong>
          <span>Concierge Support</span>
        </div>
      </section>

      {/* BRANDS */}

      <section className="brands-section" id="brands">
        <div className="section-title center">
          <p className="eyebrow">WORLD CLASS BRANDS</p>
          <h2>
            CHOOSE YOUR
            <br />
            <span>LEGACY.</span>
          </h2>
        </div>

        <div className="brands">
          {[
            "BMW",
            "MERCEDES",
            "AUDI",
            "PORSCHE",
            "FERRARI",
            "LAMBORGHINI",
            "TESLA",
            "TOYOTA",
          ].map((brand) => (
            <button
              key={brand}
              onClick={() => {
                setSearch(brand === "MERCEDES" ? "Mercedes" : brand);
                document
                  .getElementById("inventory")
                  .scrollIntoView({ behavior: "smooth" });
              }}
            >
              {brand}
            </button>
          ))}
        </div>
      </section>

      {/* INVENTORY */}

      <section className="inventory" id="inventory">
        <div className="section-heading">
          <div>
            <p className="eyebrow">OUR INVENTORY</p>

            <h2>
              FIND YOUR
              <br />
              <span>PERFECT DRIVE.</span>
            </h2>
          </div>

          <p>
            Explore our curated selection of premium vehicles,
            from high-performance sports cars to sophisticated
            luxury SUVs.
          </p>
        </div>

        <div className="inventory-tools">
          <div className="filters">
            {[
              "All",
              "Sports",
              "Luxury",
              "SUV",
              "Supercar",
              "Electric",
            ].map((item) => (
              <button
                key={item}
                className={category === item ? "active" : ""}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search your dream car..."
          />
        </div>

        <div className="cars-grid">
          {filteredCars.map((car) => (
            <article className="car-card" key={car.id}>
              <div className="car-card-image">
                <img src={car.image} alt={car.name} />

                <span className="car-category">
                  {car.type}
                </span>

                <button
                  className={
                    liked.includes(car.id)
                      ? "like liked"
                      : "like"
                  }
                  onClick={() => toggleLike(car.id)}
                >
                  {liked.includes(car.id) ? "♥" : "♡"}
                </button>
              </div>

              <div className="car-card-content">
                <small>
                  {String(car.id).padStart(2, "0")} / 08
                </small>

                <div className="car-name-row">
                  <h3>{car.name}</h3>
                  <strong>{formatPrice(car.price)}</strong>
                </div>

                <div className="car-specs">
                  <span>{car.power}</span>
                  <span>{car.zero}</span>
                  <span>{car.speed}</span>
                </div>

                <button
                  className="details-button"
                  onClick={() => setSelectedCar(car)}
                >
                  View Full Details →
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}

      <section className="categories">
        <div className="section-title">
          <p className="eyebrow">EXPLORE BY CATEGORY</p>

          <h2>
            FIND YOUR
            <br />
            <span>STYLE.</span>
          </h2>
        </div>

        <div className="category-grid">
          <Category
            title="SPORTS"
            image={cars[0].image}
            onClick={() => setCategory("Sports")}
          />

          <Category
            title="LUXURY"
            image={cars[1].image}
            onClick={() => setCategory("Luxury")}
          />

          <Category
            title="SUV"
            image={cars[4].image}
            onClick={() => setCategory("SUV")}
          />

          <Category
            title="ELECTRIC"
            image={cars[6].image}
            onClick={() => setCategory("Electric")}
          />
        </div>
      </section>

      {/* EXPERIENCE */}

      <section className="experience" id="experience">
        <div className="experience-image">
          <img
            src="https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1800&q=90"
            alt="Luxury car"
          />
        </div>

        <div className="experience-content">
          <p className="eyebrow">
            THE VELOCITY EXPERIENCE
          </p>

          <h2>
            NOT JUST A
            <br />
            <span>CAR.</span>
            <br />
            AN EMOTION.
          </h2>

          <p>
            Buying a premium car should feel as extraordinary as
            driving one. Our entire experience is designed around
            your expectations.
          </p>

          <div className="features">
            <Feature
              number="01"
              title="Certified Vehicles"
              text="Every vehicle passes our 150-point inspection."
            />

            <Feature
              number="02"
              title="Private Test Drives"
              text="Experience your dream car on your own terms."
            />

            <Feature
              number="03"
              title="Premium Finance"
              text="Flexible financing solutions built around you."
            />

            <Feature
              number="04"
              title="Concierge Service"
              text="Dedicated support before and after your purchase."
            />
          </div>
        </div>
      </section>

      {/* FINANCE */}

      <section className="finance">
        <div className="section-title">
          <p className="eyebrow">SMART FINANCING</p>

          <h2>
            DRIVE NOW.
            <br />
            <span>PAY YOUR WAY.</span>
          </h2>
        </div>

        <div className="finance-box">
          <div className="finance-controls">
            <label>
              Car Price
              <strong>₹{emiPrice.toLocaleString("en-IN")}</strong>
            </label>

            <input
              type="range"
              min="500000"
              max="50000000"
              step="100000"
              value={emiPrice}
              onChange={(e) =>
                setEmiPrice(Number(e.target.value))
              }
            />

            <label>
              Down Payment
              <strong>
                ₹{downPayment.toLocaleString("en-IN")}
              </strong>
            </label>

            <input
              type="range"
              min="0"
              max={emiPrice}
              step="50000"
              value={downPayment}
              onChange={(e) =>
                setDownPayment(Number(e.target.value))
              }
            />

            <label>
              Interest Rate
              <strong>{interest}%</strong>
            </label>

            <input
              type="range"
              min="6"
              max="15"
              step=".1"
              value={interest}
              onChange={(e) =>
                setInterest(Number(e.target.value))
              }
            />

            <label>
              Loan Period
              <strong>{years} Years</strong>
            </label>

            <input
              type="range"
              min="1"
              max="7"
              value={years}
              onChange={(e) =>
                setYears(Number(e.target.value))
              }
            />
          </div>

          <div className="emi-result">
            <p>ESTIMATED MONTHLY EMI</p>

            <h3>
              ₹{Math.round(emi).toLocaleString("en-IN")}
            </h3>

            <span>
              Your estimated monthly payment for this vehicle.
            </span>

            <button
              className="primary-button"
              onClick={() => setBooking(true)}
            >
              Apply For Finance →
            </button>
          </div>
        </div>
      </section>

      {/* OFFERS */}

      <section className="offers">
        <div className="section-heading">
          <div>
            <p className="eyebrow">EXCLUSIVE OFFERS</p>

            <h2>
              DRIVE MORE.
              <br />
              <span>SAVE MORE.</span>
            </h2>
          </div>
        </div>

        <div className="offer-grid">
          <Offer
            number="01"
            title="Exchange Bonus"
            text="Get up to ₹2,00,000 exchange bonus on selected premium cars."
          />

          <Offer
            number="02"
            title="Low Interest"
            text="Special financing rates available for selected models."
          />

          <Offer
            number="03"
            title="Free Service"
            text="Enjoy complimentary scheduled maintenance packages."
          />
        </div>
      </section>

      {/* GALLERY */}

      <section className="gallery-section" id="gallery">
        <div className="section-title center">
          <p className="eyebrow">THE GALLERY</p>

          <h2>
            BEAUTY IN
            <br />
            <span>MOTION.</span>
          </h2>
        </div>

        <div className="gallery">
          {gallery.map((image, index) => (
            <div className="gallery-item" key={image}>
              <img src={image} alt={`Car ${index + 1}`} />
              <span>0{index + 1}</span>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}

      <section className="testimonials">
        <div className="section-title center">
          <p className="eyebrow">CLIENT STORIES</p>

          <h2>
            DRIVEN BY
            <br />
            <span>TRUST.</span>
          </h2>
        </div>

        <div className="reviews">
          <Review
            text="The entire buying experience was exceptional. The team understood exactly what I wanted."
            name="Arun Kumar"
            car="BMW M4 Owner"
          />

          <Review
            text="From the private test drive to delivery, everything felt premium and professional."
            name="Rahul S"
            car="Porsche 911 Owner"
          />

          <Review
            text="Velocity made buying my dream car incredibly simple. Excellent customer service."
            name="Karthik R"
            car="Mercedes AMG Owner"
          />
        </div>
      </section>

      {/* CTA */}

      <section className="final-cta">
        <p className="eyebrow">YOUR NEXT CHAPTER</p>

        <h2>
          READY TO
          <br />
          <span>MOVE?</span>
        </h2>

        <p>
          Your dream car is waiting. Let's make your next journey
          extraordinary.
        </p>

        <button
          className="primary-button"
          onClick={() => setBooking(true)}
        >
          Start Your Journey →
        </button>
      </section>

      {/* FOOTER */}

      <footer id="contact">
        <div className="footer-brand">
          VELOCITY<span>.</span>
        </div>

        <div>
          <h4>SHOWROOM</h4>
          <p>Avinashi Road</p>
          <p>Coimbatore, Tamil Nadu</p>
        </div>

        <div>
          <h4>CONTACT</h4>
          <p>+91 98765 43210</p>
          <p>hello@velocitymotors.in</p>
        </div>

        <div>
          <h4>OPENING HOURS</h4>
          <p>Mon - Sat: 9 AM - 8 PM</p>
          <p>Sunday: 10 AM - 6 PM</p>
        </div>
      </footer>

      {/* CAR MODAL */}

      {selectedCar && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedCar(null)}
        >
          <div
            className="car-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedCar(null)}
            >
              ×
            </button>

            <img src={selectedCar.image} alt={selectedCar.name} />

            <div className="modal-body">
              <p className="eyebrow">
                {selectedCar.brand} / {selectedCar.type}
              </p>

              <h2>{selectedCar.name}</h2>

              <h3>{formatPrice(selectedCar.price)}</h3>

              <div className="modal-spec-grid">
                <div>
                  <b>{selectedCar.power}</b>
                  <span>Power</span>
                </div>

                <div>
                  <b>{selectedCar.zero}</b>
                  <span>0-100</span>
                </div>

                <div>
                  <b>{selectedCar.speed}</b>
                  <span>Top Speed</span>
                </div>

                <div>
                  <b>{selectedCar.mileage}</b>
                  <span>Mileage</span>
                </div>
              </div>

              <button
                className="primary-button"
                onClick={() => {
                  setSelectedCar(null);
                  setBooking(true);
                }}
              >
                Book Test Drive →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BOOKING MODAL */}

      {booking && (
        <div
          className="modal-overlay"
          onClick={() => setBooking(false)}
        >
          <div
            className="booking-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setBooking(false)}
            >
              ×
            </button>

            <p className="eyebrow">VELOCITY MOTORS</p>

            <h2>
              BOOK YOUR
              <br />
              <span>TEST DRIVE.</span>
            </h2>

            <input placeholder="Your Name" />
            <input placeholder="Phone Number" />
            <input placeholder="Email Address" />

            <select>
              <option>Select Your Car</option>
              {cars.map((car) => (
                <option key={car.id}>{car.name}</option>
              ))}
            </select>

            <input type="date" />

            <button
              className="primary-button"
              onClick={() => {
                alert(
                  "Thank you! Our team will contact you shortly."
                );
                setBooking(false);
              }}
            >
              Confirm Booking →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Category({ title, image, onClick }) {
  return (
    <button className="category-card" onClick={onClick}>
      <img src={image} alt={title} />
      <div>
        <span>{title}</span>
        <b>Explore →</b>
      </div>
    </button>
  );
}

function Feature({ number, title, text }) {
  return (
    <div className="feature">
      <b>{number}</b>

      <div>
        <strong>{title}</strong>
        <span>{text}</span>
      </div>
    </div>
  );
}

function Offer({ number, title, text }) {
  return (
    <div className="offer">
      <small>{number}</small>

      <h3>{title}</h3>

      <p>{text}</p>

      <button>Learn More →</button>
    </div>
  );
}

function Review({ text, name, car }) {
  return (
    <article className="review">
      <div className="stars">★★★★★</div>

      <p>"{text}"</p>

      <strong>{name}</strong>

      <span>{car}</span>
    </article>
  );
}

export default App;