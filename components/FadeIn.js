import { useEffect, useState } from "react";

/**
 * Wrap any content: it starts invisible and fades in after `delay` ms.
 * Matches the brief: setTimeout + state, inline transitionDuration,
 * Tailwind-free (we're not on Tailwind here) but same behaviour.
 */
export default function FadeIn({ delay = 0, duration = 1000, className = "", children }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  return (
    <div
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transitionProperty: "opacity, transform",
        transitionDuration: `${duration}ms`,
      }}
    >
      {children}
    </div>
  );
}
