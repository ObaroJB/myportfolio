import { useEffect, useRef } from "react";

export default function Cursor() {
  const dotRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    if (!dot) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;

    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
      dot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    };

    const enter = () => dot.classList.remove("is-hidden");
    const leave = () => dot.classList.add("is-hidden");

    const isInteractive = (el) =>
      el.closest("a, button, [data-cursor-hover], input, textarea, select, [role='button']");

    const over = (e) => {
      if (isInteractive(e.target)) dot.classList.add("is-hovering");
    };
    const out = (e) => {
      if (isInteractive(e.target)) dot.classList.remove("is-hovering");
    };

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseenter", enter);
    document.addEventListener("mouseleave", leave);
    document.addEventListener("mouseover", over);
    document.addEventListener("mouseout", out);

    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseenter", enter);
      document.removeEventListener("mouseleave", leave);
      document.removeEventListener("mouseover", over);
      document.removeEventListener("mouseout", out);
    };
  }, []);

  return <div ref={dotRef} className="cursor-dot" aria-hidden="true" />;
}
