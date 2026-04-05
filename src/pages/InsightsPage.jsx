import { useApp } from "../context/AppContext";
import { useInsights, useMonthlyData, useCategoryBreakdown } from "../hooks/useFinance";
import { Card, SectionHeader } from "../components/UI";
import { CategoryBar } from "../components/Charts";
import { formatINR, formatPct } from "../utils/helpers";
import Icon from "../components/Icon";

// ─── Insight KPI Card ─────────────────────────────────────────────────────────
function InsightCard({ label, icon, color, bg, value, sub, delay }) {
  const { T } = useApp();
  return (
    <div
      style={{
        background: T.surface, borderRadius: 18, padding: 24,
        border: `1px solid ${T.border}`, boxShadow: T.shadow,
        borderTop: `3px solid ${color}`,
        animation: `fadeUp 0.5s ease ${delay}ms both`,
        transition: "transform 0.2s, box-shadow 0.2s",
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = T.shadowMd; }}
      onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = T.shadow; }}
    >
      <div style={{ width: 50, height: 50, borderRadius: 16, background: bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, marginBottom: 16 }}>
        {icon}
      </div>
      <div style={{ fontSize: 11, fontWeight: 700, color: T.textMuted, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 7 }}>{label}</div>
      <div style={{ fontSize: 22, fontWeight: 800, fontFamily: "'Fraunces',serif", color, marginBottom: 5, lineHeight: 1.15 }}>{value}</div>
      <div style={{ fontSize: 12, color: T.textSub, lineHeight: 1.5 }}>{sub}</div>
    </div>
  );
}

