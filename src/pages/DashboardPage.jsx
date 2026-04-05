import { useApp } from "../context/AppContext";
import { useStats, useMonthlyData, useCategoryBreakdown } from "../hooks/useFinance";
import { Card, SectionHeader, Button } from "../components/UI";
import { Sparkline, BarChart, DonutChart } from "../components/Charts";
import { CAT_META } from "../data/mockData";
import { formatINR, formatPct } from "../utils/helpers";
import Icon from "../components/Icon";

// ─── Summary Card ─────────────────────────────────────────────────────────────
function SummaryCard({ label, value, sub, color, icon, spark, negative, delay }) {
  const { T } = useApp();
  return (
    <div
      style={{
        background: T.surface, borderRadius: 18, padding: "22px 24px",
        border: `1px solid ${T.border}`, boxShadow: T.shadow,
        position: "relative", overflow: "hidden",
        animation: `fadeUp 0.5s ease ${delay}ms both`,
        transition: "transform 0.2s, box-shadow 0.2s",
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = T.shadowMd; }}
      onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = T.shadow; }}
    >
      {/* Glow orb */}
      <div style={{ position: "absolute", top: -20, right: -20, width: 110, height: 110, background: `radial-gradient(circle,${color}15 0%,transparent 70%)`, pointerEvents: "none" }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
        <div style={{ width: 46, height: 46, borderRadius: 15, background: `${color}18`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>
          {icon}
        </div>
        <Sparkline data={spark} color={color} />
      </div>
      <div style={{ fontSize: 11, fontWeight: 700, color: T.textMuted, letterSpacing: 0.5, textTransform: "uppercase", marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 28, fontWeight: 800, fontFamily: "'Fraunces',serif", color: negative ? T.danger : T.text, lineHeight: 1, marginBottom: 7 }}>
        {formatINR(value)}
      </div>
      <div style={{ fontSize: 12, color, fontWeight: 600 }}>{sub}</div>
    </div>
  );
}

// ─── Recent Transaction Row ───────────────────────────────────────────────────
function TxnRow({ txn, T }) {
  const meta = CAT_META[txn.category] || { icon: "💳", color: "#6366F1" };
  return (
    <div
      style={{ display: "flex", alignItems: "center", gap: 14, padding: "13px 24px", transition: "background 0.15s" }}
      onMouseEnter={e => { e.currentTarget.style.background = T.surfaceAlt; }}
      onMouseLeave={e => { e.currentTarget.style.background = ""; }}
    >
      <div style={{ width: 44, height: 44, borderRadius: 14, background: `${meta.color}15`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>
        {meta.icon}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: T.text }}>
          {txn.description}
        </div>
        <div style={{ fontSize: 12, color: T.textMuted, marginTop: 2 }}>{txn.category} · {txn.date}</div>
      </div>
      <div style={{ textAlign: "right", flexShrink: 0 }}>
        <div style={{ fontSize: 15, fontWeight: 800, color: txn.type === "income" ? T.success : T.danger }}>
          {txn.type === "income" ? "+" : "-"}{formatINR(txn.amount)}
        </div>
        <div style={{ fontSize: 11, padding: "2px 8px", borderRadius: 6, marginTop: 3, display: "inline-block", background: txn.type === "income" ? T.successBg : T.dangerBg, color: txn.type === "income" ? T.success : T.danger, fontWeight: 700, textTransform: "capitalize" }}>
          {txn.type}
        </div>
      </div>
    </div>
  );
}

// ─── Dashboard Page ───────────────────────────────────────────────────────────
export default function DashboardPage() {
  const { state, actions, T } = useApp();
  const stats   = useStats();
  const monthly = useMonthlyData();
  const { list: catList, total: catTotal } = useCategoryBreakdown();
  const { transactions } = state;

  const sparkBalance = monthly.map(m => m.income - m.expense);
  const sparkIncome  = monthly.map(m => m.income);
  const sparkExpense = monthly.map(m => m.expense);

  return (
    <div style={{ animation: "fadeUp 0.4s ease" }}>

      {/* ── Summary Cards ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 16, marginBottom: 24 }}>
        <SummaryCard
          label="Total Balance" value={stats.balance}
          sub={`${formatPct(stats.savingsPct)} savings rate`}
          color={stats.balance >= 0 ? T.primary : T.danger}
          icon="⚖️" spark={sparkBalance}
          negative={stats.balance < 0} delay={0}
        />
        <SummaryCard
          label="Total Income" value={stats.totalIncome}
          sub={`${stats.incomeCount} income records`}
          color={T.success} icon="💚" spark={sparkIncome} delay={80}
        />
        <SummaryCard
          label="Total Expenses" value={stats.totalExpense}
          sub={`${stats.expenseCount} expense records`}
          color={T.danger} icon="❤️" spark={sparkExpense} delay={160}
        />
        <SummaryCard
          label="Net Savings" value={Math.abs(stats.balance)}
          sub={stats.balance >= 0 ? "You're on track! 🎉" : "Overspending detected"}
          color={T.warning} icon="🏦" spark={sparkBalance}
          negative={stats.balance < 0} delay={240}
        />
      </div>

      {/* ── Charts Row ── */}
      <div style={{ display: "grid", gridTemplateColumns: "55% 1fr", gap: 16, marginBottom: 24 }}>
        {/* Bar chart */}
        <Card>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
            <div>
              <h3 style={{ margin: 0, fontSize: 16, fontFamily: "'Fraunces',serif", fontWeight: 700, color: T.text }}>Monthly Overview</h3>
              <p style={{ margin: "3px 0 0", fontSize: 12, color: T.textMuted }}>Income vs Expenses — last 6 months</p>
            </div>
            <div style={{ display: "flex", gap: 14, fontSize: 12, color: T.textSub }}>
              <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
                <span style={{ width: 10, height: 10, borderRadius: 3, background: T.success, display: "inline-block" }} /> Income
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
                <span style={{ width: 10, height: 10, borderRadius: 3, background: T.danger, display: "inline-block" }} /> Expense
              </span>
            </div>
          </div>
          <BarChart data={monthly} />
        </Card>

        {/* Donut chart */}
        <Card>
          <h3 style={{ margin: "0 0 4px", fontSize: 16, fontFamily: "'Fraunces',serif", fontWeight: 700, color: T.text }}>Spending Breakdown</h3>
          <p style={{ margin: "0 0 18px", fontSize: 12, color: T.textMuted }}>By category — all time</p>
          {catList.length > 0
            ? <DonutChart slices={catList} total={catTotal} />
            : (
              <div style={{ textAlign: "center", padding: "40px 0", color: T.textMuted }}>
                <div style={{ fontSize: 42, marginBottom: 10 }}>📊</div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>No expense data yet</div>
              </div>
            )
          }
        </Card>
      </div>

      {/* ── Recent Transactions ── */}
      <Card style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 24px", borderBottom: `1px solid ${T.border}` }}>
          <div>
            <h3 style={{ margin: 0, fontSize: 16, fontFamily: "'Fraunces',serif", fontWeight: 700, color: T.text }}>Recent Transactions</h3>
            <p style={{ margin: "3px 0 0", fontSize: 12, color: T.textMuted }}>Latest 8 entries</p>
          </div>
          <Button variant="ghost" size="sm" onClick={() => actions.setPage("transactions")}>
            View all <Icon name="chevronRight" size={13} />
          </Button>
        </div>

        {transactions.length === 0 ? (
          <div style={{ textAlign: "center", padding: "50px 0", color: T.textMuted }}>
            <div style={{ fontSize: 40, marginBottom: 10 }}>📭</div>
            <div style={{ fontSize: 15, fontWeight: 600 }}>No transactions yet</div>
          </div>
        ) : (
          transactions.slice(0, 8).map((t, i) => (
            <div key={t.id} style={{ borderBottom: i < 7 ? `1px solid ${T.border}` : "none" }}>
              <TxnRow txn={t} T={T} />
            </div>
          ))
        )}
      </Card>
    </div>
  );
}
