import { useState } from "react";
import { useApp } from "../context/AppContext";
import { useFilteredTransactions } from "../hooks/useFinance";
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES, CAT_META } from "../data/mockData";
import { Card, Button, Input, Select, Badge, EmptyState } from "../components/UI";
import Modal from "../components/Modal";
import TransactionForm from "../components/TransactionForm";
import Icon from "../components/Icon";
import { formatINR, downloadCSV, downloadJSON } from "../utils/helpers";

// ─── Filter Toolbar ───────────────────────────────────────────────────────────
function FilterBar({ isAdmin, onAdd }) {
  const { state, actions, T } = useApp();
  const { filters, sort } = state;
  const activeCount = [filters.search, filters.type !== "all", filters.category !== "all", filters.dateFrom, filters.dateTo].filter(Boolean).length;

  return (
    <Card style={{ marginBottom: 20 }}>
      {/* Row 1: Search + Type + Actions */}
      <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", marginBottom: 14 }}>
        <div style={{ flex: 1, minWidth: 200 }}>
          <Input
            value={filters.search}
            onChange={e => actions.setFilter({ search: e.target.value })}
            placeholder="Search by description, category or ID…"
            prefix={<Icon name="search" size={15} />}
          />
        </div>

        {/* Type pills */}
        <div style={{ display: "flex", gap: 5 }}>
          {[{ v: "all", label: "All" }, { v: "income", label: "💚 Income" }, { v: "expense", label: "❤️ Expense" }].map(({ v, label }) => (
            <button
              key={v}
              onClick={() => actions.setFilter({ type: v })}
              style={{
                padding: "8px 15px", borderRadius: 10, border: `1.5px solid ${filters.type === v ? T.primary : T.border}`,
                background: filters.type === v ? T.primaryBg : T.surfaceAlt,
                color: filters.type === v ? T.primary : T.textSub,
                fontFamily: "'Outfit',sans-serif", fontSize: 13, fontWeight: 700,
                cursor: "pointer", transition: "all 0.18s",
              }}
            >{label}</button>
          ))}
        </div>

        <div style={{ display: "flex", gap: 8, marginLeft: "auto" }}>
          {isAdmin && (
            <Button onClick={onAdd}>
              <Icon name="plus" size={16} stroke="#fff" /> Add Transaction
            </Button>
          )}
          <Button variant="ghost" onClick={() => downloadCSV(state.transactions)} title="Export CSV">
            <Icon name="download" size={15} /> CSV
          </Button>
          <Button variant="ghost" onClick={() => downloadJSON(state.transactions)} title="Export JSON">
            <Icon name="download" size={15} /> JSON
          </Button>
          <Button variant="ghost" onClick={actions.refreshData} title="Refresh mock data" size="icon">
            <Icon name="refresh" size={15} />
          </Button>
        </div>
      </div>

      {/* Row 2: Advanced filters + sort */}
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
        <Select value={filters.category} onChange={e => actions.setFilter({ category: e.target.value })} style={{ minWidth: 165 }}>
          <option value="all">All Categories</option>
          <optgroup label="── Expenses">{EXPENSE_CATEGORIES.map(c => <option key={c} value={c}>{CAT_META[c]?.icon} {c}</option>)}</optgroup>
          <optgroup label="── Income">{INCOME_CATEGORIES.map(c => <option key={c} value={c}>{CAT_META[c]?.icon} {c}</option>)}</optgroup>
        </Select>

        <span style={{ fontSize: 12, color: T.textMuted }}>From</span>
        <input type="date" value={filters.dateFrom} onChange={e => actions.setFilter({ dateFrom: e.target.value })}
          style={{ padding: "10px 13px", border: `1.5px solid ${T.border}`, borderRadius: 10, background: T.surfaceAlt, color: T.text, fontFamily: "'Outfit',sans-serif", fontSize: 14, outline: "none", cursor: "pointer" }} />
        <span style={{ fontSize: 12, color: T.textMuted }}>To</span>
        <input type="date" value={filters.dateTo} onChange={e => actions.setFilter({ dateTo: e.target.value })}
          style={{ padding: "10px 13px", border: `1.5px solid ${T.border}`, borderRadius: 10, background: T.surfaceAlt, color: T.text, fontFamily: "'Outfit',sans-serif", fontSize: 14, outline: "none", cursor: "pointer" }} />

        <Select value={sort.field} onChange={e => actions.setSort({ field: e.target.value, dir: sort.dir })}>
          <option value="date">Sort: Date</option>
          <option value="amount">Sort: Amount</option>
          <option value="category">Sort: Category</option>
          <option value="description">Sort: Name</option>
        </Select>

        <Button variant="ghost" size="sm"
          onClick={() => actions.setSort({ field: sort.field, dir: sort.dir === "asc" ? "desc" : "asc" })}>
          <Icon name="sort" size={15} /> {sort.dir === "asc" ? "↑ Asc" : "↓ Desc"}
        </Button>

        {activeCount > 0 && (
          <Button variant="danger" size="sm" onClick={actions.resetFilters}>
            <Icon name="x" size={14} /> Clear ({activeCount})
          </Button>
        )}
      </div>
    </Card>
  );
}

