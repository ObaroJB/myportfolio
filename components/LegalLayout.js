import Link from "next/link";

export default function LegalLayout({ eyebrow, title, updated, children }) {
  return (
    <main className="legal">
      <section className="legal-banner grid-bg">
        <div className="container">
          <Link href="/" className="back-link" data-cursor-hover>
            ← Back home
          </Link>
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="legal-title">{title}</h1>
          <span className="legal-updated">{updated}</span>
        </div>
      </section>

      <section className="legal-body">
        <div className="container legal-content">{children}</div>
      </section>

      <style jsx>{`
        .legal {
          padding-top: 96px;
        }
        .legal-banner {
          background: linear-gradient(135deg, var(--navy-deep), var(--navy-mid2));
          color: var(--white);
          padding: 70px 0 56px;
        }
        .back-link {
          display: inline-block;
          margin-bottom: 24px;
          font-size: 13px;
          color: var(--sky-soft);
        }
        .legal-title {
          margin-top: 14px;
          font-size: clamp(32px, 5vw, 56px);
          color: var(--sky-soft);
        }
        .legal-updated {
          display: inline-block;
          margin-top: 14px;
          font-size: 13px;
          color: var(--muted);
        }
        .legal-body {
          background: var(--off-white);
          padding: 64px 0 100px;
        }
        .legal-content {
          max-width: 720px;
        }
        .legal-content :global(h3) {
          margin-top: 36px;
          margin-bottom: 12px;
          font-size: 19px;
          color: var(--navy-deep);
        }
        .legal-content :global(p) {
          font-size: 15px;
          line-height: 1.75;
          color: var(--muted-dark);
        }
      `}</style>
    </main>
  );
}
