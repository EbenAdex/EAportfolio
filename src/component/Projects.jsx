import projects from "../data/projects";

function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="projects-container">
        <div className="projects-heading">
          <p className="section-tag">Projects</p>
          <h2>Selected work that reflects my frontend ability.</h2>
          <p className="projects-subtext">
            These projects highlight my approach to design implementation,
            responsiveness, structure, and product-focused frontend development.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.id}>
              <p className="project-category">{project.category}</p>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>

              <div className="project-stack">
                {project.stack.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>

              <div className="project-links">
                <a href={project.liveLink} target="_blank" rel="noreferrer">
                  Live Demo
                </a>
                <a href={project.githubLink} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;