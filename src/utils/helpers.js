// ─── Number Formatting ────────────────────────────────────────────────────────
export function formatINR(amount, compact = false) {
  if (compact && Math.abs(amount) >= 100000) {
    return `₹${(amount / 100000).toFixed(1)}L`;
  }
  if (compact && Math.abs(amount) >= 1000) {
    return `₹${(amount / 1000).toFixed(1)}k`;
  }
  return `₹${Math.abs(amount).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
}

export function formatPct(value, decimals = 1) {
  return `${value.toFixed(decimals)}%`;
}

// ─── Date Formatting ─────────────────────────────────────────────────────────
export function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

export function todayISO() {
  return new Date().toISOString().split("T")[0];
}

// ─── Export helpers ───────────────────────────────────────────────────────────
export function downloadCSV(transactions) {
  const rows = [
    ["ID", "Date", "Description", "Category", "Type", "Amount"],
    ...transactions.map(t => [t.id, t.date, `"${t.description}"`, t.category, t.type, t.amount]),
  ];
  const blob = new Blob([rows.map(r => r.join(",")).join("\n")], { type: "text/csv" });
  trigger(blob, "transactions.csv");
}

export function downloadJSON(transactions) {
  const blob = new Blob([JSON.stringify(transactions, null, 2)], { type: "application/json" });
  trigger(blob, "transactions.json");
}

function trigger(blob, filename) {
  const url = URL.createObjectURL(blob);
  Object.assign(document.createElement("a"), { href: url, download: filename }).click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// ─── Color helpers ────────────────────────────────────────────────────────────
export function hexAlpha(hex, alpha) {
  return hex + Math.round(alpha * 255).toString(16).padStart(2, "0");
}
