import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle, Sparkles, ArrowRight } from "lucide-react";
import { salesTrend, topProducts, inventoryItems } from "../data/mockData";

function KPICard({
  label,
  value,
  change,
  up,
}: {
  label: string;
  value: string;
  change: string;
  up: boolean;
}) {
  return (
    <div className="kpi-card" style={{ flex: 1, minWidth: 0 }}>
      <div style={{ fontSize: 12, color: "#6B7280", fontWeight: 500, marginBottom: 8, fontFamily: "var(--font-body)", letterSpacing: "0.02em", textTransform: "uppercase" }}>
        {label}
      </div>
      <div style={{ fontFamily: "var(--font-sans)", fontSize: 26, fontWeight: 700, color: "#1C1917", marginBottom: 6 }}>
        {value}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, fontFamily: "var(--font-body)" }}>
        {up ? <TrendingUp size={13} className="stat-up" /> : <TrendingDown size={13} className="stat-down" />}
        <span className={up ? "stat-up" : "stat-down"} style={{ fontWeight: 600 }}>
          {change}
        </span>
        <span style={{ color: "#9CA3AF" }}>vs last month</span>
      </div>
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: "white", border: "1px solid #E5E0D8", borderRadius: 8, padding: "10px 14px", fontSize: 12, fontFamily: "var(--font-body)" }}>
        <div style={{ fontWeight: 600, marginBottom: 6, color: "#1C1917" }}>{label}</div>
        {payload.map((p: any) => (
          <div key={p.name} style={{ color: p.color, marginBottom: 2 }}>
            {p.name}: <strong>PKR {p.value.toLocaleString()}</strong>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function Overview() {
  const criticalItems = inventoryItems.filter((i) => i.status === "critical");
  const warningItems = inventoryItems.filter((i) => i.status === "warning");

  return (
    <div style={{ padding: "32px 36px", maxWidth: 1400 }}>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontFamily: "var(--font-sans)", fontSize: 26, fontWeight: 700, color: "#1C1917", margin: 0, marginBottom: 4 }}>
          Good morning 👋
        </h1>
        <p style={{ margin: 0, fontSize: 14, color: "#6B7280", fontFamily: "var(--font-body)" }}>
          Here's what needs your attention today.
        </p>
      </div>

      {/* KPI Row */}
      <div style={{ display: "flex", gap: 16, marginBottom: 24 }}>
        <KPICard label="Revenue" value="PKR 61,800" change="+9.6%" up={true} />
        <KPICard label="Net Profit" value="PKR 19,700" change="+14.5%" up={true} />
        <KPICard label="Expenses" value="PKR 42,100" change="+7.4%" up={false} />
        <KPICard label="Total Orders" value="1,248" change="+6.2%" up={true} />
      </div>

      {/* Charts + Sidebar */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 20, marginBottom: 20 }}>
        {/* Revenue Chart */}
        <div className="card" style={{ padding: "22px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <div className="section-title">Revenue & Profit Trend</div>
            <div style={{ display: "flex", gap: 16, fontSize: 12, fontFamily: "var(--font-body)", color: "#6B7280" }}>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <span style={{ width: 10, height: 3, background: "#2D5016", display: "inline-block", borderRadius: 2 }} />
                Revenue
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <span style={{ width: 10, height: 3, background: "#A8C594", display: "inline-block", borderRadius: 2 }} />
                Profit
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={salesTrend} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2D5016" stopOpacity={0.12} />
                  <stop offset="95%" stopColor="#2D5016" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="profGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#A8C594" stopOpacity={0.18} />
                  <stop offset="95%" stopColor="#A8C594" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0EDE8" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9CA3AF", fontFamily: "var(--font-body)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9CA3AF", fontFamily: "var(--font-body)" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" stroke="#2D5016" strokeWidth={2} fill="url(#revGrad)" name="Revenue" />
              <Area type="monotone" dataKey="profit" stroke="#A8C594" strokeWidth={2} fill="url(#profGrad)" name="Profit" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Top Products */}
        <div className="card" style={{ padding: "22px 24px" }}>
          <div className="section-title" style={{ marginBottom: 16 }}>Top Selling Products</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {topProducts.map((p, i) => (
              <div key={p.name} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 22, height: 22, borderRadius: 6, background: i === 0 ? "#2D5016" : "#F3F0EB", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, color: i === 0 ? "white" : "#6B7280", fontFamily: "var(--font-mono)", flexShrink: 0 }}>
                  {i + 1}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, color: "#1C1917", fontFamily: "var(--font-body)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.name}</div>
                  <div style={{ fontSize: 11, color: "#9CA3AF", fontFamily: "var(--font-body)" }}>{p.units} units</div>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#1C1917", fontFamily: "var(--font-mono)" }}>
                    PKR {(p.sales / 1000).toFixed(1)}k
                  </div>
                  <div style={{ fontSize: 11, fontFamily: "var(--font-body)" }} className={p.trend >= 0 ? "stat-up" : "stat-down"}>
                    {p.trend >= 0 ? "+" : ""}{p.trend}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Inventory Alerts + AI Brief */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Inventory Alerts */}
        <div className="card" style={{ padding: "22px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div className="section-title">Inventory Alerts</div>
            <span style={{ fontSize: 11, color: "#6B7280", fontFamily: "var(--font-body)" }}>
              {criticalItems.length} critical · {warningItems.length} watch
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {inventoryItems.filter(i => i.status !== "healthy").map((item) => (
              <div key={item.product} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 12px", background: item.status === "critical" ? "#FFF5F5" : "#FFFBF0", borderRadius: 8, border: `1px solid ${item.status === "critical" ? "#FECACA" : "#FDE68A"}` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <AlertTriangle size={14} color={item.status === "critical" ? "#DC2626" : "#D97706"} />
                  <span style={{ fontSize: 13, fontWeight: 500, color: "#1C1917", fontFamily: "var(--font-body)" }}>{item.product}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 12, color: "#6B7280", fontFamily: "var(--font-mono)" }}>{item.stock} left</span>
                  <span className={item.status === "critical" ? "badge-critical" : "badge-warning"}>{item.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Business Brief */}
        <div className="ai-gradient-border card" style={{ padding: "22px 24px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
            <Sparkles size={16} color="#2D5016" />
            <div className="section-title">AI Business Brief</div>
          </div>

          <div style={{ marginBottom: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 600, color: "#DC2626", marginBottom: 8, fontFamily: "var(--font-body)" }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#DC2626", display: "inline-block" }} />
              3 things need attention
            </div>
            {[
              "Running Shoes may stock out within 3 days at current velocity",
              "Marketing expenses increased 18% without proportional revenue gain",
              "Women's Activewear category shows 11% sales decline this month",
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", gap: 8, marginBottom: 6, fontSize: 13, color: "#44403C", fontFamily: "var(--font-body)", lineHeight: 1.4 }}>
                <span style={{ color: "#DC2626", fontWeight: 700, flexShrink: 0 }}>·</span>
                {item}
              </div>
            ))}
          </div>

          <div style={{ marginBottom: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 600, color: "#16A34A", marginBottom: 8, fontFamily: "var(--font-body)" }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#16A34A", display: "inline-block" }} />
              3 things going well
            </div>
            {[
              "Revenue grew 9.6% month-over-month to PKR 61,800",
              "Repeat customer rate improved by 14% this month",
              "Classic T-Shirts remain the most consistent revenue driver",
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", gap: 8, marginBottom: 6, fontSize: 13, color: "#44403C", fontFamily: "var(--font-body)", lineHeight: 1.4 }}>
                <span style={{ color: "#16A34A", fontWeight: 700, flexShrink: 0 }}>·</span>
                {item}
              </div>
            ))}
          </div>

          <div style={{ background: "#F0F7EB", borderRadius: 8, padding: "12px 14px", border: "1px solid #C8DDB8" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, fontWeight: 600, color: "#2D5016", marginBottom: 4, fontFamily: "var(--font-body)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              <Sparkles size={11} color="#2D5016" />
              AI Recommendation
            </div>
            <div style={{ fontSize: 13, color: "#1C1917", fontFamily: "var(--font-body)", lineHeight: 1.5 }}>
              Prioritize <strong>Running Shoes</strong> and <strong>Women's Lawn Suits</strong> for the next inventory purchase to avoid lost sales during peak season.
            </div>
            <button className="btn-primary" style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 6, fontSize: 12 }}>
              View Full Analysis <ArrowRight size={12} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
