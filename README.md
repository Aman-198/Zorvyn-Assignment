# FinFlow — Finance Dashboard UI

> **Zorvyn Assignment** | Aman Kumar (`amankumar292004@gmail.com`) | Frontend Developer Intern

A clean, production-grade personal finance dashboard built with **React 18 + Vite**, featuring full CRUD, role-based UI, data visualization, insights, and more — all on the frontend with zero backend dependency.

---

## 🚀 Quick Start

```bash
# 1. Clone / unzip the project
cd finflow-dashboard

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev

# 4. Open in browser
# http://localhost:5173
```

### Build for production
```bash
npm run build
npm run preview   # preview production build locally
```

---

## 📁 Project Structure

```
finflow/
├── index.html                  # HTML entry point
├── vite.config.js              # Vite configuration
├── package.json
└── src/
    ├── main.jsx                # React root mount
    ├── App.jsx                 # App shell + page router
    │
    ├── context/
    │   └── AppContext.jsx      # Global state (useReducer) + actions + toasts
    │
    ├── data/
    │   ├── mockData.js         # Seed data generator, category metadata
    │   └── theme.js            # Light & dark design tokens
    │
    ├── hooks/
    │   └── useFinance.js       # Derived data hooks (stats, monthly, insights, filtered txns)
    │
    ├── utils/
    │   └── helpers.js          # formatINR, formatPct, CSV/JSON export, date utils
    │
    ├── pages/                  # One file per page
    │   ├── DashboardPage.jsx   # Overview: cards, bar chart, donut, recent txns
    │   ├── TransactionsPage.jsx# Full table with filters, sort, CRUD
    │   └── InsightsPage.jsx    # KPI cards, category bars, monthly table
    │
    └── components/             # Reusable UI components
        ├── Header.jsx          # Sticky header with nav + role + dark toggle
        ├── Icon.jsx            # Lightweight SVG icon system
        ├── UI.jsx              # Button, Input, Select, Badge, Card, EmptyState…
        ├── Charts.jsx          # Sparkline, BarChart, DonutChart, CategoryBar
        ├── Modal.jsx           # Accessible modal with ESC + backdrop
        ├── TransactionForm.jsx # Add/Edit form with validation + live preview
        └── ToastContainer.jsx  # Toast notification stack
```

---

## ✅ Requirements Coverage

### Core Requirements

| Requirement | Implementation |
|---|---|
| **Dashboard Overview** | `DashboardPage.jsx` — 4 summary cards (balance, income, expenses, savings) each with a 6-month sparkline. Interactive bar chart (monthly trend) + interactive donut chart (category breakdown). |
| **Transactions Section** | `TransactionsPage.jsx` — Full sortable table with ID, date, description, category, type, amount. Search, type filter, category filter, date range filter, and multi-field sort. |
| **Role-Based UI** | `AppContext.jsx` + `Header.jsx` — Admin sees Add/Edit/Delete controls. Viewer gets read-only mode with a warning banner. Role switcher in header. |
| **Insights Section** | `InsightsPage.jsx` — 4 KPI cards (top category, month-over-month change, savings rate, top income source), animated category progress bars with transaction counts, and a 6-month comparison table. |
| **State Management** | `AppContext.jsx` — Single `useReducer` manages all state: transactions, filters, sort, role, dark mode, page. Custom hooks in `useFinance.js` derive computed values via `useMemo`. |
| **Responsive Design** | CSS grid with `auto-fit` + `minmax` for all card layouts. Toolbar wraps on narrow screens. Table horizontally scrollable on mobile. |
| **Empty State Handling** | `EmptyState` component used throughout for no-data scenarios (no transactions, no search results, no expense categories). |

### Optional Enhancements

| Enhancement | Status |
|---|---|
| **Dark Mode** | ✅ Full dark/light theme with design token system (`theme.js`). Persisted to localStorage. |
| **Data Persistence** | ✅ Transactions and dark mode preference saved to `localStorage` on every change. |
| **Animations & Transitions** | ✅ Staggered `fadeUp` on cards, `modalPop` entrance, `toastIn` slide, bar/donut hover effects. |
| **Export CSV** | ✅ One-click CSV download of all transactions. |
| **Export JSON** | ✅ One-click JSON download of all transactions. |
| **Advanced Filtering** | ✅ Simultaneous search + type + category + date range filters with active count and clear button. |

---

## 🧠 Approach & Design Decisions

### State Architecture
- **Single `useReducer`** in Context handles all application state — avoids prop drilling entirely.
- **Custom hooks** (`useStats`, `useMonthlyData`, `useCategoryBreakdown`, `useInsights`, `useFilteredTransactions`) in `useFinance.js` encapsulate all derived computations with `useMemo` for performance.
- This separation means pages import only what they need and never directly touch raw transaction arrays.

### Component Design
- **Atomic UI primitives** (`Button`, `Input`, `Select`, `Badge`, `Card`) in `UI.jsx` accept the theme via `useApp()` internally — no prop drilling of theme objects.
- **Icon.jsx** is a single SVG sprite map, keeping bundle size minimal with no icon library dependency.
- **Charts** are hand-built SVG — no chart library needed, full control over interactivity and theming.

### Role-Based UI
- Role is stored in global state and toggled from the header.
- `isAdmin` check gates: Add Transaction button, Edit/Delete buttons per row, and the transaction form modal.
- Viewer mode adds a prominent warning banner.

### Mock Data
- `generateTransactions()` creates realistic Indian financial data (₹ amounts, Indian app names, relevant categories).
- Categories have realistic distribution: ~72% expense, ~28% income.
- Data spans 120 days for meaningful monthly charts.

### Theme System
- Two complete token sets (`THEMES.light` / `THEMES.dark`) with 20+ semantic tokens each.
- Components consume `T` from context — switching dark mode re-renders the entire tree with correct colors.

---

## 🛠 Tech Stack

| Technology | Version | Usage |
|---|---|---|
| React | 18.2 | UI framework |
| Vite | 4.x | Build tool + dev server |
| Context API | built-in | Global state |
| useReducer | built-in | State management |
| Custom SVG | — | Charts + icons (no dependencies) |
| localStorage | Web API | Data persistence |
| Google Fonts | CDN | Fraunces (display) + Outfit (body) |

**Zero external UI library dependencies.** Everything is handcrafted.

---

## 🎨 Design

- **Typography:** `Fraunces` (serif, display headings) + `Outfit` (sans-serif, body)
- **Default theme:** Light — clean white surfaces, slate text, indigo primary
- **Dark theme:** Deep navy/charcoal palette
- **Charts:** SVG with hover tooltips, animated fills, donut segment highlighting
- **Motion:** Staggered card entrances, modal pop, toast slide, smooth hover lifts

---

*Assignment submitted by Aman Kumar for Zorvyn FinTech Pvt. Ltd.*
