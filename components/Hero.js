import { useEffect, useRef, useState } from "react";
import AnimatedHeading from "./AnimatedHeading";
import FadeIn from "./FadeIn";

const SLIDES = [
  { video: "/videos/coverr-walking-to-the-mountain-top-8360-1080p.mp4" },
];

const DURATION = 3000;

export default function Hero({ onStartProject }) {
  const [active, setActive] = useState(0);
  const bgRef = useRef(null);

  useEffect(() => {
    const id = setInterval(() => setActive((v) => (v + 1) % SLIDES.length), DURATION);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (!bgRef.current) return;
      bgRef.current.style.transform = `translate3d(0, ${window.scrollY * 0.35}px, 0) scale(1.08)`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Forces the video to actually autoplay on every device. React's `muted`
  // JSX attribute doesn't always reach the DOM in time for mobile browsers
  // to allow autoplay — setting it directly on the element, then calling
  // .play() ourselves (with a retry on first tap if a device still blocks
  // it), removes the "tap to play" button you were seeing.
  function bindAutoplayVideo(el) {
    if (!el) return;
    el.muted = true;
    el.defaultMuted = true;
    el.playsInline = true;

    const tryPlay = () => el.play().catch(() => {});
    tryPlay();

    const retryOnInteraction = () => {
      tryPlay();
      document.removeEventListener("touchstart", retryOnInteraction);
      document.removeEventListener("click", retryOnInteraction);
    };
    document.addEventListener("touchstart", retryOnInteraction, { once: true });
    document.addEventListener("click", retryOnInteraction, { once: true });
  }

  return (
    <section id="home" className="hero">
      {/* Background */}
      <div className="hero-bg" ref={bgRef}>
        {SLIDES.map((s, i) => (
          <div key={i} className={`hero-slide ${i === active ? "is-active" : ""}`}>
            {s.video ? (
              <video
                ref={bindAutoplayVideo}
                src={s.video}
                autoPlay
                loop
                muted
                playsInline
                webkit-playsinline="true"
                preload="auto"
                disablePictureInPicture
                disableRemotePlayback
                className="hero-media"
              />
            ) : (
              <img src={s.src} alt="" className="hero-media" />
            )}
          </div>
        ))}
        <div className="hero-scrim" />
      </div>

      {/* Content */}
      <div className="hero-inner">
        {/* OO Logo */}
        <div className="hero-logo" aria-hidden="true">
          <svg viewBox="0 0 64 40" width="110" height="70">
            <circle cx="18" cy="20" r="15" fill="none" stroke="#4FA6E8" strokeWidth="6" />
            <circle cx="46" cy="20" r="15" fill="none" stroke="#ffffff" strokeWidth="6" />
          </svg>
        </div>

        <div className="hero-text">
          <h1 className="hero-title">
            <span className="hero-line-1">We Work Together</span>
            <span className="hero-line-2">To Achieve Success Through</span>
          </h1>

          <div className="hero-badge">
            Brilliance · Commitment · Customer Satisfaction
          </div>

          <div className="hero-actions">
            <button className="btn btn-primary" onClick={onStartProject} data-cursor-hover>
              Start a Project →
            </button>
            <a className="btn btn-outline" href="#work" data-cursor-hover>
              See my work
            </a>
          </div>
        </div>
      </div>

      {/* Design. Build. Ship. — bottom left */}
      <div className="hero-tag">
        <span className="hero-tag-dot" />
        Design. Build. Ship.
      </div>

      <style jsx>{`
        .hero {
          position: relative;
          min-height: 100svh;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          overflow: hidden;
          background: #0a1330;
        }

        .hero-bg {
          position: absolute;
          inset: -6% -2%;
          z-index: 0;
          will-change: transform;
        }
        .hero-slide {
          position: absolute;
          inset: 0;
          opacity: 0;
          transition: opacity 1.3s ease;
        }
        .hero-slide.is-active {
          opacity: 1;
        }
        .hero-media {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .hero-scrim {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(10, 19, 48, 0.15) 0%,
            rgba(10, 19, 48, 0.25) 35%,
            rgba(10, 19, 48, 0.75) 70%,
            rgba(10, 19, 48, 0.95) 100%
          );
        }

        .hero-inner {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 40px 110px;
        }

        .hero-logo {
          margin-bottom: 28px;
          opacity: 0.95;
        }

        .hero-title {
          margin: 0;
        }

        .hero-line-1,
        .hero-line-2 {
          display: block;
          font-size: 56px;
          font-weight: 700;
          color: #ffffff;
          font-family: Georgia, "Times New Roman", Times, serif;
          line-height: 1.12;
          letter-spacing: -0.025em;
        }

        .hero-line-2 {
          margin-top: 2px;
        }

        .hero-badge {
          display: inline-block;
          margin-top: 22px;
          padding: 10px 18px;
          background: #7dd3fc;
          color: #0a1330;
          font-size: 18px;
          font-weight: 600;
          letter-spacing: 0.02em;
          border-radius: 8px;
          line-height: 1.3;
        }

        .hero-actions {
          margin-top: 36px;
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
        }

        .hero-tag {
          position: absolute;
          bottom: 32px;
          right: 40px;
          z-index: 3;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 11px 18px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.12);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.18);
          color: #ffffff;
          font-size: 13px;
          font-weight: 500;
        }
        .hero-tag-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #4fa6e8;
        }

        @media (max-width: 768px) {
          .hero-inner {
            padding: 0 20px 90px;
          }
          .hero-line-1,
          .hero-line-2 {
            font-size: 34px;
          }
          .hero-badge {
            font-size: 14px;
            padding: 8px 14px;
          }
          .hero-tag {
            left: 20px;
            bottom: 24px;
          }
          .hero-logo svg {
            width: 80px;
            height: auto;
          }
        }
      `}</style>
    </section>
  );
}