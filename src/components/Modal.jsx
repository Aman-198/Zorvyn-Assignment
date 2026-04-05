import { useEffect } from "react";
import { useApp } from "../context/AppContext";
import Icon from "./Icon";

export default function Modal({ open, onClose, title, children, maxWidth = 500 }) {
  const { T } = useApp();

  useEffect(() => {
    const fn = e => { if (e.key === "Escape") onClose(); };
    if (open) document.addEventListener("keydown", fn);
    return () => document.removeEventListener("keydown", fn);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.52)", backdropFilter: "blur(8px)" }}
      />
      {/* Panel */}
      <div style={{
        position: "relative", background: T.surface, borderRadius: 22,
        padding: "28px 30px", width: "100%", maxWidth,
        border: `1px solid ${T.border}`, boxShadow: T.shadowLg,
        animation: "modalPop 0.22s cubic-bezier(.34,1.56,.64,1)",
        maxHeight: "90vh", overflowY: "auto",
      }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
          <h2 style={{ margin: 0, fontSize: 20, fontFamily: "'Fraunces',serif", color: T.text, fontWeight: 700 }}>
            {title}
          </h2>
          <button
            onClick={onClose}
            style={{ background: T.surfaceAlt, border: `1px solid ${T.border}`, borderRadius: 10,
              cursor: "pointer", color: T.textSub, width: 34, height: 34,
              display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            <Icon name="x" size={16} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
