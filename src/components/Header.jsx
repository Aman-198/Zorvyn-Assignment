import { useApp } from "../context/AppContext";
import Icon from "./Icon";

const NAV_ITEMS = [
  { id: "dashboard",    icon: "dashboard", label: "Overview"     },
  { id: "transactions", icon: "list",      label: "Transactions" },
  { id: "insights",     icon: "insights",  label: "Insights"     },
];

export default function Header() {
  const { state, actions, T } = useApp();
  const { dark, role, page } = state;

  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 500,
      background: T.header, backdropFilter: "blur(24px)",
      borderBottom: `1px solid ${T.border}`,
      height: 66, display: "flex", alignItems: "center",
      padding: "0 28px", gap: 16,
    }}>
      {/* ── Logo ── */}
      <div style={{ display: "flex", alignItems: "center", gap: 11, marginRight: 8, flexShrink: 0 }}>
        <div style={{
          width: 40, height: 40, borderRadius: 13,
          background: `linear-gradient(135deg,${T.primary},${T.primaryDk})`,
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: `0 4px 14px ${T.primary}44`,
        }}>
          <Icon name="wallet" size={18} stroke="#fff" />
        </div>
        <div>
          <div style={{ fontSize: 18, fontWeight: 800, fontFamily: "'Fraunces',serif", letterSpacing: -0.5, lineHeight: 1, color: T.text }}>
            FinFlow
          </div>
          <div style={{ fontSize: 10, color: T.textMuted, fontWeight: 600, letterSpacing: 1, marginTop: 1 }}>
            DASHBOARD
          </div>
        </div>
      </div>

      {/* ── Nav ── */}
      <nav style={{ display: "flex", gap: 2, flex: 1, justifyContent: "center" }}>
        {NAV_ITEMS.map(n => {
          const active = page === n.id;
          return (
            <button
              key={n.id}
              onClick={() => actions.setPage(n.id)}
              style={{
                display: "flex", alignItems: "center", gap: 7,
                padding: "7px 18px", borderRadius: 11, border: "none",
                cursor: "pointer", fontFamily: "'Outfit',sans-serif",
                fontSize: 13, fontWeight: 600, transition: "all 0.18s",
                background: active ? T.primaryBg : "transparent",
                color: active ? T.primary : T.textSub,
                boxShadow: active ? `inset 0 0 0 1.5px ${T.primary}55` : "none",
              }}
            >
              <Icon name={n.icon} size={15} stroke={active ? T.primary : T.textMuted} />
              {n.label}
            </button>
          );
        })}
      </nav>

      {/* ── Right controls ── */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginLeft: "auto", flexShrink: 0 }}>
        {/* Role switcher */}
        <div style={{
          display: "flex", background: T.surfaceAlt,
          border: `1px solid ${T.border}`, borderRadius: 11, padding: 3, gap: 2,
        }}>
          {["admin", "viewer"].map(r => (
            <button
              key={r}
              onClick={() => actions.setRole(r)}
              style={{
                padding: "5px 13px", borderRadius: 9, border: "none", cursor: "pointer",
                background: role === r ? (r === "admin" ? T.primary : T.warning) : "transparent",
                color: role === r ? "#fff" : T.textSub,
                fontFamily: "'Outfit',sans-serif", fontSize: 12, fontWeight: 700,
                display: "flex", alignItems: "center", gap: 5, transition: "all 0.2s",
              }}
            >
              <Icon name={r === "admin" ? "shield" : "eye"} size={13} stroke={role === r ? "#fff" : T.textSub} />
              {r.charAt(0).toUpperCase() + r.slice(1)}
            </button>
          ))}
        </div>

        {/* Dark mode toggle */}
        <button
          onClick={() => actions.setDark(!dark)}
          title={dark ? "Switch to light mode" : "Switch to dark mode"}
          style={{
            width: 38, height: 38, borderRadius: 11,
            border: `1px solid ${T.border}`, background: T.surface,
            cursor: "pointer", color: T.textSub,
            display: "flex", alignItems: "center", justifyContent: "center",
            transition: "all 0.2s",
          }}
        >
          <Icon name={dark ? "sun" : "moon"} size={16} />
        </button>
      </div>
    </header>
  );
}
