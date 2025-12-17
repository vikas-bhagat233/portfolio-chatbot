import { useState, useMemo } from "react";

const CATEGORIES = ["All", "Industry Knowledge", "Tools & Technologies", "Other Skills"];

const skillsData = [
  // Industry Knowledge
  { name: "Full-Stack Development", cat: "Industry Knowledge" },
  { name: "Prompt Engineering", cat: "Industry Knowledge" },
  { name: "Generative AI Tools", cat: "Industry Knowledge" },

  // Tools & Technologies
  { name: "Python", cat: "Tools & Technologies" },
  { name: "PostgreSQL", cat: "Tools & Technologies" },
  { name: "MySQL", cat: "Tools & Technologies" },
  { name: "Cloud Firestore", cat: "Tools & Technologies" },
  { name: "Firebase", cat: "Tools & Technologies" },
  { name: "XAMPP", cat: "Tools & Technologies" },
  { name: "ChatGPT", cat: "Tools & Technologies" },
  { name: "CSS", cat: "Tools & Technologies" },
  { name: "HTML", cat: "Tools & Technologies" },
  { name: "C", cat: "Tools & Technologies" },
];

export default function Skills() {
  const [tab, setTab] = useState("All");

  const filtered = useMemo(() => {
    if (tab === "All") return skillsData;
    return skillsData.filter((s) => s.cat === tab);
  }, [tab]);

  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section-title">Skills</h2>

        <div className="tabs" role="tablist" aria-label="Skills categories">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={tab === c}
              className={`tab ${tab === c ? "active" : ""}`}
              onClick={() => setTab(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="skills-grid" role="region" aria-live="polite">
          {filtered.map((s) => (
            <span key={`${s.cat}-${s.name}`} className="skill-chip">{s.name}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
