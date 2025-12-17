const items = [
  {
    institution: "Don Bosco Institute of Technology (D.B.I.T)-Kurla",
    degree: "3rd year, Computer Engineering",
    timeline: "Aug 2023 - May 2027",
    grade: undefined,
    skills: ["C"],
    logo: "/logos/dbit.png",
  },
  {
    institution: "SMT. CHM College, Ulhasnagar - 03",
    degree: "HSC",
    timeline: "Oct 2021 - Mar 2023",
    grade: "86.67",
    skills: ["HTML", "CSS"],
    logo: "logos/chm.png",
  },
  {
    institution: "Fatima High School (Badlapur)",
    degree: "SSC",
    timeline: "Jun 2009 - Mar 2021",
    grade: "95.40",
    skills: [],
    logo: "/logos/fatima.png",
  },
];

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <div className="projects-grid">
          {items.map((e, i) => (
            <article key={i} className="project-card gradient-border">
              <div className="project-header">
                {e.logo ? (
                  <img className="edu-logo" src={e.logo} alt={`${e.institution} logo`} />
                ) : (
                  <div className="project-icon">🎓</div>
                )}
                <h3 className="project-title">{e.institution}</h3>
              </div>
              <div className="project-meta">
                {e.degree && <span className="badge">{e.degree}</span>}
                {e.timeline && <span className="badge ghost">{e.timeline}</span>}
                {e.grade && <span className="badge">Grade: {e.grade}</span>}
              </div>
              {e.skills && e.skills.length > 0 && (
                <div className="project-tags" aria-label="Related skills">
                  {e.skills.map((s) => (
                    <span className="tag" key={s}>{s}</span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
