import { useState } from "react";
import { useApp } from "../context/AppContext";
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES, CAT_META } from "../data/mockData";
import { todayISO, formatINR } from "../utils/helpers";
import { Button, FieldLabel, Input, Select } from "./UI";
import Icon from "./Icon";

const BLANK = {
  description: "",
  amount: "",
  category: "Food & Dining",
  type: "expense",
  date: todayISO(),
};

export default function TransactionForm({ initial = null, onSubmit, onCancel }) {
  const { T, toast } = useApp();
  const isEdit = !!initial;

  const [form, setForm] = useState(initial
    ? { ...initial, amount: String(initial.amount) }
    : BLANK
  );
  const [errors, setErrors] = useState({});

  const set = (k, v) => {
    setForm(p => ({ ...p, [k]: v }));
    setErrors(p => ({ ...p, [k]: undefined }));
  };

  const handleTypeChange = (type) => {
    set("type", type);
    set("category", type === "income" ? "Salary" : "Food & Dining");
  };

  const validate = () => {
    const e = {};
    if (!form.description.trim())           e.description = "Required";
    const a = parseFloat(form.amount);
    if (!form.amount || isNaN(a) || a <= 0) e.amount = "Must be a positive number";
    if (!form.date)                          e.date = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    const finalType = INCOME_CATEGORIES.includes(form.category) ? "income" : form.type;
    onSubmit({ ...form, amount: parseFloat(form.amount), type: finalType });
  };

  const catList = form.type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
  const preview = parseFloat(form.amount) || 0;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

      {/* Type toggle */}
      <div>
        <FieldLabel>Transaction Type</FieldLabel>
        <div style={{ display: "flex", gap: 6 }}>
          {["expense", "income"].map(tp => (
            <button
              key={tp}
              onClick={() => handleTypeChange(tp)}
              style={{
                flex: 1, padding: "10px 0", borderRadius: 10, border: "1.5px solid",
                borderColor: form.type === tp
                  ? (tp === "income" ? T.success : T.danger)
                  : T.border,
                background: form.type === tp
                  ? (tp === "income" ? T.successBg : T.dangerBg)
                  : T.surfaceAlt,
                color: form.type === tp
                  ? (tp === "income" ? T.success : T.danger)
                  : T.textSub,
                fontFamily: "'Outfit',sans-serif", fontSize: 13, fontWeight: 700,
                cursor: "pointer", transition: "all 0.18s",
              }}
            >
              {tp === "income" ? "💰 Income" : "💸 Expense"}
            </button>
          ))}
        </div>
      </div>

      {/* Description */}
      <div>
        <FieldLabel>Description</FieldLabel>
        <Input
          value={form.description}
          onChange={e => set("description", e.target.value)}
          placeholder="e.g. Swiggy Order, Monthly Salary…"
          error={errors.description}
        />
      </div>

      {/* Amount + Date */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 13 }}>
        <div>
          <FieldLabel>Amount (₹)</FieldLabel>
          <Input
            type="number" value={form.amount} min="0" step="1"
            onChange={e => set("amount", e.target.value)}
            placeholder="0"
            error={errors.amount}
          />
        </div>
        <div>
          <FieldLabel>Date</FieldLabel>
          <Input
            type="date" value={form.date}
            onChange={e => set("date", e.target.value)}
            error={errors.date}
          />
        </div>
      </div>

      {/* Category */}
      <div>
        <FieldLabel>Category</FieldLabel>
        <Select value={form.category} onChange={e => set("category", e.target.value)} style={{ width: "100%" }}>
          {catList.map(c => (
            <option key={c} value={c}>{CAT_META[c]?.icon} {c}</option>
          ))}
        </Select>
      </div>

      {/* Live Preview */}
      <div style={{
        background: T.surfaceAlt, borderRadius: 12, padding: "13px 16px",
        border: `1px solid ${T.border}`, display: "flex", alignItems: "center", gap: 12,
      }}>
        <span style={{ fontSize: 28, flexShrink: 0 }}>{CAT_META[form.category]?.icon || "💳"}</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: T.text }}>
            {form.description || "Preview appears here…"}
          </div>
          <div style={{ fontSize: 11, color: T.textMuted, marginTop: 2 }}>
            {form.category} · {form.date}
          </div>
        </div>
        <div style={{ fontSize: 16, fontWeight: 800, flexShrink: 0, color: form.type === "income" ? T.success : T.danger }}>
          {form.type === "income" ? "+" : "-"}{formatINR(preview)}
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
        <Button variant="ghost" onClick={onCancel} style={{ flex: 1, justifyContent: "center" }}>
          Cancel
        </Button>
        <Button onClick={handleSubmit} style={{ flex: 2, justifyContent: "center" }}>
          <Icon name="check" size={16} stroke="#fff" />
          {isEdit ? "Save Changes" : "Add Transaction"}
        </Button>
      </div>
    </div>
  );
}
