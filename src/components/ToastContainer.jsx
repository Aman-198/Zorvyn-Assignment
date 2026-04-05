import { useApp } from "../context/AppContext";
import Icon from "./Icon";

export default function ToastContainer() {
  const { toasts } = useApp();

  const styles = {
    success: { bg: "#ECFDF5", border: "#6EE7B7", accent: "#10B981", text: "#065F46" },
    error:   { bg: "#FEF2F2", border: "#FCA5A5", accent: "#EF4444", text: "#7F1D1D" },
    warning: { bg: "#FFFBEB", border: "#FCD34D", accent: "#F59E0B", text: "#78350F" },
  };

  if (!toasts.length) return null;

  return (
    <div style={{
      position: "fixed", bottom: 24, right: 24, zIndex: 99999,
      display: "flex", flexDirection: "column", gap: 8, pointerEvents: "none",
    }}>
      {toasts.map(t => {
        const s = styles[t.type] || styles.success;
        return (
          <div key={t.id} style={{
            background: s.bg, border: `1px solid ${s.border}`,
            borderLeft: `4px solid ${s.accent}`, color: s.text,
            padding: "11px 16px", borderRadius: 12,
            fontSize: 13, fontWeight: 600, fontFamily: "'Outfit',sans-serif",
            boxShadow: "0 4px 20px rgba(0,0,0,0.12)",
            animation: "toastIn 0.3s cubic-bezier(.34,1.56,.64,1)",
            display: "flex", alignItems: "center", gap: 9,
          }}>
            <Icon name={t.type === "error" ? "x" : t.type === "warning" ? "alert" : "check"} size={15} stroke={s.accent} />
            {t.msg}
          </div>
        );
      })}
    </div>
  );
}
