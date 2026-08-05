import Link from "next/link";

const PHONE = "+234 708 152 3777";
const PHONE_HREF = "+2347081523777";
const EMAIL = "sobaroda91@gmail.com";
const INSTAGRAM = "https://www.instagram.com/obizzycodes/";

export default function Footer({ onStartProject }) {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="footer grid-bg on-light">
      <div className="container footer-top">
        <div>
          <span className="eyebrow">Let's talk</span>
          <h2 className="footer-heading">
            Have a project in mind?
            <br />
            Let's build it.
          </h2>
          <span className="footer-bed">Brilliance · Commitment · Customer Satisfaction (B.C.C)</span>
          <button className="btn btn-primary" onClick={onStartProject} data-cursor-hover>
            Start a Project →
          </button>
        </div>

        <div className="footer-contacts">
          <a className="footer-contact-link" href={`tel:${PHONE_HREF}`} data-cursor-hover>
            <span className="footer-contact-label">Call / Text</span>
            <span className="footer-contact-value">{PHONE}</span>
          </a>
          <a
            className="footer-contact-link"
            href={`https://wa.me/${PHONE_HREF.replace("+", "")}`}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-hover
          >
            <span className="footer-contact-label">WhatsApp</span>
            <span className="footer-contact-value">Message me</span>
          </a>
          <a className="footer-contact-link" href={`mailto:${EMAIL}`} data-cursor-hover>
            <span className="footer-contact-label">Email</span>
            <span className="footer-contact-value">{EMAIL}</span>
          </a>
          <a
            className="footer-contact-link"
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-hover
          >
            <span className="footer-contact-label">Instagram</span>
            <span className="footer-contact-value footer-ig">
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
                <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
              </svg>
              @obizzycodes
            </span>
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {year} Obaro Omadhebor. All rights reserved.</span>
        <div className="footer-legal">
          <Link href="/privacy" data-cursor-hover>
            Privacy Policy
          </Link>
          <Link href="/terms" data-cursor-hover>
            Terms of Service
          </Link>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: var(--off-white);
          color: var(--navy-deep);
          padding: 100px 0 28px;
        }
        .footer-top {
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          gap: 60px;
          padding-bottom: 60px;
          border-bottom: 1px solid rgba(10, 19, 48, 0.1);
        }
        .footer-heading {
          margin-top: 16px;
          margin-bottom: 14px;
          font-size: clamp(28px, 3.2vw, 42px);
          line-height: 1.15;
          color: var(--navy-deep);
        }
        .footer-bed {
          display: block;
          margin-bottom: 32px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--sky-dim);
        }
        .footer-contacts {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          align-content: start;
        }
        .footer-contact-link {
          display: flex;
          flex-direction: column;
          gap: 6px;
          padding: 18px;
          background: var(--white);
          border: 1px solid rgba(10, 19, 48, 0.1);
          border-radius: 12px;
          transition: border-color 0.35s ease, transform 0.35s var(--ease), box-shadow 0.35s ease;
        }
        .footer-contact-link:hover {
          border-color: var(--sky);
          transform: translateY(-4px);
          box-shadow: 0 20px 40px -26px rgba(10, 19, 48, 0.25);
        }
        .footer-contact-label {
          font-size: 11px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--muted-dark);
        }
        .footer-contact-value {
          font-size: 15px;
          font-weight: 600;
          color: var(--navy-deep);
        }
        .footer-ig {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--sky-dim);
        }
        .footer-bottom {
          padding-top: 26px;
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
          font-size: 13px;
          color: var(--muted-dark);
        }
        .footer-legal {
          display: flex;
          gap: 24px;
        }
        .footer-legal a:hover {
          color: var(--sky-dim);
        }

        @media (max-width: 860px) {
          .footer-top {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 520px) {
          .footer-contacts {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </footer>
  );
}