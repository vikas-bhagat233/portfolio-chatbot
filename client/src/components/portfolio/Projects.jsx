const items = [
  {
    title: "AI Chatbot",
    desc: "Conversational portfolio assistant powered by Groq/HF with memory and quick replies.",
    tags: ["Next.js", "Express", "LLM", "MongoDB"],
    highlights: [
      "Quick replies and typing indicator",
      "Dark/light theme with modern UI",
    ],
  },
  {
    title: "Pet Adoption Mobile App",
    timeline: "Jan 2025 - Apr 2025",
    org: "Don Bosco Institute of Technology (D.B.I.T)",
    desc: "Android app for exploring, filtering, and adopting pets with real-time data and secure auth.",
    tags: ["Flutter", "Firebase Auth", "Firestore", "Android"],
    highlights: [
      "Flutter-based UI with clean navigation",
      "Firebase Authentication & Firestore integration",
      "Adopt a Pet with filters (type, age, breed)",
      "Sections for pet care products and training",
      "Optimized for a wide range of Android devices",
    ],
  },
  {
    title: "Spiritual Aura - Meditation & Wellness Website",
    timeline: "Jul 2024 - Nov 2024",
    org: "Don Bosco Institute of Technology (D.B.I.T)",
    desc: "Meditation and wellness site with timer, relaxing music, pranayama, blogs, and Firebase auth.",
    tags: ["HTML", "CSS", "JavaScript", "Firebase"],
    highlights: [
      "Clean, modern frontend with smooth transitions",
      "Firebase Authentication for login/signup",
      "Real-time meditation thoughts and timer",
      "Relaxing music, pranayama, and blogs",
      "Fully responsive layout",
    ],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid">
          {items.map((p, i) => (
            <article key={i} className="project-card gradient-border">
              <div className="project-header">
                <div className="project-icon">🚀</div>
                <h3 className="project-title">{p.title}</h3>
              </div>
              {(p.timeline || p.org) && (
                <div className="project-meta">
                  {p.timeline && <span className="badge">{p.timeline}</span>}
                  {p.org && <span className="badge ghost">{p.org}</span>}
                </div>
              )}
              <p className="project-desc">{p.desc}</p>
              {p.highlights && p.highlights.length > 0 && (
                <ul className="project-highlights">
                  {p.highlights.map((h, idx) => (
                    <li key={idx}>{h}</li>
                  ))}
                </ul>
              )}
              <div className="project-tags">
                {p.tags.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
