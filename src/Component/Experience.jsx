function Experience() {
  return (
    <section className="experience" id="experience">
      <div className="experience-image">
        <img
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1800&q=85"
          alt="Luxury sports car"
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
          From the moment you enter our showroom to the first
          turn of the wheel, every detail is designed around
          you.
        </p>

        <div className="features">
          <div>
            <b>01</b>
            <span>
              <strong>Curated Selection</strong>
              Handpicked premium vehicles
            </span>
          </div>

          <div>
            <b>02</b>
            <span>
              <strong>Private Test Drives</strong>
              Experience every detail
            </span>
          </div>

          <div>
            <b>03</b>
            <span>
              <strong>Personal Concierge</strong>
              Dedicated buying support
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;