import { createContext, useContext, useReducer, useEffect, useCallback, useState } from "react";
import { generateTransactions, getNextId } from "../data/mockData";
import { THEMES } from "../data/theme";

// ─── Initial State ────────────────────────────────────────────────────────────
const DEFAULT_STATE = {
  transactions: [],
  filters: { search: "", type: "all", category: "all", dateFrom: "", dateTo: "" },
  sort:    { field: "date", dir: "desc" },
  role:    "admin",
  dark:    false,
  page:    "dashboard",
};

// ─── Reducer ──────────────────────────────────────────────────────────────────
function reducer(state, action) {
  switch (action.type) {
    case "HYDRATE":       return { ...state, ...action.payload };
    case "SET_TXNS":      return { ...state, transactions: action.v };
    case "ADD_TXN":       return { ...state, transactions: [action.v, ...state.transactions] };
    case "EDIT_TXN":      return { ...state, transactions: state.transactions.map(t => t.id === action.v.id ? action.v : t) };
    case "DELETE_TXN":    return { ...state, transactions: state.transactions.filter(t => t.id !== action.id) };
    case "SET_FILTER":    return { ...state, filters: { ...state.filters, ...action.v } };
    case "RESET_FILTERS": return { ...state, filters: DEFAULT_STATE.filters };
    case "SET_SORT":      return { ...state, sort: action.v };
    case "SET_ROLE":      return { ...state, role: action.v };
    case "SET_DARK":      return { ...state, dark: action.v };
    case "SET_PAGE":      return { ...state, page: action.v };
    default:              return state;
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────
const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, DEFAULT_STATE, (s) => {
    try {
      const saved = JSON.parse(localStorage.getItem("finflow_v3") || "{}");
      return {
        ...s,
        transactions: saved.transactions?.length ? saved.transactions : generateTransactions(80),
        dark: saved.dark ?? false,
      };
    } catch {
      return { ...s, transactions: generateTransactions(80) };
    }
  });

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("finflow_v3", JSON.stringify({
        transactions: state.transactions,
        dark: state.dark,
      }));
    } catch {}
  }, [state.transactions, state.dark]);

  // Toast system
  const [toasts, setToasts] = useState([]);
  const toast = useCallback((msg, type = "success") => {
    const id = Date.now() + Math.random();
    setToasts(p => [...p, { id, msg, type }]);
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 3500);
  }, []);

  // Computed theme
  const T = THEMES[state.dark ? "dark" : "light"];

  // Action helpers
  const actions = {
    addTransaction:    (data) => dispatch({ type: "ADD_TXN",    v: { ...data, id: getNextId(state.transactions) } }),
    editTransaction:   (data) => dispatch({ type: "EDIT_TXN",   v: data }),
    deleteTransaction: (id)   => dispatch({ type: "DELETE_TXN", id }),
    setFilter:    (v) => dispatch({ type: "SET_FILTER",    v }),
    resetFilters: ()  => dispatch({ type: "RESET_FILTERS" }),
    setSort:      (v) => dispatch({ type: "SET_SORT",      v }),
    setRole:      (v) => dispatch({ type: "SET_ROLE",      v }),
    setDark:      (v) => dispatch({ type: "SET_DARK",      v }),
    setPage:      (v) => dispatch({ type: "SET_PAGE",      v }),
    refreshData:  ()  => dispatch({ type: "SET_TXNS",      v: generateTransactions(80) }),
  };

  return (
    <AppContext.Provider value={{ state, dispatch, actions, T, toast, toasts }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
};
