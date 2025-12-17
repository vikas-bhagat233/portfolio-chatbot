const PHONE = process.env.NEXT_PUBLIC_PHONE || "+91-8830254885";
const EMAIL = process.env.NEXT_PUBLIC_EMAIL || "bhagatvikas554@gmail.com"
;

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <h2 className="section-title">Contact</h2>
        <article className="contact-card gradient-border" aria-labelledby="contact-heading">
          <div className="contact-item">
            <span className="contact-label">Mobile</span>
            <a className="contact-link" href={`tel:${PHONE}`}>{PHONE}</a>
          </div>
          <div className="contact-item">
            <span className="contact-label">Email</span>
            <a className="contact-link" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
        </article>
      </div>
    </section>
  );
}
