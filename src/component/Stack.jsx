const stackItems = [
  "HTML",
  "CSS",
  "JavaScript",
  "SQL",
  "React",
  "TypeScript",
  "Next.js",
  "Firebase",
  "Git",
  "Responsive Design",
  "API Integration",
];

function Stack() {
  return (
    <section id="stack" className="stack">
      <div className="stack-container">
        <div className="stack-heading">
          <p className="section-tag">Tech Stack</p>
          <h2>Tools and technologies I work with.</h2>
          <p className="stack-subtext">
            These are the core technologies I use to build responsive,
            maintainable, and modern frontend applications.
          </p>
        </div>

        <div className="stack-grid">
          {stackItems.map((item) => (
            <div className="stack-card" key={item}>
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stack;