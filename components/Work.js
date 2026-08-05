import { useEffect, useRef, useState } from "react";
import ProjectCard from "./ProjectCard";
import projects from "../lib/projects";

export default function Work({ onOpenProject }) {
  const trackRef = useRef(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  function updateEdges() {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 8);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 8);
  }

  useEffect(() => {
    updateEdges();
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateEdges, { passive: true });
    window.addEventListener("resize", updateEdges);
    return () => {
      el.removeEventListener("scroll", updateEdges);
      window.removeEventListener("resize", updateEdges);
    };
  }, []);

  function scrollByAmount(dir) {
    const el = trackRef.current;
    if (!el) return;
    const amount = Math.min(el.clientWidth * 0.8, 640) * dir;
    el.scrollBy({ left: amount, behavior: "smooth" });
  }

  return (
    <section id="work" className="work">
      <div className="container work-head reveal">
        <span className="eyebrow">FEATURED PROJECTS</span>
        <h2 className="work-heading">Sites I've Built</h2>
      </div>

      <div className="work-viewport">
        <button
          className={`work-arrow work-arrow-left ${atStart ? "is-hidden" : ""}`}
          onClick={() => scrollByAmount(-1)}
          aria-label="Previous project"
          data-cursor-hover
        >
          ←
        </button>

        <div className="work-track" ref={trackRef}>
          <div className="work-track-inner">
            {projects.map((p, i) => (
              <ProjectCard project={p} index={i} key={p.slug} onOpen={onOpenProject} />
            ))}
            <div className="work-track-spacer" aria-hidden="true" />
          </div>
        </div>

        <button
          className={`work-arrow work-arrow-right ${atEnd ? "is-hidden" : ""}`}
          onClick={() => scrollByAmount(1)}
          aria-label="Next project"
          data-cursor-hover
        >
          →
        </button>
      </div>

      <style jsx>{`
        .work {
          background: var(--navy-deep);
          padding: 110px 0 100px;
          overflow: hidden;
        }
        .work-head {
          margin-bottom: 44px;
        }
        .work-heading {
          margin-top: 14px;
          font-size: clamp(30px, 3.6vw, 48px);
          color: var(--white);
        }

        .work-viewport {
          position: relative;
        }
        .work-arrow {
          position: absolute;
          top: 46%;
          transform: translateY(-50%);
          z-index: 3;
          width: 60px;
          height: 60px;
          border-radius: 50%;
          border: 1px solid var(--line);
          background: rgba(10, 19, 48, 0.75);
          backdrop-filter: blur(10px);
          color: var(--white);
          font-size: 20px;
          transition: border-color 0.3s ease, background 0.3s ease, transform 0.3s var(--ease),
            opacity 0.3s ease;
        }
        .work-arrow:hover {
          border-color: var(--sky);
          background: rgba(79, 166, 232, 0.16);
        }
        .work-arrow.is-hidden {
          opacity: 0;
          pointer-events: none;
        }
        .work-arrow-left {
          left: 16px;
        }
        .work-arrow-left:hover {
          transform: translateY(-50%) translateX(-3px);
        }
        .work-arrow-right {
          right: 16px;
        }
        .work-arrow-right:hover {
          transform: translateY(-50%) translateX(3px);
        }

        .work-track {
          overflow-x: auto;
          scroll-snap-type: x proximity;
          padding-bottom: 12px;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
        }
        .work-track::-webkit-scrollbar {
          display: none;
        }
        .work-track-inner {
          display: flex;
          align-items: flex-start;
          gap: 32px;
          width: max-content;
          padding-left: 32px;
        }
        .work-track-spacer {
          flex: 0 0 auto;
          width: 8px;
        }
        @media (min-width: 1344px) {
          .work-track-inner {
            padding-left: calc((100vw - 1280px) / 2 + 32px);
          }
        }
        @media (max-width: 720px) {
          .work-arrow {
            width: 48px;
            height: 48px;
            font-size: 17px;
          }
        }
      `}</style>
    </section>
  );
}