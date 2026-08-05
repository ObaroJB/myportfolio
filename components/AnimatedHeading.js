import { useEffect, useState } from "react";

const CHAR_DELAY = 30; // ms between characters
const INITIAL_DELAY = 200; // ms before the animation starts
const CHAR_DURATION = 500; // ms per character transition

/**
 * `lines`: array of { text, className? } — one entry per visual line,
 * so different lines can carry different font sizes/weights/colors
 * while sharing the same stagger animation.
 *
 * Each line is split into characters. Each character is its own
 * inline-block span animating from opacity:0 / translateX(-18px) to
 * opacity:1 / translateX(0).
 *
 * Stagger delay per character:
 *   (lineIndex * lineLength * CHAR_DELAY) + (charIndex * CHAR_DELAY)
 * ...starting after INITIAL_DELAY.
 */
export default function AnimatedHeading({ lines, className = "" }) {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimate(true), INITIAL_DELAY);
    return () => clearTimeout(t);
  }, []);

  return (
    <h1 className={className}>
      {lines.map((line, lineIndex) => {
        const chars = line.text.split("");
        return (
          <span className={`ah-line ${line.className || ""}`} key={lineIndex}>
            {chars.map((char, charIndex) => {
              const delay = lineIndex * chars.length * CHAR_DELAY + charIndex * CHAR_DELAY;
              return (
                <span
                  key={charIndex}
                  className="ah-char"
                  style={{
                    opacity: animate ? 1 : 0,
                    transform: animate ? "translateX(0)" : "translateX(-18px)",
                    transitionProperty: "opacity, transform",
                    transitionDuration: `${CHAR_DURATION}ms`,
                    transitionDelay: `${delay}ms`,
                  }}
                >
                  {char === " " ? "\u00A0" : char}
                </span>
              );
            })}
          </span>
        );
      })}

      <style jsx>{`
        h1 {
          display: block;
        }
        :global(.ah-line) {
          display: block;
        }
        :global(.ah-char) {
          display: inline-block;
        }
      `}</style>
    </h1>
  );
}
