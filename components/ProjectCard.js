import Media from "./Media";

export default function ProjectCard({ project, index, onOpen }) {
  return (
    <button
      type="button"
      className={`project-card type-${project.type}`}
      onClick={() => onOpen(project)}
      data-cursor-hover
    >
      <span className="project-frame">
        <Media item={project.cover} className="project-media" />
        <span className="project-hover-hint">
          <span>View project</span>
          <span aria-hidden="true">→</span>
        </span>
      </span>

      <span className="project-meta">
        <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
        <span className="project-meta-text">
          <span className="project-title">{project.title}</span>
          <span className="project-category">{project.category}</span>
        </span>
      </span>

      <style jsx global>{`
        .project-media {
          width: 100%;
          height: 100%;
          object-fit: contain;
          background: var(--navy-mid);
        }
      `}</style>

      <style jsx>{`
        .project-card {
          flex: 0 0 auto;
          scroll-snap-align: start;
          display: flex;
          flex-direction: column;
          gap: 20px;
          background: none;
          border: none;
          padding: 0;
          text-align: left;
          color: inherit;
        }
        .type-website {
          width: min(78vw, 640px);
        }
        .type-mobile {
          width: min(52vw, 300px);
        }
        .project-frame {
          position: relative;
          display: block;
          width: 100%;
          border-radius: 16px;
          overflow: hidden;
          border: 2px solid transparent;
          background: var(--navy-mid);
          transition: transform 0.5s var(--ease), border-color 0.4s var(--ease), box-shadow 0.5s var(--ease);
        }
        .type-website .project-frame {
          aspect-ratio: 16 / 10;
        }
        .type-mobile .project-frame {
          aspect-ratio: 9 / 17;
        }
        .project-card:hover .project-frame,
        .project-card:focus-visible .project-frame {
          transform: translateY(-10px);
          border-color: var(--sky);
          box-shadow: 0 30px 60px -24px rgba(79, 166, 232, 0.5);
        }
        .project-hover-hint {
          position: absolute;
          left: 18px;
          bottom: 18px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 16px;
          border-radius: 999px;
          background: rgba(10, 19, 48, 0.55);
          backdrop-filter: blur(8px);
          color: var(--white);
          font-size: 13px;
          font-weight: 600;
          opacity: 0;
          transform: translateY(8px);
          transition: opacity 0.35s ease, transform 0.35s ease;
        }
        .project-card:hover .project-hover-hint,
        .project-card:focus-visible .project-hover-hint {
          opacity: 1;
          transform: translateY(0);
        }
        .project-meta {
          display: flex;
          align-items: baseline;
          gap: 14px;
        }
        .project-index {
          font-size: 12px;
          font-weight: 700;
          color: var(--sky);
          letter-spacing: 0.1em;
        }
        .project-meta-text {
          display: flex;
          flex-direction: column;
          gap: 3px;
        }
        .project-title {
          font-family: "Sora", sans-serif;
          font-size: 19px;
          color: var(--white);
        }
        .project-category {
          font-size: 12px;
          color: var(--muted);
        }
      `}</style>
    </button>
  );
}