// ─── Stats Strip ──────────────────────────────────────────────────────────────
function StatsStrip({ filtered }) {
  const { T, state } = useApp();
  const fIncome  = filtered.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const fExpense = filtered.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const net      = fIncome - fExpense;

  const items = [
    { label: "Showing",  value: `${filtered.length} / ${state.transactions.length}`, color: T.primary  },
    { label: "Income",   value: formatINR(fIncome),  color: T.success },
    { label: "Expense",  value: formatINR(fExpense), color: T.danger  },
    { label: "Net",      value: `${net >= 0 ? "+" : "-"}${formatINR(Math.abs(net))}`, color: net >= 0 ? T.success : T.danger },
  ];

  return (
    <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
      {items.map((s, i) => (
        <div key={i} style={{
          fontSize: 13, color: T.textSub, background: T.surface,
          padding: "7px 14px", borderRadius: 10, border: `1px solid ${T.border}`,
          fontFamily: "'Outfit',sans-serif",
        }}>
          {s.label}: <strong style={{ color: s.color }}>{s.value}</strong>
        </div>
      ))}
    </div>
  );
}

// ─── Table Header ─────────────────────────────────────────────────────────────
function TableHeader({ isAdmin, T }) {
  const cols = `110px 1fr 165px 90px 120px${isAdmin ? " 84px" : ""}`;
  return (
    <div style={{
      display: "grid", gridTemplateColumns: cols,
      gap: 12, padding: "11px 22px",
      borderBottom: `1px solid ${T.border}`,
      fontSize: 11, fontWeight: 700, color: T.textMuted,
      textTransform: "uppercase", letterSpacing: 0.7,
      background: T.surfaceAlt,
    }}>
      <span>ID</span>
      <span>Transaction</span>
      <span>Category</span>
      <span>Type</span>
      <span style={{ textAlign: "right" }}>Amount</span>
      {isAdmin && <span style={{ textAlign: "center" }}>Actions</span>}
    </div>
  );
}

