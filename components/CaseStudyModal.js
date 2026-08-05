import { useEffect } from "react";
import Media from "./Media";

export default function CaseStudyModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="case-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="case-panel">
        <header className="case-head container">
          <div>
            <h2 className="case-title">{project.title}</h2>
            <div className="case-tags">
              {project.tags.map((t) => (
                <span className="case-tag" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="case-head-actions">
            {project.liveUrl && (
              <a
                className="btn btn-primary"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-hover
              >
                Visit live site ↗
              </a>
            )}
            <button className="case-close" onClick={onClose} aria-label="Close case study" data-cursor-hover>
              ×
            </button>
          </div>
        </header>

        <div className="container case-body">
          <div className={`case-media-frame type-${project.type}`}>
            <Media item={project.cover} className="case-media" />
            {project.overlayTags?.length > 0 && (
              <div className="case-media-pills">
                {project.overlayTags.map((t) => (
                  <span className="case-pill" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>

          <p className="case-summary">{project.summary}</p>

          {project.gallery?.length > 0 && (
            <div className="case-gallery">
              {project.gallery.map((item, i) => (
                <div className="case-gallery-item" key={item.src || i}>
                  <Media item={item} className="case-gallery-media" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .case-overlay {
          position: fixed;
          inset: 0;
          z-index: 300;
          background: rgba(6, 12, 28, 0.7);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding: 24px 12px;
          overflow-y: auto;
          animation: fadeIn 0.3s ease;
        }
        .case-panel {
          width: min(1180px, 100%);
          background: var(--navy-deep);
          border-radius: 20px;
          overflow: hidden;
          animation: slideUp 0.4s var(--ease);
        }
        .case-head {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 20px;
          padding-top: 40px;
          padding-bottom: 28px;
        }
        .case-title {
          font-size: clamp(30px, 5vw, 56px);
          color: var(--white);
          font-weight: 800;
        }
        .case-tags {
          margin-top: 14px;
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
        }
        .case-tag {
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--sky-soft);
        }
        .case-head-actions {
          display: flex;
          align-items: center;
          gap: 14px;
          flex-shrink: 0;
        }
        .case-close {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 1px solid var(--line);
          background: rgba(255, 255, 255, 0.04);
          color: var(--white);
          font-size: 22px;
          line-height: 1;
        }
        .case-close:hover {
          border-color: var(--sky);
        }

        .case-body {
          padding-bottom: 60px;
        }
        .case-media-frame {
          position: relative;
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid var(--line);
        }
        .case-media-frame.type-website {
          aspect-ratio: 16 / 9;
        }
        .case-media-frame.type-mobile {
          max-width: 380px;
          margin: 0 auto;
          aspect-ratio: 9 / 17;
        }
        .case-media-frame :global(.case-media) {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .case-media-pills {
          position: absolute;
          left: 24px;
          bottom: 24px;
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }
        .case-pill {
          padding: 10px 18px;
          border-radius: 999px;
          background: rgba(10, 19, 48, 0.55);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.18);
          color: var(--white);
          font-size: 13px;
          font-weight: 600;
        }

        .case-summary {
          margin-top: 28px;
          max-width: 640px;
          font-size: 16px;
          line-height: 1.75;
          color: var(--muted);
        }

        .case-gallery {
          margin-top: 36px;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }
        .case-gallery-item {
          aspect-ratio: 4 / 3;
          border-radius: 12px;
          overflow: hidden;
          background: var(--navy-mid);
        }
        .case-gallery-item :global(.case-gallery-media) {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s var(--ease);
        }
        .case-gallery-item:hover :global(.case-gallery-media) {
          transform: scale(1.06);
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
        }
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(24px) scale(0.98);
          }
        }

        @media (max-width: 720px) {
          .case-head {
            flex-direction: column;
          }
          .case-head-actions {
            width: 100%;
            justify-content: space-between;
          }
          .case-gallery {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </div>
  );
}
