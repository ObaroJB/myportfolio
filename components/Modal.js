import { useEffect } from "react";

export default function Modal({ open, onClose, children, wide }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="modal-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`modal-panel ${wide ? "is-wide" : ""}`}>{children}</div>

      <style jsx>{`
        .modal-overlay {
          position: fixed;
          inset: 0;
          z-index: 200;
          background: rgba(10, 19, 48, 0.6);
          backdrop-filter: blur(6px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          animation: fadeIn 0.3s ease;
        }
        .modal-panel {
          width: min(980px, 100%);
          max-height: 88vh;
          overflow: auto;
          background: var(--white);
          border-radius: 20px;
          box-shadow: 0 40px 100px -30px rgba(0, 0, 0, 0.5);
          animation: slideUp 0.4s var(--ease);
        }
        .modal-panel.is-wide {
          width: min(1120px, 100%);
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
      `}</style>
    </div>
  );
}