// ─── Monthly Table ────────────────────────────────────────────────────────────
function MonthlyTable({ data }) {
  const { T } = useApp();
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "'Outfit',sans-serif" }}>
        <thead>
          <tr style={{ background: T.surfaceAlt, fontSize: 11, color: T.textMuted, textTransform: "uppercase", letterSpacing: 0.7, fontWeight: 700 }}>
            {["Month", "Income", "Expenses", "Net Savings", "Savings %", "Status"].map(h => (
              <th key={h} style={{ textAlign: h === "Month" ? "left" : "right", padding: "12px 22px", borderBottom: `1px solid ${T.border}`, whiteSpace: "nowrap" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((m, i) => {
            const net = m.income - m.expense;
            const sr  = m.income > 0 ? (net / m.income) * 100 : 0;
            return (
              <tr
                key={i}
                style={{ fontSize: 14, transition: "background 0.15s", background: m.isCurrent ? T.primaryBg : "transparent" }}
                onMouseEnter={e => { if (!m.isCurrent) e.currentTarget.style.background = T.surfaceAlt; }}
                onMouseLeave={e => { e.currentTarget.style.background = m.isCurrent ? T.primaryBg : "transparent"; }}
              >
                <td style={{ padding: "14px 22px", fontWeight: 700, borderBottom: i < data.length - 1 ? `1px solid ${T.border}` : "none", color: T.text }}>
                  {m.month}
                  {m.isCurrent && (
                    <span style={{ fontSize: 10, color: T.primary, fontWeight: 700, marginLeft: 8, padding: "1px 6px", borderRadius: 5, background: T.primaryBg, border: `1px solid ${T.primary}44` }}>
                      Current
                    </span>
                  )}
                </td>
                <td style={{ padding: "14px 22px", textAlign: "right", fontWeight: 700, color: T.success, borderBottom: i < data.length - 1 ? `1px solid ${T.border}` : "none" }}>
                  {formatINR(m.income)}
                </td>
                <td style={{ padding: "14px 22px", textAlign: "right", fontWeight: 700, color: T.danger, borderBottom: i < data.length - 1 ? `1px solid ${T.border}` : "none" }}>
                  {formatINR(m.expense)}
                </td>
                <td style={{ padding: "14px 22px", textAlign: "right", fontWeight: 800, color: net >= 0 ? T.success : T.danger, borderBottom: i < data.length - 1 ? `1px solid ${T.border}` : "none" }}>
                  {net >= 0 ? "+" : "-"}{formatINR(Math.abs(net))}
                </td>
                <td style={{ padding: "14px 22px", textAlign: "right", borderBottom: i < data.length - 1 ? `1px solid ${T.border}` : "none" }}>
                  <span style={{
                    padding: "3px 10px", borderRadius: 8, fontWeight: 700, fontSize: 13,
                    background: sr > 25 ? T.successBg : sr > 10 ? T.warningBg : T.dangerBg,
                    color: sr > 25 ? T.success : sr > 10 ? T.warning : T.danger,
                  }}>
                    {formatPct(sr)}
                  </span>
                </td>
                <td style={{ padding: "14px 22px", textAlign: "right", fontSize: 16, borderBottom: i < data.length - 1 ? `1px solid ${T.border}` : "none" }}>
                  {m.income === 0 ? "⚪" : sr > 25 ? "🟢" : sr > 10 ? "🟡" : "🔴"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

// ─── Insights Page ────────────────────────────────────────────────────────────
export default function InsightsPage() {
  const { T } = useApp();
  const ins     = useInsights();
  const monthly = useMonthlyData();
  const { list: catList, total: catTotal } = useCategoryBreakdown();

  const kpiCards = [
    {
      label: "Top Expense Category",
      icon: "🏆",
      color: T.danger, bg: T.dangerBg,
      value: ins.topCategory.name,
      sub: ins.topCategory.amount > 0
        ? `${formatINR(ins.topCategory.amount)} total spent in this category`
        : "Add transactions to see insights",
    },
    {
      label: "Month-over-Month Expenses",
      icon: ins.monthlyChange.diff > 0 ? "📈" : "📉",
      color: ins.monthlyChange.diff > 0 ? T.danger : T.success,
      bg:    ins.monthlyChange.diff > 0 ? T.dangerBg : T.successBg,
      value: ins.monthlyChange.diff !== 0
        ? `${ins.monthlyChange.diff > 0 ? "+" : "-"}${formatINR(Math.abs(ins.monthlyChange.diff))}`
        : "No change",
      sub: ins.monthlyChange.diff > 0
        ? `↑ ${formatPct(Math.abs(ins.monthlyChange.growth))} higher than last month`
        : ins.monthlyChange.diff < 0
        ? `↓ ${formatPct(Math.abs(ins.monthlyChange.growth))} lower than last month`
        : "Same as previous month",
    },
    {
      label: "Savings Rate",
      icon: "💰",
      color: ins.savingsRate.pct > 25 ? T.success : ins.savingsRate.pct > 10 ? T.warning : T.danger,
      bg:    ins.savingsRate.pct > 25 ? T.successBg : ins.savingsRate.pct > 10 ? T.warningBg : T.dangerBg,
      value: formatPct(ins.savingsRate.pct),
      sub: `${ins.savingsRate.label} — ${ins.savingsRate.pct > 25 ? "You're doing great!" : ins.savingsRate.pct > 10 ? "Keep improving." : "Review your spending."}`,
    },
    {
      label: "Top Income Source",
      icon: "💼",
      color: T.primary, bg: T.primaryBg,
      value: ins.topIncomeSource.name,
      sub: `Avg expense per transaction: ${formatINR(ins.avgExpense.amount)} · ${ins.totalTxns.count} total records`,
    },
  ];

  return (
    <div style={{ animation: "fadeUp 0.4s ease" }}>

      {/* ── KPI Cards ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(235px, 1fr))", gap: 16, marginBottom: 24 }}>
        {kpiCards.map((c, i) => (
          <InsightCard key={i} {...c} delay={i * 70} />
        ))}
      </div>

      {/* ── Category Analysis ── */}
      <Card style={{ marginBottom: 20 }}>
        <SectionHeader
          title="Spending by Category"
          subtitle="Breakdown of all expense categories — ranked by amount"
        />
        {catList.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px 0", color: T.textMuted }}>
            <div style={{ fontSize: 40, marginBottom: 10 }}>📊</div>
            <div style={{ fontSize: 14, fontWeight: 600 }}>No expense data yet</div>
            <div style={{ fontSize: 13, marginTop: 4 }}>Add some expense transactions to see the breakdown</div>
          </div>
        ) : (
          catList.map((item, i) => (
            <CategoryBar key={i} item={item} total={catTotal} rank={i + 1} />
          ))
        )}
      </Card>

      {/* ── Monthly Table ── */}
      <Card style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ padding: "20px 24px", borderBottom: `1px solid ${T.border}` }}>
          <h2 style={{ margin: 0, fontSize: 19, fontFamily: "'Fraunces',serif", color: T.text, fontWeight: 700 }}>
            Monthly Comparison
          </h2>
          <p style={{ margin: "4px 0 0", fontSize: 13, color: T.textMuted }}>
            6-month income, expense & savings breakdown
          </p>
        </div>
        <MonthlyTable data={monthly} />
      </Card>
    </div>
  );
}
