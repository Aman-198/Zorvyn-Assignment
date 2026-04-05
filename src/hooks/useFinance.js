import { useMemo } from "react";
import { useApp } from "../context/AppContext";
import { INCOME_CATEGORIES, CAT_META } from "../data/mockData";

// ─── useStats: top-level financial summary ────────────────────────────────────
export function useStats() {
  const { state } = useApp();
  const { transactions } = state;

  return useMemo(() => {
    const totalIncome  = transactions.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
    const totalExpense = transactions.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);
    const balance      = totalIncome - totalExpense;
    const savingsPct   = totalIncome > 0 ? (balance / totalIncome) * 100 : 0;
    const incomeCount  = transactions.filter(t => t.type === "income").length;
    const expenseCount = transactions.filter(t => t.type === "expense").length;
    return { totalIncome, totalExpense, balance, savingsPct, incomeCount, expenseCount };
  }, [transactions]);
}

// ─── useMonthlyData: last 6 months bar chart data ────────────────────────────
export function useMonthlyData() {
  const { state } = useApp();
  const { transactions } = state;

  return useMemo(() => {
    const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    const now = new Date();
    return Array.from({ length: 6 }, (_, i) => {
      const d = new Date(now.getFullYear(), now.getMonth() - 5 + i, 1);
      const m = d.getMonth(), y = d.getFullYear();
      const mt = transactions.filter(t => {
        const td = new Date(t.date);
        return td.getMonth() === m && td.getFullYear() === y;
      });
      return {
        month:   MONTHS[m],
        income:  mt.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0),
        expense: mt.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0),
        isCurrent: i === 5,
      };
    });
  }, [transactions]);
}

// ─── useCategoryBreakdown: expense by category ───────────────────────────────
export function useCategoryBreakdown() {
  const { state } = useApp();
  const { transactions } = state;

  return useMemo(() => {
    const map = {};
    transactions.filter(t => t.type === "expense").forEach(t => {
      map[t.category] = (map[t.category] || 0) + t.amount;
    });
    const list = Object.entries(map)
      .map(([name, value]) => ({
        name,
        value,
        color: CAT_META[name]?.color || "#6366F1",
        icon:  CAT_META[name]?.icon  || "💳",
        count: transactions.filter(t => t.category === name && t.type === "expense").length,
      }))
      .sort((a, b) => b.value - a.value);
    const total = list.reduce((s, c) => s + c.value, 0);
    return { list, total };
  }, [transactions]);
}

// ─── useInsights ──────────────────────────────────────────────────────────────
export function useInsights() {
  const { state } = useApp();
  const { transactions } = state;
  const { totalIncome, totalExpense, savingsPct } = useStats();
  const { list: catList } = useCategoryBreakdown();
  const monthly = useMonthlyData();

  return useMemo(() => {
    const top = catList[0];
    const thisM = monthly[5], prevM = monthly[4];
    const mDiff = thisM && prevM ? thisM.expense - prevM.expense : 0;
    const avgExp = transactions.filter(t => t.type === "expense").length
      ? totalExpense / transactions.filter(t => t.type === "expense").length : 0;
    const topSrc = (() => {
      const m = {};
      transactions.filter(t => t.type === "income").forEach(t => { m[t.category] = (m[t.category] || 0) + t.amount; });
      const e = Object.entries(m).sort((a, b) => b[1] - a[1])[0];
      return e ? e[0] : "—";
    })();
    const expenseGrowth = prevM?.expense > 0 ? ((thisM.expense - prevM.expense) / prevM.expense) * 100 : 0;

    return {
      topCategory:    { name: top?.name || "None", amount: top?.value || 0, icon: top?.icon || "📊" },
      monthlyChange:  { diff: mDiff, growth: expenseGrowth },
      savingsRate:    { pct: savingsPct, label: savingsPct > 25 ? "Excellent!" : savingsPct > 10 ? "Good" : savingsPct > 0 ? "Low" : "Deficit" },
      topIncomeSource:{ name: topSrc },
      avgExpense:     { amount: avgExp },
      totalTxns:      { count: transactions.length },
    };
  }, [catList, monthly, totalExpense, totalIncome, savingsPct, transactions]);
}

// ─── useFilteredTransactions ──────────────────────────────────────────────────
export function useFilteredTransactions() {
  const { state } = useApp();
  const { transactions, filters, sort } = state;

  return useMemo(() => {
    let t = [...transactions];
    if (filters.search) {
      const q = filters.search.toLowerCase();
      t = t.filter(tx =>
        tx.description.toLowerCase().includes(q) ||
        tx.category.toLowerCase().includes(q) ||
        tx.id.toLowerCase().includes(q)
      );
    }
    if (filters.type !== "all")     t = t.filter(tx => tx.type === filters.type);
    if (filters.category !== "all") t = t.filter(tx => tx.category === filters.category);
    if (filters.dateFrom)           t = t.filter(tx => tx.date >= filters.dateFrom);
    if (filters.dateTo)             t = t.filter(tx => tx.date <= filters.dateTo);

    t.sort((a, b) => {
      let va = a[sort.field], vb = b[sort.field];
      if (sort.field === "amount") { va = parseFloat(va); vb = parseFloat(vb); }
      return sort.dir === "asc" ? (va > vb ? 1 : -1) : (va < vb ? 1 : -1);
    });
    return t;
  }, [transactions, filters, sort]);
}
