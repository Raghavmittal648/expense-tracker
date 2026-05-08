"use client";

import { useState, useEffect } from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend, BarChart, Bar
} from "recharts";

const CATEGORIES = ["Food", "Transport", "Shopping", "Bills", "Health", "Other"];

const CAT_COLORS = {
  Food: "#7c5cfc",
  Transport: "#2dd4bf",
  Shopping: "#38bdf8",
  Bills: "#fc5c7d",
  Health: "#fbbf24",
  Other: "#9ca3af",
};

const CAT_ICONS = {
  Food: "🛒", Transport: "🚌", Shopping: "👕", Bills: "🏠", Health: "💊", Other: "📦",
};

const MONTHLY_DATA = [
  { month: "Nov", expenses: 14200, savings: 4800 },
  { month: "Dec", expenses: 16800, savings: 3200 },
  { month: "Jan", expenses: 12900, savings: 7100 },
  { month: "Feb", expenses: 15400, savings: 5600 },
  { month: "Mar", expenses: 13700, savings: 8200 },
  { month: "Apr", expenses: 18450, savings: 6200 },
];

const INITIAL_EXPENSES = [
  { id: 1, name: "Grocery Run", amount: 850, category: "Food", date: "Today" },
  { id: 2, name: "Rent", amount: 4800, category: "Bills", date: "Apr 1" },
  { id: 3, name: "Metro Pass", amount: 350, category: "Transport", date: "Mar 31" },
  { id: 4, name: "Pharmacy", amount: 620, category: "Health", date: "Mar 30" },
  { id: 5, name: "Clothes Shopping", amount: 2200, category: "Shopping", date: "Mar 28" },
  { id: 6, name: "Dinner Out", amount: 1200, category: "Food", date: "Mar 27" },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: "#1a1a26", border: "1px solid #2a2a40", borderRadius: 10, padding: "10px 14px" }}>
        <p style={{ color: "#9ca3af", fontSize: 12, marginBottom: 6 }}>{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color, fontSize: 13, fontWeight: 600 }}>
            {p.name}: ₹{p.value.toLocaleString()}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function Home() {
  const [expenses, setExpenses] = useState([]);
  const [form, setForm] = useState({ name: "", amount: "", category: "Food" });
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/expenses')
      .then(r => r.json())
      .then(data => { setExpenses(data); setLoading(false); })
  }, []);

  const total = expenses.reduce((s, e) => s + e.amount, 0);
  const largest = Math.max(...expenses.map((e) => e.amount));
  const budget = 30000;
  const remaining = budget - total;

  const chartData = CATEGORIES.map((cat) => ({
    name: cat,
    value: expenses.filter((e) => e.category === cat).reduce((s, e) => s + e.amount, 0),
  })).filter((d) => d.value > 0);

  const barData = CATEGORIES.map((cat) => ({
    name: cat.slice(0, 4),
    amount: expenses.filter((e) => e.category === cat).reduce((s, e) => s + e.amount, 0),
    color: CAT_COLORS[cat],
  })).filter((d) => d.amount > 0);

  const handleAdd = async () => {
    if (!form.name || !form.amount || isNaN(form.amount) || Number(form.amount) <= 0) return;
    const res = await fetch('/api/expenses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, amount: Number(form.amount) })
    });
    const newExp = await res.json();
    setExpenses([{ ...newExp, _id: newExp._id, date: 'Just now' }, ...expenses]);
    setForm({ name: "", amount: "", category: "Food" });
  };

  const handleDelete = async (id) => {
    await fetch(`/api/expenses/${id}`, { method: 'DELETE' });
    setExpenses(expenses.filter(e => e._id !== id));
  };

  const navItems = [
    { label: "Dashboard", icon: "⊞" },
    { label: "Analytics", icon: "📊" },
    { label: "Transactions", icon: "💳" },
    { label: "Budgets", icon: "🎯" },
    { label: "Profile", icon: "👤" },
  ];

  const s = {
    app: { display: "grid", gridTemplateColumns: "260px 1fr", minHeight: "100vh" },
    sidebar: {
      background: "#13131a", borderRight: "1px solid #2a2a40",
      padding: "2rem 1.5rem", display: "flex", flexDirection: "column",
      gap: "2rem", position: "sticky", top: 0, height: "100vh", overflowY: "auto",
    },
    logo: { display: "flex", alignItems: "center", gap: 10, fontSize: "1.2rem", fontWeight: 700 },
    logoDot: {
      width: 36, height: 36, background: "linear-gradient(135deg,#7c5cfc,#fc5c7d)",
      borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18,
    },
    navLabel: { fontSize: 11, textTransform: "uppercase", letterSpacing: ".1em", color: "#94a3b8", marginBottom: 6 },
    navItem: (active) => ({
      display: "flex", alignItems: "center", gap: 12, padding: ".65rem 1rem",
      borderRadius: 10, fontSize: 14, cursor: "pointer", marginBottom: 2,
      color: active ? "#fff" : "#9ca3af",
      background: active ? "rgba(124,92,252,.15)" : "transparent",
      border: active ? "1px solid rgba(124,92,252,.3)" : "1px solid transparent",
      transition: "all .2s",
    }),
    main: { background: "#0a0a0f", padding: "2rem 2.5rem", overflowY: "auto" },
    header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2.5rem" },
    addBtn: {
      background: "linear-gradient(135deg,#7c5cfc,#fc5c7d)", border: "none",
      color: "#fff", padding: ".65rem 1.4rem", borderRadius: 12, fontSize: 14,
      fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 8,
    },
    statsGrid: { display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "1rem", marginBottom: "2rem" },
    statCard: {
      background: "#13131a", border: "1px solid #2a2a40", borderRadius: 16,
      padding: "1.25rem 1.5rem",
    },
    chartsRow: { display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: "1.5rem", marginBottom: "2rem" },
    bottomRow: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" },
    card: { background: "#13131a", border: "1px solid #2a2a40", borderRadius: 20, padding: "1.5rem" },
    cardTitle: { fontSize: 15, fontWeight: 600, marginBottom: "1.25rem", display: "flex", justifyContent: "space-between", alignItems: "center" },
    chip: {
      fontSize: 11, background: "rgba(124,92,252,.15)", color: "#a78bfa",
      border: "1px solid rgba(124,92,252,.3)", padding: "3px 10px", borderRadius: 20,
    },
    expItem: {
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: ".75rem 0", borderBottom: "1px solid #2a2a40",
    },
    expIcon: (cat) => ({
      width: 40, height: 40, borderRadius: 12, display: "flex", alignItems: "center",
      justifyContent: "center", fontSize: 18, marginRight: 12, flexShrink: 0,
      background: CAT_COLORS[cat] + "22",
    }),
    input: {
      background: "#1a1a26", border: "1px solid #2a2a40", color: "#fff",
      padding: ".65rem 1rem", borderRadius: 10, fontSize: 14, width: "100%", outline: "none",
      fontFamily: "Inter, sans-serif",
    },
    select: {
      background: "#1a1a26", border: "1px solid #2a2a40", color: "#fff",
      padding: ".65rem 1rem", borderRadius: 10, fontSize: 14, width: "100%", outline: "none",
      fontFamily: "Inter, sans-serif", cursor: "pointer",
    },
    submitBtn: {
      background: "linear-gradient(135deg,#7c5cfc,#fc5c7d)", border: "none",
      color: "#fff", padding: ".75rem", borderRadius: 12, fontSize: 14,
      fontWeight: 600, cursor: "pointer", width: "100%", marginTop: 4,
    },
  };

  const StatCard = ({ label, value, color, sub, subColor }) => (
    <div style={s.statCard}>
      <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: ".06em", color: "#6b7280", marginBottom: ".4rem" }}>{label}</div>
      <div style={{ fontSize: "1.6rem", fontWeight: 800, letterSpacing: "-.04em", background: color, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{value}</div>
      <div style={{ fontSize: 12, color: subColor || "#10b981", marginTop: ".3rem" }}>{sub}</div>
    </div>
  );

  return (
    <div style={s.app}>
      {/* Sidebar */}
      <aside style={s.sidebar}>
        <div style={s.logo}>
          <div style={s.logoDot}>💸</div>
          Spendly
        </div>

        <nav>
          <div style={s.navLabel}>Menu</div>
          {navItems.map(({ label, icon }) => (
            <div key={label} style={s.navItem(activeNav === label)} onClick={() => setActiveNav(label)}>
              <span style={{ fontSize: 16 }}>{icon}</span>
              {label}
            </div>
          ))}
        </nav>

        {/* Budget widget */}
        <div style={{ marginTop: "auto" }}>
          <div style={s.navLabel}>Monthly Budget</div>
          <div style={{ background: "#1a1a26", border: "1px solid #2a2a40", borderRadius: 14, padding: "1rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: ".5rem" }}>
              <span style={{ color: "#9ca3af" }}>Spent</span>
              <span style={{ fontWeight: 600 }}>₹{total.toLocaleString()}</span>
            </div>
            <div style={{ height: 6, background: "#22223a", borderRadius: 4, overflow: "hidden", marginBottom: ".5rem" }}>
              <div style={{
                width: `${Math.min(100, (total / budget) * 100).toFixed(0)}%`,
                height: "100%", background: "linear-gradient(90deg,#7c5cfc,#fc5c7d)", borderRadius: 4, transition: "width .5s"
              }} />
            </div>
            <div style={{ fontSize: 11, color: "#6b7280" }}>₹{remaining.toLocaleString()} remaining of ₹{budget.toLocaleString()}</div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main style={s.main}>
        {/* Header */}
        <div style={s.header}>
          <div>
            <div style={{ fontSize: 13, color: "#6b7280", marginBottom: 4 }}>Good evening 👋</div>
            <h1 style={{ fontSize: "1.6rem", fontWeight: 800, letterSpacing: "-.03em" }}>Your Finances</h1>
          </div>
          <button style={s.addBtn} onClick={() => document.getElementById("nameInput").focus()}>
            <span style={{ fontSize: 18, lineHeight: 1 }}>+</span> Add Expense
          </button>
        </div>

        {/* Stats */}
        <div style={s.statsGrid}>
          <StatCard label="Total Spent" value={`₹${total.toLocaleString()}`} color="linear-gradient(135deg,#7c5cfc,#a78bfa)" sub="↑ 12% vs last month" subColor="#f87171" />
          <StatCard label="Remaining" value={`₹${remaining.toLocaleString()}`} color="linear-gradient(135deg,#2dd4bf,#38bdf8)" sub="On track this month" />
          <StatCard label="Largest Expense" value={`₹${largest.toLocaleString()}`} color="linear-gradient(135deg,#fc5c7d,#f87171)" sub={expenses.find(e=>e.amount===largest)?.name} subColor="#9ca3af" />
          <StatCard label="Transactions" value={expenses.length} color="linear-gradient(135deg,#fbbf24,#f97316)" sub={`+${expenses.filter(e=>e.date==="Just now").length + 3} new this week`} />
        </div>

        {/* Charts */}
        <div style={s.chartsRow}>
          {/* Line chart */}
          <div style={s.card}>
            <div style={s.cardTitle}>Spending Trend <span style={s.chip}>Last 6 months</span></div>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={MONTHLY_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a40" />
                <XAxis dataKey="month" tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 12, color: "#9ca3af" }} />
                <Line type="monotone" dataKey="expenses" stroke="#7c5cfc" strokeWidth={2} dot={{ fill: "#7c5cfc", r: 4 }} name="Expenses" />
                <Line type="monotone" dataKey="savings" stroke="#2dd4bf" strokeWidth={2} dot={{ fill: "#2dd4bf", r: 4 }} name="Savings" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Pie chart */}
          <div style={s.card}>
            <div style={s.cardTitle}>By Category</div>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={chartData} cx="50%" cy="45%" innerRadius={55} outerRadius={80} dataKey="value" paddingAngle={3}>
                  {chartData.map((entry) => (
                    <Cell key={entry.name} fill={CAT_COLORS[entry.name]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => `₹${v.toLocaleString()}`} contentStyle={{ background: "#1a1a26", border: "1px solid #2a2a40", borderRadius: 10, fontSize: 13 }} />
                <Legend wrapperStyle={{ fontSize: 11, color: "#9ca3af" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bottom */}
        <div style={s.bottomRow}>
          {/* Expenses list */}
          <div style={s.card}>
            <div style={s.cardTitle}>Recent Expenses</div>
            <div style={{ maxHeight: 340, overflowY: "auto" }}>
              {expenses.map((exp, i) => (
                <div key={exp.id} style={{ ...s.expItem, borderBottom: i === expenses.length - 1 ? "none" : "1px solid #2a2a40" }}>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <div style={s.expIcon(exp.category)}>{CAT_ICONS[exp.category]}</div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 500 }}>{exp.name}</div>
                      <div style={{ fontSize: 11, color: "#6b7280" }}>{exp.category} · {exp.date}</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{ fontSize: 15, fontWeight: 700, color: "#f87171" }}>-₹{exp.amount.toLocaleString()}</span>
                    <button onClick={() => handleDelete(exp._id)} style={{ background: "none", border: "none", color: "#6b7280", cursor: "pointer", fontSize: 16, padding: "0 4px", lineHeight: 1 }}>✕</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right col */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {/* Bar chart */}
            <div style={s.card}>
              <div style={s.cardTitle}>Spend by Category</div>
              <ResponsiveContainer width="100%" height={150}>
                <BarChart data={barData} barSize={24}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a2a40" vertical={false} />
                  <XAxis dataKey="name" tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <Tooltip formatter={(v) => `₹${v.toLocaleString()}`} contentStyle={{ background: "#1a1a26", border: "1px solid #2a2a40", borderRadius: 10, fontSize: 13 }} />
                  <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
                    {barData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Quick add */}
            <div style={s.card}>
              <div style={s.cardTitle}>Quick Add</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div>
                  <div style={{ fontSize: 11, color: "#6b7280", textTransform: "uppercase", letterSpacing: ".05em", marginBottom: 5 }}>Name</div>
                  <input id="nameInput" style={s.input} placeholder="e.g. Lunch" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  <div>
                    <div style={{ fontSize: 11, color: "#6b7280", textTransform: "uppercase", letterSpacing: ".05em", marginBottom: 5 }}>Amount (₹)</div>
                    <input style={s.input} type="number" placeholder="0" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} />
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: "#6b7280", textTransform: "uppercase", letterSpacing: ".05em", marginBottom: 5 }}>Category</div>
                    <select style={s.select} value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                      {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <button style={s.submitBtn} onClick={handleAdd}>Add Expense</button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}