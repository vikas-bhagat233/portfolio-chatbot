export default function Header() {
  return (
    <header className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          <span className="gradient-text">Vikas Bhagat</span>
          <span className="hero-role">Full‑Stack Developer | AI Enthusiast</span>
        </h1>
        <p className="hero-subtitle">
          Building fast, reliable web apps with modern JavaScript, AI integrations, and clean UX.
        </p>
        <div className="cta-buttons">
          <a className="btn primary" href="#projects">View Projects</a>
          <a className="btn ghost" href="#contact">Contact Me</a>
        </div>
      </div>
    </header>
  );
}
