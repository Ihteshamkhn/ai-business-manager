import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { TrendingUp, TrendingDown, Sparkles } from "lucide-react";
import { salesTrend, topProducts, salesByCategory, paymentMethods } from "../data/mockData";

const CATEGORY_COLORS = ["#2D5016", "#5A8A3C", "#A8C594", "#D4E8C8", "#E8DCC8"];

const slowMovers = [
  { name: "Formal Trousers", sales: 1200, units: 24, change: -18 },
  { name: "Winter Shawls", sales: 980, units: 14, change: -24 },
  { name: "Ties & Accessories", sales: 640, units: 32, change: -31 },
];

function KPI({ label, value, change, up }: { label: string; value: string; change: string; up: boolean }) {
  return (
    <div className="kpi-card" style={{ flex: 1 }}>
      <div style={{ fontSize: 11, color: "#6B7280", fontWeight: 500, marginBottom: 8, fontFamily: "var(--font-body)", textTransform: "uppercase", letterSpacing: "0.04em" }}>{label}</div>
      <div style={{ fontFamily: "var(--font-sans)", fontSize: 24, fontWeight: 700, color: "#1C1917", marginBottom: 6 }}>{value}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, fontFamily: "var(--font-body)" }}>
        {up ? <TrendingUp size={12} className="stat-up" /> : <TrendingDown size={12} className="stat-down" />}
        <span className={up ? "stat-up" : "stat-down"} style={{ fontWeight: 600 }}>{change}</span>
        <span style={{ color: "#9CA3AF" }}>vs last month</span>
      </div>
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div style={{ background: "white", border: "1px solid #E5E0D8", borderRadius: 8, padding: "10px 14px", fontSize: 12, fontFamily: "var(--font-body)" }}>
        <div style={{ fontWeight: 600, marginBottom: 4, color: "#1C1917" }}>{label}</div>
        {payload.map((p: any) => (
          <div key={p.name} style={{ color: p.color }}>
            {p.name}: <strong>PKR {p.value?.toLocaleString()}</strong>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function Sales() {
  return (
    <div style={{ padding: "32px 36px", maxWidth: 1400 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 className="page-title">Sales</h1>
        <p style={{ margin: "4px 0 0", fontSize: 13, color: "#6B7280", fontFamily: "var(--font-body)" }}>August 2026 · All channels</p>
      </div>

      <div style={{ display: "flex", gap: 16, marginBottom: 24 }}>
        <KPI label="Revenue" value="PKR 61,800" change="+9.6%" up={true} />
        <KPI label="Orders" value="1,248" change="+6.2%" up={true} />
        <KPI label="Units Sold" value="4,820" change="+8.1%" up={true} />
        <KPI label="Avg Order Value" value="PKR 49.5" change="+3.2%" up={true} />
      </div>

      {/* Sales Trend */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 20, marginBottom: 20 }}>
        <div className="card" style={{ padding: "22px 24px" }}>
          <div className="section-title" style={{ marginBottom: 18 }}>Sales Trend — Last 7 Months</div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={salesTrend} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="sGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2D5016" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#2D5016" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0EDE8" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9CA3AF", fontFamily: "var(--font-body)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" stroke="#2D5016" strokeWidth={2} fill="url(#sGrad)" name="Revenue" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Sales by Category */}
        <div className="card" style={{ padding: "22px 24px" }}>
          <div className="section-title" style={{ marginBottom: 16 }}>Sales by Category</div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={salesByCategory} cx="50%" cy="50%" innerRadius={45} outerRadius={72} dataKey="value" paddingAngle={2}>
                {salesByCategory.map((_, i) => (
                  <Cell key={i} fill={CATEGORY_COLORS[i]} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => `${v}%`} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 8 }}>
            {salesByCategory.map((c, i) => (
              <div key={c.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12, fontFamily: "var(--font-body)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ width: 8, height: 8, borderRadius: 2, background: CATEGORY_COLORS[i], display: "inline-block" }} />
                  <span style={{ color: "#44403C" }}>{c.name}</span>
                </div>
                <span style={{ fontFamily: "var(--font-mono)", fontWeight: 500, color: "#1C1917" }}>{c.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20, marginBottom: 20 }}>
        {/* Best sellers */}
        <div className="card" style={{ padding: "22px 24px" }}>
          <div className="section-title" style={{ marginBottom: 14 }}>Best Selling Products</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {topProducts.map((p, i) => (
              <div key={p.name}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 12, color: "#44403C", fontFamily: "var(--font-body)" }}>{p.name}</span>
                  <span style={{ fontSize: 12, fontFamily: "var(--font-mono)", fontWeight: 500, color: "#1C1917" }}>PKR {(p.sales / 1000).toFixed(1)}k</span>
                </div>
                <div style={{ height: 4, background: "#F0EDE8", borderRadius: 999 }}>
                  <div style={{ height: "100%", width: `${(p.sales / topProducts[0].sales) * 100}%`, background: "#2D5016", borderRadius: 999, opacity: 1 - i * 0.15 }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Slow movers */}
        <div className="card" style={{ padding: "22px 24px" }}>
          <div className="section-title" style={{ marginBottom: 14 }}>Slow-Moving Products</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {slowMovers.map((p) => (
              <div key={p.name} style={{ padding: "10px 12px", background: "#FFF5F5", borderRadius: 8, border: "1px solid #FECACA" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 2 }}>
                  <span style={{ fontSize: 13, fontWeight: 500, color: "#1C1917", fontFamily: "var(--font-body)" }}>{p.name}</span>
                  <span style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "#DC2626", fontWeight: 500 }}>{p.change}%</span>
                </div>
                <span style={{ fontSize: 11, color: "#9CA3AF", fontFamily: "var(--font-body)" }}>PKR {p.sales.toLocaleString()} · {p.units} units</span>
              </div>
            ))}
          </div>
        </div>

        {/* Payment methods */}
        <div className="card" style={{ padding: "22px 24px" }}>
          <div className="section-title" style={{ marginBottom: 14 }}>Payment Methods</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {paymentMethods.map((pm) => (
              <div key={pm.method}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 12, color: "#44403C", fontFamily: "var(--font-body)" }}>{pm.method}</span>
                  <span style={{ fontSize: 12, fontFamily: "var(--font-mono)", fontWeight: 500 }}>{pm.share}%</span>
                </div>
                <div style={{ height: 4, background: "#F0EDE8", borderRadius: 999 }}>
                  <div style={{ height: "100%", width: `${pm.share}%`, background: "#2D5016", borderRadius: 999 }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Insight */}
      <div className="ai-gradient-border card" style={{ padding: "20px 24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
          <Sparkles size={15} color="#2D5016" />
          <span style={{ fontFamily: "var(--font-sans)", fontSize: 14, fontWeight: 700, color: "#1C1917" }}>AI Sales Insight</span>
        </div>
        <p style={{ margin: 0, fontSize: 13, color: "#44403C", fontFamily: "var(--font-body)", lineHeight: 1.6 }}>
          Revenue grew 9.6% this month, led by <strong>Running Shoes</strong> (+12.4%) and <strong>Sports Caps</strong> (+15.8%) — both benefiting from the start of the summer sports season. However, <strong>Denim Jackets</strong> declined 3.1% as temperatures rise; consider reducing reorder quantities for that category and reallocating budget to Activewear and Footwear where demand is accelerating.
        </p>
      </div>
    </div>
  );
}
