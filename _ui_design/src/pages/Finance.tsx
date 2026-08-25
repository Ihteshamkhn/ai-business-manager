import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";
import { TrendingUp, TrendingDown, Sparkles } from "lucide-react";
import { salesTrend, expenseBreakdown } from "../data/mockData";

function KPI({ label, value, sub, up, neutral }: { label: string; value: string; sub?: string; up?: boolean; neutral?: boolean }) {
  return (
    <div className="kpi-card" style={{ flex: 1 }}>
      <div style={{ fontSize: 11, color: "#6B7280", fontWeight: 500, marginBottom: 8, fontFamily: "var(--font-body)", textTransform: "uppercase", letterSpacing: "0.04em" }}>{label}</div>
      <div style={{ fontFamily: "var(--font-sans)", fontSize: 22, fontWeight: 700, color: "#1C1917", marginBottom: 4 }}>{value}</div>
      {sub && !neutral && (
        <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, fontFamily: "var(--font-body)" }}>
          {up ? <TrendingUp size={12} className="stat-up" /> : <TrendingDown size={12} className="stat-down" />}
          <span className={up ? "stat-up" : "stat-down"} style={{ fontWeight: 600 }}>{sub}</span>
        </div>
      )}
      {sub && neutral && <div style={{ fontSize: 12, color: "#6B7280", fontFamily: "var(--font-body)" }}>{sub}</div>}
    </div>
  );
}

const profitTrend = salesTrend.map(d => ({ month: d.month, profit: d.profit, margin: parseFloat(((d.profit / d.revenue) * 100).toFixed(1)) }));

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div style={{ background: "white", border: "1px solid #E5E0D8", borderRadius: 8, padding: "10px 14px", fontSize: 12, fontFamily: "var(--font-body)" }}>
        <div style={{ fontWeight: 600, marginBottom: 4 }}>{label}</div>
        {payload.map((p: any) => (
          <div key={p.name} style={{ color: p.color }}>
            {p.name}: <strong>{typeof p.value === "number" && p.name === "Margin" ? `${p.value}%` : `PKR ${p.value?.toLocaleString()}`}</strong>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function Finance() {
  const maxExp = Math.max(...expenseBreakdown.map(e => e.value));

  return (
    <div style={{ padding: "32px 36px", maxWidth: 1400 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 className="page-title">Finance</h1>
        <p style={{ margin: "4px 0 0", fontSize: 13, color: "#6B7280", fontFamily: "var(--font-body)" }}>August 2026 · Profit & Loss Summary</p>
      </div>

      {/* P&L KPIs */}
      <div style={{ display: "flex", gap: 16, marginBottom: 24 }}>
        <KPI label="Revenue" value="PKR 61,800" sub="+9.6%" up={true} />
        <KPI label="Cost of Goods" value="PKR 42,100" sub="+7.4%" up={false} />
        <KPI label="Gross Profit" value="PKR 19,700" sub="+14.5%" up={true} />
        <KPI label="Operating Expenses" value="PKR 23,500" sub="+11.2%" up={false} />
        <KPI label="Net Profit" value="PKR 8,420" sub="+6.8%" up={true} />
        <KPI label="Profit Margin" value="13.6%" sub="Target: 15%" neutral={true} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
        {/* Revenue vs Expenses */}
        <div className="card" style={{ padding: "22px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
            <div className="section-title">Revenue vs Expenses</div>
            <div style={{ display: "flex", gap: 12, fontSize: 11, color: "#6B7280", fontFamily: "var(--font-body)" }}>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <span style={{ width: 8, height: 8, borderRadius: 2, background: "#2D5016", display: "inline-block" }} />Revenue
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <span style={{ width: 8, height: 8, borderRadius: 2, background: "#E8DCC8", display: "inline-block" }} />Expenses
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={salesTrend} margin={{ top: 0, right: 0, left: -20, bottom: 0 }} barSize={14} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0EDE8" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9CA3AF", fontFamily: "var(--font-body)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="revenue" fill="#2D5016" radius={[3, 3, 0, 0]} name="Revenue" />
              <Bar dataKey="expenses" fill="#C8DDB8" radius={[3, 3, 0, 0]} name="Expenses" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly Profit Trend */}
        <div className="card" style={{ padding: "22px 24px" }}>
          <div className="section-title" style={{ marginBottom: 18 }}>Monthly Profit Trend</div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={profitTrend} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0EDE8" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9CA3AF", fontFamily: "var(--font-body)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="profit" stroke="#2D5016" strokeWidth={2.5} dot={{ fill: "#2D5016", r: 4 }} name="Profit" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Expense Breakdown + AI Insight */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <div className="card" style={{ padding: "22px 24px" }}>
          <div className="section-title" style={{ marginBottom: 16 }}>Expense Breakdown</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {expenseBreakdown.map((e) => (
              <div key={e.name}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontSize: 13, color: "#44403C", fontFamily: "var(--font-body)" }}>{e.name}</span>
                  <span style={{ fontSize: 13, fontFamily: "var(--font-mono)", fontWeight: 500, color: "#1C1917" }}>PKR {e.value.toLocaleString()}</span>
                </div>
                <div style={{ height: 6, background: "#F0EDE8", borderRadius: 999 }}>
                  <div style={{ height: "100%", width: `${(e.value / maxExp) * 100}%`, background: "#2D5016", borderRadius: 999, opacity: e.name === "Cost of Goods" ? 1 : 0.6 }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="ai-gradient-border card" style={{ padding: "22px 24px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
            <Sparkles size={15} color="#2D5016" />
            <span className="section-title">AI Financial Insights</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              {
                title: "Profit margin below target",
                detail: "Profit margin is 13.6% vs a 15% target. Despite revenue growing, marketing spend and supplier costs compressed margins this month.",
                type: "warning" as const,
              },
              {
                title: "Marketing ROI declining",
                detail: "Marketing expenses increased 18% with only 9.6% revenue growth. Reduce ad spend or reallocate to higher-converting channels.",
                type: "warning" as const,
              },
              {
                title: "COGS growing faster than revenue",
                detail: "Cost of goods grew 7.4% while revenue grew 9.6% — a positive gap, but supplier negotiations could improve this further.",
                type: "positive" as const,
              },
            ].map((insight, i) => (
              <div key={i} style={{ padding: "12px 14px", borderRadius: 8, background: insight.type === "warning" ? "#FFFBF0" : "#F0F7EB", border: `1px solid ${insight.type === "warning" ? "#FDE68A" : "#C8DDB8"}` }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#1C1917", fontFamily: "var(--font-body)", marginBottom: 4 }}>
                  {insight.type === "warning" ? "⚠️" : "✅"} {insight.title}
                </div>
                <div style={{ fontSize: 12, color: "#44403C", fontFamily: "var(--font-body)", lineHeight: 1.5 }}>{insight.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
