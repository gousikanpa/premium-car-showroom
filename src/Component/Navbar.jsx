import { useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);

  const scrollTo = (id) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth" });

    setOpen(false);
  };

  return (
    <header className="navbar">
      <div className="logo">
        VELOCITY<span>.</span>
      </div>

      <nav className={open ? "nav-links active" : "nav-links"}>
        <button onClick={() => scrollTo("home")}>Home</button>
        <button onClick={() => scrollTo("cars")}>Cars</button>
        <button onClick={() => scrollTo("experience")}>
          Experience
        </button>
        <button onClick={() => scrollTo("contact")}>
          Contact
        </button>
      </nav>

      <button
        className="test-btn"
        onClick={() => scrollTo("cars")}
      >
        Explore Cars
      </button>

      <button
        className="menu-btn"
        onClick={() => setOpen(!open)}
      >
        ☰
      </button>
    </header>
  );
}

export default Navbar;