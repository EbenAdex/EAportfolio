function WorkWithMe() {
  return (
    <section id="work" className="work">
      <div className="work-container">
        <div className="work-heading">
          <p className="section-tag">Work With Me</p>
          <h2>How I work and what you can hire me for.</h2>
          <p className="work-subtext">
            I am available for frontend development projects, React application
            builds, UI implementation, and product-focused collaborations.
          </p>
        </div>

        <div className="work-grid">
          <article className="work-card">
            <h3>Services</h3>
            <ul>
              <li>Frontend website development</li>
              <li>React application development</li>
              <li>Responsive landing pages</li>
              <li>UI implementation from design</li>
              <li>Portfolio and business websites</li>
            </ul>
          </article>

          <article className="work-card">
            <h3>Work Policy</h3>
            <ul>
              <li>Clear project scope before development begins</li>
              <li>Regular communication throughout the project</li>
              <li>Structured delivery based on agreed timeline</li>
              <li>Reasonable revisions based on project agreement</li>
              <li>Professional and detail-focused execution</li>
            </ul>
          </article>

          <article className="work-card">
            <h3>Pricing</h3>
            <p className="work-card-text">
              Project rates depend on scope, complexity, timeline, and required
              features.
            </p>
            <p className="work-card-text">
              Detailed pricing and work terms are available on request.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

export default WorkWithMe;