// ─── Table Row ────────────────────────────────────────────────────────────────
function TableRow({ txn, isAdmin, onEdit, onDelete, isLast, T }) {
  const meta = CAT_META[txn.category] || { icon: "💳", color: "#6366F1" };
  const cols = `110px 1fr 165px 90px 120px${isAdmin ? " 84px" : ""}`;

  return (
    <div
      style={{
        display: "grid", gridTemplateColumns: cols,
        gap: 12, padding: "13px 22px",
        borderBottom: isLast ? "none" : `1px solid ${T.border}`,
        alignItems: "center", transition: "background 0.15s",
      }}
      onMouseEnter={e => { e.currentTarget.style.background = T.surfaceAlt; }}
      onMouseLeave={e => { e.currentTarget.style.background = ""; }}
    >
      <span style={{ fontSize: 11, color: T.textMuted, fontFamily: "monospace", fontWeight: 700 }}>{txn.id}</span>

      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: T.text }}>
          {txn.description}
        </div>
        <div style={{ fontSize: 11, color: T.textMuted, marginTop: 2 }}>{txn.date}</div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 7, minWidth: 0 }}>
        <span style={{ fontSize: 16, flexShrink: 0 }}>{meta.icon}</span>
        <span style={{ fontSize: 12, color: T.textSub, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{txn.category}</span>
      </div>

      <Badge color={txn.type === "income" ? "success" : "danger"} style={{ textTransform: "capitalize" }}>
        {txn.type}
      </Badge>

      <div style={{ textAlign: "right", fontSize: 15, fontWeight: 800, color: txn.type === "income" ? T.success : T.danger }}>
        {txn.type === "income" ? "+" : "-"}{formatINR(txn.amount)}
      </div>

      {isAdmin && (
        <div style={{ display: "flex", gap: 5, justifyContent: "center" }}>
          <button
            onClick={() => onEdit(txn)}
            style={{ background: T.primaryBg, border: "none", width: 30, height: 30, borderRadius: 8, cursor: "pointer", color: T.primary, display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }}
          >
            <Icon name="edit" size={14} stroke={T.primary} />
          </button>
          <button
            onClick={() => onDelete(txn.id)}
            style={{ background: T.dangerBg, border: "none", width: 30, height: 30, borderRadius: 8, cursor: "pointer", color: T.danger, display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }}
          >
            <Icon name="trash" size={14} stroke={T.danger} />
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Transactions Page ────────────────────────────────────────────────────────
export default function TransactionsPage() {
  const { state, actions, T, toast } = useApp();
  const isAdmin = state.role === "admin";
  const filtered = useFilteredTransactions();

  const [modal, setModal] = useState(null); // null | "add" | "edit"
  const [editTarget, setEditTarget] = useState(null);

  const openAdd  = () => { setEditTarget(null); setModal("add"); };
  const openEdit = (txn) => { setEditTarget(txn); setModal("edit"); };
  const close    = () => { setModal(null); setEditTarget(null); };

  const handleSubmit = (data) => {
    if (modal === "add") {
      actions.addTransaction(data);
      toast("Transaction added!");
    } else {
      actions.editTransaction({ ...editTarget, ...data });
      toast("Transaction updated!");
    }
    close();
  };

  const handleDelete = (id) => {
    actions.deleteTransaction(id);
    toast("Transaction deleted", "warning");
  };

  return (
    <div style={{ animation: "fadeUp 0.4s ease" }}>
      <FilterBar isAdmin={isAdmin} onAdd={openAdd} />
      <StatsStrip filtered={filtered} />

      {/* Table */}
      <div style={{ background: T.surface, borderRadius: 18, border: `1px solid ${T.border}`, boxShadow: T.shadow, overflow: "hidden" }}>
        <TableHeader isAdmin={isAdmin} T={T} />
        {filtered.length === 0 ? (
          <EmptyState
            icon="🔍"
            title="No transactions found"
            subtitle="Try adjusting your search or filter criteria"
            action={
              <Button variant="ghost" onClick={actions.resetFilters} style={{ margin: "0 auto" }}>
                Clear all filters
              </Button>
            }
          />
        ) : (
          filtered.map((t, i) => (
            <TableRow
              key={t.id} txn={t} isAdmin={isAdmin}
              onEdit={openEdit} onDelete={handleDelete}
              isLast={i === filtered.length - 1} T={T}
            />
          ))
        )}
      </div>

      {/* Add/Edit Modal */}
      <Modal
        open={!!modal}
        onClose={close}
        title={modal === "add" ? "Add New Transaction" : "Edit Transaction"}
      >
        <TransactionForm
          initial={editTarget}
          onSubmit={handleSubmit}
          onCancel={close}
        />
      </Modal>
    </div>
  );
}
