const POINTS = [
 {
    label: "Brilliance",
    title: "Nothing sloppy ships",
    body: "Every layout, every line of copy, checked twice: clean grammar, smooth interactions, and interfaces that feel considered rather than assembled. It's the difference between code that runs and a product that feels crafted, from the animation easing down to the pixel alignment.",
  },
  {
    label: "Commitment",
    title: "We stay until it works",
    body: "No disappearing after launch. Bugs get fixed. Feedback gets absorbed. The relationship doesn't end when the invoice is paid. It starts when the site has been hosted, monitored, and handed over in a state the team can actually maintain.",
  },
  {
    label: "Customer Satisfaction",
    title: "The only real metric",
    body: "If the client isn't genuinely happy with the result, the project isn't finished. Approval is the floor. Real satisfaction, the kind they talk about without being asked, is the target, and it shows in how the product performs long after the first demo.",
  },
];

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container about-inner">
        <div className="about-copy reveal">
          <span className="eyebrow">The Standard</span>
          <h2 className="about-heading">
            Built on Brilliance,
            <br />
            Commitment, and Delivery.
          </h2>
          <p className="about-body">
            Every project runs on the same three-part standard, no shortcuts, no guesswork, and no
            gap between what's promised and what's shipped. Client satisfaction isn't the finish
            line here. It's the minimum. The goal is to always surpass the client's expectations. 
          </p>
        </div>

        <div className="about-grid">
          {POINTS.map((p, i) => (
            <div
              className="about-card reveal"
              style={{ transitionDelay: `${i * 90}ms` }}
              key={p.label}
            >
              <span className="about-card-label">{p.label}</span>
              <h3 className="about-card-title">{p.title}</h3>
              <p className="about-card-body">{p.body}</p>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .about {
          background: var(--off-white);
          color: var(--navy-deep);
          padding: 120px 0;
        }
        .about-inner {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 72px;
          align-items: start;
        }
        .about-heading {
          margin-top: 18px;
          font-size: clamp(30px, 3.4vw, 46px);
          line-height: 1.12;
        }
        .about-body {
          margin-top: 24px;
          max-width: 460px;
          font-size: 16px;
          line-height: 1.7;
          color: var(--muted-dark);
        }
        .about-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
        }
        .about-card {
          background: var(--white);
          border: 1px solid rgba(10, 19, 48, 0.08);
          border-radius: var(--radius);
          padding: 26px 24px;
          transition: transform 0.4s var(--ease), box-shadow 0.4s var(--ease),
            border-color 0.4s ease;
        }
        .about-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 40px -24px rgba(10, 19, 48, 0.25);
          border-color: var(--sky);
        }
        .about-card-label {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--sky-dim);
        }
        .about-card-title {
          margin-top: 10px;
          font-size: 18px;
        }
        .about-card-body {
          margin-top: 10px;
          font-size: 14px;
          line-height: 1.6;
          color: var(--muted-dark);
        }

        @media (max-width: 900px) {
          .about-inner {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }
      `}</style>
    </section>
  );
}