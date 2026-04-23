import profileImg from "../assets/Ayomiposi Profile.jpeg";

function About() {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="about-left">
          <p className="section-tag">About Me</p>
          <h2>The developer behind the interface.</h2>

          <div className="about-profile-circle">
            <img src={profileImg} alt="Ayomiposi Ebenezer profile" />
          </div>
        </div>

        <div className="about-right">
          <p>
            I am Ayomiposi Ebenezer, a frontend developer with a strong interest in building
            modern, responsive, and user-centered web applications. My focus is
            on translating ideas and designs into clean, functional interfaces
            that feel professional across devices.
          </p>

          <p>
            I work mainly with React and modern frontend tools, and I enjoy
            building products that combine good structure, visual polish, and
            real usability. I pay attention to layout, responsiveness,
            component reusability, and the overall user experience.
          </p>

          <p>
            Beyond writing code, I care about building products that solve real
            problems and present information clearly. I want every project I
            build to reflect quality, clarity, and intention.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;