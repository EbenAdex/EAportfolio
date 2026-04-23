import heroWorkspace from "../assets/hero-workspace1.jpg";

function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-container">
        <div className="hero-text">
          <p className="hero-intro">
            Frontend Developer / React Developer / CEO of HireMaster
          </p>

          <h1>
            I build clean, responsive and professional web experiences.
          </h1>

          <p className="hero-description">
            I am Ayomiposi Ebenezer, a frontend developer and the CEO of HireMaster, with a strong
            interest in building modern, responsive, and user-centered digital products.
            My work combines frontend engineering, product thinking, and a focus on
            solving real problems through clean and effective interfaces
          </p>

          <div className="hero-actions">
            <a href="#projects" className="hero-btn primary-btn">
              View Projects
            </a>

            <a href="#contact" className="hero-btn secondary-btn">
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-frame">
            <img
              src={heroWorkspace}
              alt="Workspace showing code editor on a laptop"
              className="hero-workspace-image"
            />
          </div>

          <div className="floating-card card-one">
            <p>Frontend Focus</p>
            <h3>React + Clean UI</h3>
          </div>

          <div className="floating-card card-two">
            <p>What I Care About</p>
            <h3>Responsive, polished and user-centered products</h3>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;