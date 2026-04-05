// ─── Category Metadata ───────────────────────────────────────────────────────
export const EXPENSE_CATEGORIES = [
  "Food & Dining", "Transport", "Shopping", "Healthcare",
  "Entertainment", "Utilities", "Housing", "Education", "Travel", "Personal Care",
];

export const INCOME_CATEGORIES = [
  "Salary", "Freelance", "Investment Returns", "Business", "Gift", "Other Income",
];

export const ALL_CATEGORIES = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES];

export const CAT_META = {
  "Food & Dining":     { icon: "🍽️", color: "#FF6B35" },
  "Transport":         { icon: "🚗", color: "#3B82F6" },
  "Shopping":          { icon: "🛍️", color: "#8B5CF6" },
  "Healthcare":        { icon: "💊", color: "#10B981" },
  "Entertainment":     { icon: "🎬", color: "#F59E0B" },
  "Utilities":         { icon: "⚡", color: "#6366F1" },
  "Housing":           { icon: "🏠", color: "#EC4899" },
  "Education":         { icon: "📚", color: "#14B8A6" },
  "Travel":            { icon: "✈️", color: "#0EA5E9" },
  "Personal Care":     { icon: "💆", color: "#A855F7" },
  "Salary":            { icon: "💼", color: "#059669" },
  "Freelance":         { icon: "💻", color: "#0284C7" },
  "Investment Returns":{ icon: "📈", color: "#7C3AED" },
  "Business":          { icon: "🏢", color: "#B45309" },
  "Gift":              { icon: "🎁", color: "#DB2777" },
  "Other Income":      { icon: "💰", color: "#047857" },
};

const DESCRIPTIONS = {
  "Food & Dining":     ["Swiggy Order", "Zomato Delivery", "Restaurant Lunch", "Grocery Store", "Café Coffee", "Big Basket", "Blinkit Order", "Domino's Pizza"],
  "Transport":         ["Uber Ride", "Rapido Bike", "Metro Card Recharge", "Ola Cab", "Petrol Fill", "Auto Rickshaw", "Bus Pass"],
  "Shopping":          ["Amazon Purchase", "Flipkart Order", "Myntra Clothes", "Local Market", "Decathlon Gear", "IKEA Purchase"],
  "Healthcare":        ["Apollo Pharmacy", "Doctor Consultation", "Diagnostic Test", "Gym Membership", "Health Checkup", "Dental Visit"],
  "Entertainment":     ["Netflix", "Spotify Premium", "Movie Tickets", "BookMyShow", "Steam Game", "Concert Tickets", "Disney+ Hotstar"],
  "Utilities":         ["Electricity Bill", "Water Bill", "Internet Bill", "Gas Cylinder", "Mobile Recharge", "DTH Recharge"],
  "Housing":           ["Monthly Rent", "Society Maintenance", "House Cleaning", "Furniture Purchase", "Home Repair"],
  "Education":         ["Udemy Course", "Book Purchase", "Online Class", "Coaching Fee", "Certification Exam"],
  "Travel":            ["Flight Ticket", "Hotel Booking", "Holiday Package", "Cab to Airport", "Train Ticket"],
  "Personal Care":     ["Salon Visit", "Skincare Products", "Haircut", "Spa Session", "Grooming Kit"],
  "Salary":            ["Monthly Salary", "Salary Credit", "Performance Bonus", "Annual Increment"],
  "Freelance":         ["Client Payment", "Project Completion", "Consulting Fee", "Design Contract", "Dev Contract"],
  "Investment Returns":["Dividend Credit", "Mutual Fund Return", "FD Interest", "SIP Returns", "Stock Dividend"],
  "Business":          ["Business Revenue", "Product Sale", "Service Income", "Partnership Profit"],
  "Gift":              ["Birthday Gift Money", "Festival Bonus", "Anniversary Gift", "Wedding Gift"],
  "Other Income":      ["Cash Back", "Referral Bonus", "Miscellaneous Income", "Tax Refund", "Insurance Claim"],
};

let _counter = 0;
export function generateTransactions(count = 80) {
  const out = [];
  const now = new Date();
  for (let i = 0; i < count; i++) {
    const daysAgo = Math.floor(Math.random() * 120);
    const d = new Date(now);
    d.setDate(d.getDate() - daysAgo);
    const isIncome = Math.random() < 0.28;
    const catList = isIncome ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
    const cat = catList[Math.floor(Math.random() * catList.length)];
    const descs = DESCRIPTIONS[cat] || ["Transaction"];
    _counter++;
    out.push({
      id:          `TXN${String(_counter).padStart(4, "0")}`,
      date:        d.toISOString().split("T")[0],
      description: descs[Math.floor(Math.random() * descs.length)],
      amount:      isIncome
        ? Math.round((2000 + Math.random() * 50000) * 100) / 100
        : Math.round((80 + Math.random() * 6000) * 100) / 100,
      category: cat,
      type:     isIncome ? "income" : "expense",
    });
  }
  return out.sort((a, b) => new Date(b.date) - new Date(a.date));
}

export function getNextId(transactions) {
  _counter++;
  return `TXN${String(_counter).padStart(4, "0")}`;
}
