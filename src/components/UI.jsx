import { useApp } from "../context/AppContext";
import Icon from "./Icon";

// ─── Button ───────────────────────────────────────────────────────────────────
export function Button({ children, variant = "primary", size = "md", onClick, title, disabled, style }) {
  const { T } = useApp();
  const variants = {
    primary: { background: `linear-gradient(135deg,${T.primary},${T.primaryDk})`, color: "#fff", border: "none", boxShadow: `0 2px 8px ${T.primary}44` },
    ghost:   { background: T.surfaceAlt, color: T.textSub, border: `1px solid ${T.border}` },
    danger:  { background: T.dangerBg,   color: T.danger,  border: `1px solid ${T.danger}40` },
    success: { background: T.successBg,  color: T.success, border: `1px solid ${T.success}40` },
    outline: { background: "transparent", color: T.primary, border: `1.5px solid ${T.primary}` },
  };
  const sizes = {
    sm: { padding: "6px 12px", fontSize: 12 },
    md: { padding: "9px 17px", fontSize: 13 },
    lg: { padding: "12px 24px", fontSize: 15 },
    icon: { padding: "8px", fontSize: 13, width: 34, height: 34, justifyContent: "center" },
  };
  return (
    <button
      onClick={onClick}
      title={title}
      disabled={disabled}
      style={{
        display: "flex", alignItems: "center", gap: 7,
        borderRadius: 10, cursor: disabled ? "not-allowed" : "pointer",
        fontFamily: "'Outfit',sans-serif", fontWeight: 600,
        transition: "all 0.18s", whiteSpace: "nowrap",
        opacity: disabled ? 0.5 : 1,
        ...variants[variant], ...sizes[size], ...style,
      }}
    >
      {children}
    </button>
  );
}

// ─── Input ────────────────────────────────────────────────────────────────────
export function Input({ value, onChange, placeholder, type = "text", prefix, error, style }) {
  const { T } = useApp();
  return (
    <div style={{ position: "relative", width: "100%" }}>
      {prefix && (
        <div style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: T.textMuted, pointerEvents: "none" }}>
          {prefix}
        </div>
      )}
      <input
        type={type} value={value} onChange={onChange} placeholder={placeholder}
        style={{
          width: "100%", padding: prefix ? "10px 13px 10px 38px" : "10px 13px",
          border: `1.5px solid ${error ? T.danger : T.border}`,
          borderRadius: 10, background: T.surfaceAlt, color: T.text,
          fontFamily: "'Outfit',sans-serif", fontSize: 14, outline: "none",
          transition: "border-color 0.2s", boxSizing: "border-box", ...style,
        }}
      />
      {error && <div style={{ fontSize: 11, color: T.danger, marginTop: 4, fontWeight: 600 }}>{error}</div>}
    </div>
  );
}

// ─── Select ───────────────────────────────────────────────────────────────────
export function Select({ value, onChange, children, style }) {
  const { T } = useApp();
  return (
    <select
      value={value} onChange={onChange}
      style={{
        padding: "10px 13px", border: `1.5px solid ${T.border}`,
        borderRadius: 10, background: T.surfaceAlt, color: T.text,
        fontFamily: "'Outfit',sans-serif", fontSize: 14, outline: "none",
        cursor: "pointer", transition: "border-color 0.2s", ...style,
      }}
    >
      {children}
    </select>
  );
}

// ─── Badge ────────────────────────────────────────────────────────────────────
export function Badge({ children, color = "primary", style }) {
  const { T } = useApp();
  const map = {
    primary: { bg: T.primaryBg, text: T.primary },
    success: { bg: T.successBg, text: T.success },
    danger:  { bg: T.dangerBg,  text: T.danger },
    warning: { bg: T.warningBg, text: T.warning },
    muted:   { bg: T.surfaceAlt, text: T.textMuted },
  };
  const c = map[color] || map.primary;
  return (
    <span style={{
      display: "inline-block", padding: "3px 9px", borderRadius: 7,
      fontSize: 12, fontWeight: 700, fontFamily: "'Outfit',sans-serif",
      background: c.bg, color: c.text, ...style,
    }}>
      {children}
    </span>
  );
}

// ─── Card ─────────────────────────────────────────────────────────────────────
export function Card({ children, style, className, hover = false }) {
  const { T } = useApp();
  return (
    <div
      className={className}
      style={{
        background: T.surface, borderRadius: 18, padding: 24,
        border: `1px solid ${T.border}`, boxShadow: T.shadow,
        transition: hover ? "transform 0.2s, box-shadow 0.2s" : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// ─── SectionHeader ───────────────────────────────────────────────────────────
export function SectionHeader({ title, subtitle, action }) {
  const { T } = useApp();
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
      <div>
        <h2 style={{ margin: 0, fontSize: 19, fontFamily: "'Fraunces',serif", color: T.text, fontWeight: 700, lineHeight: 1.2 }}>
          {title}
        </h2>
        {subtitle && <p style={{ margin: "4px 0 0", fontSize: 13, color: T.textMuted }}>{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

// ─── EmptyState ───────────────────────────────────────────────────────────────
export function EmptyState({ icon, title, subtitle, action }) {
  const { T } = useApp();
  return (
    <div style={{ textAlign: "center", padding: "60px 24px", color: T.textMuted }}>
      <div style={{ fontSize: 52, marginBottom: 14 }}>{icon}</div>
      <div style={{ fontSize: 17, fontWeight: 700, color: T.textSub, marginBottom: 6 }}>{title}</div>
      {subtitle && <div style={{ fontSize: 13, marginBottom: 18 }}>{subtitle}</div>}
      {action}
    </div>
  );
}

// ─── Label ────────────────────────────────────────────────────────────────────
export function FieldLabel({ children }) {
  const { T } = useApp();
  return (
    <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: T.textMuted,
      textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 6 }}>
      {children}
    </label>
  );
}
