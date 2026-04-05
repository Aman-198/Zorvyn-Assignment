import { useState } from "react";
import { useApp } from "../context/AppContext";
import { formatINR } from "../utils/helpers";

// ─── Sparkline ────────────────────────────────────────────────────────────────
export function Sparkline({ data, color, width = 96, height = 32 }) {
  if (!data || data.length < 2) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => `${2 + (i / (data.length - 1)) * (width - 4)},${height - 2 - ((v - min) / range) * (height - 4)}`);
  const fill = [...pts, `${width - 2},${height}`, `2,${height}`].join(" ");
  const uid = `sp-${color.replace(/[^a-z0-9]/gi, "")}`;
  return (
    <svg width={width} height={height} style={{ display: "block", overflow: "visible" }}>
      <defs>
        <linearGradient id={uid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.22" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={fill} fill={`url(#${uid})`} />
      <polyline points={pts.join(" ")} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

// ─── BarChart ─────────────────────────────────────────────────────────────────
export function BarChart({ data }) {
  const { T } = useApp();
  const [hov, setHov] = useState(null);
  const max = Math.max(...data.flatMap(d => [d.income, d.expense]), 1);

  return (
    <div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 156, padding: "0 4px" }}>
        {data.map((d, i) => (
          <div
            key={i}
            style={{ flex: 1, height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", position: "relative", cursor: "pointer" }}
            onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)}
          >
            {hov === i && (
              <div style={{
                position: "absolute", top: -78, left: "50%", transform: "translateX(-50%)",
                background: T.text, color: T.bg, borderRadius: 10, padding: "9px 12px",
                fontSize: 11, fontFamily: "'Outfit',sans-serif", whiteSpace: "nowrap",
                zIndex: 20, boxShadow: T.shadowLg, pointerEvents: "none",
              }}>
                <div style={{ fontWeight: 800, marginBottom: 4, fontSize: 12 }}>{d.month}</div>
                <div style={{ color: "#86EFAC" }}>↑ {formatINR(d.income, true)}</div>
                <div style={{ color: "#FCA5A5" }}>↓ {formatINR(d.expense, true)}</div>
                <div style={{ borderTop: "1px solid rgba(255,255,255,0.2)", marginTop: 4, paddingTop: 4, color: d.income - d.expense >= 0 ? "#86EFAC" : "#FCA5A5" }}>
                  Net: {d.income - d.expense >= 0 ? "+" : "-"}{formatINR(Math.abs(d.income - d.expense), true)}
                </div>
              </div>
            )}
            <div style={{ width: "100%", display: "flex", gap: 2, alignItems: "flex-end", height: "100%" }}>
              <div style={{
                flex: 1, borderRadius: "4px 4px 0 0", minHeight: 4, transition: "all 0.25s",
                height: `${(d.income / max) * 100}%`,
                background: hov === i ? T.success : `${T.success}55`,
              }} />
              <div style={{
                flex: 1, borderRadius: "4px 4px 0 0", minHeight: 4, transition: "all 0.25s",
                height: `${(d.expense / max) * 100}%`,
                background: hov === i ? T.danger : `${T.danger}55`,
              }} />
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 6, marginTop: 10, padding: "0 4px" }}>
        {data.map((d, i) => (
          <div key={i} style={{
            flex: 1, textAlign: "center", fontSize: 11, fontFamily: "'Outfit',sans-serif",
            color: hov === i ? T.text : T.textMuted,
            fontWeight: hov === i ? 700 : 400, transition: "color 0.2s",
          }}>{d.month}</div>
        ))}
      </div>
    </div>
  );
}

// ─── DonutChart ───────────────────────────────────────────────────────────────
export function DonutChart({ slices, total }) {
  const { T } = useApp();
  const [hov, setHov] = useState(null);
  const R = 66, cx = 88, cy = 88, sw = 24, circ = 2 * Math.PI * R;
  let cum = 0;
  const segs = slices.map(s => {
    const p = total > 0 ? s.value / total : 0;
    const seg = { ...s, dash: p * circ, gap: circ - p * circ, off: -cum * circ, p };
    cum += p;
    return seg;
  });
  const active = hov !== null ? segs[hov] : null;

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
      <div style={{ position: "relative", flexShrink: 0 }}>
        <svg width={176} height={176}>
          <circle cx={cx} cy={cy} r={R} fill="none" stroke={T.surfaceAlt} strokeWidth={sw} />
          {segs.map((s, i) => (
            <circle key={i} cx={cx} cy={cy} r={R} fill="none"
              stroke={s.color} strokeWidth={hov === i ? sw + 5 : sw}
              strokeDasharray={`${s.dash} ${s.gap}`} strokeDashoffset={s.off}
              transform={`rotate(-90 ${cx} ${cy})`}
              style={{ transition: "stroke-width 0.2s, opacity 0.2s", cursor: "pointer", opacity: hov !== null && hov !== i ? 0.35 : 1 }}
              onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)}
            />
          ))}
          <text x={cx} y={cy - 14} textAnchor="middle" fontSize={11} fill={T.textMuted} fontFamily="'Outfit',sans-serif" fontWeight="500">
            {active ? active.name.split(" ")[0] : "Expenses"}
          </text>
          <text x={cx} y={cy + 8} textAnchor="middle" fontSize={17} fontWeight="800" fill={active ? active.color : T.text} fontFamily="'Outfit',sans-serif">
            {formatINR(active ? active.value : total, true)}
          </text>
          {active && (
            <text x={cx} y={cy + 28} textAnchor="middle" fontSize={12} fill={active.color} fontFamily="'Outfit',sans-serif" fontWeight="700">
              {(active.p * 100).toFixed(1)}%
            </text>
          )}
        </svg>
      </div>
      <div style={{ flex: 1, minWidth: 130, display: "flex", flexDirection: "column", gap: 8 }}>
        {slices.slice(0, 7).map((s, i) => (
          <div key={i}
            style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", opacity: hov !== null && hov !== i ? 0.35 : 1, transition: "opacity 0.2s" }}
            onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)}
          >
            <span style={{ fontSize: 15, flexShrink: 0 }}>{s.icon}</span>
            <span style={{ fontSize: 12, flex: 1, color: T.textSub, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{s.name}</span>
            <span style={{ fontSize: 12, fontWeight: 800, color: s.color }}>{formatINR(s.value, true)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── CategoryBar ──────────────────────────────────────────────────────────────
export function CategoryBar({ item, total, rank }) {
  const { T } = useApp();
  const pct = total > 0 ? (item.value / total) * 100 : 0;

  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {rank && (
            <span style={{ fontSize: 11, fontWeight: 800, color: rank <= 1 ? "#F59E0B" : T.textMuted, width: 18 }}>
              #{rank}
            </span>
          )}
          <span style={{ fontSize: 19 }}>{item.icon}</span>
          <span style={{ fontSize: 14, fontWeight: 700, color: T.text }}>{item.name}</span>
          <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 6, background: T.surfaceAlt, color: T.textMuted, fontWeight: 600 }}>
            {item.count} txns
          </span>
        </div>
        <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
          <span style={{ fontSize: 12, color: T.textMuted, fontWeight: 600 }}>{pct.toFixed(1)}%</span>
          <span style={{ fontSize: 15, fontWeight: 800, color: item.color }}>{formatINR(item.value)}</span>
        </div>
      </div>
      <div style={{ height: 10, borderRadius: 999, background: T.surfaceAlt, overflow: "hidden" }}>
        <div style={{
          height: "100%", width: `${pct}%`, borderRadius: 999,
          background: `linear-gradient(90deg, ${item.color}70, ${item.color})`,
          transition: "width 0.9s cubic-bezier(.34,1.2,.64,1)",
        }} />
      </div>
    </div>
  );
}
