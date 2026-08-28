import { useMemo, useState } from "react";

const cars = [
  {
    id: 1,
    name: "Apex GT",
    category: "Performance",
    price: "₹78.90 Lakh",
    power: "510 HP",
    speed: "305 KM/H",
    zero: "3.8 SEC",
    image:
      "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 2,
    name: "Lumen X",
    category: "Electric",
    price: "₹64.50 Lakh",
    power: "450 HP",
    speed: "285 KM/H",
    zero: "4.2 SEC",
    image:
      "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 3,
    name: "Vantage S",
    category: "Luxury",
    price: "₹1.18 Crore",
    power: "575 HP",
    speed: "320 KM/H",
    zero: "3.5 SEC",
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 4,
    name: "Terra G",
    category: "SUV",
    price: "₹58.75 Lakh",
    power: "390 HP",
    speed: "250 KM/H",
    zero: "5.1 SEC",
    image:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=85",
  },
];

function Cars({ onSelectCar }) {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [liked, setLiked] = useState([]);

  const filteredCars = useMemo(() => {
    return cars.filter((car) => {
      const categoryMatch =
        category === "All" || car.category === category;

      const searchMatch = car.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return categoryMatch && searchMatch;
    });
  }, [category, search]);

  const toggleLike = (id) => {
    setLiked((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  return (
    <section className="cars-section" id="cars">
      <div className="section-heading">
        <div>
          <p className="eyebrow">THE COLLECTION</p>

          <h2>
            FIND YOUR
            <br />
            <span>PERFECT DRIVE.</span>
          </h2>
        </div>

        <p>
          Explore our handpicked collection of premium
          performance, luxury, electric and SUV vehicles.
        </p>
      </div>

      <div className="car-toolbar">
        <div className="filters">
          {["All", "Performance", "Electric", "Luxury", "SUV"].map(
            (item) => (
              <button
                key={item}
                className={
                  category === item ? "filter active" : "filter"
                }
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            )
          )}
        </div>

        <input
          className="search-input"
          placeholder="Search cars..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="cars-grid">
        {filteredCars.map((car) => (
          <article className="car-card" key={car.id}>
            <div className="car-image">
              <img src={car.image} alt={car.name} />

              <span className="category">
                {car.category}
              </span>

              <button
                className={
                  liked.includes(car.id)
                    ? "heart liked"
                    : "heart"
                }
                onClick={() => toggleLike(car.id)}
              >
                {liked.includes(car.id) ? "♥" : "♡"}
              </button>
            </div>

            <div className="car-info">
              <div>
                <small>0{car.id} / 04</small>
                <h3>{car.name}</h3>
              </div>

              <strong>{car.price}</strong>
            </div>

            <div className="specs">
              <span>{car.power}</span>
              <span>{car.zero}</span>
              <span>{car.speed}</span>
            </div>

            <button
              className="details-btn"
              onClick={() => onSelectCar(car)}
            >
              View Details →
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Cars;