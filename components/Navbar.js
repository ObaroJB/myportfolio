import { useState } from "react";
import Link from "next/link";

const LINKS = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ onStartProject }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar-wrap">
      <div className="container navbar-pad">
        <nav className="navbar liquid-glass">
          <Link href="/#home" className="logo-mark" aria-label="Obaro Omadhebor — home">
            <svg viewBox="0 0 64 40" className="logo-svg" aria-hidden="true">
              <circle cx="18" cy="20" r="15" fill="none" stroke="currentColor" strokeWidth="6" />
              <circle cx="46" cy="20" r="15" fill="none" stroke="currentColor" strokeWidth="6" />
            </svg>
            <span className="logo-name">OBARO OMADHEBOR</span>
          </Link>

          <div className={`nav-links ${open ? "is-open" : ""}`}>
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} data-cursor-hover>
                {l.label}
              </a>
            ))}
            <button
              className="btn btn-primary nav-cta"
              onClick={() => {
                setOpen(false);
                onStartProject();
              }}
              data-cursor-hover
            >
              Start a Project
            </button>
          </div>

          <button
            className="nav-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            data-cursor-hover
          >
            <span />
            <span />
          </button>
        </nav>
      </div>

      <style jsx>{`
        .navbar-wrap {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
        }
        .navbar-pad {
          padding-top: 20px;
        }
        .navbar {
          border-radius: 16px;
          padding: 10px 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }
        .logo-mark {
          display: flex;
          flex-direction: column;
          gap: 2px;
          color: var(--white);
          padding: 4px 6px;
        }
        .logo-svg {
          width: 40px;
          height: 26px;
          color: var(--sky);
        }
        .logo-svg circle:last-child {
          color: var(--white);
          stroke: var(--white);
        }
        .logo-name {
          font-family: "Sora", sans-serif;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.13em;
          color: var(--muted);
          white-space: nowrap;
        }
        .nav-links {
          display: flex;
          align-items: center;
          gap: 30px;
        }
        .nav-links a {
          font-size: 14px;
          font-weight: 500;
          color: var(--ink);
          opacity: 0.85;
          transition: opacity 0.25s ease;
          position: relative;
        }
        .nav-links a:hover {
          opacity: 1;
        }
        .nav-toggle {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: none;
          border: none;
          padding: 10px;
        }
        .nav-toggle span {
          width: 20px;
          height: 2px;
          background: var(--white);
          border-radius: 2px;
        }

        @media (max-width: 860px) {
          .nav-toggle {
            display: flex;
          }
          .nav-links {
            position: fixed;
            top: 78px;
            right: 20px;
            left: 20px;
            background: var(--navy);
            border-radius: 16px;
            flex-direction: column;
            align-items: stretch;
            gap: 4px;
            padding: 14px;
            transform: translateY(-14px);
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.3s var(--ease), transform 0.3s var(--ease);
          }
          .nav-links.is-open {
            opacity: 1;
            transform: translateY(0);
            pointer-events: auto;
          }
          .nav-links a {
            padding: 12px 10px;
          }
          .nav-cta {
            margin-top: 6px;
            justify-content: center;
          }
        }
      `}</style>
    </header>
  );
}
