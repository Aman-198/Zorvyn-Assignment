import { AppProvider, useApp } from "./context/AppContext";
import Header from "./components/Header";
import ToastContainer from "./components/ToastContainer";
import DashboardPage    from "./pages/DashboardPage";
import TransactionsPage from "./pages/TransactionsPage";
import InsightsPage     from "./pages/InsightsPage";
import Icon from "./components/Icon";

// ─── Global CSS ───────────────────────────────────────────────────────────────
const GlobalStyles = ({ T }) => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@600;700;800&family=Outfit:wght@300;400;500;600;700;800&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Outfit', sans-serif; }
    ::-webkit-scrollbar { width: 5px; height: 5px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: ${T.scrollbar}; border-radius: 4px; }
    select option { background: ${T.surface}; color: ${T.text}; }
    input[type=date]::-webkit-calendar-picker-indicator { cursor: pointer; }
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(14px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes modalPop {
      from { opacity: 0; transform: scale(0.93); }
      to   { opacity: 1; transform: scale(1); }
    }
    @keyframes toastIn {
      from { opacity: 0; transform: translateX(16px); }
      to   { opacity: 1; transform: translateX(0); }
    }
  `}</style>
);

// ─── Page Router ──────────────────────────────────────────────────────────────
function PageRouter() {
  const { state, T } = useApp();

  const PAGE_TITLES = {
    dashboard:    { title: "Good morning! 👋",         sub: "Here's your financial overview" },
    transactions: { title: "All Transactions",          sub: "Manage and track all your transactions" },
    insights:     { title: "Financial Insights",        sub: "Patterns and observations from your data" },
  };
  const pt = PAGE_TITLES[state.page] || PAGE_TITLES.dashboard;

  return (
    <>
      <GlobalStyles T={T} />

      {/* Viewer mode banner */}
      {state.role === "viewer" && (
        <div style={{
          background: T.warningBg, borderBottom: `1px solid ${T.warning}40`,
          padding: "8px 28px", fontSize: 13, color: T.warning, fontWeight: 600,
          display: "flex", alignItems: "center", gap: 8,
        }}>
          <Icon name="eye" size={14} stroke={T.warning} />
          Viewer Mode — Read-only access. Switch role to Admin to add, edit, or delete transactions.
        </div>
      )}

      <main style={{ maxWidth: 1340, margin: "0 auto", padding: "28px 28px" }}>
        {/* Page heading */}
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ margin: 0, fontSize: 26, fontFamily: "'Fraunces',serif", color: T.text, fontWeight: 800, letterSpacing: -0.5 }}>
            {pt.title}
          </h1>
          <p style={{ margin: "5px 0 0", fontSize: 14, color: T.textMuted }}>{pt.sub}</p>
        </div>

        {/* Page content */}
        {state.page === "dashboard"    && <DashboardPage />}
        {state.page === "transactions" && <TransactionsPage />}
        {state.page === "insights"     && <InsightsPage />}
      </main>
    </>
  );
}

// ─── App Shell ────────────────────────────────────────────────────────────────
function AppShell() {
  const { T } = useApp();
  return (
    <div style={{ minHeight: "100vh", background: T.bg, color: T.text, transition: "background 0.3s, color 0.3s" }}>
      <Header />
      <PageRouter />
      <ToastContainer />
    </div>
  );
}

// ─── Root Export ──────────────────────────────────────────────────────────────
export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
