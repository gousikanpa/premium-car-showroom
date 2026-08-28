function Footer() {
  return (
    <footer id="contact">
      <div className="footer-logo">
        VELOCITY<span>.</span>
      </div>

      <p>
        © 2026 Velocity Motors. Crafted for the road ahead.
      </p>

      <button
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          })
        }
      >
        BACK TO TOP ↑
      </button>
    </footer>
  );
}

export default Footer;